// Dependency-free BigInt residue-drift compiler and exact bounded oracle.
const mod=(n,k)=>((n%k)+k)%k;
function gcd(a,b){while(b){[a,b]=[b,a%b]}return a}
const lcm=(a,b)=>a/gcd(a,b)*b;
function compile(low,delta){
 const H=BigInt(low.length-1),k=BigInt(delta.length);
 const C=delta.reduce((m,x)=>{x=x<0n?-x:x;return x>m?x:m},0n);
 if(H<C||low[0]!==0n||low.some(x=>x<0n))throw Error("domain");
 let transitions=0,edgesVisited=0,queries=0,residueSteps=0;
 const step=n=>{transitions++;return n<=H?low[Number(n)]:n+delta[Number(mod(n,k))];};
 let p=k;
 for(let r=0n;r<k;r++){
  let x=r,s=0n;const seen=new Map();
  while(!seen.has(x)){residueSteps++;seen.set(x,s);const d=delta[Number(x)];s+=d;x=mod(x+d,k);}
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
  queries++;n=excursion(n);const seen=new Set();
  while(n!==0n&&n!==null&&!seen.has(n)){edgesVisited++;seen.add(n);n=edges[Number(n)];}
  return n!==0n;
 }
 function coefficients(){
  const prefix=[],period=[];
  for(let n=1n;n<N;n++)if(bad(n))prefix.push(n);
  for(let n=N;n<N+p;n++)if(bad(n))period.push(n);
  return {prefix,period};
 }
 return {N,p,bad,step,coefficients,excursion,stats:()=>({jumps,skipped,transitions,edgesVisited,queries,residueSteps})};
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

function compact(c,low,delta){
 const H=BigInt(low.length-1),k=BigInt(delta.length);
 const monomials=[],rays=[];let localSteps=0;
 for(let r=0n;r<k;r++){
  let x=r,s=0n;const seen=new Map(),offset=[];
  while(!seen.has(x)){
   localSteps++;seen.set(x,offset.length);offset.push(s);
   const d=delta[Number(x)];s+=d;x=mod(x+d,k);
  }
  const i=seen.get(x),u=offset[i],D=s-u;
  let A=0n,m=D;
  for(let j=0;j<=i;j++)if(offset[j]<A)A=offset[j];
  for(let j=i;j<offset.length;j++)if(offset[j]-u<m)m=offset[j]-u;
  const candidate=u+m+(D<0n?-D:0n);
  const N=H+1n-(A<candidate?A:candidate);
  const L=D<0n?-D:k;
  if(N>c.N||N<=H||L%k!==0n||c.p%L!==0n)throw Error("local bound");
  const first=r===0n?k:r;
  let n=first;
  for(;n<N;n+=k)if(c.bad(n))monomials.push(n);
  for(let j=0n;j<L;j+=k)if(c.bad(n+j))rays.push([n+j,L]);
 }
 return {monomials,rays,localSteps};
}
function global(c){
 const {prefix,period}=c.coefficients();
 return {monomials:prefix,rays:period.map(n=>[n,c.p])};
}
function has(g,n){
 return g.monomials.includes(n)||g.rays.some(([a,L])=>n>=a&&(n-a)%L===0n);
}
function interval(bits,emit){
 const M=BigInt(bits),B=bits+Math.ceil(Math.log2(bits+1))+2;
 let lo=0n,count=0,scans=0;
 const add=n=>{if(n<=0n||n>M)throw Error("weight index");lo+=(1n<<BigInt(B-1-Number(n)))/(n+1n);count++;};
 scans=emit(add,M);
 if(count>bits)throw Error("overlap");
 const v=1n<<BigInt(B-bits-1);
 const tail=(v+M+1n)/(M+2n),hi=lo+BigInt(count)+tail;
 if((hi-lo)>(1n<<BigInt(B-bits)))throw Error("precision");
 return {lo,hi,B,count,scans};
}
function evaluate(g,bits){
 return interval(bits,(add,M)=>{
  let scans=0;
  for(const n of g.monomials){scans++;if(n<=M)add(n);}
  for(const [a,L] of g.rays){scans++;for(let n=a;n<=M;n+=L){add(n);scans++;}}
  return scans;
 });
}
function direct(low,delta,bits){
 let transitions=0;
 const v=interval(bits,(add,M)=>{
  for(let n=1n;n<=M;n++){const o=oracle(low,delta,n);transitions+=o.steps;if(o.bad)add(n);}
  return Number(M);
 });
 return {...v,transitions};
}
function equal(a,b){if(a.lo!==b.lo||a.hi!==b.hi||a.B!==b.B||a.count!==b.count)throw Error("interval mismatch");}
function trial(low,delta,bits,globalLimit=20000n){
 const c=compile(low,delta),g=compact(c,low,delta),cs=c.stats();
 const a=evaluate(g,bits),d=direct(low,delta,bits);equal(a,d);
 let gs=null,b=null,G=null;
 if(c.N+c.p-1n<=globalLimit){const x=compile(low,delta);G=global(x);gs=x.stats();b=evaluate(G,bits);equal(a,b);}
 let comparisons=0;
 if(c.p<=100n){for(let n=1n;n<c.N+3n*c.p;n++){const expected=oracle(low,delta,n).bad;if(has(g,n)!==expected||(G&&has(G,n)!==expected))throw Error("coefficient mismatch");comparisons++;}}
 return {c,g,cs,a,d,gs,b,G,comparisons};
}
function runB02(){
 const rows=[];
 for(let k=1;k<=3;k++){
  let maps=0,checks=0,intervals=0,compactQueries=0,globalQueries=0,compactTransitions=0,globalTransitions=0,compactEdges=0,globalEdges=0,directTransitions=0,compactResidue=0,globalResidue=0,compactTerms=0,globalTerms=0,compactScans=0,globalScans=0,weights=0;
  for(let code=0;code<5**k;code++){
   let x=code;const delta=Array.from({length:k},()=>{const d=BigInt(x%5-2);x=Math.floor(x/5);return d});
   for(let a=0;a<=5;a++)for(let b=0;b<=5;b++){
    const t=trial([0n,BigInt(a),BigInt(b)],delta,24);
    maps++;checks+=t.comparisons;intervals+=2;compactQueries+=t.cs.queries;globalQueries+=t.gs.queries;compactTransitions+=t.cs.transitions;globalTransitions+=t.gs.transitions;compactEdges+=t.cs.edgesVisited;globalEdges+=t.gs.edgesVisited;directTransitions+=t.d.transitions;compactResidue+=t.cs.residueSteps+t.g.localSteps;globalResidue+=t.gs.residueSteps;compactTerms+=t.g.monomials.length+t.g.rays.length;globalTerms+=t.G.monomials.length+t.G.rays.length;compactScans+=t.a.scans;globalScans+=t.b.scans;weights+=t.a.count;
   }
  }
  rows.push({k,maps,checks,intervals,compactQueries,globalQueries,compactTransitions,globalTransitions,compactEdges,globalEdges,directTransitions,compactResidue,globalResidue,compactTerms,globalTerms,compactScans,globalScans,weights});
 }
 const stress=[];
 for(const [name,ds] of [["coprime4",[3,5,7,11]],["coprime6",[5,7,11,13,17,19]],["mixed3",[1,-1,-2]]]){
  const k=ds.length,delta=name==="mixed3"?ds.map(BigInt):ds.map(x=>-BigInt(k*x));
  const H=Math.max(...delta.map(x=>Number(x<0n?-x:x)));
  const low=Array.from({length:H+1},(_,n)=>n===0?0n:n%3===0?BigInt(n):0n);
  for(const bits of [32,128,512]){
   const t=trial(low,delta,bits);
   stress.push({name,bits,globalP:String(t.c.p),globalQueriesBound:String(t.c.N+t.c.p-1n),compactQueries:t.cs.queries,globalQueries:t.gs?.queries??"not-run",compactTransitions:t.cs.transitions,globalTransitions:t.gs?.transitions??"not-run",directTransitions:t.d.transitions,compactEdges:t.cs.edgesVisited,globalEdges:t.gs?.edgesVisited??"not-run",compactResidue:t.cs.residueSteps+t.g.localSteps,globalResidue:t.gs?.residueSteps??"not-run",compactTerms:t.g.monomials.length+t.g.rays.length,globalTerms:t.G?t.G.monomials.length+t.G.rays.length:"not-run",compactScans:t.a.scans,globalScans:t.b?.scans??"not-run",weights:t.a.count,B:t.a.B,lo:String(t.a.lo),hi:String(t.a.hi)});
  }
 }
 return {rows,stress};
}
function tsv(rows){const keys=Object.keys(rows[0]);return [keys.join("\t"),...rows.map(r=>keys.map(k=>r[k]).join("\t"))].join("\n")+"\n";}
function reportB02(){const {rows,stress}=runB02();return {small:tsv(rows),stress:tsv(stress)};}
console.log(JSON.stringify(reportB02()));
