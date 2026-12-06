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
fn main(){match std::env::args().nth(1).as_deref(){Some("arithmetic")=>arithmetic(),Some("cost")=>cost(),None=>assert_eq!(check(),2210),_=>panic!("unknown mode")}}
#[cfg(test)]mod tests{use super::*;
#[test]fn sine_fixtures(){let f=family("sin",7);let m=matrix(&f);let mut g=id(7);let fixtures=include_str!("../../TEST-VECTORS.tsv");let mut n=0;let mut count=0;for l in fixtures.lines().skip(1){let s:Vec<_>=l.split('\t').collect();assert_eq!(s[0],"sin");let target:usize=s[1].parse().unwrap();while n<target{g=compose(&f,&g);n+=1;}let k:usize=s[2].parse().unwrap();let (a,b)=s[3].split_once('/').unwrap();let want=Q::new(a.parse().unwrap(),b.parse().unwrap());assert_eq!(g[k],want);assert_eq!(mpow(m.clone(),n)[k][1],want);count+=1;}assert_eq!(count,39);}
#[test]fn controls(){for n in 0usize..=12{let m=mpow(matrix(&family("mobius",16)),n);for k in 1..=16{assert_eq!(m[k][1],Q::from_integer(BigInt::from(n).pow((k-1) as u32)));}let m=mpow(matrix(&family("square",16)),n);for k in 0..=16{assert_eq!(m[k][1],q(if k==1usize<<n{1}else{0},1));}}}
#[test]fn tan_coefficients(){let f=family("tan",7);assert_eq!(f[1],q(1,1));assert_eq!(f[3],q(1,3));assert_eq!(f[5],q(2,15));assert_eq!(f[7],q(17,315));}
#[test]fn all_families(){assert_eq!(check(),2210);}
}


// A05: Newton/binomial basis for tangent-to-identity iterates.
// Build (M-I)^m e_1 by matrix-vector products, independent of Horner iteration.
fn newton(f:&Poly)->Vec<Poly>{
    let d=f.len()-1;let mut m=matrix(f);
    for k in 0..=d{m[k][k]-=Q::one();}
    let mut v=id(d);let mut out=vec![v.clone()];
    for _ in 1..d{
        let mut w=zero(d);
        for i in 0..=d{for j in 0..=d{if !m[i][j].is_zero()&&!v[j].is_zero(){w[i]+=&m[i][j]*&v[j];}}}
        out.push(w.clone());v=w;
    }out
}
fn choose_signed(n:i64,m:usize)->Q{
    let mut c=Q::one();
    for j in 0..m{c=c*q(n-j as i64,(j+1) as i64);}c
}
fn eval_newton(b:&[Poly],n:i64)->Poly{
    let d=b[0].len()-1;let mut v=zero(d);
    for (m,row) in b.iter().enumerate(){let c=choose_signed(n,m);for k in 0..=d{v[k]+=&c*&row[k];}}v
}
#[test]
fn a05_newton_families(){
    let d=16;let mut count=0;
    for name in ["sin","tan","expm1","log1p","quadratic","mobius"]{
        let f=family(name,d);let b=newton(&f);let mut g=id(d);
        let s=if name=="sin"||name=="tan"{2}else{1};
        for k in 1..=d{
            for m in 0..d{if m>(k-1)/s{assert!(b[m][k].is_zero());}}
            if (k-1)%s==0{assert!(!b[(k-1)/s][k].is_zero());}
        }
        for n in 0..=12{let v=eval_newton(&b,n);assert_eq!(v,g,"{name} n={n}");count+=d+1;if n<12{g=compose(&f,&g);}}
    }
    assert_eq!(count,1326);
}
#[test]
fn a05_inverse(){
    let d=16;let e=newton(&family("expm1",d));let l=newton(&family("log1p",d));
    for n in 0..=12{assert_eq!(eval_newton(&e,-n),eval_newton(&l,n));assert_eq!(eval_newton(&l,-n),eval_newton(&e,n));}
}
#[test]
fn a05_tan_low(){
    let b=newton(&family("tan",7));
    for n in 0..=12{let v=eval_newton(&b,n);assert_eq!(v[3],q(n,3));assert_eq!(v[5],q(5*n*n-n,30));assert_eq!(v[7],q(n*(175*n*n-84*n+11),1890));}
}


// A06: moving-center Taylor jets, with exact rational specializations
// of symbolic orbit derivative parameters. These are not actual exp/cos values.
#[cfg(test)]
mod a06 {
    use super::*;
    fn binom(n:usize,k:usize)->BigInt {
        if k>n{return BigInt::zero()}
        (0..k).fold(BigInt::one(),|v,j|v*BigInt::from(n-j)/BigInt::from(j+1))
    }
    // Independent derivative Bell recurrence, using exponential normalization.
    fn bell_update(outer:&Poly,inner:&Poly)->Poly {
        let d=inner.len()-1;
        let mut b=vec![zero(d);d+1];b[0][0]=Q::one();
        for k in 1..=d {
            for m in 1..=k {
                let mut total=Q::zero();
                for j in 1..=k-m+1 {
                    total+=Q::from_integer(binom(k-1,j-1))*&inner[j]*&b[k-j][m-1];
                }
                b[k][m]=total;
            }
        }
        let mut out=zero(d);
        for k in 1..=d {for m in 1..=k {out[k]+=&outer[m]*&b[k][m];}}
        out
    }
    fn derivatives_to_ordinary(v:&Poly)->Poly {
        v.iter().enumerate().map(|(k,x)|x/Q::from_integer(fact(k))).collect()
    }
    #[test]
    fn moving_center_specializations(){
        let d=8;let mut count=0;
        for sample in 0..3 {
            for mode in ["exp","cos","translation"] {
                let mut g=id(d);let mut derivatives=id(d);
                let mut p=Q::one();let mut sum=Q::zero();let mut sumsq=Q::zero();let mut pairs=Q::zero();
                for n in 0..=5 {
                    let ordinary=derivatives_to_ordinary(&derivatives);
                    assert_eq!(ordinary,g);count+=d+1;
                    if mode=="exp" {
                        assert_eq!(g[1],p);
                        assert_eq!(g[2],&p*&sum/q(2,1));
                        assert_eq!(g[3],&p*(&sumsq+q(3,1)*&pairs)/q(6,1));
                    }
                    if mode=="translation"{assert_eq!(g,id(d));}
                    if n==5{break}
                    let c=q((sample+n+2) as i64,(n+1) as i64);
                    let s=q((sample as i64)-(n as i64),3);
                    let mut outer=zero(d);
                    for m in 1..=d{
                        outer[m]=match mode{
                            "exp"=>c.clone(),
                            "cos"=>match m%4{0=>c.clone(),1=>-s.clone(),2=>-c.clone(),_=>s.clone()},
                            _=>if m==1{Q::one()}else{Q::zero()}
                        };
                    }
                    // p, sum, sumsq and pairs refer to P_n and P_0..P_(n-1).
                    if mode=="exp"{
                        pairs+=&sum*&p;sumsq+=&p*&p;sum+=&p;p*=&c;
                    }
                    g=compose(&derivatives_to_ordinary(&outer),&g);
                    derivatives=bell_update(&outer,&derivatives);
                }
            }
        }
        assert_eq!(count,486);
    }
    // Actual orbit values in safe floating-point domains; compare independent
    // first/second/third derivative recurrence against Taylor composition.
    #[test]
    fn actual_small_orbits(){
        for mode in ["exp","cos","translation"]{
            let mut c=0f64;let mut g=[0f64,1.,0.,0.];
            let (mut u,mut v,mut w)=(1f64,0f64,0f64);
            let limit=if mode=="exp"{3}else{5};
            for _ in 0..limit{
                let (next,a,b,h)=match mode{
                    "exp"=>{let e=c.exp();(e,e,e,e)},
                    "cos"=>(c.cos(),-c.sin(),-c.cos(),c.sin()),
                    _=>(c+1.,1.,0.,0.)
                };
                let mut out=[0f64;4];
                let mut power=[1f64,0.,0.,0.];
                for coef in [0.,a,b/2.,h/6.]{
                    for k in 0..4{out[k]+=coef*power[k];}
                    let mut t=[0f64;4];
                    for i in 0..4{for j in 0..4-i{t[i+j]+=power[i]*g[j];}}
                    power=t;
                }
                (u,v,w)=(a*u,b*u*u+a*v,h*u*u*u+3.*b*u*v+a*w);
                for (x,y) in [(out[1],u),(out[2],v/2.),(out[3],w/6.)]{
                    assert!(x.is_finite()&&y.is_finite());
                    assert!((x-y).abs()<=1e-12*(1.+x.abs().max(y.abs())));
                }
                g=out;c=next;
            }
        }
    }
}


fn valuation(mut x:BigInt,p:u32)->usize{
    assert!(!x.is_zero());let p=BigInt::from(p);let mut v=0;
    while (&x % &p).is_zero(){x/=&p;v+=1;}v
}
fn arithmetic(){
    let d=16;
    println!("family\tn\tk\tprime\tdenominator_valuation\tfactorial_valuation\tslack");
    for name in ["sin","tan","expm1","log1p","quadratic","mobius"]{
        let f=family(name,d);let b=newton(&f);let mut g=id(d);
        for n in 0..=12{
            assert_eq!(g,eval_newton(&b,n));
            for k in 1..=d{
                let fac=fact(k);assert!((&fac%g[k].denom()).is_zero());
                for prime in [2,3,5,7,11,13]{
                    let v=valuation(g[k].denom().clone(),prime);
                    let cap=valuation(fac.clone(),prime);
                    assert!(v<=cap);
                    println!("{name}\t{n}\t{k}\t{prime}\t{v}\t{cap}\t{}",cap-v);
                }
            }
            if n<12{g=compose(&f,&g);}
        }
    }
}
fn cost(){
    use std::time::Instant;
    println!("family\tn\td\tcomposition_ns\tmatrix_ns\tnewton_setup_ns\tnewton_eval_ns\tmax_rational_bits");
    for name in ["sin","tan","expm1","log1p","quadratic","mobius"]{
        let d=16;let f=family(name,d);
        let t=Instant::now();let b=newton(&f);let setup=t.elapsed().as_nanos();
        let m=matrix(&f);
        for n in [1,4,12,32,64]{
            let t=Instant::now();let mut g=id(d);for _ in 0..n{g=compose(&f,&g);}let c=t.elapsed().as_nanos();
            let t=Instant::now();let r=mpow(m.clone(),n);let mt=t.elapsed().as_nanos();
            let t=Instant::now();let v=eval_newton(&b,n as i64);let nt=t.elapsed().as_nanos();
            assert_eq!(g,v);for k in 0..=d{assert_eq!(g[k],r[k][1]);}
            let bits=g.iter().map(|x|x.numer().bits()+x.denom().bits()).max().unwrap();
            assert!(bits<8*1024*1024);
            println!("{name}\t{n}\t{d}\t{c}\t{mt}\t{setup}\t{nt}\t{bits}");
        }
    }
}
#[test]fn a07_arithmetic(){arithmetic();}
