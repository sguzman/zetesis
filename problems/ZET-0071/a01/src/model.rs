//! Deterministic full-batch multinomial logistic regression.
pub const LAMBDAS:[f64;3]=[0.001,0.01,0.1];
pub const STEPS:usize=300;
pub struct Model { mean:Vec<f64>, scale:Vec<f64>, weights:Vec<f64> }
fn softmax(z:[f64;4])->[f64;4] {
    let m=z.iter().copied().fold(f64::NEG_INFINITY,f64::max);
    let mut p=z.map(|v|(v-m).exp());
    let sum=p.iter().sum::<f64>();
    for x in &mut p {*x=(*x/sum).max(1e-12);}
    let sum=p.iter().sum::<f64>();for x in &mut p {*x/=sum;}p
}
impl Model {
    pub fn fit(xs:&[Vec<f64>],ys:&[usize],lambda:f64)->Self {
        assert!(!xs.is_empty() && xs.len()==ys.len() && lambda>0.0);
        let d=xs[0].len();let n=xs.len() as f64;
        assert!(xs.iter().all(|x|x.len()==d&&x.iter().all(|v|v.is_finite())));
        assert!(ys.iter().all(|&y|y<4));
        let mut mean=vec![0.0;d];let mut scale=vec![0.0;d];
        for x in xs {for j in 0..d {mean[j]+=x[j]/n;}}
        for x in xs {for j in 0..d {scale[j]+=(x[j]-mean[j]).powi(2)/n;}}
        for s in &mut scale {*s=s.sqrt();if *s<1e-12 {*s=1.0;}}
        let z:Vec<Vec<f64>>=xs.iter().map(|x| {
            let mut v=vec![1.0];v.extend((0..d).map(|j|(x[j]-mean[j])/scale[j]));v
        }).collect();
        let w=d+1;let mut weights=vec![0.0;4*w];
        // Conservative fixed step from a bound on the Hessian spectral norm.
        let bound=z.iter().map(|x|x.iter().map(|v|v*v).sum::<f64>()).sum::<f64>()/n+lambda;
        let eta=1.0/bound;
        let mut grad=vec![0.0;4*w];
        for _ in 0..STEPS {
            grad.fill(0.0);
            for (x,&y) in z.iter().zip(ys) {
                let mut logits=[0.0;4];
                for k in 0..4 {for j in 0..w {logits[k]+=weights[k*w+j]*x[j];}}
                let p=softmax(logits);
                for k in 0..4 {let e=p[k]-if k==y {1.0}else{0.0};
                    for j in 0..w {grad[k*w+j]+=e*x[j]/n;}
                }
            }
            for k in 0..4 {for j in 0..w {
                let i=k*w+j;
                if j>0 {grad[i]+=lambda*weights[i];}
                weights[i]-=eta*grad[i];
            }}
        }
        assert!(weights.iter().all(|v|v.is_finite()));
        Self{mean,scale,weights}
    }
    pub fn predict(&self,x:&[f64])->[f64;4] {
        let d=self.mean.len();assert_eq!(x.len(),d);let w=d+1;
        let mut z=[0.0;4];
        for k in 0..4 {z[k]=self.weights[k*w];
            for j in 0..d {z[k]+=self.weights[k*w+j+1]*(x[j]-self.mean[j])/self.scale[j];}
        }softmax(z)
    }
}
pub fn metrics(ps:&[[f64;4]],ys:&[usize])->(f64,f64,f64) {
    assert_eq!(ps.len(),ys.len());assert!(!ps.is_empty());
    let (mut loss,mut correct,mut brier)=(0.0,0usize,0.0);
    for (p,&y) in ps.iter().zip(ys) {
        loss-=p[y].ln();
        let mut best=0;for k in 1..4 {if p[k]>p[best]{best=k;}}
        correct+=usize::from(best==y);
        for k in 0..4 {brier+=(p[k]-if k==y {1.0}else{0.0}).powi(2);}
    }
    let n=ys.len() as f64;(loss/n,correct as f64/n,brier/n)
}
#[cfg(test)]
mod tests {
    use super::*;
    #[test] fn balanced_uniform(){
        let xs=vec![vec![1.0];4];let ys=[0,1,2,3];let m=Model::fit(&xs,&ys,0.01);
        assert_eq!(m.predict(&[1.0]),[0.25;4]);
        let (l,a,b)=metrics(&[[0.25;4];4],&ys);
        assert!((l-4f64.ln()).abs()<1e-12);assert_eq!(a,0.25);assert_eq!(b,0.75);
    }
    #[test] fn learn_separable_fixture(){
        let xs:Vec<Vec<f64>>=(0..4).map(|k|(0..4).map(|j|if j==k{1.0}else{0.0}).collect()).collect();
        let ys=[0,1,2,3];let m=Model::fit(&xs,&ys,0.01);
        let p:Vec<_>=xs.iter().map(|x|m.predict(x)).collect();
        let (l,a,_)=metrics(&p,&ys);assert!(l<0.5);assert_eq!(a,1.0);
        assert_eq!(p,xs.iter().map(|x|Model::fit(&xs,&ys,0.01).predict(x)).collect::<Vec<_>>());
    }
}

impl Model {
    // Exact f64 bit patterns, architecture-independent text encoding.
    pub fn encode(&self)->String {
        let mut out=format!("ZET0071-MODEL-1\n{}\n",self.mean.len());
        for a in [&self.mean,&self.scale,&self.weights] {
            for v in a {out.push_str(&format!("{:016x}\n",v.to_bits()));}
        }
        out
    }
    pub fn decode(s:&str)->Result<Self,String>{
        let mut lines=s.lines();
        if lines.next()!=Some("ZET0071-MODEL-1"){return Err("model header".into());}
        let d:usize=lines.next().ok_or("missing width")?.parse().map_err(|_|"bad width")?;
        if d==0||d>218{return Err("width out of bounds".into());}
        let mut take=|n:usize|->Result<Vec<f64>,String>{
            (0..n).map(|_|{
                let v=f64::from_bits(u64::from_str_radix(lines.next().ok_or("truncated model")?,16).map_err(|_|"bad hex")?);
                if !v.is_finite(){return Err("nonfinite model".into());}Ok(v)
            }).collect()
        };
        let mean=take(d)?;let scale=take(d)?;let weights=take(4*(d+1))?;
        if scale.iter().any(|&x|x<=0.0)||lines.next().is_some(){return Err("invalid scale or trailing data".into());}
        Ok(Self{mean,scale,weights})
    }
    pub fn width(&self)->usize{self.mean.len()}
}
#[cfg(test)]
mod serialization_tests{
    use super::*;
    #[test] fn exact_roundtrip(){
        let xs=vec![vec![0.0],vec![1.0],vec![2.0],vec![3.0]];let ys=[0,1,2,3];
        let m=Model::fit(&xs,&ys,0.01);let s=m.encode();let r=Model::decode(&s).unwrap();
        assert_eq!(s,r.encode());assert_eq!(m.predict(&[1.5]),r.predict(&[1.5]));
        assert!(Model::decode("bad").is_err());
    }
}
