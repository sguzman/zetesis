// A02: guarded affine summaries, exact residue tables, and verified block powers.
const mod=(x,m)=>((x%m)+m)%m;
function gcd(a,b){while(b)[a,b]=[b,a%b];return a<0n?-a:a}
function inv(a,m){if(m===1n)return 0n;let u=1n,v=0n,b=m;a=mod(a,m);while(b){const q=a/b;[a,b]=[b,a%b];[u,v]=[v,u-q*v]}if(a!==1n)throw Error("inverse");return mod(u,m)}
const I={a:1n,b:0n,d:1n,r:0n,M:1n,n:0};
const bit=x=>(x<0n?-x:x).toString(2).length;
function step(P,x){const [a,b,d]=P.rules[Number(x%BigInt(P.k))];return (a*x+b)/d}
function branch(P,r){const [a,b,d]=P.rules[r];return {a,b,d,r:BigInt(r),M:BigInt(P.k),n:1}}
function member(F,x){return F!==null&&x>=0n&&mod(x-F.r,F.M)===0n}
function at(F,x){if(!member(F,x))throw Error("guard");const v=F.a*x+F.b;if(v%F.d||v<0n)throw Error("value");return v/F.d}
// Chronological composition: G after F. Pull G's domain back along F.
function compose(F,G){
 if(F===null||G===null)return null;
 if((F.a*F.r+F.b)%F.d||F.a*F.M%F.d)throw Error("bad summary");
 const y0=(F.a*F.r+F.b)/F.d,s=F.a*F.M/F.d,h=G.r-y0,g=gcd(s,G.M);
 if(h%g)return null;
 const N=G.M/g,t=mod((h/g)*inv(s/g,N),N);
 return {a:G.a*F.a,b:G.a*F.b+G.b*F.d,d:G.d*F.d,r:F.r+F.M*t,M:F.M*N,n:F.n+G.n};
}
function summary(P,w){let F=I;for(const r of w)F=compose(F,branch(P,r));return F}
function power(F,n){let R=I,A=F,ops=0;while(n){if(n%2){R=compose(R,A);ops++}n=Math.floor(n/2);if(n){A=compose(A,A);ops++}}return {F:R,ops}}
function trace(P,x,n){let w=[];for(let i=0;i<n;i++){w.push(Number(x%BigInt(P.k)));x=step(P,x)}return {x,w}}
function word(z,k,n){const w=[];for(let i=0;i<n;i++){w.push(z%k);z=Math.floor(z/k)}return w}
function eq(F,G){return F===null||G===null?F===G:Object.keys(F).every(k=>F[k]===G[k])}
function unit(k,aa,tt){const K=BigInt(k);return {k,rules:aa.map((a,r)=>[BigInt(a),BigInt(tt[r])*K-BigInt(a*r),K])}}
const maps=[
 ["mixed",{k:2,rules:[[1n,0n,2n],[1n,1n,1n]]}],
 ["constant",{k:3,rules:[[0n,0n,1n],[0n,1n,1n],[0n,1n,1n]]}],
 ["translation",{k:2,rules:[[1n,1n,1n],[1n,1n,1n]]}],
 ["halving",{k:2,rules:[[1n,0n,2n],[1n,-1n,2n]]}],
 ["ternary-unit",unit(3,[1,2,4],[0,1,2])],
 ["quaternary-unit",unit(4,[1,3,5,7],[0,1,2,3])],
 ["quinary-unit",unit(5,[1,2,3,4,6],[0,1,2,3,4])]
];

// A03: half-open event algebra, exact descent thresholds, repeated-block queries.
const inf=Infinity;
const floor=(a,b)=>(a-mod(a,b))/b;
function aff(F,G){return {a:G.a*F.a,b:G.a*F.b+G.b*F.d,d:G.d*F.d}}
const raw=(F,x)=>{const y=F.a*x+F.b;if(y%F.d)throw Error("noninteger");return y/F.d};
function addHit(E,x,i){if(i<E.all&&(!E.points.has(x)||i<E.points.get(x)))E.points.set(x,i)}
function normalize(E,F){for(const [x,i] of E.points)if(!member(F,x)||i>=E.all)E.points.delete(x);return E}
function hitAt(E,x){return Math.min(E.all,E.points.get(x)??inf)}
function events(F,prefix,target){const E={all:inf,points:new Map()};
 for(let i=0;i<prefix.length;i++){const p=prefix[i],v=p.d*target-p.b;
  if(!p.a){if(!v)E.all=Math.min(E.all,i);}
  else if(v%p.a===0n)addHit(E,v/p.a,i);
 }return normalize(E,F)}
function mergeEvents(F,G,E,H,J){
 const R={all:Math.min(E.all,F.n+H.all),points:new Map()};
 for(const [x,i] of E.points)addHit(R,x,i);
 if(F.a===0n){const y=raw(F,F.r);R.all=Math.min(R.all,F.n+hitAt(H,y));}
 else for(const [y,i] of H.points){const v=y*F.d-F.b;if(v%F.a===0n)addHit(R,v/F.a,F.n+i)}
 return normalize(R,J)
}
function make(P,w,target){
 let F=I,prefix=[];for(const r of w){prefix.push(F);F=compose(F,branch(P,r));if(!F)return null;}
 return {F,prefix,E:events(F,prefix,target)}
}
function cat(A,B){if(!A||!B)return null;const F=compose(A.F,B.F);if(!F)return null;
 return {F,prefix:[...A.prefix,...B.prefix.map(p=>aff(A.F,p))],E:mergeEvents(A.F,B.F,A.E,B.E,F)}
}
function descent(S){
 const F=S.F;let low=-1n,high=null,all=false;
 // Include endpoint; t parameter of final admissible ray.
 for(const p of [...S.prefix,F]){
  const h=(p.a-p.d)*F.M,c=(p.a-p.d)*F.r+p.b;
  if(h===0n){if(c<0n)all=true;}
  else if(h>0n){const v=floor(-c-1n,h);if(v>low)low=v;}
  else {let v=floor(c,-h)+1n;if(v<0n)v=0n;if(high===null||v<high)high=v;}
 }return {low,high,all};
}
function below(D,t){return D.all||t<=D.low||(D.high!==null&&t>=D.high)}
function observe(S,x,target){
 if(!member(S.F,x))throw Error("guard");
 const values=[...S.prefix,S.F].map(p=>raw(p,x)),n=S.F.n,seen=new Map();
 let min=values[0],max=values[0],drop=inf,repeat=inf,prev=inf;
 for(let i=0;i<values.length;i++){const v=values[i];if(v<min)min=v;if(v>max)max=v;
  if(i&&v<x&&drop===inf)drop=i;if(seen.has(v)){if(repeat===inf){repeat=i;prev=seen.get(v);}}else seen.set(v,i);
 }
 const first=Math.min(hitAt(S.E,x),values[n]===target?n:inf),t=(x-S.F.r)/S.F.M;
 if(below(descent(S),t)!==(drop!==inf))throw Error("descent threshold");
 return {first,min,max,drop,repeat,prev,end:values[n]};
}
function direct(P,m,n,target){
 let x=m,first=inf,min=m,max=m,drop=inf,repeat=inf,prev=inf;const seen=[];
 for(let i=0;i<=n;i++){if(x===target&&first===inf)first=i;if(x<min)min=x;if(x>max)max=x;
  if(i&&x<m&&drop===inf)drop=i;const j=seen.indexOf(x);if(j>=0&&repeat===inf){repeat=i;prev=j;}seen.push(x);
  if(i<n)x=step(P,x);
 }return {first,min,max,drop,repeat,prev,end:x};
}
function same(A,B){return Object.keys(A).every(k=>A[k]===B[k])}
function repeated(S,m,R,target){
 const P=power(S.F,R);if(!member(P.F,m))return {valid:false,guardOps:P.ops};
 const L=S.F.n;if(!L||!R)return {valid:true,first:m===target?0:inf,min:m,max:m,end:m,guardOps:P.ops,powerCalls:0,affineOps:0};
 const cache=new Map([[0,m],[R,at(P.F,m)]]);let calls=0,ops=0;
 function y(j){if(cache.has(j))return cache.get(j);calls++;let F={a:1n,b:0n,d:1n},G=S.F,k=j;
  while(k){if(k%2){F=aff(F,G);ops++;}k=Math.floor(k/2);if(k){G=aff(G,G);ops++;}}
  const v=raw(F,m);cache.set(j,v);return v;}
 const one=y(1),inc=one>m,dec=one<m;
 let first=S.E.all,end=y(R);
 // Constant endpoint maps have at most two distinct block entries, even when R is large.
 for(const [z,i] of S.E.points){let j=null;
  if(z===m)j=0;
  else if(R>1&&S.F.a===0n){if(z===one)j=1;}
  else if(R>1&&(inc||dec)){
   let l=1,h=R;while(l<h){const mid=Math.floor((l+h)/2),v=y(mid);if(inc?v<z:v>z)l=mid+1;else h=mid;}
   if(l<R&&y(l)===z)j=l;
  }
  if(j!==null)first=Math.min(first,j*L+i);
 }
 if(end===target)first=Math.min(first,R*L);
 // Nonnegative slopes: each prefix value is monotone in the block entry.
 let min=m,max=m;for(const z of [m,y(R-1),end]){if(z<min)min=z;if(z>max)max=z;}
 for(const p of S.prefix)for(const z of [m,y(R-1)]){const v=raw(p,z);if(v<min)min=v;if(v>max)max=v;}
 return {valid:true,first,min,max,end,guardOps:P.ops,powerCalls:calls,affineOps:ops};
}

// A04: exact fixed-word polynomial witnesses over N_0.
const size=x=>(x<0n?-x:x).toString(2).length;
function sumSq(v){return v.reduce((z,x)=>z+x*x,0n)}
function blockWitness(F,x,y,q){return x>=0n&&y>=0n&&q>=0n&&sumSq([F.a*x+F.b-F.d*y,x-F.r-F.M*q])===0n}
function chainVerify(Fs,x,q,m,y){
 if(x.length!==Fs.length+1||q.length!==Fs.length||x[0]!==m||x.at(-1)!==y)return false;
 return Fs.every((F,i)=>blockWitness(F,x[i],x[i+1],q[i]))
}
// Polynomial in ray coordinate t. Product of distinct linear root factors.
function rootsPoly(xs){let p=[1n];for(const x of xs){const q=Array(p.length+1).fill(0n);for(let i=0;i<p.length;i++){q[i]-=x*p[i];q[i+1]+=p[i]}p=q}return p}
function evalPoly(p,t){return p.reduceRight((a,b)=>a*t+b,0n)}
function rootEq(p,t){return evalPoly(p,t)===0n}
function nonzeroWitness(p,t){const v=evalPoly(p,t);return v*v-1n}
function nonzeroVerify(p,t,s){return s>=0n&&sumSq([evalPoly(p,t)**2n-1n-s])===0n}
function eventPolys(S,target){
 const F=S.F,forms=[...S.prefix,F],E=events(F,forms,target),pts=Array.from(E.points,([x,i])=>[(x-F.r)/F.M,i]);
 return {E,pts,hit:E.all!==inf?[0n]:rootsPoly(pts.map(x=>x[0])),before:rootsPoly(pts.map(x=>x[0]))}
}
function firstPoly(E,j){
 return j===E.E.all?{p:E.before,not:true}:{p:rootsPoly(E.pts.filter(x=>x[1]===j).map(x=>x[0])),not:false}
}
function repeatPoly(S){
 const F=S.F,p=[...S.prefix,F],roots=new Set();
 for(let i=0;i<p.length;i++)for(let j=0;j<i;j++){
  const a=p[i].a*p[j].d-p[j].a*p[i].d,b=p[i].b*p[j].d-p[j].b*p[i].d;
  const h=a*F.M,c=a*F.r+b;
  if(h===0n){if(c===0n)return [0n];continue}
  if((-c)%h===0n&&(-c)/h>=0n)roots.add((-c)/h);
 }return rootsPoly(roots)
}
function descentWitness(D,t){
 if(D.all)return 0n;
 if(t<=D.low)return D.low-t;
 if(D.high!==null&&t>=D.high)return t-D.high;
 return -1n;
}
function descentVerify(D,t,s){
 if(t<0n||s<0n)return false;if(D.all)return s===0n;
 const factors=[];if(D.low>=0n)factors.push(D.low-t-s);if(D.high!==null)factors.push(t-D.high-s);
 return factors.reduce((a,b)=>a*b,1n)===0n;
}
// Expand sum of squares of linear equalities; names are distinct variable indices.
function sosStats(Fs){
 const p=new Map(),K=Fs.length,vars=2*K+1; // x0..xK, q0..q(K-1)
 function square(terms){for(const [i,a] of terms)for(const [j,b] of terms){const k=[i,j].sort((x,y)=>x-y).join(",");p.set(k,(p.get(k)||0n)+a*b)}}
 for(let i=0;i<K;i++){const F=Fs[i];square([[i,F.a],[i+1,-F.d],[-1,F.b]]);square([[i,1n],[K+1+i,-F.M],[-1,-F.r]])}
 const entries=[...p].filter(([k,v])=>v!==0n);
 return {vars,aux:vars-2,equalities:2*K,degree:2,monomials:entries.length,maxCoeffBits:Math.max(0,...entries.map(x=>size(x[1]))),payloadCoeffBits:entries.reduce((a,x)=>a+size(x[1]),0)}
}

// A06: source-linked finite certificate pipeline. Decimal strings on wire.
const wire=o=>JSON.parse(JSON.stringify(o,(_,v)=>typeof v==="bigint"?String(v):v));
const dec=x=>typeof x==="string"&&/^(0|-?[1-9][0-9]*)$/.test(x);
const cell06=(H,M,i)=>i<H?{c:BigInt(i),s:0n}:{c:BigInt(H)+mod(BigInt(i-H)-BigInt(H),BigInt(M)),s:BigInt(M)};
const index06=(H,M,x)=>x<BigInt(H)?Number(x):H+Number(x%BigInt(M));
function imageIds(H,M,u,v){
 const a=new Set();if(v===0n){a.add(index06(H,M,u));return [...a];}
 while(u<BigInt(H)){a.add(Number(u));u+=v}
 for(let j=0n;j<BigInt(M)/gcd(v,BigInt(M));j++)a.add(index06(H,M,u+j*v));
 return [...a];
}
function producer(P,H,M,i,w,target){
 const {c,s}=cell06(H,M,i),S=make(P,w,target);if(!S||!member(S.F,c)||s%S.F.M)return null;
 const forms=[...S.prefix,S.F],prefix=forms.map(p=>[raw(p,c),p.a*s/p.d]);
 // A03 inclusive root/default event data, but restricted to this cell's parameter.
 const e=events(S.F,forms,target),points=[];
 if(s===0n){const j=hitAt(e,c);if(j!==inf)e.all=j;}
 else for(const [x,j] of e.points){if(x>=c&&(x-c)%s===0n)points.push([(x-c)/s,j]);}
 points.sort((a,b)=>a[0]<b[0]?-1:a[0]>b[0]?1:0);
 const E={all:e.all===inf?null:e.all,points:points.filter(x=>x[1]<e.all)};
 const D=descent({F:{...S.F,r:c,M:s},prefix:S.prefix});
 const [u,v]=prefix.at(-1),F=S.F;
 // A04 polynomial residuals: (a*x+b-d*y)^2+(x-c-s*q)^2.
 // Expand in ordered monomials x²,xy,xq,y²,q²,x,y,q,1.
 const poly=[F.a*F.a+1n,-2n*F.a*F.d,-2n*s,F.d*F.d,s*s,2n*F.a*F.b-2n*c,-2n*F.b*F.d,2n*c*s,F.b*F.b+c*c];
 const hit=E.all!==null?[0n]:rootsPoly(E.points.map(x=>x[0]));
 return {word:w,affine:[F.a,F.b,F.d],prefix,event:E,hit,descent:D,poly,images:imageIds(H,M,u,v)};
}
function makeCandidates(P,H,M,target,L){
 const cells=[],counts={attempts:0,valid:0};
 for(let i=0;i<H+M;i++){
  const {c,s}=cell06(H,M,i),w=[],cand=[];let x=c;
  for(let n=0;n<=L;n++){
   counts.attempts++;const B=producer(P,H,M,i,w.slice(),target);if(!B)break;
   counts.valid++;const [u,v]=B.prefix.at(-1),hit=B.event.all!==null,avoid=!hit&&!B.event.points.length;
   if(hit)cand.push({kind:"hit",B});
   if(n>0&&u<c&&v<=s)cand.push({kind:"rank",B});
   if(n>0&&avoid)cand.push({kind:"avoid",B});
   w.push(Number(x%BigInt(P.k)));x=step(P,x);
  }cells.push(cand);
 }
 // Greatest closed set of candidate obligations. Strict rank makes this sound, not circular.
 const R=new Set(cells.map((_,i)=>i));let changed=true,passes=0;
 while(changed){changed=false;passes++;for(const i of [...R])if(!cells[i].some(z=>z.kind==="hit"||z.kind==="rank"&&z.B.images.every(j=>R.has(j)))){R.delete(i);changed=true}}
 const A=new Set(cells.map((_,i)=>i).filter(i=>!R.has(i)));changed=true;
 while(changed){changed=false;passes++;for(const i of [...A])if(!cells[i].some(z=>z.kind==="avoid"&&z.B.images.every(j=>A.has(j)))){A.delete(i);changed=true}}
 const cert={H,M,cells:cells.map((c,i)=>{
  if(R.has(i)){const z=c.find(z=>z.kind==="hit"||z.kind==="rank"&&z.B.images.every(j=>R.has(j)));return {label:"R",kind:z.kind,block:z.B}}
  if(A.has(i)){const z=c.find(z=>z.kind==="avoid"&&z.B.images.every(j=>A.has(j)));return {label:"A",kind:z.kind,block:z.B}}
  return {label:"U",kind:"unknown",block:null}
 })};
 return {cert:wire(cert),...counts,passes};
}
function verified(P,target,C){
 const stat={cells:0,prefix:0,poly:0,event:0,images:0};
 const fail=()=>({ok:false,...stat});
 const equal=(x,y)=>JSON.stringify(wire(x))===JSON.stringify(y);
 try{
 if(!Number.isSafeInteger(P.k)||P.k<2||P.rules.length!==P.k||!P.rules.every(([a,b,d],r)=>a>=0n&&d>0n&&a*BigInt(P.k)%d===0n&&(a*BigInt(r)+b)%d===0n&&a*BigInt(r)+b>=0n))return fail();
 if(typeof target!=="bigint"||target<0n||!C||!Number.isSafeInteger(C.H)||C.H<0||C.H>256||!Number.isSafeInteger(C.M)||C.M<1||C.M>256||!Array.isArray(C.cells)||C.cells.length!==C.H+C.M)return fail();
 const {H,M}=C,K=BigInt(P.k);
 for(let i=0;i<C.cells.length;i++){
  const Z=C.cells[i];stat.cells++;
  if(Z.label==="U"){if(Z.kind!=="unknown"||Z.block!==null)return fail();continue;}
  if(!["R","A"].includes(Z.label)||!Z.block)return fail();const B=Z.block,w=B.word;
  if(!Array.isArray(w)||w.length>128||!w.every(r=>Number.isInteger(r)&&r>=0&&r<P.k))return fail();
  // Direct propagation in the ray parameter, not A02 guard composition.
  const s=i<H?0n:BigInt(M);let c=i<H?BigInt(i):BigInt(H);while(i>=H&&c%BigInt(M)!==BigInt(i-H))c++;
  let u=c,v=s,a=1n,b=0n,d=1n;
  const prefix=[],roots=new Map();let all=null,lo=-1n,hi=null,allDrop=false;
  for(let j=0;j<=w.length;j++){
   prefix.push([u,v]);stat.prefix++;
   if(v===0n){if(u===target&&all===null)all=j;}
   else if(target>=u&&(target-u)%v===0n){const t=(target-u)/v;if(!roots.has(t))roots.set(t,j);}
   // Strict descent via integer inequalities in cell coordinate.
   const h=v-s,g=u-c;
   if(h===0n){if(g<0n)allDrop=true;}
   else if(h>0n){if(g<0n){const l=(-g-1n)/h;if(l>lo)lo=l;}}
   else {const z=g<0n?0n:g/(-h)+1n;if(hi===null||z<hi)hi=z;}
   if(j===w.length)break;
   const r=w[j];if(u%K!==BigInt(r)||v%K!==0n)return fail();
   const [A,Bb,D]=P.rules[r];const nu=A*u+Bb,nv=A*v;if(nu<0n||nu%D||nv%D)return fail();
   u=nu/D;v=nv/D;[a,b,d]=[A*a,A*b+Bb*d,D*d];
  }
  if(!equal([a,b,d],B.affine)||!equal(prefix,B.prefix))return fail();
  const pts=[...roots].filter(x=>all===null||x[1]<all).sort((x,y)=>x[0]<y[0]?-1:x[0]>y[0]?1:0);
  if(!equal({all,points:pts},B.event)||!equal({low:lo,high:hi,all:allDrop},B.descent))return fail();
  stat.event++;
  let p=[1n];if(all!==null)p=[0n];else for(const [r] of pts){const n=Array(p.length+1).fill(0n);for(let j=0;j<p.length;j++){n[j]-=r*p[j];n[j+1]+=p[j]}p=n}
  if(!equal(p,B.hit))return fail();
  // Independently expand two linear forms in four coordinates (x,y,q,1).
  const mat=Array.from({length:4},()=>Array(4).fill(0n));
  for(const row of [[a,-d,0n,b],[1n,0n,-s,-c]])for(let j=0;j<4;j++)for(let k=0;k<4;k++)mat[j][k]+=row[j]*row[k];
  const z=[mat[0][0],2n*mat[0][1],2n*mat[0][2],mat[1][1],mat[2][2],2n*mat[0][3],2n*mat[1][3],2n*mat[2][3],mat[3][3]];
  if(!equal(z,B.poly))return fail();stat.poly++;
  // Check image via actual residue-cycle detection rather than producer gcd count.
  const ids=[],seen=new Set();let y=u;
  while(y<BigInt(H)){const j=Number(y);if(seen.has(j))break;seen.add(j);ids.push(j);if(!v)break;y+=v}
  if(y>=BigInt(H))while(true){const j=H+Number(y%BigInt(M));if(seen.has(j))break;seen.add(j);ids.push(j);if(!v)break;y+=v}
  if(!equal(ids,B.images))return fail();stat.images+=ids.length;
  if(Z.label==="R"){
   if(Z.kind==="hit"){if(all===null)return fail();}
   else if(Z.kind==="rank"){if(!w.length||u>=c||v>s||ids.some(j=>C.cells[j].label!=="R"))return fail();}
   else return fail();
  }else if(Z.kind!=="avoid"||!w.length||all!==null||pts.length||ids.some(j=>C.cells[j].label!=="A"))return fail();
 }
 return {ok:true,...stat};
 }catch{return fail();}
}
function run06(){
 const half=maps[3][1],mix=maps[0][1],trans=maps[2][1],toggle={k:2,rules:[[0n,1n,1n],[0n,0n,1n]]},partial={k:3,rules:[[1n,0n,3n],[1n,3n,1n],[0n,0n,1n]]};
 const identity={k:2,rules:[[1n,0n,1n],[1n,0n,1n]]};
 const tests=[["halving",half,0n,1,2,2],["mixed",mix,1n,4,4,4],["ternary-coarse",partial,0n,1,3,4],["ternary-refined",partial,0n,1,27,4],["translation",trans,7n,8,2,8],["toggle",toggle,7n,8,2,4],["identity",identity,7n,8,2,2]];
 const rows=[],fixtures=[],neg=[];
 for(const [name,P,target,H,M,L] of tests){
  const out=makeCandidates(P,H,M,target,L),C=out.cert,V=verified(P,target,C);if(!V.ok)throw Error("certificate "+name+" "+JSON.stringify(V));
  let R=0,A=0,U=0,checked=0,unknownHit=0,contradictions=0,censored=0;
  for(let m=0n;m<256n;m++){
   const Z=C.cells[index06(H,M,m)],o=direct(P,m,128,target);if(Z.label==="R")R++;else if(Z.label==="A")A++;else {U++;unknownHit+=+(o.first!==inf);}
   if(o.first===inf&&o.repeat===inf)censored++;
   if(Z.label==="A"&&o.first!==inf||Z.label==="R"&&o.first===inf&&o.repeat!==inf)contradictions++;
   if(Z.block){const B=Z.block,w=B.word,n=w.length,q=m<BigInt(H)?0n:(m-cell06(H,M,index06(H,M,m)).c)/BigInt(M),D=direct(P,m,n,target);
    const [a,b,d]=B.affine.map(BigInt),[u,v]=B.prefix.at(-1).map(BigInt);
    const p=B.poly.map(BigInt),y=D.end,poly=p[0]*m*m+p[1]*m*y+p[2]*m*q+p[3]*y*y+p[4]*q*q+p[5]*m+p[6]*y+p[7]*q+p[8];
    if(poly!==0n||u+v*q!==D.end||a*m+b!==d*y||rootEq(B.hit.map(BigInt),q)!==(D.first!==inf))throw Error("oracle "+name);checked++;
   }
  }if(contradictions)throw Error("contradiction");
  const certified=C.cells.findIndex(z=>z.block);
  const changes=[
   ["wrong-affine",z=>z.block.affine[1]=String(BigInt(z.block.affine[1])+1n)],
   ["wrong-prefix",z=>z.block.prefix[0][0]=String(BigInt(z.block.prefix[0][0])+1n)],
   ["wrong-polynomial",z=>z.block.poly[0]=String(BigInt(z.block.poly[0])+1n)],
   ["wrong-event",z=>z.block.event.all=z.block.event.all===null?0:null],
   ["wrong-root",z=>z.block.hit[0]=String(BigInt(z.block.hit[0])+1n)],
   ["wrong-descent",z=>z.block.descent.all=!z.block.descent.all],
   ["wrong-image",z=>z.block.images=[]],
   ["wrong-kind",z=>z.kind="unknown"]
  ];
  for(const [edit,f] of changes){const D=JSON.parse(JSON.stringify(C));f(D.cells[certified]);if(verified(P,target,D).ok)throw Error("tamper "+edit);neg.push({name,edit,rejected:true})}
  const j=C.cells.findIndex(z=>z.block?.word.length);if(j>=0){const D=JSON.parse(JSON.stringify(C));D.cells[j].block.word[0]=(D.cells[j].block.word[0]+1)%P.k;if(verified(P,target,D).ok)throw Error("source word");neg.push({name,edit:"wrong-source-word",rejected:true})}
  const tail=C.cells.slice(H),huge=(1n<<1000n)+7n;
  rows.push({name,H,M,L,attempts:out.attempts,validCandidates:out.valid,pruningPasses:out.passes,reachCells:C.cells.filter(z=>z.label==="R").length,avoidCells:C.cells.filter(z=>z.label==="A").length,unknownCells:C.cells.filter(z=>z.label==="U").length,reachTail:tail.filter(z=>z.label==="R").length,avoidTail:tail.filter(z=>z.label==="A").length,unknownTail:tail.filter(z=>z.label==="U").length,prefix:V.prefix,polynomials:V.poly,events:V.event,images:V.images,oracleChecks:checked,R,A,U,unknownHit,censored,contradictions,hugeLabel:C.cells[index06(H,M,huge)].label,bytes:JSON.stringify(C).length});
  fixtures.push(wire({name,source:P,target,certificate:C}));
 }
 return {rows,negative:neg,fixtures};
}
function tsv06(r){const h=Object.keys(r[0]);return [h.join("\t"),...r.map(x=>h.map(k=>x[k]).join("\t"))].join("\n")+"\n"}
function report06(){const o=run06();return {rows:tsv06(o.rows),negative:tsv06(o.negative),fixtures:JSON.stringify(o.fixtures)+"\n"}}
console.log(JSON.stringify(report06()));
