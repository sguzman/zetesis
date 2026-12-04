//! Eight-tap ridge least squares with finite and residual checks.
pub type Tap=[f64;8];
pub fn centered(x:&[Tap],y:&[f64],lambda:f64)->Result<Tap,String>{
    if x.is_empty()||x.len()!=y.len()||!lambda.is_finite()||lambda<=0.0||
        x.iter().flatten().chain(y.iter()).any(|v|!v.is_finite()){return Err("invalid ridge input".into());}
    let n=x.len() as f64;let mut a=[[0.;8];8];let mut b=[0.;8];
    for (row,&t) in x.iter().zip(y){
        for i in 0..8{b[i]+=row[i]*t/n;for j in 0..8{a[i][j]+=row[i]*row[j]/n;}}
    }
    for i in 0..8{a[i][i]+=lambda;}
    let mut l=[[0.;8];8];
    for i in 0..8{for j in 0..=i{
        let s=a[i][j]-(0..j).map(|k|l[i][k]*l[j][k]).sum::<f64>();
        if i==j{if s<=0.||!s.is_finite(){return Err("nonpositive pivot".into());}l[i][j]=s.sqrt();}
        else{l[i][j]=s/l[j][j];}
    }}
    let mut z=[0.;8];let mut w=[0.;8];
    for i in 0..8{z[i]=(b[i]-(0..i).map(|j|l[i][j]*z[j]).sum::<f64>())/l[i][i];}
    for i in (0..8).rev(){w[i]=(z[i]-(i+1..8).map(|j|l[j][i]*w[j]).sum::<f64>())/l[i][i];}
    for i in 0..8{
        let r=(0..8).map(|j|a[i][j]*w[j]).sum::<f64>()-b[i];
        if !w[i].is_finite()||!r.is_finite()||r.abs()>1e-9*(1.+b[i].abs()){return Err("ridge residual".into());}
    }
    Ok(w)
}
pub fn fit(x:&[Tap],y:&[f64],lambda:f64)->Result<(Tap,f64),String>{
    if x.is_empty()||x.len()!=y.len(){return Err("shape".into());}
    let n=x.len() as f64;
    let mx:Tap=std::array::from_fn(|j|x.iter().map(|r|r[j]).sum::<f64>()/n);
    let my=y.iter().sum::<f64>()/n;
    let cx:Vec<Tap>=x.iter().map(|r|std::array::from_fn(|j|r[j]-mx[j])).collect();
    let cy:Vec<f64>=y.iter().map(|v|v-my).collect();
    let k=centered(&cx,&cy,lambda)?;
    let c=my-(0..8).map(|j|k[j]*mx[j]).sum::<f64>();
    if !c.is_finite(){return Err("intercept".into());}Ok((k,c))
}
pub fn predict(x:&Tap,k:&Tap,c:f64)->f64{
    (c+(0..8).map(|j|x[j]*k[j]).sum::<f64>()).clamp(-1.,1.)
}
#[cfg(test)]mod tests{
    use super::*;
    #[test]fn analytic(){
        let mut x=[[0.;8];4];x[0][0]=-1.;x[1][0]=1.;x[2][0]=-1.;x[3][0]=1.;
        let(k,c)=fit(&x,&[-1.,1.,-1.,1.],0.1).unwrap();
        assert!((k[0]-1./1.1).abs()<1e-12);assert!(k[1..].iter().all(|v|v.abs()<1e-12));assert_eq!(c,0.);
    }
    #[test]fn constant_rank_deficient(){
        let(k,c)=fit(&[[1.;8];4],&[1.;4],0.1).unwrap();assert_eq!(k,[0.;8]);assert_eq!(c,1.);
        assert!(fit(&[[1.;8];4],&[1.;4],0.).is_err());
        assert!(fit(&[[f64::NAN;8];4],&[1.;4],0.1).is_err());
    }
}
