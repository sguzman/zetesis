//! A05 independent realization, frozen configurations only.
use std::{fs,path::Path,collections::{BTreeMap,BTreeSet},time::Instant};
use zet0071_campaign_a::{baseline::{features,Family},kernels::{Kernel,combined},model::{Model,metrics}};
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

fn mix(mut x:u64)->u64 {
    x=(x^(x>>30)).wrapping_mul(0xbf58476d1ce4e5b9);
    x=(x^(x>>27)).wrapping_mul(0x94d049bb133111eb);
    x^(x>>31)
}
fn shuffle(ys:&mut [usize]){
    let mut state=0x5a45543030373103u64; // control only, not dataset seed
    for i in (1..ys.len()).rev(){
        let n=(i+1) as u64;let threshold=n.wrapping_neg()%n;
        let j=loop {state=state.wrapping_add(0x9e3779b97f4a7c15);let x=mix(state);if x>=threshold{break (x%n) as usize;}};
        ys.swap(i,j);
    }
}

fn main()->Result<(),Box<dyn std::error::Error>>{
    let args:Vec<_>=std::env::args().collect();
    if args.len()!=3{return Err("usage: replicate_frozen REPLICATION_DATA NEW_FREEZE_DIR".into());}
    let root=Path::new(&args[1]);let out=Path::new(&args[2]);
    if out.exists(){return Err("freeze directory exists".into());}
    let tr=load(root,"train",2048)?;let va=load(root,"validation",1024)?;
    let keys:BTreeSet<_>=tr.iter().map(|r|r.0).collect();
    if va.iter().any(|r|keys.contains(&r.0)){return Err("overlap".into());}
    let ty:Vec<_>=tr.iter().map(|r|r.1).collect();let vy:Vec<_>=va.iter().map(|r|r.1).collect();
    let mut sy=ty.clone();shuffle(&mut sy);
    let mut models=Vec::new();
    for (name,lambda,kind) in [("baseline",0.01,0),("kernel",0.1,1),("positional",0.1,2),("shuffled",0.1,1)]{
        let extract=|n|match kind{0=>features(n,Family::Magnitude),1=>combined(n,Kernel::All),_=>features(n,Family::Positional)};
        let t=Instant::now();let tx:Vec<_>=tr.iter().map(|r|extract(r.0)).collect();
        let feature_ms=t.elapsed().as_secs_f64()*1000.0;
        let t=Instant::now();let m=Model::fit(&tx,if name=="shuffled"{&sy}else{&ty},lambda);
        let fit_ms=t.elapsed().as_secs_f64()*1000.0;
        let ps:Vec<_>=va.iter().map(|r|m.predict(&extract(r.0))).collect();
        let(l,a,b)=metrics(&ps,&vy);
        println!("replication_fit\t{name}\t{lambda}\t{l:.9}\t{a:.9}\t{b:.9}\t{feature_ms:.3}\t{fit_ms:.3}");
        let s=m.encode();if Model::decode(&s)?.encode()!=s{return Err("serialization".into());}
        models.push((name,s));
    }
    fs::create_dir(out)?;
    for (name,s) in models{fs::write(out.join(format!("{name}.model")),s)?;}
    fs::write(out.join("selection.tsv"),"family\tlambda\twidth\nB1+ALL\t0.1\t218\nB0\t0.01\t2\nB2\t0.1\t18\nshuffle\t0.1\t218\n")?;
    println!("# replication frozen; no model selection or test reads");
    Ok(())
}
