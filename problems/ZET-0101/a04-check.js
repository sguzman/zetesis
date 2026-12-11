// Exact finite controls for A04, dependency-free.
function run(){
 const rows=[];
 for(let n=1;n<=4;n++){
  let matrices=0,aeTrue=0,eaTrue=0,eaNotAe=0,aeNotEa=0,checks=0;
  const weight=i=>1n<<BigInt(n-1-i);
  for(let mask=0;mask<2**(n*n);mask++){
   const q=(i,j)=>((mask>>>(i*n+j))&1)===1;
   const indices=Array.from({length:n},(_,i)=>i);
   const ae=indices.every(i=>indices.some(j=>q(i,j)));
   const ea=indices.some(i=>indices.every(j=>q(i,j)));
   let outerFailure=0n,outerSuccess=0n;
   let allRowFailures=1n,allRowSuccesses=1n;
   for(let i=0;i<n;i++){
    let bad=0n,good=0n;
    for(let j=0;j<n;j++)if(q(i,j))good+=weight(j);else bad+=weight(j);
    if(good===0n)outerFailure+=weight(i);
    if(bad===0n)outerSuccess+=weight(i);
    allRowFailures*=bad===0n?0n:1n;
    allRowSuccesses*=good===0n?0n:1n;
   }
   if((outerFailure===0n)!==ae)throw Error("forall exists");
   if((outerSuccess>0n)!==ea)throw Error("exists forall");
   if((allRowFailures===0n)!==ea)throw Error("exists forall zero");
   if((allRowSuccesses===1n)!==ae)throw Error("forall exists product");
   checks+=4;matrices++;
   if(ae)aeTrue++;if(ea)eaTrue++;
   if(ea&&!ae)eaNotAe++;if(ae&&!ea)aeNotEa++;
  }
  rows.push({n,matrices,aeTrue,eaTrue,eaNotAe,aeNotEa,checks});
 }
 let gates=0;
 for(let a=0n;a<=8n;a++)for(let b=0n;b<=8n;b++){
  const p=a===0n,q=b===0n;
  if((a+b===0n)!==(p&&q))throw Error("and");
  if((a*b===0n)!==(p||q))throw Error("or");
  gates+=2;
 }
 return {rows,gates};
}
function report(){
 const {rows,gates}=run(),keys=["n","matrices","aeTrue","eaTrue","eaNotAe","aeNotEa","checks"];
 return [keys.join("\t"),...rows.map(r=>keys.map(k=>r[k]).join("\t")),"# scalar_gate_checks\t"+gates].join("\n")+"\n";
}
console.log(report().trimEnd());
