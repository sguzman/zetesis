//! B03: training/validation only. Freeze once; no holdout reads.
use std::{collections::{BTreeMap,BTreeSet},fs,io::Write,path::Path,time::Instant};
use zet0071_campaign_b::{data::{read,Row},shared::{Shared,loss},Encoding,Geometry};
type E=Box<dyn std::error::Error>;
#[derive(Clone,Copy,Debug)]
struct Config{e:Encoding,g:Geometry,lambda:f64,prior:bool}
impl Config{
    fn name(self)->String{
        if self.prior{return "prior".into();}
        let e=match self.e{Encoding::Binary=>"binary",Encoding::Gray=>"gray"};
        let g=match self.g{Geometry::G1=>"1d",Geometry::G2=>"2d",Geometry::G3=>"3d",Geometry::Nonlocal=>"nonlocal"};
        format!("{e}-{g}")
    }
}
struct Fit{cfg:Config,model:Shared,mse:f64}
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
fn fit(train:&[Row],labels:&[u16],val:&[Row],cfg:Config,kind:&str)->Result<Fit,E>{
    let t=Instant::now();
    let model=Shared::fit(train,labels,cfg.e,cfg.g,cfg.lambda,cfg.prior)?;
    let fit_ms=t.elapsed().as_secs_f64()*1000.;
    let t=Instant::now();let preds:Vec<_>=val.iter().map(|r|model.predict(r.n)).collect();
    let infer_ms=t.elapsed().as_secs_f64()*1000.;
    let mse=preds.iter().zip(val).map(|(pred,r)|loss(pred,r.p)).sum::<f64>()/val.len() as f64;
    if !mse.is_finite(){return Err("nonfinite validation loss".into());}
    let norm=model.k.iter().map(|x|x*x).sum::<f64>().sqrt();
    println!("validation\t{kind}\t{}\t{}\t{}\t{}\t{mse:.12}\t{norm:.12}\t{fit_ms:.6}\t{infer_ms:.6}",cfg.name(),cfg.lambda,train.len(),val.len());
    Ok(Fit{cfg,model,mse})
}
// Strict comparison preserves first item in the predetermined tie order.
fn best(fits:&[Fit])->&Fit{
    let mut b=&fits[0];for f in &fits[1..]{if f.mse<b.mse{b=f;}}b
}
fn save(out:&Path,meta:&mut String,id:&str,f:&Fit)->Result<(),E>{
    let enc=f.model.encode();
    if Shared::decode(&enc)?.encode()!=enc{return Err("serialization roundtrip".into());}
    fs::write(out.join(format!("{id}.model")),enc)?;
    meta.push_str(&format!("{id}\t{}\t{}\t{}\t{:.12}\n",f.cfg.name(),f.cfg.lambda,f.cfg.prior,f.mse));
    println!("frozen\t{id}\t{}\t{}\t{:.12}",f.cfg.name(),f.cfg.lambda,f.mse);
    Ok(())
}
fn main()->Result<(),E>{
    let args:Vec<_>=std::env::args().collect();
    if args.len()!=3{return Err("usage: validate_shared DATA NEW_FREEZE_DIR".into());}
    let root=Path::new(&args[1]);let out=Path::new(&args[2]);
    if out.exists(){return Err("freeze directory exists".into());}
    let train=read(root,"train")?;let val=read(root,"validation")?;
    if train.iter().chain(&val).any(|r|![24,28].contains(&r.l)){return Err("unexpected size".into());}
    let ns:BTreeSet<_>=train.iter().map(|r|r.n).collect();
    let factors:BTreeSet<_>=train.iter().flat_map(|r|[u32::from(r.p),r.q]).collect();
    if val.iter().any(|r|ns.contains(&r.n)||factors.contains(&u32::from(r.p))||factors.contains(&r.q)){return Err("train/validation leakage".into());}
    let labels:Vec<_>=train.iter().map(|r|r.p).collect();
    println!("# validation: kind config lambda train_n validation_n mse norm fit_with_preprocessing_ms inference_with_preprocessing_ms");
    let prior=fit(&train,&labels,&val,Config{e:Encoding::Binary,g:Geometry::G1,lambda:0.1,prior:true},"control")?;
    let mut kernels=Vec::new();let mut controls=Vec::new();controls.push(prior);
    for e in [Encoding::Binary,Encoding::Gray]{
        for g in [Geometry::G1,Geometry::G2,Geometry::G3]{
            for lambda in [0.01,0.1]{kernels.push(fit(&train,&labels,&val,Config{e,g,lambda,prior:false},"kernel")?);}
        }
        for lambda in [0.01,0.1]{controls.push(fit(&train,&labels,&val,Config{e,g:Geometry::Nonlocal,lambda,prior:false},"control")?);}
    }
    let selected=best(&kernels);let control=best(&controls);
    let perm=shuffled(&train);
    if perm==labels{return Err("identity shuffle".into());}
    let changed=perm.iter().zip(&labels).filter(|(a,b)|a!=b).count();
    println!("shuffle_changed\t{changed}");
    let shuffle=fit(&train,&perm,&val,selected.cfg,"shuffle")?;
    // Selection is entirely finished before filesystem freeze.
    fs::create_dir(out)?;
    let mut meta=String::from("id\tconfig\tlambda\tprior\tvalidation_mse\n");
    save(out,&mut meta,"kernel",selected)?;
    save(out,&mut meta,"control",control)?;
    save(out,&mut meta,"prior",&controls[0])?;
    save(out,&mut meta,"shuffle",&shuffle)?;
    for pair in kernels.chunks_exact(2){let f=best(pair);save(out,&mut meta,&f.cfg.name(),f)?;}
    let mut f=fs::OpenOptions::new().write(true).create_new(true).open(out.join("selection.tsv"))?;
    f.write_all(meta.as_bytes())?;f.sync_all()?;
    println!("completed_fits\t18");
    Ok(())
}
#[cfg(test)]mod tests{
    use super::*;
    #[test]fn conditional_shuffle(){
        let rows:Vec<_>=(0..24).map(|i|Row{n:i,p:(101+i) as u16,q:0,l:if i<12{24}else{28},y:i%2}).collect();
        let a=shuffled(&rows);assert_eq!(a,shuffled(&rows));
        for l in [24,28]{for y in 0..2{
            let mut orig:Vec<_>=rows.iter().filter(|r|r.l==l&&r.y==y).map(|r|r.p).collect();
            let mut perm:Vec<_>=rows.iter().zip(&a).filter(|(r,_)|r.l==l&&r.y==y).map(|(_,p)|*p).collect();
            orig.sort();perm.sort();assert_eq!(orig,perm);
        }}
    }
}
