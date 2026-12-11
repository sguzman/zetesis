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
function run04(){
 const all=[...maps,["toggle",{k:2,rules:[[0n,1n,1n],[0n,0n,1n]]}]],rows=[],costs=[],neg=[],four=[];
 for(const [name,P] of all){
 let words=0,chains=0,tamper=0,obs=0,firstChecks=0,hitYes=0,avoidYes=0,dropYes=0,repeatYes=0,slackReject=0,maxHitDegree=0,maxHitBits=0,maxRepeatDegree=0,maxRepeatBits=0,defaultFirst=0;
 for(let m=0n;m<32n;m++)for(const n of [0,1,2,4,8,16,32]){
  const w=trace(P,m,n).w,F=summary(P,w);words++;
  // Actual block witnesses with 1, 2 or many guarded pieces; source endpoint oracle.
  for(const L of [1,4,32]){
   let Fs=[],x=[m],q=[];for(let i=0;i<n;i+=L){const A=summary(P,w.slice(i,i+L));Fs.push(A);q.push((x.at(-1)-A.r)/A.M);x.push(trace(P,x.at(-1),A.n).x)}
   if(!chainVerify(Fs,x,q,m,trace(P,m,n).x))throw Error("chain");chains++;
   if(n){const t=q.slice();t[0]++;if(chainVerify(Fs,x,t,m,x.at(-1)))throw Error("guard tamper");tamper++;
    const z=x.slice();z[z.length-1]++;if(chainVerify(Fs,z,q,m,z.at(-1)))throw Error("endpoint tamper");tamper++;}
  }
  for(const target of [0n,1n,7n]){
   const S=make(P,w,target),E=eventPolys(S,target),R=repeatPoly(S),D=descent(S);
   maxHitDegree=Math.max(maxHitDegree,E.hit.length-1,E.before.length-1);maxHitBits=Math.max(maxHitBits,...E.hit.map(size),...E.before.map(size));maxRepeatDegree=Math.max(maxRepeatDegree,R.length-1);maxRepeatBits=Math.max(maxRepeatBits,...R.map(size));
   for(const x of [m,F.r+17n*F.M]){
    const t=(x-F.r)/F.M,oracle=direct(P,x,n,target),p=nonzeroWitness(E.hit,t),d=descentWitness(D,t);
    if(rootEq(E.hit,t)!==(oracle.first!==inf)||nonzeroVerify(E.hit,t,p)!==(oracle.first===inf)||descentVerify(D,t,d)!==(oracle.drop!==inf)||rootEq(R,t)!==(oracle.repeat!==inf))throw Error("predicate");
    if(!blockWitness(F,x,oracle.end,t)||blockWitness(F,x,oracle.end+1n,t))throw Error("endpoint");
    if(blockWitness(F,x,x,t)!==(oracle.end===x))throw Error("cycle");
    if(oracle.first!==inf)hitYes++;else {avoidYes++;if(nonzeroVerify(E.hit,t,p+1n))throw Error("slack tamper");slackReject++;}
    if(oracle.drop!==inf)dropYes++;if(oracle.repeat!==inf)repeatYes++;
    for(let j=0;j<=n;j++){const Q=firstPoly(E,j),yes=Q.not?nonzeroVerify(Q.p,t,nonzeroWitness(Q.p,t)):rootEq(Q.p,t);if(yes!==(oracle.first===j))throw Error("first");firstChecks++;if(yes&&Q.not)defaultFirst++;}
    obs++;
   }
  }
 }
 rows.push({name,words,chains,tamper,obs,firstChecks,hitYes,avoidYes,dropYes,repeatYes,slackReject,defaultFirst,maxHitDegree,maxHitBits,maxRepeatDegree,maxRepeatBits});
 }
 // Fair fixed-word comparison, identical guards and endpoints; N0 domains external.
 for(const [name,P] of all.filter(([n])=>["halving","translation","quinary-unit"].includes(n)))for(const N of [8,32,128]){
  const m=name==="halving"?1n<<BigInt(N):name==="quinary-unit"?5n**BigInt(N):0n,w=trace(P,m,N).w;
  for(const L of [1,4,16,N].filter((x,i,a)=>x<=N&&a.indexOf(x)===i)){
   const Fs=[];for(let i=0;i<N;i+=L)Fs.push(summary(P,w.slice(i,i+L)));
   costs.push({name,N,L,blocks:Fs.length,...sosStats(Fs)})
  }
 }
 // Whole residue class does not fix hit status: halving m=1 vs 3 modulo 2 at N=1, target 0.
 const P=maps[3][1],S=make(P,[1],0n);
 if(!member(S.F,1n)||!member(S.F,3n)||direct(P,1n,1,0n).first!==1||direct(P,3n,1,0n).first!==inf)throw Error("residue");
 neg.push({case:"same-residue-different-hit",m:"1,3",modulus:"2",detail:"floor-halving target 0, horizon 1, both odd; only 1 hits"});
 // Univariate exact zero sets of finite hits and ideal containment: P divides H over Q iff every distinct root of squarefree P is in H (for split P).
 const A=rootsPoly([1n,3n]),B=rootsPoly([1n,3n,5n]);if([1n,3n].some(t=>!rootEq(B,t))||rootEq(A,5n))throw Error("ideal");
 neg.push({case:"finite-root-inclusion",m:"1,3",modulus:"-",detail:"(t-1)(t-3) divides hit polynomial with roots 1,3,5; finite algebraic family only"});
 // Four-square existence controls, independent small constructive enumeration via pair sums.
 const pair=new Map();for(let a=0n;a<=16n;a++)for(let b=0n;b<=16n;b++)pair.set(a*a+b*b,[a,b]);
 for(let v=0n;v<=256n;v++){
  let w;for(const [s,ab] of pair){if(pair.has(v-s)){w=[...ab,...pair.get(v-s)];break}}
  if(!w||sumSq(w)!==v)throw Error("four squares");
  four.push({value:String(v),witness:w.join(","),verified:true});
 }
 return {rows,costs,neg,four};
}
function tsv04(r){const h=Object.keys(r[0]);return [h.join("\t"),...r.map(x=>h.map(k=>x[k]).join("\t"))].join("\n")+"\n"}
function report04(){return Object.fromEntries(Object.entries(run04()).map(([k,v])=>[k,tsv04(v)]))}
console.log(JSON.stringify(report04()));
