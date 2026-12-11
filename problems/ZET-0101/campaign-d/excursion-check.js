// D04: guarded repeated additive excursions; exact BigInt reference.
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
 return {value,states:states.length,L,witness,visited,edges,h};
}
// Independent concrete interpreter: global bound proved in D04.md; no cycle acceleration.
function oracle(P,T,q,n){
 const K=BigInt(P.k),H=BigInt(P.H),bound=(n>T?n:T)+BigInt(P.Q*P.k*P.C),seen=new Set();let steps=0,divisions=0,adds=0;
 while(n>H&&n<=bound){const key=q+":"+n;if(seen.has(key))return {bit:1,steps,divisions,adds};seen.add(key);
  const a=P.high[q*P.k+Number(n%K)];n+=BigInt(a.d);q=a.q;if(a.t==="d"){n/=K;divisions++;}else adds++;steps++;
 }
 return {bit:n>bound?1:P.low[q*(P.H+1)+Number(n)],steps,divisions,adds};
}
const add=(q,d)=>({t:"a",q,d}),digit=(q,d)=>({t:"d",q,d});
function interval(f,bits=32){const W=bits+Math.ceil(Math.log2(bits+1))+2;let lo=0n,c=0n;for(let n=1;n<=bits;n++)if(f(BigInt(n))){lo+=(1n<<BigInt(W-n-1))/BigInt(n+1);c++}const d=BigInt(bits+2),v=1n<<BigInt(W-bits-1),hi=lo+c+(v+d-1n)/d;if(hi-lo>1n<<BigInt(W-bits))throw Error("interval");return lo+":"+hi;}
function run(){
 const rows=[],stress=[];let seed=20261211;const rand=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n};
 for(const [Q,k,H,C,trials] of [[1,2,1,1,36],[2,2,1,1,80],[2,3,2,2,48]]){
  let programs=0,functions=0,zeros=0,coeff=0,intervals=0,states=0,maxStates=0,steps=0,repeated=0,digitMacros=0,periodicMacros=0,badMacros=0,prepConcrete=0,macroSteps=0,graphEdges=0,periodEntries=0;
  const opts=[];for(let q=0;q<Q;q++)for(let d=-C;d<=C;d++)opts.push(add(q,d),digit(q,d));
  for(let trial=0;trial<trials;trial++){
   let code=trial;const high=Array.from({length:Q*k},()=>{if(Q===1){const v=opts[code%opts.length];code=Math.floor(code/opts.length);return v}return opts[rand(opts.length)]});
   const masks=Q===1?[0,1,2,3]:[rand(1<<(Q*(H+1)))];
   for(const mask of masks){const P={Q,k,H,C,high,low:Array.from({length:Q*(H+1)},(_,i)=>(mask>>i)&1)},A=prep(P);programs++;
    for(const a of A.info){if(a.t==="d")digitMacros++;else if(a.t==="p")periodicMacros++;else badMacros++;}
    for(let q=0;q<Q;q++){const F=automaton(P,A,q);functions++;states+=F.states;maxStates=Math.max(maxStates,F.states);graphEdges+=F.visited;if(F.witness===null)zeros++;else if(A.classify(q,F.witness)!==1)throw Error("witness");
     const refs=new Map();for(let n=0n;n<=128n;n++){const o=oracle(P,A.T,q,n);refs.set(n,o.bit);if(F.value(n)!==o.bit||A.classify(q,n)!==o.bit||n>0n&&o.bit&&F.witness===null)throw Error("coefficient "+[Q,k,trial,q,n]);coeff++;steps+=o.steps;if(o.divisions>=2&&o.adds>=2)repeated++;}
     if(interval(F.value)!==interval(n=>refs.get(n)))throw Error("interval");intervals++;
    }
    const a=A.stats();prepConcrete+=a.concrete;macroSteps+=a.macroSteps;periodEntries+=a.periodCache;
   }
  }
  rows.push({Q,k,H,C,programs,functions,zeros,coeff,intervals,states,maxStates,steps,repeated,digitMacros,periodicMacros,badMacros,prepConcrete,macroSteps,graphEdges,periodEntries});
 }
 // Genuine repeated add +1 then divide, and a negative-drift excursion on even high inputs.
 const P={Q:3,k:2,H:2,C:1,high:[add(2,0),add(1,1),digit(0,0),digit(0,0),add(2,-1),add(2,-1)],low:[0,0,1,0,0,0,0,0,0]},A=prep(P),F=automaton(P,A,0);
 for(let n=1n;n<=1024n;n++){const x=n-1n,w=+(x>0n&&(x&(x-1n))===0n);if(F.value(n)!==w||oracle(P,A.T,0,n).bit!==w)throw Error("powers");}
 const n=(1n<<200n)+1n;if(F.value(n)!==1||F.value(n+1n)!==0||A.classify(0,n)!==1)throw Error("huge");
 stress.push({case:"repeated-shifted-powers",states:F.states,lookahead:F.L,huge:String(n),bad:F.value(n),neighbor:F.value(n+1n),skipped:"-",checks:1024});
 // A period exceeding base; call exact excursion directly to demonstrate enormous skipped steps.
 const R={Q:1,k:2,H:4,C:4,high:[add(0,-4),add(0,-4)],low:[0,0,1,0,0]},G=prep(R),J=automaton(R,G,0),m=(1n<<200n)+2n;
 if(J.value(m)!==1||J.value(m+2n)!==0||G.excursion(0,m).bit!==1)throw Error("period4");
 for(let x=1n;x<=256n;x++)if(J.value(x)!==+(x%4n===2n)||oracle(R,G.T,0,x).bit!==J.value(x))throw Error("period4 small");
 stress.push({case:"period-four-negative-cycle",states:J.states,lookahead:J.L,huge:String(m),bad:J.value(m),neighbor:J.value(m+2n),skipped:G.stats().skipped,checks:256});
 let rejected=false;try{prep({Q:1,k:2,H:1,C:3,high:[digit(0,3),digit(0,3)],low:[0,0]})}catch(e){rejected=e.message==="domain"}if(!rejected)throw Error("domain guard");
 return {rows,stress};
}
function tsv(rows){const keys=Object.keys(rows[0]);return [keys.join("\t"),...rows.map(r=>keys.map(k=>r[k]).join("\t"))].join("\n")+"\n"}
function report(){const x=run();return {results:tsv(x.rows),stress:tsv(x.stress)}}
console.log(JSON.stringify(report()));
