//! B04/B05 frozen prediction only; no fit or model selection.
use std::{collections::{BTreeMap,BTreeSet},fs,io::{BufWriter,Write},path::Path,time::Instant};
use zet0071_campaign_b::{data::{read,Row},shared::Shared,target};
type E=Box<dyn std::error::Error>;
const IDS:[&str;10]=["kernel","control","prior","shuffle","binary-1d","binary-2d","binary-3d","gray-1d","gray-2d","gray-3d"];
fn mean(v:&[f64])->f64{v.iter().sum::<f64>()/v.len() as f64}
fn mix(mut z:u64)->u64{z=(z^(z>>30)).wrapping_mul(0xbf58476d1ce4e5b9);z=(z^(z>>27)).wrapping_mul(0x94d049bb133111eb);z^(z>>31)}
fn draw(state:&mut u64,n:usize)->usize{
    let n=n as u64;let threshold=n.wrapping_neg()%n;
    loop{*state=state.wrapping_add(0x9e3779b97f4a7c15);let v=mix(*state);if v>=threshold{return (v%n) as usize;}}
}
fn cluster(rows:&[Row],d:&[f64],by_p:bool,mut seed:u64)->Result<(usize,f64,f64),String>{
    if rows.is_empty()||rows.len()!=d.len()||d.iter().any(|v|!v.is_finite()){return Err("bootstrap input".into());}
    let mut groups:BTreeMap<u32,(f64,usize)>=BTreeMap::new();
    for (r,&v) in rows.iter().zip(d){let a=groups.entry(if by_p{u32::from(r.p)}else{r.q}).or_default();a.0+=v;a.1+=1;}
    let groups:Vec<_>=groups.into_values().collect();let k=groups.len();
    if k<2{return Err("insufficient clusters".into());}
    let mut values=Vec::with_capacity(2000);
    for _ in 0..2000{let mut s=0.;let mut n=0;for _ in 0..k{let (v,c)=groups[draw(&mut seed,k)];s+=v;n+=c;}values.push(s/n as f64);}
    values.sort_by(f64::total_cmp);Ok((k,values[49],values[1949]))
}
fn gate(relative:f64,lo:f64,control:f64)->bool{control>0.&&relative>=0.05&&lo>0.}
fn disjoint(a:&[Row],b:&[Row])->bool{
    let n:BTreeSet<_>=a.iter().map(|r|r.n).collect();
    let f:BTreeSet<_>=a.iter().flat_map(|r|[u32::from(r.p),r.q]).collect();
    b.iter().all(|r|!n.contains(&r.n)&&!f.contains(&u32::from(r.p))&&!f.contains(&r.q))
}
fn evaluate(group:&str,rows:&[Row],models:&[Shared],w:&mut impl Write)->Result<(),E>{
    let mut all=Vec::new();
    for (id,m) in IDS.iter().zip(models){
        let start=Instant::now();
        let preds:Vec<_>=rows.iter().map(|r|m.predict(r.n)).collect();
        let ms=start.elapsed().as_secs_f64()*1000.;
        let mut bit=[0.;16];let mut correct=0usize;let mut interior=0.;let mut interior_n=0usize;let mut losses=Vec::new();
        for (r,pred) in rows.iter().zip(&preds){
            let t=target(r.p);let hi=(15-r.p.leading_zeros()) as usize;
            let mut s=0.;
            for j in 0..16{
                if !pred[j].is_finite(){return Err("nonfinite prediction".into());}
                let err=(pred[j]-t[j]).powi(2);s+=err;bit[j]+=err;
                if (if pred[j]>0.{1.}else{-1.})==t[j]{correct+=1;}
                if j>0&&j<hi{interior+=err;interior_n+=1;}
            }
            losses.push(s/16.);
            write!(w,"{group}\t{id}\t{}\t{:.17e}",r.n,s/16.)?;
            for v in pred{write!(w,"\t{v:.17e}")?;}writeln!(w)?;
        }
        let mse=mean(&losses);
        println!("metric\t{group}\t{id}\t{}\t{mse:.12}\t{:.12}\t{:.12}\t{interior_n}\t{ms:.6}",rows.len(),correct as f64/(16*rows.len()) as f64,interior/interior_n as f64);
        for (j,v) in bit.iter().enumerate(){println!("bit\t{group}\t{id}\t{j}\t{:.12}",v/rows.len() as f64);}
        all.push(losses);
    }
    let d:Vec<_>=all[1].iter().zip(&all[0]).map(|(c,k)|c-k).collect();
    let control=mean(&all[1]);let delta=mean(&d);
    let relative=if control>0.{delta/control}else{0.};
    let p=cluster(rows,&d,true,0x5a45543030373114)?;
    let q=cluster(rows,&d,false,0x5a45543030373115)?;
    println!("paired\t{group}\t{}\t{delta:.12}\t{relative:.12}\t{}\t{:.12}\t{:.12}\t{}\t{:.12}\t{:.12}\t{}",rows.len(),p.0,p.1,p.2,q.0,q.1,q.2,gate(relative,p.1,control));
    Ok(())
}
fn main()->Result<(),E>{
    let a:Vec<_>=std::env::args().collect();if a.len()!=4{return Err("usage: evaluate_shared DATA FROZEN NEW_REPORT".into());}
    let out=Path::new(&a[3]);if out.exists(){return Err("report exists".into());}
    let root=Path::new(&a[1]);let frozen=Path::new(&a[2]);
    let train=read(root,"train")?;let val=read(root,"validation")?;let test=read(root,"test")?;
    if !disjoint(&train,&val)||!disjoint(&train,&test)||!disjoint(&val,&test){return Err("split leakage".into());}
    let matched:Vec<_>=test.iter().filter(|r|r.l==24||r.l==28).copied().collect();
    let unseen:Vec<_>=test.iter().filter(|r|r.l==32).copied().collect();
    if matched.len()!=1024||unseen.len()!=512{return Err("test counts".into());}
    let mut models=Vec::new();
    for id in IDS{let s=fs::read_to_string(frozen.join(format!("{id}.model")))?;let m=Shared::decode(&s)?;
        if m.encode()!=s{return Err("noncanonical model".into());}
        let norm=m.k.iter().map(|v|v*v).sum::<f64>().sqrt();
        print!("coeff\t{id}\t{norm:.12}");for v in m.k{print!("\t{v:.12}");}println!();
        models.push(m);
    }
    let mut w=BufWriter::new(fs::OpenOptions::new().write(true).create_new(true).open(out)?);
    write!(w,"group\tmodel\tn\tmse")?;for j in 0..16{write!(w,"\tbit{j}")?;}writeln!(w)?;
    println!("# metric group model n mse sign_accuracy interior_mse interior_bits inference_with_preprocessing_ms");
    println!("# paired group n delta relative p_clusters p_lo p_hi q_clusters q_lo q_hi gate");
    evaluate("matched",&matched,&models,&mut w)?;evaluate("unseen32",&unseen,&models,&mut w)?;
    w.flush()?;w.get_ref().sync_all()?;
    println!("completed_predictions\t15360");Ok(())
}
#[cfg(test)]mod tests{
    use super::*;
    #[test]fn constant_cluster(){
        let rows=[Row{n:15,p:3,q:5,l:4,y:0},Row{n:21,p:3,q:7,l:5,y:0},Row{n:35,p:5,q:7,l:6,y:0}];
        assert_eq!(cluster(&rows,&[0.25;3],true,1).unwrap(),(2,0.25,0.25));
        assert_eq!(cluster(&rows,&[0.25;3],false,1).unwrap(),(2,0.25,0.25));
    }
    #[test]fn gate_boundaries(){assert!(gate(0.05,0.001,1.));assert!(!gate(0.049,0.001,1.));assert!(!gate(0.05,0.,1.));assert!(!gate(0.05,1.,0.));}
}
