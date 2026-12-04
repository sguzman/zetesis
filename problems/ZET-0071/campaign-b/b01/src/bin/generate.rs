use std::collections::{BTreeSet, BTreeMap};
use std::fs::{self, File};
use std::io::{BufWriter, Write};
use std::path::Path;
const SEEDS: [u64; 2] = [0x5a45543030373111, 0x5a45543030373112];
const LIMIT: usize = 1 << 20;
const CAP: usize = 100_000;

fn mix(x: u64) -> u64 {
    let mut z = x.wrapping_add(0x9e3779b97f4a7c15);
    z = (z ^ (z >> 30)).wrapping_mul(0xbf58476d1ce4e5b9);
    z = (z ^ (z >> 27)).wrapping_mul(0x94d049bb133111eb);
    z ^ (z >> 31)
}
struct Rng(u64);
impl Rng {
    fn next(&mut self) -> u64 {
        let x = mix(self.0);
        self.0 = self.0.wrapping_add(0x9e3779b97f4a7c15);
        x
    }
    fn index(&mut self, n: usize) -> usize {
        assert!(n > 0);
        let n = n as u64;
        let threshold = n.wrapping_neg() % n;
        loop {
            let x = self.next();
            if x >= threshold { return (x % n) as usize; }
        }
    }
}
fn split(p: u32, seed: u64) -> usize {
    match mix(u64::from(p) ^ seed) % 10 { 0..=5 => 0, 6..=7 => 1, _ => 2 }
}
fn primes(limit: usize) -> Vec<u32> {
    let mut composite = vec![false; limit+1];
    let mut i = 2;
    while i*i <= limit {
        if !composite[i] {
            for j in (i*i..=limit).step_by(i) { composite[j] = true; }
        }
        i += 1;
    }
    (3..=limit).step_by(2).filter(|&x| !composite[x]).map(|x| x as u32).collect()
}
fn bits(n: u64) -> u32 { 64 - n.leading_zeros() }
fn lower(a: &[u32], n: u64) -> usize { a.partition_point(|&x| u64::from(x) < n) }
fn quota(l: u32, s: usize) -> usize {
    match (l,s) { (24|28,0) => 256, (24|28,1|2) | (32,2) => 128, _ => 0 }
}
#[derive(Clone, Debug, PartialEq, Eq)]
struct Row { n: u64, p: u32, q: u32, l: u32, y: u32, s: usize, h: usize }
fn generate(seed: u64, excluded: &BTreeSet<u64>) -> Result<Vec<Row>, String> {
    let mut pools: [Vec<u32>;3] = Default::default();
    for p in primes(LIMIT) { pools[split(p,seed)].push(p); }
    let mut rng = Rng(seed);
    let mut all = Vec::new();
    let mut seen = BTreeSet::new();
    let mut excluded_draws=0usize;
    for l in [24u32,28,32] {
        for y in 0..4 {
            let b = l/2-y;
            for s in 0..3 {
                let count = quota(l,s);
                if count == 0 { continue; }
                let pool = &pools[s];
                let pp = &pool[lower(pool,1u64<<(b-1))..lower(pool,1u64<<b)];
                if pp.len() < 4 { return Err(format!("insufficient p: {l}/{y}/{s}")); }
                let mut distinct = BTreeSet::new();
                for h in 0..4 {
                    let step = 1u64<<(l-3);
                    let lo = (1u64<<(l-1)) + h as u64*step;
                    let hi = lo+step;
                    let mut accepted = 0;
                    for _ in 0..CAP {
                        let p = pp[rng.index(pp.len())];
                        let pv = u64::from(p);
                        let qlo = ((lo+pv-1)/pv).max(pv+1);
                        let qhi = (hi+pv-1)/pv;
                        let a = lower(pool,qlo);
                        let z = lower(pool,qhi);
                        if a >= z { continue; }
                        let q = pool[a+rng.index(z-a)];
                        let n = pv*u64::from(q);
                        if excluded.contains(&n) { excluded_draws+=1; continue; }
                        if !seen.insert(n) { continue; }
                        distinct.insert(p);
                        all.push(Row{n,p,q,l,y,s,h});
                        accepted += 1;
                        if accepted == count/4 { break; }
                    }
                    if accepted != count/4 { return Err(format!("underfill: {l}/{y}/{s}/{h}: {accepted}")); }
                }
                if distinct.len() < 4 { return Err(format!("low p diversity: {l}/{y}/{s}")); }
            }
        }
    }
    validate(&all,seed)?;
    if all.iter().any(|r|excluded.contains(&r.n)){return Err("excluded product".into());}
    println!("excluded_draws={excluded_draws}");
    // Row order does not encode labels or strata. Separate streams are written by split.
    for i in (1..all.len()).rev() { let j=rng.index(i+1); all.swap(i,j); }
    Ok(all)
}
fn validate(rows: &[Row], seed:u64) -> Result<(), String> {
    if rows.len()!=4608 { return Err(format!("row count: {}",rows.len())); }
    let ps: BTreeSet<_> = primes(LIMIT).into_iter().collect();
    let mut seen=BTreeSet::new();
    let mut counts=BTreeMap::new();
    let mut distinct: BTreeMap<(u32,u32,usize), BTreeSet<u32>>=BTreeMap::new();
    let mut factors: BTreeMap<u32,usize>=BTreeMap::new();
    for r in rows {
        if ![24,28,32].contains(&r.l) || r.y>=4 || r.s>=3 || r.h>=4 ||
            r.p>=r.q || !ps.contains(&r.p) || !ps.contains(&r.q) ||
            u64::from(r.p)*u64::from(r.q)!=r.n || bits(r.n)!=r.l ||
            bits(u64::from(r.p))!=r.l/2-r.y || !seen.insert(r.n) {
            return Err(format!("invalid row: {r:?}"));
        }
        let lo=(1u64<<(r.l-1))+r.h as u64*(1u64<<(r.l-3));
        if r.n<lo || r.n>=lo+(1u64<<(r.l-3)) {return Err("stratum".into());}
        for f in [r.p,r.q] {
            if split(f,seed)!=r.s || factors.insert(f,r.s).is_some_and(|old|old!=r.s) {
                return Err("factor leakage".into());
            }
        }
        *counts.entry((r.l,r.y,r.s,r.h)).or_insert(0usize)+=1;
        distinct.entry((r.l,r.y,r.s)).or_default().insert(r.p);
    }
    for l in [24,28,32] { for y in 0..4 { for s in 0..3 {
        let expected=quota(l,s);
        for h in 0..4 {
            if counts.get(&(l,y,s,h)).copied().unwrap_or(0)!=expected/4 {return Err("quota".into());}
        }
        if expected>0 && distinct.get(&(l,y,s)).map_or(0, |v| v.len())<4 {return Err("diversity".into());}
    }}}
    Ok(())
}
fn write_rows(rows:&[Row], dir:&Path)->std::io::Result<()> {
    fs::create_dir_all(dir)?;
    for (s,name) in ["train","validation","test"].into_iter().enumerate() {
        let mut input=BufWriter::new(File::create(dir.join(format!("{name}-inputs.tsv")))?);
        let mut labels=BufWriter::new(File::create(dir.join(format!("{name}-labels.tsv")))?);
        writeln!(input,"n")?;
        writeln!(labels,"n\tp\tq\tl\ty\tstratum")?;
        for r in rows.iter().filter(|r|r.s==s) {
            writeln!(input,"{}",r.n)?;
            writeln!(labels,"{}\t{}\t{}\t{}\t{}\t{}",r.n,r.p,r.q,r.l,r.y,r.h)?;
        }
        input.flush()?;labels.flush()?;
    }
    Ok(())
}
fn main()->Result<(),Box<dyn std::error::Error>> {
    let args:Vec<_>=std::env::args().collect();
    if args.len()!=5 && args.len()!=6 || !["primary","replication"].contains(&args[1].as_str()) {
        return Err("usage: generate primary|replication OUTPUT_DIR A_PRIMARY A_REPLICATION [B_PRIMARY]".into());
    }
    let seed=SEEDS[usize::from(args[1]=="replication")];
    let replicate=args[1]=="replication";
    if args.len()!=if replicate{6}else{5}{return Err("wrong exclusion directories".into());}
    let out=Path::new(&args[2]);
    if out.exists(){return Err("output exists".into());}
    let mut excluded=BTreeSet::new();
    for arg in &args[3..]{
        let mut local=BTreeSet::new();
        for (split,count) in [("train",2048),("validation",1024),("test",1536)]{
            let data=fs::read_to_string(Path::new(arg).join(format!("{split}-inputs.tsv")))?;
            let mut lines=data.lines();if lines.next()!=Some("n"){return Err("input header".into());}
            let mut got=0;
            for line in lines{let n:u64=line.parse()?;if !local.insert(n){return Err("duplicate exclusion".into());}got+=1;}
            if got!=count{return Err("exclusion count".into());}
        }
        println!("exclusion_source={arg} rows={}",local.len());excluded.extend(local);
    }
    println!("unique_exclusions={}",excluded.len());
    let rows=generate(seed,&excluded).map_err(std::io::Error::other)?;
    write_rows(&rows,Path::new(&args[2]))?;
    println!("validated {} rows; seed={seed:016x}",rows.len());
    for l in [24,28,32] {for y in 0..4 {for s in 0..3 {
        if quota(l,s)==0 {continue;}
        let cell:Vec<_>=rows.iter().filter(|r|r.l==l&&r.y==y&&r.s==s).collect();
        let mut pc=BTreeMap::new();let mut qc=BTreeMap::new();
        for r in &cell {*pc.entry(r.p).or_insert(0usize)+=1;*qc.entry(r.q).or_insert(0usize)+=1;}
        println!("L={l} y={y} split={s} n={} distinct_p={} distinct_q={} max_p_repeats={} max_q_repeats={}",cell.len(),pc.len(),qc.len(),pc.values().max().unwrap(),qc.values().max().unwrap());
    }}}
    Ok(())
}
#[cfg(test)]
mod tests {
    use super::*;
    #[test] fn fixtures() {
        assert_eq!(mix(0),0xe220a8397b1dcdaf);
        assert_eq!(primes(20),vec![3,5,7,11,13,17,19]);
        assert_eq!(bits(255),8);assert_eq!(bits(256),9);
        assert_eq!(lower(&[3,5,7],5),1);assert_eq!(lower(&[3,5,7],6),2);
        assert_eq!(quota(32,0),0);assert_eq!(quota(32,2),128);
    }
    #[test] fn primary_valid_and_mutations_rejected() {
        let rows=generate(SEEDS[0],&BTreeSet::new()).unwrap();
        assert!(validate(&rows,SEEDS[0]).is_ok());
        let excluded:BTreeSet<_>=rows.iter().map(|r|r.n).collect();
        let fresh=generate(SEEDS[0],&excluded).unwrap();
        assert!(fresh.iter().all(|r|!excluded.contains(&r.n)));
        let mut bad=rows.clone();bad[0].s=(bad[0].s+1)%3;
        assert!(validate(&bad,SEEDS[0]).is_err());
        let mut bad=rows.clone();bad[0]=bad[1].clone();
        assert!(validate(&bad,SEEDS[0]).is_err());
        let mut bad=rows.clone();bad[0].y=(bad[0].y+1)%4;
        assert!(validate(&bad,SEEDS[0]).is_err());
    }
}
