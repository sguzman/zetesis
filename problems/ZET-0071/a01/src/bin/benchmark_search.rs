//! Bounded synthetic Campaign A cost experiment only.
use std::{collections::{BTreeMap,BTreeSet},fs,path::Path,time::Instant,io::Write,hint::black_box};
use zet0071_campaign_a::{baseline::{features,Family,prime_table,trial_division},kernels::{combined,Kernel},model::Model};
type E=Box<dyn std::error::Error>;
#[derive(Clone)]
struct Row{n:u64,p:u64,q:u64,l:u32}
fn rows(root:&Path,split:&str,expected:usize)->Result<Vec<Row>,E>{
    let labels=fs::read_to_string(root.join(format!("{split}-labels.tsv")))?;
    let inputs=fs::read_to_string(root.join(format!("{split}-inputs.tsv")))?;
    let mut ll=labels.lines();let mut il=inputs.lines();
    if ll.next()!=Some("n\tp\tq\tl\ty\tstratum")||il.next()!=Some("n"){return Err("header".into());}
    let mut map=BTreeMap::new();
    for line in ll {
        let c:Vec<_>=line.split('\t').collect();if c.len()!=6{return Err("label columns".into());}
        let r=Row{n:c[0].parse()?,p:c[1].parse()?,q:c[2].parse()?,l:c[3].parse()?};
        if ![24,28,32].contains(&r.l)||r.p<2||r.p>=r.q||r.p.checked_mul(r.q)!=Some(r.n)||64-r.n.leading_zeros()!=r.l{return Err("invalid product".into());}
        if map.insert(r.n,r).is_some(){return Err("duplicate label".into());}
    }
    let mut out=Vec::new();
    for line in il{let n:u64=line.parse()?;out.push(map.remove(&n).ok_or("missing/duplicate input")?);}
    if out.len()!=expected||!map.is_empty(){return Err("row count".into());}Ok(out)
}
fn factor_set(rs:&[Row])->BTreeSet<u64>{rs.iter().flat_map(|r|[r.p,r.q]).collect()}
fn guided(n:u64,ps:&[u32],probs:[f64;4])->(Option<u64>,u64){
    let k=(64-n.leading_zeros())/2;
    let mut order=[0usize,1,2,3];
    order.sort_by(|&a,&b|probs[b].total_cmp(&probs[a]).then_with(||b.cmp(&a)));
    let mut checks=0;
    for y in order{
        let b=k-y as u32;let lo=1u64<<(b-1);let hi=1u64<<b;
        let start=ps.partition_point(|&p|(p as u64)<lo);
        let end=ps.partition_point(|&p|(p as u64)<hi);
        for &p in &ps[start..end]{
            let p=p as u64;if p*p>n{break;}
            checks+=1;if n%p==0{return (Some(p),checks);}
        }
    }
    // Complete fallback for primes below the synthetic four-bin support.
    let low=1u64<<(k-4);
    for &p in ps{
        let p=p as u64;if p>=low||p*p>n{break;}
        checks+=1;if n%p==0{return (Some(p),checks);}
    }
    (None,checks)
}
#[derive(Clone,Copy,Default)]
struct Sample{total:f64,feature:f64,infer:f64,search:f64,checks:u64}
fn run(n:u64,expected:u64,ps:&[u32],base:&Model,kernel:&Model,kind:usize)->Result<Sample,E>{
    let n=black_box(n);let start=Instant::now();
    let mut s=Sample::default();
    let probs=if kind==0{None}else{
        let t=Instant::now();let x=if kind==1{features(n,Family::Magnitude)}else{combined(n,Kernel::All)};
        s.feature=t.elapsed().as_nanos() as f64;
        let t=Instant::now();let p=if kind==1{base.predict(&x)}else{kernel.predict(&x)};
        s.infer=t.elapsed().as_nanos() as f64;Some(p)
    };
    let t=Instant::now();
    let (p,checks)=match probs{None=>trial_division(n,ps),Some(p)=>guided(n,ps,p)};
    let p=black_box(p.ok_or("factor missing")?);
    if p<=1||p>=n||n%p!=0||p!=expected{return Err("incorrect factor".into());}
    s.search=t.elapsed().as_nanos() as f64;s.checks=checks;
    s.total=start.elapsed().as_nanos() as f64;Ok(s)
}
fn mean(xs:&[f64])->f64{xs.iter().sum::<f64>()/xs.len() as f64}
fn percentile(xs:&[f64],p:usize)->f64{let mut v=xs.to_vec();v.sort_by(f64::total_cmp);v[(v.len()-1)*p/100]}
fn bench(report:&mut String,name:&str,root:&Path,frozen:&Path)->Result<(),E>{
    let load=|name:&str,width:usize|->Result<Model,E>{
        let m=Model::decode(&fs::read_to_string(frozen.join(name))?)?;
        if m.width()!=width{return Err("model width".into());}Ok(m)
    };
    let t=Instant::now();let ps=prime_table();let sieve=t.elapsed().as_nanos() as f64;
    let t=Instant::now();let base=load("baseline.model",2)?;let kernel=load("kernel.model",218)?;
    let load_ns=t.elapsed().as_nanos() as f64;
    report.push_str(&format!("setup\t{name}\tsieve_ns\t{sieve:.0}\tmodel_load_ns\t{load_ns:.0}\n"));
    let rs=rows(root,"test",1536)?;
    let train=rows(root,"train",2048)?;let val=rows(root,"validation",1024)?;
    let a=factor_set(&train);let b=factor_set(&val);let c=factor_set(&rs);
    if !a.is_disjoint(&b)||!a.is_disjoint(&c)||!b.is_disjoint(&c){return Err("factor leakage".into());}
    // Three deterministic rotations to reduce ordering bias; paired per-row averages.
    for (group,l32,count) in [("matched",false,1024),("unseen32",true,512)]{
        let subset:Vec<_>=rs.iter().filter(|r|(r.l==32)==l32).collect();
        if subset.len()!=count{return Err("group count".into());}
        let mut samples:[Vec<Sample>;3]=Default::default();
        for (i,r) in subset.iter().enumerate(){
            let mut sums=[Sample::default();3];
            for rep in 0..3 {
                for j in 0..3 {
                    let kind=(i+rep+j)%3;
                    let s=run(r.n,r.p,&ps,&base,&kernel,kind)?;
                    sums[kind].total+=s.total/3.0;sums[kind].feature+=s.feature/3.0;
                    sums[kind].infer+=s.infer/3.0;sums[kind].search+=s.search/3.0;
                    if rep>0 && sums[kind].checks!=s.checks{return Err("nonrepeatable checks".into());}
                    sums[kind].checks=s.checks;
                }
            }
            for k in 0..3{samples[k].push(sums[k]);}
        }
        let totals:Vec<Vec<f64>>=samples.iter().map(|v|v.iter().map(|s|s.total).collect()).collect();
        for (k,method) in ["trial","B0-guided","kernel-guided"].into_iter().enumerate(){
            let v=&samples[k];let t=&totals[k];
            let f=mean(&v.iter().map(|s|s.feature).collect::<Vec<_>>());
            let inf=mean(&v.iter().map(|s|s.infer).collect::<Vec<_>>());
            let search=mean(&v.iter().map(|s|s.search).collect::<Vec<_>>());
            let checks=v.iter().map(|s|s.checks).sum::<u64>();
            let diff:Vec<_>=totals[0].iter().zip(t).map(|(a,b)|a-b).collect();
            let reduction=1.0-mean(t)/mean(&totals[0]);
            report.push_str(&format!("cost\t{name}\t{group}\t{method}\t{count}\t{checks}\t{:.3}\t{:.3}\t{:.3}\t{f:.3}\t{inf:.3}\t{search:.3}\t{:.3}\t{reduction:.9}\n",mean(t),percentile(t,50),percentile(t,95),mean(&diff)));
        }
        report.push_str(&format!("cost_gate\t{name}\t{group}\t{}\n",mean(&totals[2])<=0.95*mean(&totals[0])));
    }Ok(())
}
fn audit_overlap(report:&mut String,a:&Path,b:&Path)->Result<(),E>{
    let splits=[("train",2048),("validation",1024),("test",1536)];
    for (s,n) in splits {
        let ra=rows(a,s,n)?;let fa=factor_set(&ra);let na:BTreeSet<_>=ra.iter().map(|r|r.n).collect();
        for (t,m) in splits{
            let rb=rows(b,t,m)?;let fb=factor_set(&rb);let nb:BTreeSet<_>=rb.iter().map(|r|r.n).collect();
            report.push_str(&format!("cross_overlap\t{s}\t{t}\t{}\t{}\n",fa.intersection(&fb).count(),na.intersection(&nb).count()));
        }
    }Ok(())
}
fn main()->Result<(),E>{
    let args:Vec<_>=std::env::args().collect();
    if args.len()!=6{return Err("usage: benchmark_search PRIMARY PRIMARY_FREEZE REPLICATION REPLICATION_FREEZE NEW_REPORT".into());}
    let path=Path::new(&args[5]);if path.exists(){return Err("report exists".into());}
    let mut report=String::from("# cost: realization group method rows checks mean_ns p50_ns p95_ns feature_ns infer_ns search_ns paired_mean_saved_ns fractional_reduction\n# cross_overlap: primary_split replication_split shared_factors shared_products\n");
    audit_overlap(&mut report,Path::new(&args[1]),Path::new(&args[3]))?;
    bench(&mut report,"primary",Path::new(&args[1]),Path::new(&args[2]))?;
    bench(&mut report,"replication",Path::new(&args[3]),Path::new(&args[4]))?;
    let mut f=fs::OpenOptions::new().write(true).create_new(true).open(path)?;
    f.write_all(report.as_bytes())?;f.sync_all()?;print!("{report}");Ok(())
}
#[cfg(test)]
mod tests{
    use super::*;
    #[test]fn guided_complete(){
        let ps=prime_table();
        for (p,q) in [(257u64,32771u64),(2053,4099),(65519,65521),(3,8388617)]{
            let n=p*q;
            for probs in [[0.25;4],[0.9,0.05,0.03,0.02],[0.01,0.01,0.01,0.97]]{
                assert_eq!(guided(n,&ps,probs).0,Some(p));
            }
        }
    }
}
