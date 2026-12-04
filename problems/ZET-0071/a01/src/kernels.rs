//! Fixed, integer-only local feature maps. No factor or split metadata.
use crate::baseline::{features,Family};

#[derive(Clone,Copy,Debug,PartialEq,Eq)]
pub enum Kernel { Binary, Decimal, Filters, All }
impl Kernel {
    pub fn width(self)->usize {
        match self {Self::Binary=>30,Self::Decimal=>110,Self::Filters=>12,Self::All=>152}
    }
}
fn digits(n:u64,base:u64)->Vec<u8>{
    assert!(n>=2&&n<=u32::MAX as u64);
    let mut x=n;let mut v=Vec::new();
    while x>0 {v.push((x%base) as u8);x/=base;}
    v.reverse();v
}
fn grams(ds:&[u8],base:usize,max_order:usize)->Vec<f64>{
    let mut out=Vec::new();
    for k in 1..=max_order {
        let mut counts=vec![0.0;base.pow(k as u32)];
        if ds.len()>=k {
            let denom=(ds.len()-k+1) as f64;
            for win in ds.windows(k){
                let i=win.iter().fold(0usize,|a,&b|a*base+b as usize);
                counts[i]+=1.0;
            }
            for v in &mut counts {*v/=denom;}
        }
        out.extend(counts);
    }
    out
}
const FILTERS:[&[i32];4]=[&[1],&[-1,1],&[1,1,1],&[1,-1,1]];
fn responses(ds:&[u8])->Vec<f64>{
    let mut out=Vec::new();
    for filter in FILTERS {
        if ds.len()<filter.len(){out.extend([0.0;3]);continue;}
        let scale=filter.iter().map(|x|x.abs()).sum::<i32>() as f64;
        let v:Vec<f64>=ds.windows(filter.len()).map(|w|
            w.iter().zip(filter).map(|(&x,&c)|i32::from(x)*c).sum::<i32>() as f64/scale
        ).collect();
        let n=v.len() as f64;
        let mean=v.iter().sum::<f64>()/n;
        let variance=v.iter().map(|x|(x-mean).powi(2)).sum::<f64>()/n;
        let magnitude=v.iter().map(|x|x.abs()).sum::<f64>()/n;
        out.extend([mean,variance,magnitude]);
    }
    out
}
pub fn kernel_features(n:u64,k:Kernel)->Vec<f64>{
    let v=match k {
        Kernel::Binary=>grams(&digits(n,2),2,4),
        Kernel::Decimal=>grams(&digits(n,10),10,2),
        Kernel::Filters=>responses(&digits(n,2)),
        Kernel::All=>{
            let mut v=kernel_features(n,Kernel::Binary);
            v.extend(kernel_features(n,Kernel::Decimal));
            v.extend(kernel_features(n,Kernel::Filters));v
        }
    };
    assert_eq!(v.len(),k.width());v
}
pub fn combined(n:u64,k:Kernel)->Vec<f64>{
    let mut v=features(n,Family::Arithmetic);v.extend(kernel_features(n,k));v
}
#[cfg(test)]
mod tests {
    use super::*;
    #[test] fn exact_windows(){
        let v=kernel_features(11,Kernel::Binary); // 1011
        assert_eq!(&v[..2],&[0.25,0.75]);
        assert_eq!(&v[2..6],&[0.0,1.0/3.0,1.0/3.0,1.0/3.0]);
        assert_eq!(v[6+5],0.5);assert_eq!(v[6+3],0.5);
        assert_eq!(v[14+11],1.0);
        let d=kernel_features(121,Kernel::Decimal);
        assert_eq!(d[1],2.0/3.0);assert_eq!(d[2],1.0/3.0);
        assert_eq!(d[10+12],0.5);assert_eq!(d[10+21],0.5);
        assert!(kernel_features(3,Kernel::Binary)[6..].iter().all(|&x|x==0.0));
    }
    #[test] fn filter_fixture(){
        let v=kernel_features(255,Kernel::Filters);
        assert_eq!(&v[..9],&[1.0,0.0,1.0,0.0,0.0,0.0,1.0,0.0,1.0]);
        assert!((v[9]-1.0/3.0).abs()<1e-12);
        assert!(v[10]<1e-12);
    }
    #[test] fn widths_and_normalization(){
        for n in [0x800001,0xffffff,0x8000001,0xfffffff,0x80000001,0xffffffff] {
            for k in [Kernel::Binary,Kernel::Decimal,Kernel::Filters,Kernel::All] {
                let v=kernel_features(n,k);
                assert_eq!(v.len(),k.width());
                assert!(v.iter().all(|x|x.is_finite()&&x.abs()<=1.0+1e-12));
                assert_eq!(v,kernel_features(n,k));
                assert_eq!(combined(n,k).len(),66+k.width());
            }
            let v=kernel_features(n,Kernel::Binary);
            for (a,b) in [(0,2),(2,6),(6,14),(14,30)] {
                assert!((v[a..b].iter().sum::<f64>()-1.0).abs()<1e-12);
            }
            let d=kernel_features(n,Kernel::Decimal);
            assert!((d[..10].iter().sum::<f64>()-1.0).abs()<1e-12);
            assert!((d[10..].iter().sum::<f64>()-1.0).abs()<1e-12);
        }
    }
}
