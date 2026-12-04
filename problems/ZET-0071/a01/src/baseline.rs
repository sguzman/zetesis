//! Campaign A baseline features: only the integer is passed to extraction.
pub const SMALL_PRIMES: [u64; 54] = [
    2,3,5,7,11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71,73,79,
    83,89,97,101,103,107,109,113,127,131,137,139,149,151,157,163,167,
    173,179,181,191,193,197,199,211,223,227,229,233,239,241,251
];
#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub enum Family { Magnitude, Arithmetic, Positional }
impl Family {
    pub fn width(self) -> usize {
        match self { Self::Magnitude=>2, Self::Arithmetic=>66, Self::Positional=>18 }
    }
}
pub fn features(n:u64, family:Family)->Vec<f64>{
    assert!(n>=2 && n<=u32::MAX as u64);
    let l=64-n.leading_zeros();
    let mut v=vec![l as f64 / 32.0, n as f64 / (1u64<<(l-1)) as f64 - 1.0];
    match family {
        Family::Magnitude=>{},
        Family::Arithmetic=>{
            for p in SMALL_PRIMES { v.push((n%p) as f64/(p-1) as f64); }
            for i in 0..8 { v.push(((n>>i)&1) as f64); }
            v.push(n.to_string().len() as f64 / 10.0);
            v.push((n%256) as f64 /255.0);
        },
        Family::Positional=>{
            // Eight equal-relative-position bins, MSB first. No padding.
            // Mean bit and first bit in each bin; empty bins are zero (not present in A).
            for j in 0..8 {
                let a=j*l/8; let b=(j+1)*l/8;
                let mut sum=0;
                for i in a..b { sum += (n>>(l-1-i))&1; }
                v.push(if b>a {sum as f64/(b-a) as f64} else {0.0});
                v.push(if b>a {((n>>(l-1-a))&1) as f64} else {0.0});
            }
        }
    }
    assert_eq!(v.len(),family.width());v
}
pub fn prime_table()->Vec<u32>{
    let max=65535usize;
    let mut composite=vec![false;max+1];
    for i in 2..=max {
        if i*i>max {break;}
        if !composite[i] {for j in (i*i..=max).step_by(i){composite[j]=true;}}
    }
    (2..=max).filter(|&i|!composite[i]).map(|i|i as u32).collect()
}
/// Ascending conventional trial division. The table must be complete and sorted.
/// Returns a nontrivial divisor (if found), and the actual number of modulo checks.
pub fn trial_division(n:u64, primes:&[u32])->(Option<u64>,u64){
    assert!(n>=2 && n<=u32::MAX as u64);
    let mut checks=0;
    for &p in primes {
        let p=p as u64;
        if p*p>n {break;}
        checks+=1;
        if n%p==0 {return (Some(p),checks);}
    }
    (None,checks)
}
#[cfg(test)]
mod tests{
    use super::*;
    #[test] fn dimensions_and_bounds(){
        for n in [0x800001,0xffffff,0x8000001,0xfffffff,0x80000001,0xffffffff] {
            for f in [Family::Magnitude,Family::Arithmetic,Family::Positional] {
                let v=features(n,f);
                assert_eq!(v.len(),f.width());
                assert!(v.iter().all(|x|x.is_finite()&&*x>=0.0&&*x<=1.0));
                assert_eq!(v,features(n,f));
            }
        }
    }
    #[test] fn known_features(){
        let v=features(15,Family::Magnitude);
        assert_eq!(v,vec![4.0/32.0,7.0/8.0]);
        let v=features(15,Family::Arithmetic);
        assert_eq!(&v[2..5],&[1.0,0.0,0.0]);
        assert_eq!(v[56],1.0);
        let v=features(255,Family::Positional);
        assert!(v[2..].iter().all(|&x|x==1.0));
    }
    #[test] fn exact_search(){
        let ps=prime_table();
        assert_eq!(ps.len(),6542);
        assert_eq!(trial_division(15,&ps),(Some(3),2));
        assert_eq!(trial_division(49,&ps),(Some(7),4));
        assert_eq!(trial_division(97,&ps),(None,4));
        let n=65519u64*65521;
        assert_eq!(trial_division(n,&ps).0,Some(65519));
    }
}
