// Dependency-free BigInt residue-drift compiler and exact bounded oracle.
const mod=(n,k)=>((n%k)+k)%k;
function gcd(a,b){while(b){[a,b]=[b,a%b]}return a}
const lcm=(a,b)=>a/gcd(a,b)*b;
function compile(low,delta){
 const H=BigInt(low.length-1),k=BigInt(delta.length);
 const C=delta.reduce((m,x)=>{x=x<0n?-x:x;return x>m?x:m},0n);
 if(H<C||low[0]!==0n||low.some(x=>x<0n))throw Error("domain");
 const step=n=>n<=H?low[Number(n)]:n+delta[Number(mod(n,k))];
 let p=k;
 for(let r=0n;r<k;r++){
  let x=r,s=0n;const seen=new Map();
  while(!seen.has(x)){seen.set(x,s);const d=delta[Number(x)];s+=d;x=mod(x+d,k);}
  const D=s-seen.get(x);if(D<0n)p=lcm(p,-D);
 }
 const N=H+k*C+1n;
 let jumps=0,skipped=0n;
 // null means an infinite excursion entirely above H.
 function excursion(n){
  const seen=new Map(),history=[];
  while(n>H){
   const r=mod(n,k);
   if(seen.has(r)){
    const i=seen.get(r),prev=history[i],D=n-prev;
    if(D>=0n)return null;
    let m=D;
    for(let j=i;j<history.length;j++){const v=history[j]-prev;if(v<m)m=v;}
    const L=-D;
    const q=n+m>H?(n+m-H-1n)/L+1n:0n;
    n-=q*L;jumps++;skipped+=q*BigInt(history.length-i);
    for(let j=i;j<history.length;j++){n=step(n);if(n<=H)return n;}
    throw Error("negative cycle did not exit");
   }
   seen.set(r,history.length);history.push(n);n=step(n);
  }
  return n;
 }
 const edges=low.map((n,i)=>i===0?0n:excursion(n));
 function bad(n){
  n=excursion(n);const seen=new Set();
  while(n!==0n&&n!==null&&!seen.has(n)){seen.add(n);n=edges[Number(n)];}
  return n!==0n;
 }
 function coefficients(){
  const prefix=[],period=[];
  for(let n=1n;n<N;n++)if(bad(n))prefix.push(n);
  for(let n=N;n<N+p;n++)if(bad(n))period.push(n);
  return {prefix,period};
 }
 return {N,p,bad,step,coefficients,excursion,stats:()=>({jumps,skipped})};
}
function oracle(low,delta,n){
 const H=BigInt(low.length-1),k=BigInt(delta.length);
 const C=delta.reduce((m,x)=>{x=x<0n?-x:x;return x>m?x:m},0n);
 const M=low.reduce((m,x)=>x>m?x:m,n>H?n:H);
 const bound=M+k*C,seen=new Set();let steps=0;
 while(n!==0n&&n<=bound&&!seen.has(n)){
  seen.add(n);n=n<=H?low[Number(n)]:n+delta[Number(mod(n,k))];steps++;
 }
 return {bad:n!==0n,steps};
}
function run(){
 const rows=[];
 for(let k=1;k<=3;k++){
  let systems=0,zeros=0,comparisons=0,steps=0,periodic=0;
  for(let code=0;code<5**k;code++){
   let x=code;const delta=Array.from({length:k},()=>{const d=BigInt(x%5-2);x=Math.floor(x/5);return d});
   for(let a=0;a<=5;a++)for(let b=0;b<=5;b++){
    const low=[0n,BigInt(a),BigInt(b)],c=compile(low,delta),{prefix,period}=c.coefficients();
    const P=new Set(prefix),R=new Set(period);
    if(!P.size&&!R.size)zeros++;
    if(c.p>BigInt(k))periodic++;
    for(let n=1n;n<c.N+3n*c.p;n++){
     const pred=n<c.N?P.has(n):R.has(c.N+mod(n-c.N,c.p));
     const o=oracle(low,delta,n);
     if(pred!==o.bad||c.bad(n)!==o.bad)throw Error("classification mismatch");
     comparisons++;steps+=o.steps;
    }
    systems++;
   }
  }
  rows.push({k,systems,zeros,comparisons,steps,periodic});
 }
 const huge=10n**30n,c=compile([0n,0n,2n],[-2n]);
 const x=c.excursion(huge),y=c.excursion(huge+1n);
 if(x!==2n||y!==1n||!c.bad(huge)||c.bad(huge+1n))throw Error("large jump");
 return {rows,large:{even:String(x),odd:String(y),skipped:String(c.stats().skipped),N:String(c.N),p:String(c.p)}};
}
function report(){const {rows,large}=run(),keys=["k","systems","zeros","comparisons","steps","periodic"];return [keys.join("\t"),...rows.map(r=>keys.map(k=>r[k]).join("\t")),"# large\t"+JSON.stringify(large)].join("\n")+"\n";}
console.log(report().trimEnd());
