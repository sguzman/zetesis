use std::{fs,path::Path,collections::{BTreeMap,BTreeSet},time::Instant};
use zet0071_campaign_a::{baseline::{features,Family},kernels::{Kernel,kernel_features,combined},model::{Model,LAMBDAS,metrics}};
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
    if args.len()!=3{return Err("usage: validate_kernels GENERATED_PRIMARY_DIR NEW_FREEZE_DIR".into());}
    let root=Path::new(&args[1]);let out=Path::new(&args[2]);
    if out.exists(){return Err("freeze directory exists; refusing overwrite".into());}
    let tr=load(root,"train",2048)?;let va=load(root,"validation",1024)?;
    let keys:BTreeSet<_>=tr.iter().map(|r|r.0).collect();
    if va.iter().any(|r|keys.contains(&r.0)){return Err("overlap".into());}
    let ty:Vec<_>=tr.iter().map(|r|r.1).collect();let vy:Vec<_>=va.iter().map(|r|r.1).collect();
    let mut best:Option<(f64,usize,&str,Kernel,f64,Model)>=None;
    println!("family\tlambda\tlog_loss\taccuracy\tbrier\tfit_ms\tfeature_ms\tinfer_ms");
    for (name,k,eligible) in [
        ("K1",Kernel::Binary,false),("K2",Kernel::Decimal,false),("K3",Kernel::Filters,false),
        ("B1+K3",Kernel::Filters,true),("B1+K1",Kernel::Binary,true),
        ("B1+K2",Kernel::Decimal,true),("B1+ALL",Kernel::All,true)
    ]{
        let t=Instant::now();
        let extract=|n|if eligible{combined(n,k)}else{kernel_features(n,k)};
        let tx:Vec<_>=tr.iter().map(|r|extract(r.0)).collect();let vx:Vec<_>=va.iter().map(|r|extract(r.0)).collect();
        let fm=t.elapsed().as_secs_f64()*1000.0;
        let mut local=f64::INFINITY;
        for lambda in LAMBDAS {
            let t=Instant::now();let m=Model::fit(&tx,&ty,lambda);let fit=t.elapsed().as_secs_f64()*1000.0;
            let t=Instant::now();let p:Vec<_>=vx.iter().map(|x|m.predict(x)).collect();let infer=t.elapsed().as_secs_f64()*1000.0;
            let (l,a,b)=metrics(&p,&vy);println!("{name}\t{lambda}\t{l:.9}\t{a:.9}\t{b:.9}\t{fit:.3}\t{fm:.3}\t{infer:.3}");
            local=local.min(l);
            if eligible && best.as_ref().map_or(true,|v|l<v.0 || (l==v.0 && m.width()<v.1)){
                best=Some((l,m.width(),name,k,lambda,m));
            }
        }
        println!("# best {name}: {local:.9}");
    }
    let (loss,width,name,k,lambda,m)=best.ok_or("no eligible model")?;
    let tx:Vec<_>=tr.iter().map(|r|combined(r.0,k)).collect();
    let vx:Vec<_>=va.iter().map(|r|combined(r.0,k)).collect();
    let mut sy=ty.clone();shuffle(&mut sy);
    let shuffled=Model::fit(&tx,&sy,lambda);
    let (sl,sa,sb)=metrics(&vx.iter().map(|x|shuffled.predict(x)).collect::<Vec<_>>(),&vy);
    println!("# shuffle {name} lambda={lambda} loss={sl:.9} accuracy={sa:.9} brier={sb:.9}");
    let bx:Vec<_>=tr.iter().map(|r|features(r.0,Family::Magnitude)).collect();
    let raw:Vec<_>=tr.iter().map(|r|features(r.0,Family::Positional)).collect();
    let baseline=Model::fit(&bx,&ty,0.01);let positional=Model::fit(&raw,&ty,0.1);
    let bval:Vec<_>=va.iter().map(|r|baseline.predict(&features(r.0,Family::Magnitude))).collect();
    let rval:Vec<_>=va.iter().map(|r|positional.predict(&features(r.0,Family::Positional))).collect();
    let bl=metrics(&bval,&vy).0;let rl=metrics(&rval,&vy).0;
    if (bl-1.386131737).abs()>1e-8||(rl-1.390393900).abs()>1e-8{return Err("baseline mismatch; verify dataset and toolchain".into());}
    fs::create_dir(out)?;
    for (file,model) in [("kernel.model",&m),("baseline.model",&baseline),("positional.model",&positional),("shuffled.model",&shuffled)] {
        let encoded=model.encode();let decoded=Model::decode(&encoded)?;
        if decoded.encode()!=encoded{return Err("serialization mismatch".into());}
        fs::write(out.join(file),encoded)?;
    }
    fs::write(out.join("selection.tsv"),format!("family\tlambda\twidth\tvalidation_loss\n{name}\t{lambda}\t{width}\t{loss:.17}\nB0\t0.01\t2\t{bl:.17}\nB2\t0.1\t18\t{rl:.17}\nshuffle\t{lambda}\t{width}\t{sl:.17}\n"))?;
    println!("# selected {name} lambda={lambda} width={width} validation_loss={loss:.9}");
    println!("# frozen models written; no holdout accessed");
    Ok(())
}
