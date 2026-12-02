//! Synthetic research model A-v1; not a production ledger.
use std::collections::{BTreeMap, BTreeSet};
#[derive(Clone,Debug,PartialEq,Eq)]
pub enum Error { Invalid, Conflict, Incomplete, Overflow, AlreadySettled }
#[derive(Clone,Debug,PartialEq,Eq)]
pub enum Policy { Fixed(u128), Linear(u128) }
#[derive(Clone,Debug,PartialEq,Eq)]
pub struct Config { pub source:String, pub metric:String, pub cohort:Vec<String> }
#[derive(Clone,Debug,PartialEq,Eq)]
pub struct Report { pub entity:String, pub count:i128, pub provenance:String }
#[derive(Clone,Debug,PartialEq,Eq)]
pub struct Request { pub config:Config, pub period:u64, pub version:u64, pub reports:Vec<Report> }
#[derive(Clone,Debug,PartialEq,Eq)]
struct Snapshot { config:Config, period:u64, version:u64, observations:BTreeMap<String,(u128,String)> }
#[derive(Clone,Debug,PartialEq,Eq)]
pub struct Receipt { snapshot:Snapshot, policy:Policy, pub allocation:BTreeMap<String,u128> }
#[derive(Clone,Debug,Default,PartialEq,Eq)]
pub struct Ledger {
    configs:BTreeMap<String,Config>,
    receipts:BTreeMap<(String,u64),Receipt>,
    balances:BTreeMap<(String,String,String),u128>,
    supplies:BTreeMap<String,u128>,
}
fn id(s:&str)->bool { (1..=64).contains(&s.len()) && s.bytes().all(|b| b.is_ascii_alphanumeric() || b==b'_' || b==b'-') }
fn canonical(mut c:Config)->Result<Config,Error>{
    if !id(&c.source)||!id(&c.metric)|| !(1..=100).contains(&c.cohort.len())||c.cohort.iter().any(|s| !id(s)){return Err(Error::Invalid)}
    c.cohort.sort();
    if c.cohort.windows(2).any(|w| w[0]==w[1]) {return Err(Error::Invalid)}
    Ok(c)
}
fn valid_policy(p:&Policy)->bool {match p {Policy::Fixed(b)=>*b<=1_000_000_000,Policy::Linear(k)=>*k<=1_000_000}}
fn sum(xs:impl IntoIterator<Item=u128>)->Result<u128,Error>{xs.into_iter().try_fold(0u128,|a,b|a.checked_add(b).ok_or(Error::Overflow))}
fn finalize(r:Request,c:Config)->Result<Snapshot,Error>{
    let members:BTreeSet<_>=c.cohort.iter().cloned().collect();
    if r.period==0||r.version==0||r.reports.iter().any(|x| !members.contains(&x.entity)|| !id(&x.provenance)|| !(0..=1_000_000_000).contains(&x.count)){return Err(Error::Invalid)}
    let mut obs=BTreeMap::new();
    for x in r.reports {
        let value=(x.count as u128,x.provenance);
        if let Some(old)=obs.get(&x.entity){if old!=&value{return Err(Error::Conflict)}}
        else {obs.insert(x.entity,value);}
    }
    if obs.len()!=members.len(){return Err(Error::Incomplete)}
    Ok(Snapshot{config:c,period:r.period,version:r.version,observations:obs})
}
fn allocate(s:&Snapshot,p:&Policy)->Result<BTreeMap<String,u128>,Error>{
    let v=sum(s.observations.values().map(|x|x.0))?;
    let m=match p{Policy::Fixed(b)=>if v==0{0}else{*b},Policy::Linear(k)=>k.checked_mul(v).ok_or(Error::Overflow)?};
    let mut a=BTreeMap::new(); let mut rem=Vec::new();
    for (i,(count,_)) in &s.observations {
        let n=m.checked_mul(*count).ok_or(Error::Overflow)?;
        let (q,r)=if v==0{(0,0)}else{(n/v,n%v)};
        a.insert(i.clone(),q);rem.push((i.clone(),r));
    }
    let l=m.checked_sub(sum(a.values().copied())?).ok_or(Error::Overflow)?;
    if l>rem.len() as u128{return Err(Error::Invalid)}
    rem.sort_by(|(i,x),(j,y)|y.cmp(x).then(i.cmp(j)));
    for (i,_) in rem.into_iter().take(l as usize){
        let x=a.get_mut(&i).ok_or(Error::Invalid)?;*x=x.checked_add(1).ok_or(Error::Overflow)?;
    }
    Ok(a)
}
impl Ledger {
    pub fn configure(&mut self,currency:&str,c:Config)->Result<(),Error>{
        if !id(currency){return Err(Error::Invalid)}
        let c=canonical(c)?;
        if let Some(old)=self.configs.get(currency){return if old==&c{Ok(())}else{Err(Error::Invalid)}}
        self.configs.insert(currency.into(),c);Ok(())
    }
    pub fn supply(&self,currency:&str)->u128{self.supplies.get(currency).copied().unwrap_or(0)}
    pub fn balance(&self,currency:&str,source:&str,entity:&str)->u128{self.balances.get(&(currency.into(),source.into(),entity.into())).copied().unwrap_or(0)}
    pub fn receipt_count(&self)->usize{self.receipts.len()}
    pub fn settle(&mut self,currency:&str,r:Request,p:Policy)->Result<Receipt,Error>{
        if !id(currency)||!valid_policy(&p){return Err(Error::Invalid)}
        let c=canonical(r.config.clone())?;
        if self.configs.get(currency)!=Some(&c){return Err(Error::Invalid)}
        let s=finalize(r,c)?;
        let key=(currency.to_owned(),s.period);
        if let Some(old)=self.receipts.get(&key){return Err(if old.snapshot==s&&old.policy==p{Error::AlreadySettled}else{Error::Conflict})}
        let allocation=allocate(&s,&p)?;
        let total=self.supply(currency).checked_add(sum(allocation.values().copied())?).ok_or(Error::Overflow)?;
        let mut staged=Vec::new();
        for (i,n) in &allocation{
            let value=self.balance(currency,&s.config.source,i).checked_add(*n).ok_or(Error::Overflow)?;
            staged.push(((currency.to_owned(),s.config.source.clone(),i.clone()),value));
        }
        let receipt=Receipt{snapshot:s,policy:p,allocation};
        for (key,value) in staged{self.balances.insert(key,value);}
        self.supplies.insert(currency.into(),total);
        self.receipts.insert(key,receipt.clone());Ok(receipt)
    }
}
#[cfg(test)]
mod tests;
