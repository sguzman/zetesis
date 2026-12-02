use super::*;
fn config(ids:&[&str])->Config{Config{source:"video".into(),metric:"views".into(),cohort:ids.iter().map(|s|s.to_string()).collect()}}
fn request(ids:&[&str],obs:&[(&str,i128)])->Request{Request{config:config(ids),period:1,version:1,reports:obs.iter().map(|(i,n)|Report{entity:i.to_string(),count:*n,provenance:"p".into()}).collect()}}
fn abc(a:i128,b:i128,c:i128)->Request{request(&["a","b","c"],&[("a",a),("b",b),("c",c)])}
fn ledger(r:&Request)->Ledger{let mut l=Ledger::default();l.configure("X",r.config.clone()).unwrap();l}
fn expect(l:&mut Ledger,currency:&str,r:Request,p:Policy,want:&[(&str,u128)]){
    let before=l.clone();let period=r.period;let source=r.config.source.clone();
    let rec=l.settle(currency,r,p).unwrap();
    let expected:BTreeMap<String,u128>=want.iter().map(|(i,v)|(i.to_string(),*v)).collect();
    assert_eq!(rec.allocation,expected);assert_eq!(l.receipts.get(&(currency.into(),period)),Some(&rec));
    assert_eq!(l.receipt_count(),before.receipt_count()+1);
    assert_eq!(l.supply(currency),before.supply(currency)+want.iter().map(|x|x.1).sum::<u128>());
    for (i,n) in want{assert_eq!(l.balance(currency,&source,i),before.balance(currency,&source,i)+n);}
}
fn fresh(r:Request,p:Policy,want:&[(&str,u128)]){let mut l=ledger(&r);expect(&mut l,"X",r,p,want)}
fn err(l:&mut Ledger,r:Request,p:Policy,e:Error){let before=l.clone();assert_eq!(l.settle("X",r,p),Err(e));assert_eq!(*l,before)}
fn reject(r:Request,p:Policy,e:Error){let mut l=ledger(&r);err(&mut l,r,p,e)}
fn settled()->Ledger{let r=abc(2,1,0);let mut l=ledger(&r);expect(&mut l,"X",r,Policy::Fixed(10),&[("a",7),("b",3),("c",0)]);l}
const ZERO:[(&str,u128);3]=[("a",0),("b",0),("c",0)];
const TEN:[(&str,u128);3]=[("a",7),("b",3),("c",0)];
const TWO:[(&str,u128);3]=[("a",1),("b",1),("c",0)];
#[test]fn v01(){fresh(abc(600,300,100),Policy::Fixed(1000),&[("a",600),("b",300),("c",100)])}
#[test]fn v02(){fresh(abc(0,0,0),Policy::Fixed(1000),&ZERO)}
#[test]fn v03(){reject(request(&["a","b","c"],&[("a",0),("c",0)]),Policy::Fixed(1000),Error::Incomplete)}
#[test]fn v04(){fresh(abc(2,1,0),Policy::Fixed(10),&TEN)}
#[test]fn v05(){fresh(abc(1,1,1),Policy::Fixed(2),&TWO)}
#[test]fn v06(){let mut r=abc(1,1,1);r.reports.reverse();fresh(r,Policy::Fixed(2),&TWO)}
#[test]fn v07(){fresh(abc(2,1,0),Policy::Linear(3),&[("a",6),("b",3),("c",0)])}
#[test]fn v08(){fresh(abc(20,10,0),Policy::Fixed(10),&TEN)}
#[test]fn v09(){fresh(abc(0,0,0),Policy::Linear(3),&ZERO)}
#[test]fn v10(){err(&mut settled(),abc(2,1,0),Policy::Fixed(10),Error::AlreadySettled)}
#[test]fn v11(){let mut r=abc(3,1,0);r.version=2;err(&mut settled(),r,Policy::Fixed(10),Error::Conflict)}
#[test]fn v12(){err(&mut settled(),abc(2,1,0),Policy::Fixed(11),Error::Conflict)}
#[test]fn v13(){reject(request(&["a","b","c"],&[("a",2),("a",3),("b",1),("c",0)]),Policy::Fixed(10),Error::Conflict)}
#[test]fn v14(){let mut r=abc(2,1,0);r.reports.push(r.reports[0].clone());fresh(r,Policy::Fixed(10),&TEN)}
#[test]fn v15(){reject(request(&["a","b","c"],&[("a",2),("b",1),("c",0),("d",9)]),Policy::Fixed(10),Error::Invalid)}
#[test]fn v16(){reject(abc(2,-1,0),Policy::Fixed(10),Error::Invalid)}
#[test]fn v17(){fresh(abc(2,1,0),Policy::Fixed(0),&ZERO)}
#[test]fn v18(){let r=abc(2,1,0);let mut l=ledger(&r);l.configure("Y",r.config.clone()).unwrap();expect(&mut l,"X",r.clone(),Policy::Fixed(10),&TEN);let before=l.clone();expect(&mut l,"Y",r,Policy::Linear(3),&[("a",6),("b",3),("c",0)]);assert_eq!(l.supply("X"),10);assert_eq!(l.receipts.get(&("X".into(),1)),before.receipts.get(&("X".into(),1)));for (i,n) in TEN{assert_eq!(l.balance("X","video",i),n)}}
#[test]fn v19(){let r=abc(0,0,0);let mut l=ledger(&r);expect(&mut l,"X",r.clone(),Policy::Fixed(1000),&ZERO);err(&mut l,r,Policy::Fixed(1000),Error::AlreadySettled)}
#[test]fn v20(){reject(abc(1_000_000_001,1,0),Policy::Fixed(10),Error::Invalid)}
#[test]fn v21(){fresh(abc(1,1,1),Policy::Fixed(1),&[("a",1),("b",0),("c",0)])}
fn large(p:Policy,n:u128){let ids:Vec<String>=(0..100).map(|i|format!("e{i:03}")).collect();let refs:Vec<&str>=ids.iter().map(String::as_str).collect();let obs:Vec<_>=refs.iter().map(|i|(*i,1_000_000_000)).collect();let want:Vec<_>=refs.iter().map(|i|(*i,n)).collect();fresh(request(&refs,&obs),p,&want)}
#[test]fn v22(){large(Policy::Linear(1_000_000),1_000_000_000_000_000)}
#[test]fn v23(){large(Policy::Fixed(1_000_000_000),10_000_000)}
#[test]fn v24(){let r=request(&[],&[]);let mut l=Ledger::default();let before=l.clone();assert_eq!(l.configure("X",r.config.clone()),Err(Error::Invalid));assert_eq!(l,before);err(&mut l,r,Policy::Fixed(10),Error::Invalid)}
#[test]fn v25(){let r=request(&["a","a","b"],&[("a",1),("b",1)]);let mut l=Ledger::default();let before=l.clone();assert_eq!(l.configure("X",r.config.clone()),Err(Error::Invalid));assert_eq!(l,before);err(&mut l,r,Policy::Fixed(10),Error::Invalid)}
#[test]fn v26(){let mut r=request(&["a","b"],&[("a",1),("a",1),("b",0)]);r.reports[1].provenance="q".into();reject(r,Policy::Fixed(10),Error::Conflict)}
#[test]fn v27(){err(&mut settled(),abc(3,1,0),Policy::Fixed(10),Error::Conflict)}
#[test]fn v28(){let mut r=abc(2,1,0);r.reports[0].provenance="q".into();err(&mut settled(),r,Policy::Fixed(10),Error::Conflict)}
#[test]fn v29(){let mut r=abc(2,1,0);r.period=2;let mut l=settled();expect(&mut l,"X",r,Policy::Fixed(10),&TEN);assert_eq!(l.supply("X"),20);assert_eq!(l.balance("X","video","a"),14);assert_eq!(l.balance("X","video","b"),6)}
#[test]fn v30(){let mut r=abc(2,1,0);r.config.source="other".into();err(&mut settled(),r,Policy::Fixed(10),Error::Invalid);err(&mut settled(),request(&["a","b"],&[("a",2),("b",1)]),Policy::Fixed(10),Error::Invalid)}
#[test]fn v31(){fresh(request(&["a","b"],&[("a",1),("b",1)]),Policy::Linear(0),&[("a",0),("b",0)])}
#[test]fn v32(){reject(abc(2,1,0),Policy::Fixed(1_000_000_001),Error::Invalid)}
#[test]fn v33(){reject(abc(2,1,0),Policy::Linear(1_000_001),Error::Invalid)}
#[test]fn v34(){reject(request(&["a","b"],&[("a",2),("a",3)]),Policy::Fixed(10),Error::Conflict)}
#[test]fn v35(){reject(request(&["a","b"],&[("a",2),("a",3),("d",9)]),Policy::Fixed(10),Error::Invalid)}
#[test]fn v36(){let mut r=abc(2,1,0);r.period=0;reject(r,Policy::Fixed(10),Error::Invalid);let mut r=abc(2,1,0);r.version=0;reject(r,Policy::Fixed(10),Error::Invalid)}
#[test]fn v37(){let mut r=abc(2,1,0);r.reports[0].provenance.clear();reject(r,Policy::Fixed(10),Error::Invalid);let mut r=abc(2,1,0);r.reports[0].entity="a b".into();reject(r,Policy::Fixed(10),Error::Invalid)}
#[test]fn v38(){let r=abc(1,0,0);let mut l=ledger(&r);l.balances.insert(("X".into(),"video".into(),"a".into()),u128::MAX);l.supplies.insert("X".into(),u128::MAX);err(&mut l,r,Policy::Fixed(1),Error::Overflow)}
#[test]fn v39(){let mut r=abc(2,1,0);r.reports.reverse();r.reports.push(r.reports[0].clone());err(&mut settled(),r,Policy::Fixed(10),Error::AlreadySettled)}
#[test]fn v40(){let r=abc(0,0,0);let mut l=ledger(&r);expect(&mut l,"X",r,Policy::Fixed(1000),&ZERO);let mut r=abc(1,0,0);r.version=2;err(&mut l,r,Policy::Fixed(1000),Error::Conflict)}
