//! Fixed Campaign B encoding and design matrices.
#[derive(Clone,Copy,Debug,PartialEq,Eq)]
pub enum Encoding{Binary,Gray}
#[derive(Clone,Copy,Debug,PartialEq,Eq)]
pub enum Geometry{G1,G2,G3,Nonlocal}
pub fn encode(n:u32,e:Encoding)->[f64;32]{
    let n=match e{Encoding::Binary=>n,Encoding::Gray=>n^(n>>1)};
    std::array::from_fn(|i|if n&(1u32<<i)!=0{1.0}else{-1.0})
}
pub fn gray_inverse(mut g:u32)->u32{
    let mut n=0;while g!=0{n^=g;g>>=1;}n
}
pub fn target(p:u16)->[f64;16]{
    std::array::from_fn(|i|if p&(1u16<<i)!=0{1.0}else{-1.0})
}
pub fn indices(j:usize,g:Geometry)->[usize;8]{
    assert!(j<16);let a=2*j;
    std::array::from_fn(|r|match g{
        Geometry::G1=>(a+r)%32,
        Geometry::G2=>((a/8+r/4)%4)*8+(a%8+r%4)%8,
        Geometry::G3=>((a/16+r/4)%2)*16+((a/4%4+r/2%2)%4)*4+(a%4+r%2)%4,
        Geometry::Nonlocal=>(7*j+(2*j+1)*r+3)%32
    })
}
pub fn design(n:u32,e:Encoding,g:Geometry)->[[f64;8];16]{
    let x=encode(n,e);
    std::array::from_fn(|j|indices(j,g).map(|i|x[i]))
}
#[cfg(test)]mod tests{
    use super::*;
    #[test]fn gray_roundtrip(){for n in [0,1,2,3,0xabcdef12,u32::MAX]{assert_eq!(gray_inverse(n^(n>>1)),n);}}
    #[test]fn geometry_fixtures(){
        assert_eq!(indices(15,Geometry::G1),[30,31,0,1,2,3,4,5]);
        assert_eq!(indices(15,Geometry::G2),[30,31,24,25,6,7,0,1]);
        assert_eq!(indices(15,Geometry::G3),[30,31,18,19,14,15,2,3]);
        for g in [Geometry::G1,Geometry::G2,Geometry::G3,Geometry::Nonlocal]{
            for j in 0..16{let mut a=indices(j,g);a.sort();assert!(a[7]<32);assert!(a.windows(2).all(|w|w[0]!=w[1]));}
        }
    }
    #[test]fn signed_targets(){
        assert_eq!(&target(5)[..4],&[1.,-1.,1.,-1.]);
        assert_eq!(&encode(5,Encoding::Binary)[..4],&[1.,-1.,1.,-1.]);
        assert_eq!(&encode(5,Encoding::Gray)[..4],&[1.,1.,1.,-1.]);
    }
}

pub mod ridge;
pub mod data;

pub mod shared;
