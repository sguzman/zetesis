//! Shared centered eight-tap model. Prediction accepts N only.
use crate::{design,target,Encoding,Geometry,ridge::{centered,Tap},data::Row};
#[derive(Clone,Debug)]
pub struct Shared{pub e:Encoding,pub g:Geometry,pub k:Tap,pub mx:[[[f64;8];16];3],pub my:[[f64;16];3]}
fn group(n:u32)->usize{match 32-n.leading_zeros(){24=>0,28=>1,_=>2}}
impl Shared{
    pub fn fit(rows:&[Row],labels:&[u16],e:Encoding,g:Geometry,lambda:f64,prior:bool)->Result<Self,String>{
        if rows.is_empty()||rows.len()!=labels.len(){return Err("training shape".into());}
        let mut mx=[[[0.;8];16];3];let mut my=[[0.;16];3];let mut count=[0usize;3];
        let mut cached=Vec::with_capacity(rows.len());
        for (r,&p) in rows.iter().zip(labels){
            let b=group(r.n);if b==2{return Err("unseen size in training".into());}
            let x=design(r.n,e,g);let t=target(p);
            for h in [b,2]{count[h]+=1;for j in 0..16{my[h][j]+=t[j];for k in 0..8{mx[h][j][k]+=x[j][k];}}}
            cached.push((b,x,t));
        }
        for h in 0..3{if count[h]==0{return Err("empty size group".into());}let d=count[h] as f64;
            for j in 0..16{my[h][j]/=d;for k in 0..8{mx[h][j][k]/=d;}}
        }
        let mut cx=Vec::new();let mut cy=Vec::new();
        for (b,x,t) in cached{for j in 0..16{cx.push(std::array::from_fn(|k|x[j][k]-mx[b][j][k]));cy.push(t[j]-my[b][j]);}}
        let k=if prior{[0.;8]}else{centered(&cx,&cy,lambda)?};
        Ok(Self{e,g,k,mx,my})
    }
    pub fn predict(&self,n:u32)->[f64;16]{
        let b=group(n);let x=design(n,self.e,self.g);
        std::array::from_fn(|j|(self.my[b][j]+(0..8).map(|k|(x[j][k]-self.mx[b][j][k])*self.k[k]).sum::<f64>()).clamp(-1.,1.))
    }
    pub fn encode(&self)->String{
        let e=match self.e{Encoding::Binary=>0,Encoding::Gray=>1};
        let g=match self.g{Geometry::G1=>0,Geometry::G2=>1,Geometry::G3=>2,Geometry::Nonlocal=>3};
        let mut s=format!("B-SHARED-1 {e} {g}\n");
        for v in self.k.iter().chain(self.mx.iter().flatten().flatten()).chain(self.my.iter().flatten()){s.push_str(&format!("{:016x}\n",v.to_bits()));}s
    }
    pub fn decode(s:&str)->Result<Self,String>{
        let mut it=s.split_whitespace();if it.next()!=Some("B-SHARED-1"){return Err("header".into());}
        let e=match it.next(){Some("0")=>Encoding::Binary,Some("1")=>Encoding::Gray,_=>return Err("encoding".into())};
        let g=match it.next(){Some("0")=>Geometry::G1,Some("1")=>Geometry::G2,Some("2")=>Geometry::G3,Some("3")=>Geometry::Nonlocal,_=>return Err("geometry".into())};
        let mut next=||->Result<f64,String>{let h=it.next().ok_or("missing parameter")?;if h.len()!=16{return Err("parameter width".into());}let v=f64::from_bits(u64::from_str_radix(h,16).map_err(|_|"hex")?);if !v.is_finite(){return Err("nonfinite".into());}Ok(v)};
        let mut k=[0.;8];let mut mx=[[[0.;8];16];3];let mut my=[[0.;16];3];
        for v in k.iter_mut().chain(mx.iter_mut().flatten().flatten()).chain(my.iter_mut().flatten()){*v=next()?;}
        if it.next().is_some(){return Err("trailing parameters".into());}
        Ok(Self{e,g,k,mx,my})
    }
}
pub fn loss(pred:&[f64;16],p:u16)->f64{pred.iter().zip(target(p)).map(|(a,b)|(a-b)*(a-b)).sum::<f64>()/16.}
#[cfg(test)]mod tests{
    use super::*;
    #[test]fn prior_roundtrip(){
        let rows=[Row{n:1<<23,p:5,q:0,l:24,y:0},Row{n:1<<27,p:7,q:0,l:28,y:0}];
        let m=Shared::fit(&rows,&[5,7],Encoding::Binary,Geometry::G1,0.1,true).unwrap();
        assert_eq!(m.predict(1<<23),target(5));assert_eq!(m.predict(1<<27),target(7));assert_eq!(m.predict(1<<31)[1],0.);
        let s=m.encode();assert_eq!(Shared::decode(&s).unwrap().encode(),s);
        assert!(Shared::decode(&(s+"0")).is_err());
    }
}
