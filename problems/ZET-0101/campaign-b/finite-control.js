// Finite control + one counter, exact BigInt reference implementation.
const mod=(x,k)=>((x%k)+k)%k;
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
const lcm=(a,b)=>a/gcd(a,b)*b;
function compile(Q,k,H,high,low){
 const K=BigInt(k),B=BigInt(H),S=Q*k;
 const C=high.reduce((m,[_q,d])=>d<0n?(-d>m?-d:m):(d>m?d:m),0n);
 if(B<C||high.length!==S||low.length!==Q*H)throw Error("domain");
 const key=(q,n)=>q*k+Number(mod(n,K));
 const step=(q,n)=>{if(n===0n)return [0,0n];if(n<=B)return low[q*H+Number(n)-1];const [p,d]=high[key(q,n)];return [p,n+d]};
 const info=[];
 let p=K, queries=0,steps=0,lowVisits=0,skipped=0n;
 for(let s=0;s<S;s++){
  const seen=new Map(),offset=[];let x=s,z=0n;
  while(!seen.has(x)){
   seen.set(x,offset.length);offset.push(z);
   const [q,d]=high[x];z+=d;x=q*k+Number(mod(BigInt(x%k)+d,K));
  }
  const i=seen.get(x),u=offset[i],D=z-u;
  let A=0n,m=D;
  for(let j=0;j<=i;j++)if(offset[j]<A)A=offset[j];
  for(let j=i;j<offset.length;j++)if(offset[j]-u<m)m=offset[j]-u;
  const v=u+m+(D<0n?-D:0n),N=B+1n-(A<v?A:v),L=D<0n?-D:K;
  if(N<=B||N>B+BigInt(S)*C+1n||L%K!==0n)throw Error("bound");
  info.push({N,L,D});p=lcm(p,L);
 }
 function excursion(q,n){
  const seen=new Map(),hist=[];
  while(n>B){
   const s=key(q,n);
   if(seen.has(s)){
    const i=seen.get(s),prev=hist[i],D=n-prev;
    if(D>=0n)return null;
    let m=D;
    for(let j=i;j<hist.length;j++)if(hist[j]-prev<m)m=hist[j]-prev;
    const L=-D,cycles=n+m>B?(n+m-B-1n)/L+1n:0n;
    n-=cycles*L;skipped+=cycles*BigInt(hist.length-i);
    for(let j=i;j<hist.length;j++){[q,n]=step(q,n);steps++;if(n<=B)return [q,n];}
    throw Error("jump");
   }
   seen.set(s,hist.length);hist.push(n);[q,n]=step(q,n);steps++;
  }
  return [q,n];
 }
 const edges=low.map(([q,n])=>excursion(q,n));
 function bad(q,n){
  queries++;let v=excursion(q,n);const seen=new Set();
  while(v!==null&&v[1]!==0n){
   const i=v[0]*H+Number(v[1])-1;
   if(seen.has(i))return true;
   seen.add(i);lowVisits++;v=edges[i];
  }
  return v===null;
 }
 function residual(q){
  const monomials=[],rays=[];
  for(let r=0;r<k;r++){
   const {N,L}=info[q*k+r];let n=BigInt(r===0?k:r);
   for(;n<N;n+=K)if(bad(q,n))monomials.push(n);
   for(let j=0n;j<L;j+=K)if(bad(q,n+j))rays.push([n+j,L]);
  }
  return {monomials,rays};
 }
 return {info,p,residual,bad,excursion,stats:()=>({queries,steps,lowVisits,skipped})};
}
function has(g,n){return g.monomials.includes(n)||g.rays.some(([a,L])=>n>=a&&(n-a)%L===0n)}
function oracle(Q,k,H,high,low,q,n){
 const B=BigInt(H),K=BigInt(k),S=Q*k;
 const C=high.reduce((m,[_q,d])=>d<0n?(-d>m?-d:m):(d>m?d:m),0n);
 const M=low.reduce((m,[_q,a])=>a>m?a:m,n>B?n:B),bound=M+BigInt(S)*C,seen=new Set();let steps=0;
 while(n!==0n&&n<=bound){
  const key=q+":"+n;if(seen.has(key))break;seen.add(key);
  if(n<=B){[q,n]=low[q*H+Number(n)-1]}else{const [p,d]=high[q*k+Number(mod(n,K))];q=p;n+=d}
  steps++;
 }
 return {bad:n!==0n,steps};
}
function integral(bits,occupied){
 const B=bits+Math.ceil(Math.log2(bits+1))+2,M=BigInt(bits);
 let lo=0n,count=0n;
 for(let n=1n;n<=M;n++)if(occupied(n)){lo+=(1n<<BigInt(B-1-Number(n)))/(n+1n);count++}
 const hi=lo+count+((1n<<BigInt(B-bits-1))+M+1n)/(M+2n);
 if(hi-lo>(1n<<BigInt(B-bits)))throw Error("precision");
 return [String(lo),String(hi),B].join("/");
}
function run(){
 const rows=[];
 for(const k of [1,2]){
  const Q=2,H=1,options=[[0,0n],[0,1n],[1,1n],[0,2n],[1,2n]];
  const patterns=k===1?options.flatMap(a=>options.map(b=>[a,b])):[[options[0],options[0]],[options[1],options[0]],[options[2],options[3]],[options[4],options[2]],[options[3],options[4]]];
  let maps=0,functions=0,zeroFunctions=0,zeroMaps=0,comparisons=0,intervals=0,oracleSteps=0,queries=0,terms=0;
  for(let code=0;code<6**(Q*k);code++){
   let v=code;const high=Array.from({length:Q*k},()=>{const d=v%6;v=Math.floor(v/6);return [Math.floor(d/3),BigInt(d%3-1)]});
   for(const low of patterns){
    const c=compile(Q,k,H,high,low);let zero=true;
    const N=c.info.reduce((m,x)=>x.N>m?x.N:m,0n);
    for(let q=0;q<Q;q++){
     const g=c.residual(q);functions++;terms+=g.monomials.length+g.rays.length;
     if(g.monomials.length+g.rays.length===0)zeroFunctions++;else zero=false;
     for(let n=1n;n<N+3n*c.p;n++){
      const o=oracle(Q,k,H,high,low,q,n);
      if(has(g,n)!==o.bad||c.bad(q,n)!==o.bad)throw Error("residual");
      comparisons++;oracleSteps+=o.steps;
     }
     const a=integral(24,n=>has(g,n)),b=integral(24,n=>oracle(Q,k,H,high,low,q,n).bad);
     if(a!==b)throw Error("integral");intervals++;
    }
    queries+=c.stats().queries;maps++;if(zero)zeroMaps++;
   }
  }
  rows.push({k,maps,functions,zeroMaps,zeroFunctions,comparisons,intervals,oracleSteps,queries,terms});
 }
 // Alternating control states, decrement only on B->A: same n can differ by control.
 // Low state A1 succeeds, B1 loops. High A->B no change, B->A -1.
 const high=[[1,0n],[0,-1n]],low=[[0,0n],[1,1n]],c=compile(2,1,1,high,low);
 const a=c.residual(0),b=c.residual(1);
 // All n>=2 reach A1, so A all terminate; B1 alone fails.
 if(a.monomials.length||a.rays.length||!has(b,1n)||has(b,2n))throw Error("control distinction");
 const h=10n**30n;
 if(c.bad(0,h)||c.bad(1,h))throw Error("huge countdown");
 // Same counter n with two controls, A increments and B decrements.
 const x=compile(2,1,1,[[0,1n],[1,-1n]],[[0,0n],[0,0n]]);
 if(!x.bad(0,h)||x.bad(1,h))throw Error("escape");
 const stress={huge:String(h),skipped:String(c.stats().skipped),controlA:a.monomials.length+a.rays.length,controlB:b.monomials.length+b.rays.length,escape:true};
 return {rows,stress};
}
function report(){const {rows,stress}=run(),keys=Object.keys(rows[0]);return [keys.join("\t"),...rows.map(r=>keys.map(k=>r[k]).join("\t")),"# stress\t"+JSON.stringify(stress)].join("\n")+"\n";}
console.log(report().trimEnd());
