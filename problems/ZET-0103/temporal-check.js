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
function runA03(){
 const all=[...maps,["toggle",{k:2,rules:[[0n,1n,1n],[0n,0n,1n]]}]];
 const rows=[],rep=[],edges=[];
 for(const [name,P] of all){let queries=0,obs=0,merges=0,assoc=0,points=0,defaults=0,interior=0,misses=0,thresholds=0,repeats=0,lifts=0,maxPoints=0;
  for(let m=0n;m<64n;m++)for(const n of [0,1,2,4,8,16,32,64,128]){
   const w=trace(P,m,n).w,u=Math.floor(n/3),v=Math.floor(2*n/3);queries++;
   for(const target of [0n,1n,7n]){
    const A=make(P,w.slice(0,u),target),B=make(P,w.slice(u,v),target),C=make(P,w.slice(v),target),S=cat(cat(A,B),C),T=cat(A,cat(B,C)),D=make(P,w,target);
    if(!S||!T||!D||!eq(S.F,D.F)||!eq(T.F,D.F))throw Error("guard merge");
    const canonical=E=>[String(E.all),...Array.from(E.points,([x,i])=>x+":"+i).sort()].join("|");
    if(canonical(S.E)!==canonical(D.E)||canonical(T.E)!==canonical(D.E))throw Error("events merge");
    merges+=4;assoc++;points+=S.E.points.size;defaults+=+(S.E.all!==inf);maxPoints=Math.max(maxPoints,S.E.points.size);
    for(const x of [m,S.F.r+17n*S.F.M]){
     const o=observe(S,x,target),d=direct(P,x,n,target);if(!same(o,d))throw Error("observation "+name);
     obs++;thresholds++;if(o.repeat!==inf)repeats++;if(o.first!==inf&&o.first<n)interior++;if(o.first!==inf&&o.end!==target)misses++;if(x!==m)lifts++;
    }
   }
  }rows.push({name,queries,obs,merges,assoc,points,defaults,maxPoints,interior,misses,thresholds,repeats,lifts});
 }
 const cases=[
 ["translation-interior",maps[2][1],[0,1],0n,64,71n],
 ["translation-endpoint",maps[2][1],[0,1],0n,64,128n],
 ["translation-absent",maps[2][1],[0,1],0n,64,129n],
 ["halving",maps[3][1],[0],1n<<128n,128,8n],
 ["fixed-cycle",all.at(-1)[1],[0,1],0n,64,1n],
 ["constant-entry",maps[1][1],[1,1],4n,64,1n],
 ["constant-initial",maps[1][1],[1,1],4n,64,4n],
 ["invalid-repeat",maps[2][1],[0],0n,128,7n],
 ["empty-word",maps[0][1],[],7n,128,7n],
 ["unit-halving",maps[4][1],[0],3n**128n,128,1n]
 ];
 for(const [name,P,w,m,R,target] of cases){
  let tests=0,rejected=0,powerCalls=0,affineOps=0,guardOps=0,full;
  for(const r of [0,1,2,4,8,16,32,R].filter((x,i,a)=>a.indexOf(x)===i)){
   const S=make(P,w,target),z=repeated(S,m,r,target),tr=trace(P,m,w.length*r),ok=tr.w.every((d,i)=>d===w[i%w.length]);
   if(z.valid!==ok)throw Error("repeat guard");
   if(ok){const d=direct(P,m,w.length*r,target);for(const k of ["first","min","max","end"])if(z[k]!==d[k])throw Error("repeat "+name+" "+k);powerCalls+=z.powerCalls;affineOps+=z.affineOps;}
   else rejected++;guardOps+=z.guardOps;tests++;if(r===R)full=z;
  }
  rep.push({name,steps:w.length*R,tests,rejected,target:String(target),first:full.valid?String(full.first):"invalid",min:full.valid?String(full.min):"-",max:full.valid?String(full.max):"-",fullGuardOps:full.guardOps,fullPowerCalls:full.powerCalls??0,fullAffineOps:full.affineOps??0,powerCalls,affineOps,guardOps});
 }
 // Finite hit set can grow linearly with block length: even start translation, fixed target.
 for(const n of [2,4,8,16,32,64,128]){
  const w=Array.from({length:n},(_,i)=>i%2),S=make(maps[2][1],w,BigInt(n));
  if(S.E.points.size!==n/2)throw Error("linear hit list");edges.push({case:"linear-hit-list",length:n,points:S.E.points.size,guard:String(S.F.M)});
 }
 return {rows,rep,edges};
}
function tsv03(r){const h=Object.keys(r[0]);return [h.join("\t"),...r.map(x=>h.map(k=>x[k]).join("\t"))].join("\n")+"\n"}
function report03(){return Object.fromEntries(Object.entries(runA03()).map(([k,v])=>[k,tsv03(v)]))}
console.log(JSON.stringify(report03()));
