use std::{fs,io::{BufWriter,Write},time::Instant};
use zet0071_c03::domain;
const CAP:usize=5_000_000;
#[derive(Default,Debug)]
struct Cost {branches:usize,mods:usize,range_reject:usize,order_reject:usize,exact:usize,prime:usize,prime_divs:usize,peak:usize}
#[derive(Debug)]
struct Stage {k:u32,parents:usize,branches:usize,mods:usize,congruent:usize,range_reject:usize,retained:usize}
fn prime(n:u32,c:&mut Cost)->bool{
    c.prime+=1;
    if n<2{return false;}
    let mut d=2;
    while d*d<=n{c.prime_divs+=1;if n%d==0{return false;}d+=1;}true
}
fn pilot(n:u32,b:u32,budget:&mut usize)->(Vec<(u32,u32)>,Cost,Vec<Stage>){
    assert!([6,8,10].contains(&b)&&n%2==1&&n.leading_zeros()==32-2*b);
    let mut c=Cost::default();let mut stages=Vec::new();
    let mut states=vec![(1u32,1u32)];c.peak=1;
    stages.push(Stage{k:1,parents:0,branches:0,mods:0,congruent:1,range_reject:0,retained:1});
    for k in 2..=b{
        let mut next=Vec::new();let mut s=Stage{k,parents:states.len(),branches:0,mods:0,congruent:0,range_reject:0,retained:0};
        let bit=1<<(k-1);let mask=(1<<k)-1;
        for &(a,z) in &states{for da in [0,bit]{for dz in [0,bit]{
            *budget=budget.checked_add(1).unwrap();assert!(*budget<=CAP);
            s.branches+=1;s.mods+=1;
            let (x,y)=(a+da,z+dz);
            if (x*y)&mask!=n&mask{continue;}
            s.congruent+=1;
            // Every shorter odd prefix admits a b-bit completion.
            if k==b&&(x<1<<(b-1)||y<1<<(b-1)){s.range_reject+=1;continue;}
            next.push((x,y));
        }}}
        s.retained=next.len();
        c.branches+=s.branches;c.mods+=s.mods;c.range_reject+=s.range_reject;
        c.peak=c.peak.max(next.len());states=next;stages.push(s);
    }
    let mut answers=Vec::new();
    for (a,z) in states{
        if a>=z{c.order_reject+=1;continue;}
        c.exact+=1;
        if a*z==n&&prime(a,&mut c)&&prime(z,&mut c){answers.push((a,z));}
    }
    answers.sort_unstable();(answers,c,stages)
}
fn baseline(n:u32,b:u32)->(Vec<(u32,u32)>,Cost){
    let mut c=Cost::default();let mut ans=Vec::new();
    for a in ((1<< (b-1))+1..1<<b).step_by(2){
        if a*a>=n{break;}
        c.mods+=1;
        if n%a!=0{continue;}
        let z=n/a;
        if z>=1<<b||z<=a{continue;}
        c.exact+=1;
        if a*z==n&&prime(a,&mut c)&&prime(z,&mut c){ans.push((a,z));}
    }(ans,c)
}
fn main()->Result<(),Box<dyn std::error::Error>>{
    fs::create_dir("generated")?;
    let mut f=BufWriter::new(fs::File::create("generated/costs.tsv")?);
    let mut s=BufWriter::new(fs::File::create("generated/stages.tsv")?);
    writeln!(f,"b\tn\tp\tq\tbranches\tmod_checks\trange_reject\torder_reject\texact_checks\tprime_tests\tprime_divs\tpeak_states\tbaseline_mods\tbaseline_exact\tbaseline_prime\tbaseline_prime_divs\tpilot_ns\tbaseline_ns")?;
    writeln!(s,"b\tn\tk\tparents\tbranches\tmods\tcongruent\trange_reject\tretained\tunrestricted_fiber")?;
    let mut budget=0;let mut total=0;
    for b in [6,8,10]{
        let mut totals=[0u128;8];let mut count=0;
        for row in domain(b).into_iter().take(32){
            let n=row.n;
            let t=Instant::now();let (ans,c,stages)=pilot(n,b,&mut budget);let pt=t.elapsed().as_nanos();
            let t=Instant::now();let (base,d)=baseline(n,b);let bt=t.elapsed().as_nanos();
            assert_eq!(ans,base);assert_eq!(ans,vec![(row.p,row.q)]);
            writeln!(f,"{b}\t{n}\t{}\t{}\t{}\t{}\t{}\t{}\t{}\t{}\t{}\t{}\t{}\t{}\t{}\t{}\t{pt}\t{bt}",row.p,row.q,c.branches,c.mods,c.range_reject,c.order_reject,c.exact,c.prime,c.prime_divs,c.peak,d.mods,d.exact,d.prime,d.prime_divs)?;
            for st in stages{writeln!(s,"{b}\t{n}\t{}\t{}\t{}\t{}\t{}\t{}\t{}\t{}",st.k,st.parents,st.branches,st.mods,st.congruent,st.range_reject,st.retained,1u32<<(st.k-1))?;}
            for (i,v) in [c.branches as u128,c.mods as u128,c.exact as u128,d.mods as u128,d.exact as u128,pt,bt,c.range_reject as u128].into_iter().enumerate(){totals[i]+=v;}
            count+=1;total+=1;
        }
        println!("WIDTH\t{b}\t{count}\t{}",totals.iter().map(|v|v.to_string()).collect::<Vec<_>>().join("\t"));
    }
    assert_eq!(total,78);f.flush()?;s.flush()?;println!("COMPLETED\t{total}\t{budget}");Ok(())
}
#[cfg(test)]mod tests{
    use super::*;
    #[test]fn toy(){let mut budget=0;let (a,_,s)=pilot(43*59,6,&mut budget);assert_eq!(a,vec![(43,59)]);assert_eq!(a,baseline(43*59,6).0);for st in &s[..5]{assert_eq!(st.retained,1<<(st.k-1));}}
    #[test]fn domain_size(){assert_eq!(domain(6).len(),14);assert_eq!(domain(8).len(),148);assert_eq!(domain(10).len(),1718);}
}
