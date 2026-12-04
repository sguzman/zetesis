use std::{collections::BTreeMap,fs,io::{BufWriter,Write},path::Path};
use zet0071_c03::{domain,masks,encode,observe,stats,Pair};
fn main()->Result<(),Box<dyn std::error::Error>>{
    let out=Path::new("generated");fs::create_dir(out)?;
    let mut tab=BufWriter::new(fs::File::create(out.join("metrics.tsv"))?);
    let mut wit=BufWriter::new(fs::File::create(out.join("witnesses.tsv"))?);
    writeln!(tab,"b\tencoding\tmask\taliases\ttarget\tn\tfibers\tconflicts\tmax_fiber\tcorrect\taccuracy\tsigned_mse")?;
    writeln!(wit,"b\tencoding\tmask\ttarget\tp1\tq1\tn1\tp2\tq2\tn2\tobservation")?;
    let mut total=0usize;let mut transitions=0usize;let mut reports=0usize;let mut witnesses=0usize;
    for b in [6,8,10]{let rows=domain(b);total+=rows.len();assert!(total<=20000);
        let ms=masks(b);println!("domain\t{b}\t{}\t{}",rows.len(),ms.len());
        for gray in [false,true]{let e=if gray{"gray"}else{"binary"};
            for (&mask,names) in &ms{
                transitions=transitions.checked_add(rows.len()).unwrap();assert!(transitions<=5000000);
                let mut g:BTreeMap<u32,Vec<Pair>>=BTreeMap::new();
                for &r in &rows{g.entry(observe(encode(r.n,gray),mask)).or_default().push(r);}
                for bit in std::iter::once(None).chain((0..b).map(Some)){
                    let s=stats(&g,bit);let target=bit.map_or("p".into(),|j|format!("bit{j}"));
                    let mse=bit.map_or("NA".into(),|_|format!("{:.12}",s.mse));
                    writeln!(tab,"{b}\t{e}\t{mask:06x}\t{}\t{target}\t{}\t{}\t{}\t{}\t{}\t{:.12}\t{mse}",names.join(","),rows.len(),s.fibers,s.conflicts,s.max_fiber,s.correct,s.correct as f64/rows.len() as f64)?;
                    reports+=1;
                    if let Some((a,z))=s.witness{let o=observe(encode(a.n,gray),mask);assert_eq!(o,observe(encode(z.n,gray),mask));
                        writeln!(wit,"{b}\t{e}\t{mask:06x}\t{target}\t{}\t{}\t{}\t{}\t{}\t{}\t{o}",a.p,a.q,a.n,z.p,z.q,z.n)?;witnesses+=1;}
                    if mask==0||mask==(1<<(2*b))-1{if bit.is_none(){println!("control\t{b}\t{e}\t{mask:06x}\t{}\t{}\t{}",s.correct,rows.len(),s.conflicts);}}
                }
            }
        }
    }
    tab.flush()?;wit.flush()?;println!("completed\t{total}\t{transitions}\t{reports}\t{witnesses}");Ok(())
}
