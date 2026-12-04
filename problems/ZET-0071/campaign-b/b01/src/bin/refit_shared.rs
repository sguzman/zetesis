//! B05: frozen configurations, fresh training only; no reselection.
use std::{collections::BTreeMap,fs,path::Path,time::Instant};
use zet0071_campaign_b::{data::{read,Row},shared::Shared,Encoding,Geometry};
type E=Box<dyn std::error::Error>;
fn mix(mut z:u64)->u64{z=(z^(z>>30)).wrapping_mul(0xbf58476d1ce4e5b9);z=(z^(z>>27)).wrapping_mul(0x94d049bb133111eb);z^(z>>31)}
fn shuffled(rows:&[Row])->Vec<u16>{
    let mut labels:Vec<_>=rows.iter().map(|r|r.p).collect();
    let mut cells:BTreeMap<(u32,u32),Vec<usize>>=BTreeMap::new();
    for (i,r) in rows.iter().enumerate(){cells.entry((r.l,r.y)).or_default().push(i);}
    let mut state=0x5a45543030373113u64;
    for ix in cells.values(){for i in (1..ix.len()).rev(){
        let n=(i+1) as u64;let threshold=n.wrapping_neg()%n;
        let j=loop{state=state.wrapping_add(0x9e3779b97f4a7c15);let v=mix(state);if v>=threshold{break (v%n) as usize;}};
        labels.swap(ix[i],ix[j]);
    }}labels
}

const CONFIGS:[(&str,Encoding,Geometry,f64,bool);10]=[
    ("kernel",Encoding::Gray,Geometry::G2,0.01,false),
    ("control",Encoding::Binary,Geometry::Nonlocal,0.01,false),
    ("prior",Encoding::Binary,Geometry::G1,0.1,true),
    ("shuffle",Encoding::Gray,Geometry::G2,0.01,false),
    ("binary-1d",Encoding::Binary,Geometry::G1,0.1,false),
    ("binary-2d",Encoding::Binary,Geometry::G2,0.1,false),
    ("binary-3d",Encoding::Binary,Geometry::G3,0.1,false),
    ("gray-1d",Encoding::Gray,Geometry::G1,0.1,false),
    ("gray-2d",Encoding::Gray,Geometry::G2,0.01,false),
    ("gray-3d",Encoding::Gray,Geometry::G3,0.1,false),
];
fn config_name(e:Encoding,g:Geometry,prior:bool)->String{
    if prior{return "prior".into();}
    format!("{}-{}",match e{Encoding::Binary=>"binary",Encoding::Gray=>"gray"},match g{Geometry::G1=>"1d",Geometry::G2=>"2d",Geometry::G3=>"3d",Geometry::Nonlocal=>"nonlocal"})
}
fn verify_manifest(s:&str)->Result<(),E>{
    let mut lines=s.lines();if lines.next()!=Some("id\tconfig\tlambda\tprior\tvalidation_mse"){return Err("manifest header".into());}
    for (id,e,g,lambda,prior) in CONFIGS{
        let line=lines.next().ok_or("missing manifest entry")?;
        let c:Vec<_>=line.split('\t').collect();
        if c.len()!=5||c[0]!=id||c[1]!=config_name(e,g,prior)||c[2].parse::<f64>()?!=lambda||c[3].parse::<bool>()?!=prior||!c[4].parse::<f64>()?.is_finite(){return Err(format!("manifest mismatch {id}").into());}
    }
    if lines.next().is_some(){return Err("extra manifest entries".into());}Ok(())
}
fn main()->Result<(),E>{
    let a:Vec<_>=std::env::args().collect();if a.len()!=4{return Err("usage: refit_shared REPLICATION_DATA PRIMARY_SELECTION NEW_FREEZE_DIR".into());}
    let root=Path::new(&a[1]);let out=Path::new(&a[3]);if out.exists(){return Err("output exists".into());}
    verify_manifest(&fs::read_to_string(&a[2])?)?;
    let train=read(root,"train")?;
    if train.iter().any(|r|![24,28].contains(&r.l)){return Err("training size".into());}
    let labels:Vec<_>=train.iter().map(|r|r.p).collect();let perm=shuffled(&train);
    if labels==perm{return Err("identity shuffle".into());}
    println!("shuffle_changed\t{}",labels.iter().zip(&perm).filter(|(a,b)|a!=b).count());
    fs::create_dir(out)?;
    let mut meta=String::from("id\tconfig\tlambda\tprior\n");
    for (id,e,g,lambda,prior) in CONFIGS{
        let t=Instant::now();
        let m=Shared::fit(&train,if id=="shuffle"{&perm}else{&labels},e,g,lambda,prior)?;
        let ms=t.elapsed().as_secs_f64()*1000.;
        let s=m.encode();if Shared::decode(&s)?.encode()!=s{return Err("roundtrip".into());}
        fs::write(out.join(format!("{id}.model")),s)?;
        let name=config_name(e,g,prior);meta.push_str(&format!("{id}\t{name}\t{lambda}\t{prior}\n"));
        println!("refit\t{id}\t{name}\t{lambda}\t{}\t{:.12}\t{ms:.6}",train.len(),m.k.iter().map(|v|v*v).sum::<f64>().sqrt());
    }
    fs::write(out.join("selection.tsv"),meta)?;
    if fs::read(out.join("kernel.model"))?!=fs::read(out.join("gray-2d.model"))?{return Err("duplicate role mismatch".into());}
    println!("completed_refits\t10");Ok(())
}
#[cfg(test)]mod tests{
    use super::*;
    #[test]fn manifest_guard(){
        let mut s=String::from("id\tconfig\tlambda\tprior\tvalidation_mse\n");
        for (id,e,g,l,p) in CONFIGS{s.push_str(&format!("{id}\t{}\t{l}\t{p}\t0.7\n",config_name(e,g,p)));}
        assert!(verify_manifest(&s).is_ok());assert!(verify_manifest(&s.replacen("0.01","0.1",1)).is_err());
    }
}
