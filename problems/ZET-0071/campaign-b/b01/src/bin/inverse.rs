//! Training-only, bounded synthetic inverse-fit diagnostic. Not a factoring solver.
use std::{fs,io::{BufWriter,Write},path::Path};
use zet0071_campaign_b::{data::{read,cases},design,target,Encoding,Geometry,ridge::{fit,predict,Tap}};
type E=Box<dyn std::error::Error>;
#[derive(Clone,Copy,Debug)]
struct Score{mse:f64,prior:f64,held:f64,held_prior:f64,k:Tap,c:f64}
fn mean(v:&[f64])->f64{v.iter().sum::<f64>()/v.len() as f64}
fn norm(k:&Tap)->f64{k.iter().map(|x|x*x).sum::<f64>().sqrt()}
fn sq(x:f64)->f64{x*x}
fn diagnostic(x:&[Tap;16],t:&[f64;16])->Result<Score,String>{
    let(k,c)=fit(x,t,0.1)?;
    let m=mean(t);
    let mse=(0..16).map(|j|sq(predict(&x[j],&k,c)-t[j])).sum::<f64>()/16.;
    let prior=t.iter().map(|&v|sq(v-m)).sum::<f64>()/16.;
    let mut held=0.;let mut held_prior=0.;
    for fold in 0..4{
        let a=4*fold;let b=a+4;
        let tr:Vec<_>=(0..16).filter(|&j|j<a||j>=b).collect();
        let xx:Vec<_>=tr.iter().map(|&j|x[j]).collect();
        let yy:Vec<_>=tr.iter().map(|&j|t[j]).collect();
        let(w,intercept)=fit(&xx,&yy,0.1)?;
        let baseline=mean(&yy);
        for j in a..b{
            held+=sq(predict(&x[j],&w,intercept)-t[j])/16.;
            held_prior+=sq(baseline-t[j])/16.;
        }
    }
    if [mse,prior,held,held_prior,c,norm(&k)].iter().any(|v|!v.is_finite()){return Err("nonfinite score".into());}
    Ok(Score{mse,prior,held,held_prior,k,c})
}
fn quant(v:&[f64],p:usize)->f64{
    let mut x=v.to_vec();x.sort_by(f64::total_cmp);x[(x.len()-1)*p/100]
}
fn report_dist(name:&str,kind:&str,metric:&str,v:&[f64]){
    println!("dist\t{name}\t{kind}\t{metric}\t{}\t{:.9}\t{:.9}\t{:.9}\t{:.9}",v.len(),mean(v),quant(v,5),quant(v,50),quant(v,95));
}
fn alignment(ks:&[Tap])->(usize,Vec<f64>){
    let mut zero=0;let mut v=Vec::new();
    for i in 0..ks.len(){let ni=norm(&ks[i]);if ni<=1e-12{zero+=1;continue;}
        for j in i+1..ks.len(){let nj=norm(&ks[j]);if nj<=1e-12{continue;}
            v.push((ks[i].iter().zip(ks[j]).map(|(a,b)|a*b).sum::<f64>()/(ni*nj)).clamp(-1.,1.));
        }
    }(zero,v)
}
fn summary(name:&str,kind:&str,s:&[Score]){
    for (metric,v) in [
        ("full_mse",s.iter().map(|s|s.mse).collect::<Vec<_>>()),
        ("prior_mse",s.iter().map(|s|s.prior).collect()),
        ("full_gain",s.iter().map(|s|s.prior-s.mse).collect()),
        ("held_mse",s.iter().map(|s|s.held).collect()),
        ("held_prior_mse",s.iter().map(|s|s.held_prior).collect()),
        ("held_gain",s.iter().map(|s|s.held_prior-s.held).collect()),
        ("norm",s.iter().map(|s|norm(&s.k)).collect()),
    ]{report_dist(name,kind,metric,&v);}
    let normalized:Vec<_>=s.iter().filter(|s|s.prior>0.).map(|s|(s.prior-s.mse)/s.prior).collect();
    if !normalized.is_empty(){report_dist(name,kind,"normalized_full_gain",&normalized);}
    println!("normalized_undefined\t{name}\t{kind}\t{}",s.len()-normalized.len());
    for j in 0..8{
        let v:Vec<_>=s.iter().map(|s|s.k[j]).collect();let m=mean(&v);
        let var=v.iter().map(|&x|sq(x-m)).sum::<f64>()/v.len() as f64;
        println!("tap\t{name}\t{kind}\t{j}\t{m:.9}\t{var:.9}\t{}\t{}\t{}",v.iter().filter(|&&x|x>1e-12).count(),v.iter().filter(|&&x|x< -1e-12).count(),v.iter().filter(|&&x|x.abs()<=1e-12).count());
    }
    let ks:Vec<_>=s.iter().map(|s|s.k).collect();
    let(z,cos)=alignment(&ks);println!("alignment_zero\t{name}\t{kind}\t{z}");
    if !cos.is_empty(){report_dist(name,kind,"cosine",&cos);}
}
fn main()->Result<(),E>{
    let a:Vec<_>=std::env::args().collect();if a.len()!=3{return Err("usage: inverse TRAIN_DATA NEW_OUTPUT_DIR".into());}
    let out=Path::new(&a[2]);if out.exists(){return Err("output exists".into());}
    // No validation or test reads in this executable.
    let train=read(Path::new(&a[1]),"train")?;
    let cases=cases(&train)?;
    fs::create_dir(out)?;
    let mut w=BufWriter::new(fs::File::create(out.join("coefficients.tsv"))?);
    writeln!(w,"layout\tcase\tn\tl\ty\ttarget_kind\ttarget\tfull_mse\tprior_mse\theld_mse\theld_prior_mse\tintercept\tk0\tk1\tk2\tk3\tk4\tk5\tk6\tk7")?;
    let mut fits=0;
    for (en,e) in [("binary",Encoding::Binary),("gray",Encoding::Gray)]{
        for (gn,g) in [("1d",Geometry::G1),("2d",Geometry::G2),("3d",Geometry::G3)]{
            let name=format!("{en}-{gn}");let mut true_s=Vec::new();let mut null_s=Vec::new();
            let mut diffs=[Vec::new(),Vec::new(),Vec::new(),Vec::new()];
            for (i,(r,decoys)) in cases.iter().enumerate(){
                let x=design(r.n,e,g);let mut local=Vec::new();
                for (j,p) in std::iter::once(r.p).chain(decoys.iter().copied()).enumerate(){
                    let s=diagnostic(&x,&target(p))?;fits+=5;
                    let kind=if j==0{"true"}else{"decoy"};
                    write!(w,"{name}\t{i}\t{}\t{}\t{}\t{kind}\t{p}\t{:.17e}\t{:.17e}\t{:.17e}\t{:.17e}\t{:.17e}",r.n,r.l,r.y,s.mse,s.prior,s.held,s.held_prior,s.c)?;
                    for k in s.k{write!(w,"\t{k:.17e}")?;}writeln!(w)?;
                    if j==0{true_s.push(s);}else{local.push(s);null_s.push(s);}
                }
                let t=true_s.last().unwrap();
                diffs[0].push(mean(&local.iter().map(|s|s.mse).collect::<Vec<_>>())-t.mse);
                diffs[1].push(mean(&local.iter().map(|s|s.held).collect::<Vec<_>>())-t.held);
                diffs[2].push((t.prior-t.mse)-mean(&local.iter().map(|s|s.prior-s.mse).collect::<Vec<_>>()));
                diffs[3].push((t.held_prior-t.held)-mean(&local.iter().map(|s|s.held_prior-s.held).collect::<Vec<_>>()));
            }
            summary(&name,"true",&true_s);summary(&name,"decoy",&null_s);
            for (j,label) in ["full_mse_advantage","held_mse_advantage","full_gain_advantage","held_gain_advantage"].iter().enumerate(){
                report_dist(&name,"paired",label,&diffs[j]);
                println!("paired_wins\t{name}\t{label}\t{}",diffs[j].iter().filter(|&&d|d>0.).count());
            }
        }
    }
    w.flush()?;w.get_ref().sync_all()?;
    if fits!=17280{return Err("fit count".into());}
    println!("completed_fits\t{fits}");Ok(())
}
#[cfg(test)]mod tests{
    use super::*;
    #[test]fn constant_target(){
        let s=diagnostic(&[[1.;8];16],&[1.;16]).unwrap();
        assert_eq!(s.mse,0.);assert_eq!(s.held,0.);assert_eq!(s.k,[0.;8]);
    }
    #[test]fn held_block_no_leakage(){
        let x=[[0.;8];16];let mut t=[-1.;16];t[..4].fill(1.);
        let s=diagnostic(&x,&t).unwrap();
        assert!((s.mse-0.75).abs()<1e-12);
        assert!((s.held-4./3.).abs()<1e-12);
        assert!((s.held-s.held_prior).abs()<1e-12);
    }
    #[test]fn cosine_fixture(){
        let mut a=[0.;8];a[0]=1.;let b=a.map(|v|-v);
        let(z,v)=alignment(&[a,b,[0.;8]]);assert_eq!(z,1);assert_eq!(v,vec![-1.]);
    }
}
