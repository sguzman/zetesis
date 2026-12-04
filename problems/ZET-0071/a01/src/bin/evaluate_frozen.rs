//! A04 prediction-only evaluation. No fitting or model selection.
use std::{collections::{BTreeMap,BTreeSet},fs,path::Path,io::Write};
use zet0071_campaign_a::{baseline::{features,Family},kernels::{combined,Kernel},model::{Model,metrics}};
type E=Box<dyn std::error::Error>;
#[derive(Clone)]
struct Row{n:u64,p:u64,q:u64,l:u32,y:usize}
fn read_rows(root:&Path,split:&str,count:usize)->Result<Vec<Row>,E>{
    let input=fs::read_to_string(root.join(format!("{split}-inputs.tsv")))?;
    let labels=fs::read_to_string(root.join(format!("{split}-labels.tsv")))?;
    let mut il=input.lines();let mut ll=labels.lines();
    if il.next()!=Some("n")||ll.next()!=Some("n\tp\tq\tl\ty\tstratum"){return Err("header".into());}
    let mut map=BTreeMap::new();
    for line in ll {
        let c:Vec<_>=line.split('\t').collect();if c.len()!=6{return Err("row width".into());}
        let r=Row{n:c[0].parse()?,p:c[1].parse()?,q:c[2].parse()?,l:c[3].parse()?,y:c[4].parse()?};
        if ![24,28,32].contains(&r.l)||r.y>=4||r.p<2||r.p>=r.q||r.p.checked_mul(r.q)!=Some(r.n)
            ||64-r.n.leading_zeros()!=r.l||64-r.p.leading_zeros()!=r.l/2-r.y as u32 {
            return Err("invalid factor metadata".into());
        }
        if map.insert(r.n,r).is_some(){return Err("duplicate label".into());}
    }
    let mut rows=Vec::new();
    for line in il{let n:u64=line.parse()?;rows.push(map.remove(&n).ok_or("missing/duplicate input")?);}
    if rows.len()!=count||!map.is_empty(){return Err("count mismatch".into());}
    Ok(rows)
}
fn factor_set(rows:&[Row])->BTreeSet<u64>{rows.iter().flat_map(|r|[r.p,r.q]).collect()}
struct Rng(u64);
impl Rng{
    fn index(&mut self,n:usize)->usize{
        let n=n as u64;let threshold=n.wrapping_neg()%n;
        loop{
            self.0=self.0.wrapping_add(0x9e3779b97f4a7c15);
            let mut x=self.0;
            x=(x^(x>>30)).wrapping_mul(0xbf58476d1ce4e5b9);
            x=(x^(x>>27)).wrapping_mul(0x94d049bb133111eb);x^=x>>31;
            if x>=threshold{return (x%n) as usize;}
        }
    }
}
fn interval(rows:&[Row],delta:&[f64],by_q:bool,seed:u64)->(usize,f64,f64){
    assert_eq!(rows.len(),delta.len());
    let mut groups:BTreeMap<u64,(f64,usize)>=BTreeMap::new();
    for (r,&d) in rows.iter().zip(delta){
        let g=groups.entry(if by_q{r.q}else{r.p}).or_default();g.0+=d;g.1+=1;
    }
    let g:Vec<_>=groups.into_values().collect();let mut rng=Rng(seed);
    let mut samples=Vec::with_capacity(2000);
    for _ in 0..2000{
        let(mut sum,mut count)=(0.0,0);
        for _ in 0..g.len(){let (s,c)=g[rng.index(g.len())];sum+=s;count+=c;}
        samples.push(sum/count as f64);
    }
    samples.sort_by(f64::total_cmp);
    (g.len(),samples[49],samples[1949])
}
fn describe(out:&mut String,group:&str,name:&str,ps:&[[f64;4]],ys:&[usize]){
    let(l,a,b)=metrics(ps,ys);
    out.push_str(&format!("metric\t{group}\t{name}\t{}\t{l:.9}\t{a:.9}\t{b:.9}\n",ys.len()));
    let mut confusion=[[0usize;4];4];
    let mut bins=[(0usize,0.0,0usize);10];
    for (p,&y) in ps.iter().zip(ys){
        let mut k=0;for j in 1..4{if p[j]>p[k]{k=j;}}
        confusion[y][k]+=1;let i=((p[k]*10.0) as usize).min(9);
        bins[i].0+=1;bins[i].1+=p[k];bins[i].2+=usize::from(k==y);
    }
    for (y,c) in confusion.iter().enumerate(){out.push_str(&format!("confusion\t{group}\t{name}\t{y}\t{}\t{}\t{}\t{}\n",c[0],c[1],c[2],c[3]));}
    let mut ece=0.0;
    for (i,(n,s,c)) in bins.into_iter().enumerate(){if n>0{
        let conf=s/n as f64;let acc=c as f64/n as f64;ece+=n as f64/ys.len() as f64*(conf-acc).abs();
        out.push_str(&format!("calibration\t{group}\t{name}\t{i}\t{n}\t{conf:.9}\t{acc:.9}\n"));
    }}
    out.push_str(&format!("ece\t{group}\t{name}\t{ece:.9}\n"));
}
fn main()->Result<(),E>{
    let args:Vec<_>=std::env::args().collect();
    if args.len()!=4{return Err("usage: evaluate_frozen DATA_DIR FREEZE_DIR NEW_REPORT_PATH".into());}
    let root=Path::new(&args[1]);let frozen=Path::new(&args[2]);let path=Path::new(&args[3]);
    if path.exists(){return Err("report exists; refusing overwrite".into());}
    let train=read_rows(root,"train",2048)?;let val=read_rows(root,"validation",1024)?;
    let test=read_rows(root,"test",1536)?;
    let a=factor_set(&train);let b=factor_set(&val);let c=factor_set(&test);
    if !a.is_disjoint(&b)||!a.is_disjoint(&c)||!b.is_disjoint(&c){return Err("factor leakage".into());}
    let load=|name:&str,width:usize|->Result<Model,E>{
        let m=Model::decode(&fs::read_to_string(frozen.join(name))?)?;
        if m.width()!=width{return Err("model dimension mismatch".into());}Ok(m)
    };
    let baseline=load("baseline.model",2)?;let kernel=load("kernel.model",218)?;
    let positional=load("positional.model",18)?;let shuffled=load("shuffled.model",218)?;
    let mut report=String::from("# frozen A04; metric: n/log_loss/accuracy/brier; confusion: true class then predicted counts\n");
    report.push_str("# factor-disjoint train/validation/test verified\n");
    for (group,unseen,count) in [("matched",false,1024),("unseen32",true,512)]{
        let rows:Vec<_>=test.iter().filter(|r|(r.l==32)==unseen).cloned().collect();
        if rows.len()!=count{return Err("size group count".into());}
        let ys:Vec<_>=rows.iter().map(|r|r.y).collect();
        // Prediction only receives N-derived features.
        let bp:Vec<_>=rows.iter().map(|r|baseline.predict(&features(r.n,Family::Magnitude))).collect();
        let kp:Vec<_>=rows.iter().map(|r|kernel.predict(&combined(r.n,Kernel::All))).collect();
        let rp:Vec<_>=rows.iter().map(|r|positional.predict(&features(r.n,Family::Positional))).collect();
        let sp:Vec<_>=rows.iter().map(|r|shuffled.predict(&combined(r.n,Kernel::All))).collect();
        let uniform=vec![[0.25;4];count];
        for (name,ps) in [("B0",&bp),("B1+ALL",&kp),("B2",&rp),("shuffle",&sp),("uniform",&uniform)]{
            describe(&mut report,group,name,ps,&ys);
        }
        let delta:Vec<_>=ys.iter().enumerate().map(|(i,&y)|kp[i][y].ln()-bp[i][y].ln()).collect();
        let mean=delta.iter().sum::<f64>()/count as f64;
        let(pn,pl,ph)=interval(&rows,&delta,false,0x5a45543030373104);
        let(qn,ql,qh)=interval(&rows,&delta,true,0x5a45543030373105);
        report.push_str(&format!("delta\t{group}\t{mean:.9}\tp\t{pn}\t{pl:.9}\t{ph:.9}\n"));
        report.push_str(&format!("delta\t{group}\t{mean:.9}\tq\t{qn}\t{ql:.9}\t{qh:.9}\n"));
        report.push_str(&format!("prediction_gate\t{group}\t{}\n",mean>=0.02&&pl>0.0));
        // Exact feature collisions only: f64-bit equality, no tolerance or mining.
        let mut map:BTreeMap<Vec<u64>,u8>=BTreeMap::new();
        for r in &rows{
            let key=combined(r.n,Kernel::All).into_iter().map(f64::to_bits).collect();
            *map.entry(key).or_default()|=1u8<<r.y;
        }
        report.push_str(&format!("mixed_label_exact_collisions\t{group}\t{}\n",map.values().filter(|v|v.count_ones()>1).count()));
    }
    let mut file=fs::OpenOptions::new().write(true).create_new(true).open(path)?;
    file.write_all(report.as_bytes())?;file.sync_all()?;print!("{report}");
    Ok(())
}
#[cfg(test)]
mod tests{
    use super::*;
    #[test]fn constant_cluster_interval(){
        let rows=vec![Row{n:15,p:3,q:5,l:4,y:0},Row{n:21,p:3,q:7,l:5,y:0},Row{n:35,p:5,q:7,l:6,y:1}];
        assert_eq!(interval(&rows,&[0.125;3],false,7),(2,0.125,0.125));
        assert_eq!(interval(&rows,&[0.125;3],true,7),(2,0.125,0.125));
    }
}
