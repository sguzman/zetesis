use std::{collections::BTreeSet,path::Path};
use zet0071_campaign_b::data::{read,cases,Row};
fn factors(rows:&[Row])->BTreeSet<u32>{rows.iter().flat_map(|r|[u32::from(r.p),r.q]).collect()}
fn products(rows:&[Row])->BTreeSet<u32>{rows.iter().map(|r|r.n).collect()}
fn main()->Result<(),Box<dyn std::error::Error>>{
    let a:Vec<_>=std::env::args().collect();if a.len()!=4&&a.len()!=5{return Err("usage: audit NEW_DATA A_PRIMARY A_REPLICATION [B_PRIMARY]".into());}
    let splits=["train","validation","test"];
    let b:Vec<_>=splits.iter().map(|s|read(Path::new(&a[1]),s)).collect::<Result<_,_>>()?;
    for i in 0..3{for j in i+1..3{
        if !factors(&b[i]).is_disjoint(&factors(&b[j]))||!products(&b[i]).is_disjoint(&products(&b[j])){return Err("within B leakage".into());}
    }}
    for old in &a[2..]{for (i,s) in splits.iter().enumerate(){let r=read(Path::new(old),s)?;
        for (j,t) in splits.iter().enumerate(){
            let f=factors(&r).intersection(&factors(&b[j])).count();
            let n=products(&r).intersection(&products(&b[j])).count();
            println!("overlap\t{old}\t{}\t{t}\t{f}\t{n}",splits[i]);
            if n!=0{return Err("old product overlap".into());}
        }
    }}
    if a.len()==4{let c=cases(&b[0])?;println!("matched_inverse_cases={} decoys_per_case=8",c.len());}
    Ok(())
}
