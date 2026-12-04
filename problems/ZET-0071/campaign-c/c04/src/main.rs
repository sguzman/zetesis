use std::{fs,io::{BufWriter,Write}};
use zet0071_c03::{domain,encode,masks,observe,Pair};
fn label(p:Pair,j:u32)->bool{p.p&(1<<j)!=0}
// Bitwise AND and XOR uniquely specify a coordinatewise sum of two bit vectors.
fn midpoint(a:u32,b:u32)->(u32,u32){(a&b,a^b)}
#[derive(Debug,PartialEq,Eq)]
enum ResultKind { Constant, Collision(usize,usize), Rectangle(usize,usize,usize,usize), NotFound }
fn classify(x:&[u32],y:&[bool],checks:&mut usize)->ResultKind{
    let pos:Vec<_>=(0..x.len()).filter(|&i|y[i]).collect();
    let neg:Vec<_>=(0..x.len()).filter(|&i|!y[i]).collect();
    if pos.is_empty()||neg.is_empty(){return ResultKind::Constant;}
    for &i in &pos {for &j in &neg{if x[i]==x[j]{return ResultKind::Collision(i,j);}}}
    // Exhaustive unordered pairs with replacement within each class. Only
    // comparisons of positive and negative pair sums count toward this cap.
    for (a,&i) in pos.iter().enumerate(){for &j in &pos[a..]{
        for (b,&k) in neg.iter().enumerate(){for &l in &neg[b..]{
            *checks=checks.checked_add(1).unwrap();assert!(*checks<=100000,"witness cap");
            if midpoint(x[i],x[j])==midpoint(x[k],x[l]){return ResultKind::Rectangle(i,j,k,l);}
        }}
    }}
    ResultKind::NotFound
}
fn main()->Result<(),Box<dyn std::error::Error>>{
    fs::create_dir("generated")?;
    let mut tab=BufWriter::new(fs::File::create("generated/results.tsv")?);
    let mut wit=BufWriter::new(fs::File::create("generated/witnesses.tsv")?);
    writeln!(tab,"encoding\tmask\taliases\ttarget\tstatus\tchecks")?;
    writeln!(wit,"encoding\tmask\ttarget\tstatus\tp1\tq1\tn1\tp2\tq2\tn2\tp3\tq3\tn3\tp4\tq4\tn4")?;
    let rows=domain(6);assert_eq!(rows.len(),14);
    let ms=masks(6);let full=(1<<12)-1;let mut checks=0usize;let mut n=0;let mut counts=[0usize;4];
    for gray in [false,true]{
        let e=if gray{"gray"}else{"binary"};
        for mask in std::iter::once(full).chain(ms.keys().copied().filter(|&m|m!=full&&m!=0)){
            let x:Vec<_>=rows.iter().map(|r|observe(encode(r.n,gray),mask)).collect();
            for j in 0..6{
                let before=checks;let y:Vec<_>=rows.iter().map(|&r|label(r,j)).collect();
                let result=classify(&x,&y,&mut checks);
                let (status,idx)=match result{
                    ResultKind::Constant=>{counts[0]+=1;("constant",None)},
                    ResultKind::Collision(i,k)=>{counts[1]+=1;("collision",Some([i,i,k,k]))},
                    ResultKind::Rectangle(i,j,k,l)=>{counts[2]+=1;("rectangle",Some([i,j,k,l]))},
                    ResultKind::NotFound=>{counts[3]+=1;("no_rectangle",None)}
                };
                writeln!(tab,"{e}\t{mask:06x}\t{}\tbit{j}\t{status}\t{}",ms[&mask].join(","),checks-before)?;
                if let Some(ids)=idx{
                    write!(wit,"{e}\t{mask:06x}\tbit{j}\t{status}")?;
                    for i in ids {let r=rows[i];write!(wit,"\t{}\t{}\t{}",r.p,r.q,r.n)?;}writeln!(wit)?;
                    if mask==full{println!("FULL_WITNESS\t{e}\tbit{j}\t{status}\t{}",ids.iter().map(|&i|format!("{}*{}={}",rows[i].p,rows[i].q,rows[i].n)).collect::<Vec<_>>().join("\t"));}
                }
                if mask==full{println!("FULL\t{e}\tbit{j}\t{status}\t{}",checks-before);}
                n+=1;
            }
        }
    }
    tab.flush()?;wit.flush()?;
    // A finite nonlinear lookup stores all N->p pairs with fixed-width keys and values.
    println!("LOOKUP\t{}\t{}\t{}",rows.len(),12+6,rows.len()*18);
    println!("COMPLETED\t{n}\t{checks}\t{}\t{}\t{}\t{}",counts[0],counts[1],counts[2],counts[3]);Ok(())
}
#[cfg(test)] mod tests {
    use super::*;
    #[test]fn xor(){let mut c=0;assert!(matches!(classify(&[0,1,2,3],&[false,true,true,false],&mut c),ResultKind::Rectangle(..)));}
    #[test]fn collision(){let mut c=0;assert_eq!(classify(&[7,7],&[true,false],&mut c),ResultKind::Collision(0,1));assert_eq!(c,0);}
    #[test]fn separable(){let mut c=0;assert_eq!(classify(&[0,1,2,3],&[false,false,true,true],&mut c),ResultKind::NotFound);}
    #[test]fn constant(){let mut c=0;assert_eq!(classify(&[0,1],&[true,true],&mut c),ResultKind::Constant);}
    #[test]fn sum_key(){for a in 0..16{for b in 0..16{for c in 0..16{for d in 0..16{
        assert_eq!(midpoint(a,b)==midpoint(c,d),(0..4).all(|j|((a>>j)&1)+((b>>j)&1)==((c>>j)&1)+((d>>j)&1)));
    }}}}}
}
