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

// C04: bounded lookahead and carry compiler, with one-way transfer to B03.
function prepare(A){const c=compile(A.Q,A.k,A.H,A.high,A.low);return {...A,c,N:c.info.reduce((m,x)=>x.N>m?x.N:m,1n),p:c.p}}
function interpret(P,A,q,n,fast=false){
 let steps=0;const K=BigInt(P.k);
 while(n>BigInt(P.H)){
  const a=P.high[q*P.k+Number(n%K)];steps++;
  if(a.t==="a"){if(fast)return {bad:A.c.bad(a.q,n),steps};const o=oracle(A.Q,A.k,A.H,A.high,A.low,a.q,n);return {bad:o.bad,steps:steps+o.steps}}
  const v=(n+BigInt(a.d))/K;if(v<0n||v>=n)throw Error("decrease");n=v;q=a.q;
 }
 if(n<0n)throw Error("negative");
 return {bad:!!P.low[q*(P.H+1)+Number(n)],steps};
}
function hybrid(P,A,start){
 const K=BigInt(P.k),D=P.high.reduce((m,a)=>a.t==="d"?Math.max(m,Math.abs(a.d)):m,0);
 if(P.H<D||P.k<2||P.low.length!==P.Q*(P.H+1)||P.high.length!==P.Q*P.k)throw Error("domain");
 const B=BigInt(D+1),threshold=BigInt(P.H)>A.N-1n?BigInt(P.H):A.N-1n;
 let L=1,V=K;while(V<=threshold+B){V*=K;L++}
 const states=[],ids=new Map(),edges=[],h=[];let setupSteps=0,transfers=0,maxCarry=0n;
 const key=s=>s.t==="d"?["d",s.q,s.c,s.b,s.l].join(":"):["a",s.q,s.z,s.f].join(":");
 function intern(s){const z=key(s);if(ids.has(z))return ids.get(z);const i=states.length;ids.set(z,i);states.push(s);return i}
 function step(s,r){
  const R=BigInt(r);
  if(s.t==="a")return {t:"a",q:s.q,z:mod(s.z+R*s.f,A.p),f:mod(s.f*K,A.p)};
  if(s.l<L)return {...s,b:s.b+R*K**BigInt(s.l),l:s.l+1};
  const b=s.b+R*V,realResidue=Number(mod(s.b+s.c,K)),a=P.high[s.q*P.k+realResidue];
  if(a.t==="a"){transfers++;return {t:"a",q:a.q,z:mod(b+s.c,A.p),f:mod(V*K,A.p)}}
  const z=s.b%K+s.c+BigInt(a.d),c=(z-mod(z,K))/K;
  if(c < -B||c>B)throw Error("carry");
  const mag=c<0n?-c:c;if(mag>maxCarry)maxCarry=mag;
  return {t:"d",q:a.q,c,b:b/K,l:L};
 }
 function terminal(s){
  if(s.t==="a")return A.c.bad(s.q,A.N+mod(s.z-A.N,A.p));
  const n=s.b+s.c;if(n<0n)return false; // unreachable at canonical end, totalize padded words
  const a=interpret(P,A,s.q,n,true);setupSteps+=a.steps;return a.bad;
 }
 intern({t:"d",q:start,c:0n,b:0n,l:0});
 for(let i=0;i<states.length;i++){const s=states[i];h.push(terminal(s));edges.push(Array.from({length:P.k},(_,r)=>intern(step(s,r))));}
 function value(n){let q=0;while(n){q=edges[q][Number(n%K)];n/=K}return h[q]}
 // Positive canonical-word graph identity, with reachable prefixes and nonzero final digit.
 const seen=new Set([0]),queue=[{q:0,n:0n,p:1n}],zero={zero:true,witness:null};let graphEdges=0;
 outer:for(let i=0;i<queue.length;i++){const {q,n,p}=queue[i];for(let r=0;r<P.k;r++){graphEdges++;const t=edges[q][r],v=n+BigInt(r)*p;
  if(r&&h[t]){zero.zero=false;zero.witness=v;break outer}
  if(!seen.has(t)){seen.add(t);queue.push({q:t,n:v,p:p*K})}
 }}
 return {value,edges,h,zero,L,V,states:states.length,setupSteps,transfers,maxCarry,graphEdges};
}
const digit=(q,d)=>({t:"d",q,d}),transfer=q=>({t:"a",q});
function runC04(){
 const models=[
  prepare({Q:1,k:1,H:2,high:[[0,-2n]],low:[[0,0n],[0,2n]]}),
  prepare({Q:1,k:1,H:1,high:[[0,-1n]],low:[[0,0n]]}),
  prepare({Q:2,k:2,H:1,high:[[1,1n],[0,-1n],[0,0n],[1,-1n]],low:[[0,0n],[1,1n]]})
 ];
 const rows=[];
 let seed=20261210;const rand=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n};
 for(const [Q,k,H,D,trials] of [[1,2,1,1,16],[2,2,2,1,160],[2,3,2,2,120]]){
  let programs=0,functions=0,zeros=0,coeff=0,intervals=0,oracleSteps=0,states=0,maxStates=0,maxCarry=0,setupSteps=0,graphEdges=0,transferEdges=0;
  for(let trial=0;trial<trials;trial++)for(const A of models){
   const opts=[];for(let q=0;q<Q;q++)for(let d=-D;d<=D;d++)opts.push(digit(q,d));
   for(let q=0;q<A.Q;q++)opts.push(transfer(q));
   if(Q===1&&A.Q!==1&&trial>=16)continue;
   // Q=1,k=2 exhaustive only for one-control additive target (4^2); two-control target uses sampled 16 tables.
   let code=trial;
   const high=Array.from({length:Q*k},()=>{if(Q===1&&A.Q===1){const a=opts[code%opts.length];code=Math.floor(code/opts.length);return a}return opts[rand(opts.length)]});
   const masks=Q===1?[0,1,2,3]:[rand(1<<(Q*(H+1)))];
   for(const mask of masks){
    const P={Q,k,H,high,low:Array.from({length:Q*(H+1)},(_,i)=>(mask>>i)&1)};programs++;
    for(let q=0;q<Q;q++){
     const f=hybrid(P,A,q);functions++;states+=f.states;maxStates=Math.max(maxStates,f.states);maxCarry=Math.max(maxCarry,Number(f.maxCarry));setupSteps+=f.setupSteps;graphEdges+=f.graphEdges;transferEdges+=f.transfers;
     if(f.zero.zero)zeros++;else if(!interpret(P,A,q,f.zero.witness,true).bad)throw Error("witness");
     const refs=new Map();for(let n=0n;n<=128n;n++){const o=interpret(P,A,q,n);refs.set(n,o.bad);if(f.value(n)!==o.bad)throw Error("coefficient "+JSON.stringify({Q,k,H,trial,q,n:String(n)}));if(n>0n&&o.bad&&f.zero.zero)throw Error("zero");coeff++;oracleSteps+=o.steps;}
     if(integral(32,n=>f.value(n))!==integral(32,n=>refs.get(n)))throw Error("interval");
     intervals++;
    }
   }
  }
  rows.push({Q,k,H,D,programs,functions,zeros,coeff,intervals,oracleSteps,states,maxStates,maxCarry,setupSteps,graphEdges,transferEdges});
 }
 const A=models[1],P={Q:1,k:2,H:2,high:[transfer(0),digit(0,1)],low:[0,0,1]},f=hybrid(P,A,0);
 for(let n=1n;n<=1024n;n++){const x=n-1n,expected=x>0n&&(x&(x-1n))===0n;if(f.value(n)!==expected||interpret(P,A,0,n).bad!==expected)throw Error("shifted powers")}
 const h=(1n<<200n)+1n;if(!f.value(h)||f.value(h+1n)||!interpret(P,A,0,h).bad||f.zero.zero)throw Error("huge");
 // Explicit outside grammar: n->floor((n+3)/2), n=3 is a fixed point above H=1.
 let rejected=false;try{hybrid({Q:1,k:2,H:1,high:[digit(0,3),digit(0,3)],low:[0,0]},A,0)}catch(e){rejected=e.message==="domain"}if(!rejected||((3n+3n)/2n)!==3n)throw Error("guard");
 const stress={case:"shifted-powers",states:f.states,lookahead:f.L,maxCarry:String(f.maxCarry),witness:String(f.zero.witness),huge:String(h),checks:1024,rejectedNondecreasing:rejected};
 return {rows,stress};
}
function reportC04(){const {rows,stress}=runC04(),keys=Object.keys(rows[0]);return [keys.join("\t"),...rows.map(r=>keys.map(k=>r[k]).join("\t")),"# stress\t"+JSON.stringify(stress)].join("\n")+"\n";}
console.log(reportC04().trimEnd());
