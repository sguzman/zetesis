// D05: actual earlier producer cores, exposed tuples; separate witness checker.
const C04=(()=>{// Finite control + one counter, exact BigInt reference implementation.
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
 return {value,edges,h,zero,L,V,states:states.length,tuples:states,setupSteps,transfers,maxCarry,graphEdges};
}

return {hybrid};})();
const D04=(()=>{// D04: guarded repeated additive excursions; exact BigInt reference.
const mod=(n,k)=>((n%k)+k)%k,abs=n=>n<0n?-n:n;
const fl=(n,k)=>(n-mod(n,k))/k;
function prep(P){
 const {Q,k,H,C,high,low}=P,K=BigInt(k),h=BigInt(H),S=Q*k;
 if(!Number.isSafeInteger(Q)||Q<1||!Number.isSafeInteger(k)||k<2||!Number.isSafeInteger(H)||H<0||!Number.isSafeInteger(C)||C<0||C>H||high.length!==S||low.length!==Q*(H+1)||low.some(x=>x!==0&&x!==1)||high.some(a=>!["a","d"].includes(a.t)||!Number.isSafeInteger(a.q)||a.q<0||a.q>=Q||!Number.isSafeInteger(a.d)||Math.abs(a.d)>C))throw Error("domain");
 const D=BigInt((S+1)*C),T=h+D+1n,B=D+1n;
 let concrete=0,skipped=0n,macroSteps=0;
 const idx=(q,n)=>q*k+Number(mod(n,K));
 const info=[];
 for(let i=0;i<S;i++){
  let x=i,z=0n;const seen=new Map(),offset=[];
  while(!seen.has(x)){
   seen.set(x,offset.length);offset.push(z);
   const a=high[x];
   if(a.t==="d"){info[i]={t:"d",q:a.q,d:z+BigInt(a.d)};break;}
   z+=BigInt(a.d);x=a.q*k+Number(mod(BigInt(x%k)+BigInt(a.d),K));
  }
  if(!info[i]){const drift=z-offset[seen.get(x)];info[i]=drift>=0n?{t:"b",bit:1}:{t:"p",period:-drift};}
 }
 // One exact excursion to low, division exit, or permanent high loop.
 function excursion(q,n){
  const seen=new Map(),hist=[];
  while(n>h){
   const x=idx(q,n),a=high[x];
   if(a.t==="d"){concrete++;return {t:"d",q:a.q,n:fl(n+BigInt(a.d),K)};}
   if(seen.has(x)){
    const i=seen.get(x),prev=hist[i],drift=n-prev;
    if(drift>=0n)return {t:"b",bit:1};
    const L=-drift;let m=drift;
    for(let j=i;j<hist.length;j++)if(hist[j]-prev<m)m=hist[j]-prev;
    const cycles=n+m>h?(n+m-h-1n)/L+1n:0n;
    n-=cycles*L;skipped+=cycles*BigInt(hist.length-i);
    for(let j=i;j<hist.length;j++){const a=high[idx(q,n)];if(a.t!=="a")throw Error("cycle");n+=BigInt(a.d);q=a.q;concrete++;if(n<=h)return {t:"b",bit:low[q*(H+1)+Number(n)]};}
    throw Error("negative cycle did not exit");
   }
   seen.set(x,hist.length);hist.push(n);n+=BigInt(a.d);q=a.q;concrete++;
  }
  return {t:"b",bit:low[q*(H+1)+Number(n)]};
 }
 const periodCache=new Map();
 function periodic(i,z){
  const p=info[i].period,key=i+":"+z;
  if(!periodCache.has(key)){const n=T+1n+mod(z-(T+1n),p);if(idx(Math.floor(i/k),n)!==i)throw Error("residue");const a=excursion(Math.floor(i/k),n);if(a.t!=="b")throw Error("periodic exit");periodCache.set(key,a.bit);}
  return periodCache.get(key);
 }
 function classify(q,n){
  const seen=new Set();
  while(true){
   if(n<0n)throw Error("negative");macroSteps++;
   if(n<=T){const key=q+":"+n;if(seen.has(key))return 1;seen.add(key);const a=excursion(q,n);if(a.t==="b")return a.bit;if(a.n>T)throw Error("low not closed");q=a.q;n=a.n;}
   else {const i=idx(q,n),a=info[i];if(a.t==="b")return a.bit;if(a.t==="p")return periodic(i,mod(n,a.period));const v=fl(n+a.d,K);if(v<0n||v>=n)throw Error("high decrease");q=a.q;n=v;}
  }
 }
 return {T,D,B,info,classify,periodic,excursion,stats:()=>({concrete,skipped:String(skipped),macroSteps,periodCache:periodCache.size})};
}
function automaton(P,A,start){
 const K=BigInt(P.k),{T,B,info}=A;let L=1,V=K;while(V<=T+B){V*=K;L++}
 const states=[],ids=new Map(),edges=[],h=[];
 const key=s=>s.t==="d"?["d",s.q,s.c,s.b,s.l].join(":"):s.t==="b"?"b:"+s.bit:["p",s.i,s.z,s.f].join(":");
 function intern(s){const x=key(s);if(ids.has(x))return ids.get(x);const i=states.length;ids.set(x,i);states.push(s);return i;}
 function step(s,r){
  const R=BigInt(r);
  if(s.t==="b")return s;
  if(s.t==="p"){const p=info[s.i].period;return {...s,z:mod(s.z+R*s.f,p),f:mod(s.f*K,p)};}
  if(s.l<L)return {...s,b:s.b+R*K**BigInt(s.l),l:s.l+1};
  const b=s.b+R*V,i=s.q*P.k+Number(mod(b+s.c,K)),a=info[i];
  if(a.t==="b")return a;
  if(a.t==="p")return {t:"p",i,z:mod(b+s.c,a.period),f:mod(V*K,a.period)};
  const c=fl(b%K+s.c+a.d,K);if(abs(c)>B)throw Error("carry");
  return {t:"d",q:a.q,c,b:b/K,l:L};
 }
 function terminal(s){if(s.t==="b")return s.bit;if(s.t==="p")return A.periodic(s.i,s.z);const n=s.b+s.c;return n<0n?0:A.classify(s.q,n);}
 intern({t:"d",q:start,c:0n,b:0n,l:0});
 for(let i=0;i<states.length;i++){const s=states[i];h.push(terminal(s));edges.push(Array.from({length:P.k},(_,r)=>intern(step(s,r))));}
 function value(n){let q=0;while(n){q=edges[q][Number(n%K)];n/=K;}return h[q];}
 // Exact canonical positive zero/nonzero, independent of padded endings.
 const seen=new Set([0]),queue=[{q:0,n:0n,p:1n}];let witness=null,visited=0;
 outer:for(let i=0;i<queue.length;i++)for(let r=0;r<P.k;r++){const {q,n,p}=queue[i],t=edges[q][r],v=n+BigInt(r)*p;visited++;
  if(r&&h[t]){witness=v;break outer;}if(!seen.has(t)){seen.add(t);queue.push({q:t,n:v,p:p*K});}}
 return {value,states:states.length,tuples:states,L,witness,visited,edges,h};
}
// Independent concrete interpreter: global bound proved in D04.md; no cycle acceleration.
function oracle(P,T,q,n){
 const K=BigInt(P.k),H=BigInt(P.H),bound=(n>T?n:T)+BigInt(P.Q*P.k*P.C),seen=new Set();let steps=0,divisions=0,adds=0;
 while(n>H&&n<=bound){const key=q+":"+n;if(seen.has(key))return {bit:1,steps,divisions,adds};seen.add(key);
  const a=P.high[q*P.k+Number(n%K)];n+=BigInt(a.d);q=a.q;if(a.t==="d"){n/=K;divisions++;}else adds++;steps++;
 }
 return {bit:n>bound?1:P.low[q*(P.H+1)+Number(n)],steps,divisions,adds};
}

return {prep,automaton,oracle};})();
const nat=(x,n)=>Number.isSafeInteger(x)&&x>=0&&x<n;
const dec=x=>typeof x==="string"&&/^(0|-?[1-9][0-9]*)$/.test(x);
const bit=x=>x===0||x===1;
const mod=(n,k)=>((n%k)+k)%k;
const abs=n=>n<0n?-n:n;
const floor=(n,k)=>(n-mod(n,k))/k;
const wire=x=>JSON.parse(JSON.stringify(x,(_,v)=>typeof v==="bigint"?String(v):v));
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const clone=x=>JSON.parse(JSON.stringify(x));
function domain(P,kind){
 if(!Number.isSafeInteger(P.Q)||P.Q<1||!Number.isSafeInteger(P.k)||P.k<2||!Number.isSafeInteger(P.H)||P.H<0||!Number.isSafeInteger(P.C)||P.C<0||P.C>P.H||!Array.isArray(P.high)||P.high.length!==P.Q*P.k||!Array.isArray(P.low)||P.low.length!==P.Q*(P.H+1)||!P.low.every(bit)||!P.high.every(a=>a&&nat(a.q,P.Q)&&Number.isSafeInteger(a.d)&&Math.abs(a.d)<=P.C&&(a.t==="d"||kind==="D04"&&a.t==="a")))return false;
 return kind==="C04"||kind==="D04";
}
function params(P,kind){
 const K=BigInt(P.k),D=kind==="C04"?BigInt(P.high.reduce((z,a)=>Math.max(z,Math.abs(a.d)),0)):BigInt(P.Q*P.k+1)*BigInt(P.C);
 const T=kind==="C04"?BigInt(P.H):BigInt(P.H)+D+1n;
 return {K,D,T,B:D+1n};
}
function vertex(P,q,n){return q*P.k+Number(mod(n,BigInt(P.k)))}
function pathWitness(P,i){
 const path=[];let j=i;
 while(!path.includes(j)){path.push(j);const a=P.high[j];if(a.t==="d")return {path,cycle:null};j=vertex(P,a.q,BigInt(j%P.k)+BigInt(a.d));}
 return {path,cycle:path.indexOf(j)};
}
// Producer supplies concrete finite traces for small terminal representatives.
function traceProduce(P,q,n){
 const trace=[],seen=new Map(),addSeen=new Map(),K=BigInt(P.k),H=BigInt(P.H);
 while(true){
  const i=trace.length,key=q+":"+n,v=vertex(P,q,n);trace.push([q,String(n)]);
  if(n<=H)return {trace,end:"low",bit:P.low[q*(P.H+1)+Number(n)]};
  if(seen.has(key))return {trace,end:"repeat",at:seen.get(key),bit:1};
  const a=P.high[v],old=addSeen.get(v);
  if(old&&n>=old.n)return {trace,end:"drift",at:old.i,bit:1};
  if(i>100000)throw Error("trace budget");
  seen.set(key,i);
  if(a.t==="d"){addSeen.clear();n=floor(n+BigInt(a.d),K);}
  else {addSeen.set(v,{n,i});n+=BigInt(a.d);}
  q=a.q;
 }
}
function graphProduce(edges,h,k,witness){
 if(witness!==null){const digits=[];let n=witness,q=0;const trace=[0];while(n){const r=Number(n%BigInt(k));digits.push(r);q=edges[q][r];trace.push(q);n/=BigInt(k);}return {type:"witness",digits,trace};}
 const S=new Set([0]),queue=[0];for(let i=0;i<queue.length;i++)for(const t of edges[queue[i]])if(!S.has(t)){S.add(t);queue.push(t);}return {type:"zero",invariant:queue};
}
function produce(P,kind,start){
 let A,F;
 if(kind==="C04"){F=C04.hybrid(P,{N:1n,p:1n},start);}
 else{A=D04.prep(P);F=D04.automaton(P,A,start);}
 const {T,D,B,K}=params(P,kind),V=K**BigInt(F.L),paths=P.high.map((_,i)=>pathWitness(P,i)),macro=kind==="D04"?A.info:P.high.map(a=>({t:"d",q:a.q,d:BigInt(a.d)}));
 const traces=[],traceIds=new Map(),terminal=[];
 for(const s of F.tuples){
  let q,n;
  if(s.t==="b"||s.t==="d"&&s.b+s.c<0n){terminal.push(null);continue}
  if(s.t==="p"){q=Math.floor(s.i/P.k);const p=macro[s.i].period;n=T+1n+mod(s.z-(T+1n),p);}
  else{q=s.q;n=s.b+s.c;}
  const key=q+":"+n;
  if(!traceIds.has(key)){traceIds.set(key,traces.length);traces.push(traceProduce(P,q,n));}
  terminal.push(traceIds.get(key));
 }
 const h=F.h.map(Number),edges=F.edges;
 return wire({kind,start,T,D,B,L:F.L,paths,macro,tuples:F.tuples,edges,h,traces,terminal,eq:edges.map(a=>({targets:a.slice(),p:a.slice(1).map(i=>h[i])})),proof:graphProduce(edges,h,P.k,kind==="C04"?F.zero.witness:F.witness)});
}
// Independent verifier: no calls to C04, D04, producer search or trace generator.
function verifyTrace(P,W,q,n){
 if(!W||!Array.isArray(W.trace)||!W.trace.length||!bit(W.bit))return false;
 const K=BigInt(P.k),H=BigInt(P.H);
 if(!W.trace.every(x=>Array.isArray(x)&&x.length===2&&nat(x[0],P.Q)&&dec(x[1])&&BigInt(x[1])>=0n))return false;
 const tr=W.trace.map(([q,n])=>[q,BigInt(n)]);
 if(tr[0][0]!==q||tr[0][1]!==n)return false;
 for(let i=0;i<tr.length-1;i++){const [q,n]=tr[i];if(n<=H)return false;const a=P.high[vertex(P,q,n)],v=a.t==="d"?floor(n+BigInt(a.d),K):n+BigInt(a.d);if(tr[i+1][0]!==a.q||tr[i+1][1]!==v)return false;}
 const [z,v]=tr.at(-1);
 if(W.end==="low")return v<=H&&W.bit===P.low[z*(P.H+1)+Number(v)];
 if(!nat(W.at,tr.length-1)||W.bit!==1||v<=H)return false;
 const [u,w]=tr[W.at];
 if(W.end==="repeat")return z===u&&v===w;
 if(W.end!=="drift"||z!==u||v<w||mod(v-w,K)!==0n)return false;
 for(let i=W.at;i<tr.length-1;i++)if(P.high[vertex(P,...tr[i])].t!=="a")return false;
 return true;
}
function verify(P,kind,start,C){
 try{
 if(!domain(P,kind)||!nat(start,P.Q)||!C||C.kind!==kind||C.start!==start)return false;
 const {T,D,B,K}=params(P,kind),S=P.Q*P.k;
 if(C.T!==String(T)||C.D!==String(D)||C.B!==String(B)||!Number.isSafeInteger(C.L)||C.L<1||C.L>64)return false;
 const V=K**BigInt(C.L);if(V<=T+B)return false;
 if(!Array.isArray(C.paths)||C.paths.length!==S||!Array.isArray(C.macro)||C.macro.length!==S)return false;
 const M=[];
 for(let i=0;i<S;i++){
  const w=C.paths[i],path=w?.path;
  if(!Array.isArray(path)||!path.length||path.length>S||path[0]!==i||!path.every(v=>nat(v,S))||new Set(path).size!==path.length)return false;
  let offset=0n,entry=0n;
  for(let j=0;j<path.length;j++){
   if(j===w.cycle)entry=offset;
   const x=path[j],a=P.high[x];offset+=BigInt(a.d);
   if(j+1<path.length){if(a.t!=="a"||path[j+1]!==vertex(P,a.q,BigInt(x%P.k)+BigInt(a.d)))return false;}
   else if(w.cycle===null){if(a.t!=="d"||abs(offset)>D)return false;M.push({t:"d",q:a.q,d:String(offset)});}
   else{
    if(!nat(w.cycle,path.length)||a.t!=="a"||path[w.cycle]!==vertex(P,a.q,BigInt(x%P.k)+BigInt(a.d)))return false;
    const drift=offset-entry;if(drift%K!==0n)return false;
    M.push(drift>=0n?{t:"b",bit:1}:{t:"p",period:String(-drift)});
   }
  }
  if(!same(M[i],C.macro[i]))return false;
 }
 const N=C.tuples?.length;
 if(!N||!Array.isArray(C.edges)||C.edges.length!==N||!Array.isArray(C.h)||C.h.length!==N||!C.h.every(bit)||!Array.isArray(C.terminal)||C.terminal.length!==N||!Array.isArray(C.traces)||!Array.isArray(C.eq)||C.eq.length!==N)return false;
 if(!same(C.tuples[0],{t:"d",q:start,c:"0",b:"0",l:0}))return false;
 const valid=s=>{
  if(s?.t==="d")return nat(s.q,P.Q)&&nat(s.l,C.L+1)&&dec(s.c)&&dec(s.b)&&abs(BigInt(s.c))<=B&&BigInt(s.b)>=0n&&BigInt(s.b)<K**BigInt(s.l);
  if(s?.t==="b")return kind==="D04"&&bit(s.bit);
  if(s?.t==="p"){if(kind!=="D04"||!nat(s.i,S)||M[s.i].t!=="p"||!dec(s.z)||!dec(s.f))return false;const p=BigInt(M[s.i].period);return [s.z,s.f].every(x=>BigInt(x)>=0n&&BigInt(x)<p);}
  return false;
 };
 if(!C.tuples.every(valid))return false;
 const verified=new Map();
 for(let i=0;i<N;i++){
  const s=C.tuples[i],e=C.edges[i],h=C.h[i],ref=C.terminal[i];
  if(!Array.isArray(e)||e.length!==P.k||!e.every(j=>nat(j,N)))return false;
  if(!same(C.eq[i],{targets:e,p:e.slice(1).map(j=>C.h[j])}))return false;
  if(s.t==="b"||s.t==="d"&&BigInt(s.b)+BigInt(s.c)<0n){if(ref!==null||h!==(s.t==="b"?s.bit:0))return false;}
  else{
   let q,n;if(s.t==="p"){q=Math.floor(s.i/P.k);const p=BigInt(M[s.i].period);n=T+1n+mod(BigInt(s.z)-T-1n,p);if(vertex(P,q,n)!==s.i)return false;}
   else{q=s.q;n=BigInt(s.b)+BigInt(s.c);}
   if(!nat(ref,C.traces.length)||C.traces[ref]?.bit!==h)return false;
   const key=ref+":"+q+":"+n;if(!verified.has(key)){if(!verifyTrace(P,C.traces[ref],q,n))return false;verified.set(key,true);}
  }
  for(let r=0;r<P.k;r++){
   let next;const R=BigInt(r);
   if(s.t==="b")next=s;
   else if(s.t==="p"){const p=BigInt(M[s.i].period);next={t:"p",i:s.i,z:String(mod(BigInt(s.z)+R*BigInt(s.f),p)),f:String(mod(BigInt(s.f)*K,p))};}
   else{
    const c=BigInt(s.c),b=BigInt(s.b);
    if(s.l<C.L)next={t:"d",q:s.q,c:s.c,b:String(b+R*K**BigInt(s.l)),l:s.l+1};
    else{
     const v=b+R*V,x=vertex(P,s.q,v+c),a=M[x];
     if(a.t==="b")next=a;
     else if(a.t==="p"){const p=BigInt(a.period);next={t:"p",i:x,z:String(mod(v+c,p)),f:String(mod(V*K,p))};}
     else{const z=mod(v,K)+c+BigInt(a.d);next={t:"d",q:a.q,c:String(floor(z,K)),b:String(v/K),l:C.L};}
    }
   }
   // Compare fields, independently of JSON object insertion order.
   const actual=C.tuples[e[r]];if(Object.keys(actual).length!==Object.keys(next).length||Object.keys(next).some(k=>actual[k]!==next[k]))return false;
  }
 }
 const p=C.proof;if(!p)return false;
 if(p.type==="zero"){if(!Array.isArray(p.invariant)||!p.invariant.every(i=>nat(i,N)))return false;const I=new Set(p.invariant);if(!I.has(0))return false;for(const i of I)for(let r=0;r<P.k;r++){const j=C.edges[i][r];if(!I.has(j)||r&&C.h[j]!==0)return false;}return true;}
 if(p.type!=="witness"||!Array.isArray(p.digits)||!p.digits.length||!p.digits.every(r=>nat(r,P.k))||p.digits.at(-1)===0||!Array.isArray(p.trace)||p.trace.length!==p.digits.length+1||p.trace[0]!==0)return false;
 for(let i=0;i<p.digits.length;i++){if(!nat(p.trace[i],N)||p.trace[i+1]!==C.edges[p.trace[i]][p.digits[i]])return false;}
 return C.h[p.trace.at(-1)]===1;
 }catch{return false;}
}
function runD05(){
 const rows=[],fixtures=[];let seed=20261211;const rand=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n};
 const add=(q,d)=>({t:"a",q,d}),digit=(q,d)=>({t:"d",q,d});
 for(const kind of ["C04","D04"]){
 let programs=0,certs=0,zeros=0,tuples=0,edges=0,traces=0,traceSteps=0,macros=0,rejected=0,checks=0,bytes=0,periodic=0,drift=0;
 function test(P){
 programs++;
 for(let q=0;q<P.Q;q++){
 const C=produce(P,kind,q);if(!verify(P,kind,q,clone(C)))throw Error("certificate "+kind+" "+JSON.stringify(P)+" "+q);
 certs++;zeros+=+(C.proof.type==="zero");tuples+=C.tuples.length;edges+=C.edges.length*P.k;traces+=C.traces.length;traceSteps+=C.traces.reduce((s,t)=>s+t.trace.length-1,0);macros+=C.macro.length;bytes+=JSON.stringify(C).length;periodic+=C.macro.filter(x=>x.t==="p").length;drift+=C.traces.filter(x=>x.end==="drift").length;
 for(let n=0;n<=64;n++){let j=0,m=n;while(m){j=C.edges[j][m%P.k];m=Math.floor(m/P.k);}if(C.h[j]!==D04.oracle(P,params(P,kind).T,q,BigInt(n)).bit)throw Error("direct");checks++;}
 const edits=[x=>x.B=String(BigInt(x.B)+1n),x=>x.L=0,x=>x.tuples[0].c="1",x=>x.edges[0].pop(),x=>x.h[0]^=1,x=>x.eq[0].p[0]^=1,x=>x.paths[0].path=[],x=>x.macro[0]={t:"b",bit:0},x=>x.terminal[0]=x.traces.length,x=>x.traces[x.terminal[0]].bit^=1];
 const j=C.tuples.findIndex((s,i)=>i>0&&s.t==="d");if(j>=0)edits.push(x=>x.tuples[j].b=String(BigInt(x.tuples[j].b)+1n));
 const p=C.tuples.findIndex(s=>s.t==="p");if(p>=0)edits.push(x=>x.tuples[p].z=String(BigInt(C.macro[x.tuples[p].i].period)));
 if(C.proof.type==="zero")edits.push(x=>x.proof.invariant=x.proof.invariant.filter(i=>i!==0));else edits.push(x=>{x.proof.digits.push(0);x.proof.trace.push(0)});
 for(const edit of edits){const x=clone(C);edit(x);if(verify(P,kind,q,x))throw Error("tamper accepted");rejected++;}
 }
 }
 for(const [Q,k,H,C,tries] of [[1,2,1,1,kind==="C04"?9:36],[2,2,1,1,48],[2,3,2,2,24]]){
 const opts=[];for(let q=0;q<Q;q++)for(let d=-C;d<=C;d++){opts.push(digit(q,d));if(kind==="D04")opts.push(add(q,d));}
 for(let t=0;t<tries;t++){let code=t;const high=Array.from({length:Q*k},()=>{if(Q!==1)return opts[rand(opts.length)];const a=opts[code%opts.length];code=Math.floor(code/opts.length);return a});
 for(const m of Q===1?[0,1,2,3]:[rand(1<<(Q*(H+1)))])test({Q,k,H,C,high,low:Array.from({length:Q*(H+1)},(_,i)=>(m>>i)&1)});
 }
 }
 if(kind==="D04"){
 const P={Q:3,k:2,H:2,C:1,high:[add(2,0),add(1,1),digit(0,0),digit(0,0),add(2,-1),add(2,-1)],low:[0,0,1,0,0,0,0,0,0]},C=produce(P,kind,0);if(!verify(P,kind,0,C))throw Error("stress");
 const n=(1n<<200n)+1n;let t=0,v=n;while(v){t=C.edges[t][Number(v%2n)];v/=2n;}if(C.h[t]!==1)throw Error("huge");
 fixtures.push({case:"repeated-shifted-powers",source:P,certificate:C});
 const R={Q:1,k:2,H:4,C:4,high:[add(0,-4),add(0,-4)],low:[0,0,1,0,0]},Z=produce(R,kind,0);if(!verify(R,kind,0,Z))throw Error("period4");fixtures.push({case:"period-four",source:R,certificate:Z});
 }
 rows.push({kind,programs,certs,zeros,tuples,edges,traces,traceSteps,macros,periodic,drift,checks,rejected,bytes});
 }
 const keys=Object.keys(rows[0]);return {results:[keys.join("\t"),...rows.map(r=>keys.map(k=>r[k]).join("\t"))].join("\n")+"\n",fixtures:JSON.stringify(fixtures)+"\n"};
}
console.log(JSON.stringify(runD05()));
