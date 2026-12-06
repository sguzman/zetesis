use num_bigint::BigInt;
use num_rational::BigRational as Q;
use num_traits::{One,Zero};
type Poly=Vec<Q>;
type Mat=Vec<Poly>;
fn q(n:i64,d:i64)->Q{Q::new(n.into(),d.into())}
fn zero(d:usize)->Poly{vec![Q::zero();d+1]}
fn id(d:usize)->Poly{let mut v=zero(d);v[1]=Q::one();v}
fn mul(a:&Poly,b:&Poly)->Poly{let d=a.len()-1;let mut c=zero(d);for i in 0..=d{if a[i].is_zero(){continue}for j in 0..=d-i{if !b[j].is_zero(){c[i+j]+=&a[i]*&b[j];}}}c}
fn compose(f:&Poly,g:&Poly)->Poly{assert!(g[0].is_zero());let d=f.len()-1;let mut r=zero(d);for i in (0..=d).rev(){r=mul(&r,g);r[0]+=&f[i];}r}
fn matrix(f:&Poly)->Mat{let d=f.len()-1;let mut m=vec![zero(d);d+1];let mut power=zero(d);power[0]=Q::one();for j in 0..=d{for i in 0..=d{m[i][j]=power[i].clone();}power=mul(&power,f);}m}
fn mm(a:&Mat,b:&Mat)->Mat{let d=a.len()-1;let mut c=vec![zero(d);d+1];for i in 0..=d{for k in 0..=d{if a[i][k].is_zero(){continue}for j in 0..=d{if !b[k][j].is_zero(){c[i][j]+=&a[i][k]*&b[k][j];}}}}c}
fn mpow(mut m:Mat,mut n:usize)->Mat{let d=m.len()-1;let mut r=vec![zero(d);d+1];for i in 0..=d{r[i][i]=Q::one();}while n>0{if n%2==1{r=mm(&r,&m);}n/=2;if n>0{m=mm(&m,&m);}}r}
fn fact(k:usize)->BigInt{(1..=k).map(BigInt::from).product()}
const FAMILIES:[&str;10]=["identity","quadratic","mobius","sin","tan","expm1","log1p","doublequad","negquad","square"];
fn family(name:&str,d:usize)->Poly{let mut f=zero(d);match name{
"identity"=>f[1]=Q::one(),
"quadratic"|"doublequad"|"negquad"=>{f[1]=q(match name{"doublequad"=>2,"negquad"=>-1,_=>1},1);if d>=2{f[2]=Q::one();}},
"square"=>{if d>=2{f[2]=Q::one();}},
"mobius"=>{for x in &mut f[1..]{*x=Q::one();}},
"sin"|"expm1"=>{for k in 1..=d{if name=="expm1"||k%2==1{let sign=if name=="sin"&&k%4==3{-1}else{1};f[k]=Q::new(sign.into(),fact(k));}}},
"log1p"=>{for k in 1..=d{f[k]=q(if k%2==1{1}else{-1},k as i64);}},
"tan"=>{for k in 1..=d{let mut s=if k==1{Q::one()}else{Q::zero()};for i in 1..k-1{s+=&f[i]*&f[k-1-i];}f[k]=s/q(k as i64,1);}},
_=>panic!("unknown family")};f}
fn check()->usize{let d=16;let mut count=0;println!("family\tn\tk\tnumerator\tdenominator");for name in FAMILIES{let f=family(name,d);let m=matrix(&f);let mut g=id(d);for n in 0..=12{let r=mpow(m.clone(),n);for k in 0..=d{assert_eq!(g[k],r[k][1],"{name} n={n} k={k}");println!("{name}\t{n}\t{k}\t{}\t{}",g[k].numer(),g[k].denom());count+=1;}if n<12{g=compose(&f,&g);}}}count}
fn main(){assert_eq!(check(),2210);}
#[cfg(test)]mod tests{use super::*;
#[test]fn sine_fixtures(){let f=family("sin",7);let m=matrix(&f);let mut g=id(7);let fixtures=include_str!("../../TEST-VECTORS.tsv");let mut n=0;let mut count=0;for l in fixtures.lines().skip(1){let s:Vec<_>=l.split('\t').collect();assert_eq!(s[0],"sin");let target:usize=s[1].parse().unwrap();while n<target{g=compose(&f,&g);n+=1;}let k:usize=s[2].parse().unwrap();let (a,b)=s[3].split_once('/').unwrap();let want=Q::new(a.parse().unwrap(),b.parse().unwrap());assert_eq!(g[k],want);assert_eq!(mpow(m.clone(),n)[k][1],want);count+=1;}assert_eq!(count,39);}
#[test]fn controls(){for n in 0usize..=12{let m=mpow(matrix(&family("mobius",16)),n);for k in 1..=16{assert_eq!(m[k][1],Q::from_integer(BigInt::from(n).pow((k-1) as u32)));}let m=mpow(matrix(&family("square",16)),n);for k in 0..=16{assert_eq!(m[k][1],q(if k==1usize<<n{1}else{0},1));}}}
#[test]fn tan_coefficients(){let f=family("tan",7);assert_eq!(f[1],q(1,1));assert_eq!(f[3],q(1,3));assert_eq!(f[5],q(2,15));assert_eq!(f[7],q(17,315));}
#[test]fn all_families(){assert_eq!(check(),2210);}
}
