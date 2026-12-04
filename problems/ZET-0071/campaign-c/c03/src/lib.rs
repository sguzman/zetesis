use std::collections::{BTreeMap,BTreeSet};
#[derive(Clone,Copy,Debug,Eq,PartialEq,Ord,PartialOrd)]
pub struct Pair { pub p:u32,pub q:u32,pub n:u32 }
pub fn domain(b:u32)->Vec<Pair>{
    assert!([6,8,10].contains(&b));
    let end=1usize<<b;let mut prime=vec![true;end];prime[0]=false;prime[1]=false;
    for i in 2..end {if prime[i]{for j in (i*i..end).step_by(i){prime[j]=false;}}}
    let ps:Vec<_>=((end/2)..end).filter(|&p|prime[p]).map(|p|p as u32).collect();
    let mut rows=Vec::new();
    for (i,&p) in ps.iter().enumerate(){for &q in &ps[i+1..]{
        let n=p.checked_mul(q).unwrap();if n >= 1<<(2*b-1){rows.push(Pair{p,q,n});}
    }}
    assert!(rows.len()<=20000);assert_eq!(rows.iter().map(|r|r.n).collect::<BTreeSet<_>>().len(),rows.len());rows
}
pub fn encode(n:u32,gray:bool)->u32{if gray{n^(n>>1)}else{n}}
pub fn observe(n:u32,mask:u32)->u32{
    let mut out=0;let mut j=0;for i in 0..32{if mask&(1<<i)!=0{out|=((n>>i)&1)<<j;j+=1;}}out
}
pub fn masks(b:u32)->BTreeMap<u32,Vec<String>>{
    let w=2*b;let mut m:BTreeMap<u32,Vec<String>>=BTreeMap::new();
    let mut add=|mask:u32,name:String|m.entry(mask).or_default().push(name);
    add(0,"prior".into());add((1<<w)-1,"full".into());
    for k in 1..=8.min(w){add((1<<k)-1,format!("low-{k}"));}
    for k in [4,8]{for a in 0..=w-k{add(((1<<k)-1)<<a,format!("window-{k}-{a}"));}}
    for j in 0..b{let a=2*j;let mut bits=0;for d in 0..8{bits|=1<<((a+d)%w);}add(bits,format!("1d-{j}"));
        if w%8==0{
            let cols=w/2;let (row,col)=(a/cols,a%cols);let mut bits=0;
            for dr in 0..2{for dc in 0..4{bits|=1<<(((row+dr)%2)*cols+(col+dc)%cols);}}
            add(bits,format!("2d-{j}"));
            let z=w/4;let (i,k,t)=(a/(2*z),(a/z)%2,a%z);let mut bits=0;
            for di in 0..2{for dk in 0..2{for dt in 0..2{bits|=1<<((((i+di)%2)*2+(k+dk)%2)*z+(t+dt)%z);}}}
            add(bits,format!("3d-{j}"));
        }
    }
    let union=(1<<w)-1; // low and width-4 windows cover every position
    add(union,"global-union".into());m
}
#[derive(Debug)]
pub struct Stat{pub fibers:usize,pub conflicts:usize,pub max_fiber:usize,pub correct:usize,pub mse:f64,pub witness:Option<(Pair,Pair)>}
pub fn stats(groups:&BTreeMap<u32,Vec<Pair>>,bit:Option<u32>)->Stat{
    let mut s=Stat{fibers:groups.len(),conflicts:0,max_fiber:0,correct:0,mse:0.,witness:None};let mut n=0;
    let target=|r:Pair|match bit{Some(j)=>(r.p>>j)&1,None=>r.p};
    for rows in groups.values(){
        n+=rows.len();s.max_fiber=s.max_fiber.max(rows.len());let mut counts=BTreeMap::new();
        for &r in rows{*counts.entry(target(r)).or_insert(0usize)+=1;}
        s.correct+=*counts.values().max().unwrap();
        if let Some(_)=bit{let a=*counts.get(&0).unwrap_or(&0) as f64;let b=*counts.get(&1).unwrap_or(&0) as f64;s.mse+=4.*a*b/(a+b);}
        if counts.len()>1{
            s.conflicts+=1;let a=rows[0];let b=*rows.iter().find(|&&r|target(r)!=target(a)).unwrap();
            if s.witness.map_or(true,|x|(a,b)<x){s.witness=Some((a,b));}
        }
    }
    if bit.is_some(){s.mse/=n as f64;}s
}
#[cfg(test)] mod tests{
    use super::*;
    #[test]fn fixture_products(){assert_eq!((47*53)%4,3);assert_eq!((43*59)%4,1);assert_eq!((47*59)%4,1);assert_eq!((47*61)%4,3);assert_eq!((53*61)%4,1);}
    #[test]fn fixture_mse(){for (n,expected) in [(2,1.),(3,0.75)]{let rows=(0..4).map(|i|Pair{p:if i<n{3}else{2},q:0,n:i}).collect();let g=BTreeMap::from([(0,rows)]);assert_eq!(stats(&g,Some(0)).mse,expected);}}
    #[test]fn mask_shapes(){for b in [6,8,10]{let m=masks(b);assert!(m.contains_key(&0));assert!(m.contains_key(&((1<<(2*b))-1)));for (&mask,names) in &m{assert!(mask<(1<<(2*b)));for name in names{if name.starts_with("1d-")||name.starts_with("2d-")||name.starts_with("3d-"){assert_eq!(mask.count_ones(),8);}}}}}
    #[test]fn packed_gray(){assert_eq!(encode(7,true),4);assert_eq!(observe(0b10110,0b10101),0b110);}
    #[test]fn full_control(){for b in [6,8,10]{let rows=domain(b);assert!(!rows.is_empty());for gray in [false,true]{let mut g=BTreeMap::<u32,Vec<Pair>>::new();for r in &rows{g.entry(encode(r.n,gray)).or_default().push(*r);}assert_eq!(stats(&g,None).correct,rows.len());assert_eq!(stats(&g,None).conflicts,0);}}}
}
