use std::{fs,path::Path,collections::{BTreeMap,BTreeSet},time::Instant};
use zet0071_campaign_a::{baseline::{features,Family,prime_table,trial_division},model::{Model,LAMBDAS,metrics}};
fn load(root:&Path,split:&str,expected:usize)->Result<Vec<(u64,usize)>,Box<dyn std::error::Error>> {
    // Deliberately restricted to train and validation; no test-file path here.
    assert!(["train","validation"].contains(&split));
    let input=fs::read_to_string(root.join(format!("{split}-inputs.tsv")))?;
    let labels=fs::read_to_string(root.join(format!("{split}-labels.tsv")))?;
    let mut il=input.lines();let mut ll=labels.lines();
    if il.next()!=Some("n") || ll.next()!=Some("n\tp\tq\tl\ty\tstratum"){return Err("bad header".into());}
    let mut map=BTreeMap::new();
    for line in ll {let c:Vec<_>=line.split('\t').collect();if c.len()!=6{return Err("bad label row".into());}
        let n:u64=c[0].parse()?;let y:usize=c[4].parse()?;
        if y>=4||map.insert(n,y).is_some(){return Err("bad/duplicate label".into());}
    }
    let mut rows=Vec::new();let mut seen=BTreeSet::new();
    for line in il {let n:u64=line.parse()?;if !seen.insert(n){return Err("duplicate input".into());}
        let l=64-n.leading_zeros();if ![24,28].contains(&l){return Err("unexpected size".into());}
        let y=map.remove(&n).ok_or("missing label")?;rows.push((n,y));
    }
    if rows.len()!=expected||!map.is_empty(){return Err("count/join mismatch".into());}
    Ok(rows)
}
fn main()->Result<(),Box<dyn std::error::Error>>{
    let args:Vec<_>=std::env::args().collect();if args.len()!=2{return Err("usage: validate_baselines GENERATED_PRIMARY_DIR".into());}
    let root=Path::new(&args[1]);let tr=load(root,"train",2048)?;let va=load(root,"validation",1024)?;
    let keys:BTreeSet<_>=tr.iter().map(|r|r.0).collect();if va.iter().any(|r|keys.contains(&r.0)){return Err("overlap".into());}
    let ty:Vec<_>=tr.iter().map(|r|r.1).collect();let vy:Vec<_>=va.iter().map(|r|r.1).collect();
    let mut prior=[0.0;4];for &y in &ty {prior[y]+=1.0/ty.len() as f64;}
    println!("family\tlambda\tlog_loss\taccuracy\tbrier\tfit_ms\tfeature_ms\tinfer_ms");
    for (name,p) in [("uniform",[0.25;4]),("prior",prior)] {
        let (l,a,b)=metrics(&vec![p;vy.len()],&vy);println!("{name}\t-\t{l:.9}\t{a:.9}\t{b:.9}\t0\t0\t0");
    }
    for (name,f) in [("B0",Family::Magnitude),("B1",Family::Arithmetic),("B2",Family::Positional)]{
        let t=Instant::now();let tx:Vec<_>=tr.iter().map(|r|features(r.0,f)).collect();let vx:Vec<_>=va.iter().map(|r|features(r.0,f)).collect();let fm=t.elapsed().as_secs_f64()*1000.0;
        let mut best=(f64::INFINITY,0.0);
        for lambda in LAMBDAS {
            let t=Instant::now();let m=Model::fit(&tx,&ty,lambda);let fit=t.elapsed().as_secs_f64()*1000.0;
            let t=Instant::now();let p:Vec<_>=vx.iter().map(|x|m.predict(x)).collect();let infer=t.elapsed().as_secs_f64()*1000.0;
            let (l,a,b)=metrics(&p,&vy);println!("{name}\t{lambda}\t{l:.9}\t{a:.9}\t{b:.9}\t{fit:.3}\t{fm:.3}\t{infer:.3}");
            if l<best.0 {best=(l,lambda);}
        }
        println!("# best {name}: lambda={} loss={:.9}",best.1,best.0);
    }
    let t=Instant::now();let primes=prime_table();let sieve=t.elapsed().as_secs_f64()*1000.0;
    let t=Instant::now();let mut checks=0;for &(n,_) in &va {
        let (p,c)=trial_division(n,&primes);let p=p.ok_or("factor missing")?;
        if p<=1||p>=n||n%p!=0{return Err("invalid factor".into());}checks+=c;
    }
    println!("# trial division validation only: rows={} checks={checks} sieve_ms={sieve:.3} search_ms={:.3}",va.len(),t.elapsed().as_secs_f64()*1000.0);
    Ok(())
}
