//! Synthetic dataset readers and deterministic matched training decoys.
use std::{collections::{BTreeMap,BTreeSet},fs,path::Path};
#[derive(Clone,Copy,Debug)]
pub struct Row{pub n:u32,pub p:u16,pub q:u32,pub l:u32,pub y:u32}
pub fn read(root:&Path,split:&str)->Result<Vec<Row>,Box<dyn std::error::Error>>{
    let count=match split{"train"=>2048,"validation"=>1024,"test"=>1536,_=>return Err("split".into())};
    let input=fs::read_to_string(root.join(format!("{split}-inputs.tsv")))?;
    let labels=fs::read_to_string(root.join(format!("{split}-labels.tsv")))?;
    let mut il=input.lines();let mut ll=labels.lines();
    if il.next()!=Some("n")||ll.next()!=Some("n\tp\tq\tl\ty\tstratum"){return Err("header".into());}
    let mut m=BTreeMap::new();
    for line in ll{
        let c:Vec<_>=line.split('\t').collect();if c.len()!=6{return Err("columns".into());}
        let r=Row{n:c[0].parse()?,p:c[1].parse()?,q:c[2].parse()?,l:c[3].parse()?,y:c[4].parse()?};
        if ![24,28,32].contains(&r.l)||r.y>=4||r.p<3||u32::from(r.p)>=r.q||
            u64::from(r.p)*u64::from(r.q)!=u64::from(r.n)||32-r.n.leading_zeros()!=r.l||
            16-r.p.leading_zeros()!=r.l/2-r.y{return Err("invalid row".into());}
        if m.insert(r.n,r).is_some(){return Err("duplicate label".into());}
    }
    let mut out=Vec::new();for line in il{out.push(m.remove(&line.parse::<u32>()?).ok_or("missing or duplicate input")?);}
    if out.len()!=count||!m.is_empty(){return Err("count".into());}Ok(out)
}
pub fn cases(train:&[Row])->Result<Vec<(Row,[u16;8])>,String>{
    let mut out=Vec::new();
    for l in [24,28]{for y in 0..4{
        let mut cell:Vec<_>=train.iter().filter(|r|r.l==l&&r.y==y).copied().collect();
        cell.sort_by_key(|r|r.n);
        let primes:BTreeSet<_>=cell.iter().map(|r|r.p).collect();
        if primes.len()<9{return Err(format!("insufficient distinct p {l}/{y}"));}
        let mut seen=BTreeSet::new();
        for r in cell.into_iter().filter(|r|seen.insert(r.p)).take(8){
            let decoys:Vec<_>=primes.iter().copied().filter(|p|*p!=r.p).take(8).collect();
            out.push((r,decoys.try_into().map_err(|_|"decoy count")?));
        }
    }}
    if out.len()!=64{return Err("case count".into());}Ok(out)
}
#[cfg(test)]mod tests{
    use super::*;
    #[test]fn insufficient_decoys(){assert!(cases(&[]).is_err());}
    #[test]fn deterministic_matching(){
        let mut rows=Vec::new();
        for l in [24,28]{for y in 0..4{for i in 0..10{
            rows.push(Row{n:100-i,p:(100+i) as u16,q:999,l,y});
        }}}
        let c=cases(&rows).unwrap();assert_eq!(c.len(),64);assert_eq!(c[0].0.p,109);
        assert_eq!(c[0].1,[100,101,102,103,104,105,106,107]);
        for (r,d) in c{assert!(!d.contains(&r.p));}
    }
}
