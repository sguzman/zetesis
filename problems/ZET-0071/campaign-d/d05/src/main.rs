use std::{collections::BTreeSet,fs,io::{BufWriter,Write}};
const MODS:[i64;5]=[3,5,7,11,13];
const NAMES:[&str;6]=["binary","gray","binary-q2","gray-q2","residue","onehot"];
const COLS:[usize;6]=[13,13,79,79,6,40];
const BITS:[usize;6]=[12,12,78,78,16,39];
const UPPER:[usize;6]=[11,12,14,14,6,14];
const CAP:u64=1_000_000;
#[derive(Default)]struct Cost(u64);
impl Cost {
 fn tick(&mut self){self.0=self.0.checked_add(1).unwrap();assert!(self.0<=CAP);}
 fn add(&mut self,a:i64,b:i64,p:i64)->i64{self.tick();(a+b).rem_euclid(p)}
 fn sub(&mut self,a:i64,b:i64,p:i64)->i64{self.tick();(a-b).rem_euclid(p)}
 fn mul(&mut self,a:i64,b:i64,p:i64)->i64{self.tick();a.checked_mul(b).unwrap().rem_euclid(p)}
 fn inv(&mut self,a:i64,p:i64)->i64{assert_ne!(a,0);let(mut x,mut k,mut y)=(a,p-2,1);while k>0{if k&1==1{y=self.mul(y,x,p);}k>>=1;if k>0{x=self.mul(x,x,p);}}y}
}
fn features(n:u32,k:usize)->Vec<i64>{
 assert!((2048..4096).contains(&n));let mut v=vec![1];
 if k<4 {let x=if k%2==1{n^(n>>1)}else{n};let b:Vec<i64>=(0..12).map(|i|((x>>i)&1)as i64).collect();v.extend(&b);
 if k>=2{for i in 0..12{for j in i+1..12{v.push(b[i]*b[j]);}}}
 }else{for m in MODS{let z=i64::from(n)%m;if k==4{v.push(z)}else{v.extend((0..m).map(|j|i64::from(j==z)));}}}
 assert_eq!(v.len(),COLS[k]);v
}
fn rank(a:&[Vec<i64>],p:i64,c:&mut Cost)->(Vec<usize>,Vec<usize>){
 let mut a=a.to_vec();let mut ids:Vec<_>=(0..a.len()).collect();let(mut rows,mut cols)=(vec![],vec![]);
 for j in 0..a[0].len(){let k=rows.len();if k==a.len(){break;}let Some(i)=(k..a.len()).find(|&i|a[i][j].rem_euclid(p)!=0)else{continue};
 a.swap(k,i);ids.swap(k,i);rows.push(ids[k]);cols.push(j);
 let inv=c.inv(a[k][j].rem_euclid(p),p);for t in j..a[0].len(){a[k][t]=c.mul(a[k][t],inv,p);}
 for i in k+1..a.len(){let z=a[i][j];if z==0{continue;}for t in j..a[0].len(){let q=c.mul(z,a[k][t],p);a[i][t]=c.sub(a[i][t],q,p);}}
 }(rows,cols)
}
// Independent determinant via fraction-free Bareiss over integer entries.
// Each exact division is counted separately as integer work, not a field operation.
// For <=14 rows, Hadamard bound and checked i128 arithmetic protect intermediates.
fn determinant(a:&[Vec<i64>],rs:&[usize],cs:&[usize])->(i128,u64){
 let n=rs.len();assert_eq!(n,cs.len());if n==0{return(1,0)}
 let mut b:Vec<Vec<i128>>=rs.iter().map(|&i|cs.iter().map(|&j|i128::from(a[i][j])).collect()).collect();
 let(mut prev,mut sign,mut ops)=(1i128,1i128,0u64);
 for k in 0..n-1{let Some(i)=(k..n).find(|&i|b[i][k]!=0)else{return(0,ops)};if i!=k{b.swap(i,k);sign=-sign;}
 let pivot=b[k][k];for i in k+1..n{for j in k+1..n{let v=b[i][j].checked_mul(pivot).unwrap().checked_sub(b[i][k].checked_mul(b[k][j]).unwrap()).unwrap();assert_eq!(v%prev,0);b[i][j]=v/prev;ops+=4;}b[i][k]=0;}prev=pivot;
 }(b[n-1][n-1].checked_mul(sign).unwrap(),ops)
}
fn join(v:&[usize])->String{v.iter().map(|x|x.to_string()).collect::<Vec<_>>().join(",")}
fn main()->std::io::Result<()>{
 let ns:Vec<_>=zet0071_c03::domain(6).into_iter().map(|r|r.n).collect();assert_eq!(ns.len(),14);
 fs::create_dir("generated")?;let mut out=BufWriter::new(fs::File::create("generated/results.tsv")?);let mut mat=BufWriter::new(fs::File::create("generated/matrices.tsv")?);let mut cert=BufWriter::new(fs::File::create("generated/certificates.tsv")?);
 writeln!(out,"map\trows\tcols\tbits\tdistinct\tupper\trank101\trank103\tfield_ops\taudit_integer_ops\tbit_extracts\tgray_xors\tpair_products\tremainders\tonehot_comparisons")?;
 writeln!(mat,"map\trow\tn\tfeatures")?;writeln!(cert,"map\tprime\trank\trows\tcolumns\tdet_integer\tdet_mod\taudit_integer_ops")?;
 let mut c=Cost::default();let mut audit=0;
 for k in 0..6{let a:Vec<_>=ns.iter().map(|&n|features(n,k)).collect();let distinct=a.iter().collect::<BTreeSet<_>>().len();assert_eq!(distinct,14);
 for(i,row)in a.iter().enumerate(){writeln!(mat,"{}\t{}\t{}\t{}",NAMES[k],i,ns[i],row.iter().map(|x|x.to_string()).collect::<Vec<_>>().join(","))?;}
 let before=c.0;let old=audit;let mut ranks=vec![];
 for p in [101,103]{let(rs,cs)=rank(&a,p,&mut c);let(det,ops)=determinant(&a,&rs,&cs);audit+=ops;assert!(c.0+audit<=CAP);let residue=det.rem_euclid(i128::from(p));assert_ne!(residue,0);assert!(rs.len()<=UPPER[k]);ranks.push(rs.len());writeln!(cert,"{}\t{}\t{}\t{}\t{}\t{}\t{}\t{}",NAMES[k],p,rs.len(),join(&rs),join(&cs),det,residue,ops)?;}
 let line=format!("{}\t14\t{}\t{}\t{}\t{}\t{}\t{}\t{}\t{}\t{}\t{}\t{}\t{}\t{}",NAMES[k],COLS[k],BITS[k],distinct,UPPER[k],ranks[0],ranks[1],c.0-before,audit-old,if k<4{168}else{0},if k<4&&k%2==1{14}else{0},if (2..4).contains(&k){924}else{0},if k>=4{70}else{0},if k==5{546}else{0});writeln!(out,"{line}")?;println!("{line}");
 }println!("TOTAL\tfield_ops={}\taudit_integer_ops={}\tcombined={}",c.0,audit,c.0+audit);Ok(())
}
#[cfg(test)]mod tests{use super::*;
 #[test]fn dimensions(){for k in 0..6{assert_eq!(features(2491,k).len(),COLS[k]);}assert_eq!(MODS.iter().product::<i64>(),15015);}
 #[test]fn exact_minor(){let a=vec![vec![1,2],vec![3,4]];let mut c=Cost::default();let(r,s)=rank(&a,101,&mut c);assert_eq!(r.len(),2);assert_eq!(determinant(&a,&r,&s).0,-2);}
 #[test]fn deficient_modular(){let mut c=Cost::default();assert_eq!(rank(&[vec![101]],101,&mut c).0.len(),0);assert_eq!(determinant(&[vec![101]],&[0],&[0]).0,101);}
 #[test]fn constant_dependencies(){for n in zet0071_c03::domain(6).into_iter().map(|r|r.n){let a=features(n,0);assert_eq!((a[1],a[12]),(1,1));let b=features(n,1);assert_eq!(b[12],1);let v=features(n,5);let mut off=1;for m in MODS{assert_eq!(v[off..off+m as usize].iter().sum::<i64>(),1);off+=m as usize;}}}
}
