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
function run(){
 const guards=[],tables=[],powers=[],polys=[];
 for(const [name,P] of maps){
  let words=0,empty=0,members=0,endpoints=0,assoc=0,representatives=0;
  const depth=P.k<=3?5:4;
  for(let n=0;n<=depth;n++)for(let z=0;z<P.k**n;z++){
   const w=word(z,P.k,n),F=summary(P,w),u=Math.floor(n/3),v=Math.floor(2*n/3);
   const A=summary(P,w.slice(0,u)),B=summary(P,w.slice(u,v)),C=summary(P,w.slice(v));
   if(!eq(compose(compose(A,B),C),compose(A,compose(B,C)))||!eq(F,compose(compose(A,B),C)))throw Error("associativity");
   assoc++;words++;if(!F)empty++;
   for(let x=0n;x<64n;x++){
    const R=trace(P,x,n),ok=R.w.every((r,i)=>r===w[i]);
    if(member(F,x)!==ok)throw Error("membership");
    members++;if(ok){if(at(F,x)!==R.x)throw Error("endpoint");endpoints++}
   }
   if(F)for(const x of [F.r,F.r+F.M,F.r+17n*F.M]){
    const R=trace(P,x,n);if(!R.w.every((r,i)=>r===w[i])||at(F,x)!==R.x)throw Error("lift");representatives++;
   }
  }
  guards.push({name,depth,words,empty,members,endpoints,assoc,representatives});
 }
 for(const [name,P] of maps.filter(x=>x[0].endsWith("-unit")))for(let L=1;L<=4;L++){
  const M=BigInt(P.k)**BigInt(L),tab=[],K=BigInt(P.k);let setup=0,maxCoeff=0,tableBits=0;
  // Bottom-up construction using the first residue and the previous depth's table.
  let prev=[I],modulus=1n;
  for(let l=1;l<=L;l++){
   const curr=[];for(let r=0n;r<modulus*K;r++){
    const F=branch(P,Number(r%K)),y=at(F,r),G=prev[Number(y%modulus)],H=compose(F,G);
    if(!H||H.r!==r||H.M!==modulus*K)throw Error("table guard");
    curr.push(H);setup++;
   }prev=curr;modulus*=K;
  }
  for(const F of prev){const y0=at(F,F.r);tab.push({a:F.a,y0});maxCoeff=Math.max(maxCoeff,bit(F.a),bit(y0));tableBits+=bit(F.a)+bit(y0);}
  let queries=0,blocks=0,tail=0,direct=0,batch=0,maxState=0;
  for(let m=0n;m<128n;m++)for(const n of [0,1,7,32,128]){
   let x=m,j=n;
   while(j>=L){const r=x%M,e=tab[Number(r)];x=e.a*((x-r)/M)+e.y0;j-=L;blocks++}
   while(j--){x=step(P,x);tail++}
   const R=trace(P,m,n);if(x!==R.x)throw Error("block");direct+=n;queries++;maxState=Math.max(maxState,bit(x));
  }
  for(let r=0n;r<M;r++){const e=tab[Number(r)];for(const t of [0n,1n,17n]){const x=r+M*t;if(trace(P,x,L).x!==e.a*t+e.y0)throw Error("batch");batch++}}
  tables.push({name,L,entries:tab.length,setup,queries,direct,blocks,tail,batch,maxCoeff,tableBits,maxState});
 }
 const cases=[
 ["translation-alternating",maps[2][1],[0,1],0n,64],
 ["translation-invalid-repeat",maps[2][1],[0],0n,128],
 ["halving-valid",maps[3][1],[0],1n<<128n,128],
 ["halving-invalid",maps[3][1],[0],2n,128],
 ["constant-cycle",maps[1][1],[1],1n,128],
 ["empty-word",maps[0][1],[],7n,128],
 ["unit-repeated",maps[4][1],[0],3n**128n,128]
 ];
 for(const [name,P,w,m,R] of cases){
  const F=summary(P,w);let count=0,reject=0,maxOps=0,maxGuardBits=0,maxCoeffBits=0;
  for(const r of [0,1,2,4,8,16,32,R].filter((x,i,a)=>a.indexOf(x)===i)){
   const X=power(F,r),V=trace(P,m,w.length*r),ok=V.w.every((x,i)=>x===w[i%w.length]);
   if(member(X.F,m)!==ok||ok&&at(X.F,m)!==V.x)throw Error("power");
   count++;if(!ok)reject++;maxOps=Math.max(maxOps,X.ops);
   if(X.F){maxGuardBits=Math.max(maxGuardBits,bit(X.F.M));maxCoeffBits=Math.max(maxCoeffBits,bit(X.F.a),bit(X.F.b),bit(X.F.d));}
  }
  const X=power(F,R);powers.push({name,word:w.join("")||"-",repetitions:R,steps:R*w.length,accepted:member(X.F,m),ops:X.ops,cases:count,reject,maxOps,maxGuardBits,maxCoeffBits,endpoint:member(X.F,m)?String(at(X.F,m)):"-"});
 }
 // Polynomial observable of a known affine endpoint, exact numerator after substitution.
 function mul(a,b){const c=Array(a.length+b.length-1).fill(0n);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]+=a[i]*b[j];return c}
 function evalP(p,x){return p.reduceRight((z,a)=>z*x+a,0n)}
 for(const [name,P] of maps){let tests=0,maxDegree=0,maxBits=0;
  for(let m=0n;m<32n;m++)for(const n of [0,3,8,16]){
   const R=trace(P,m,n),F=summary(P,R.w),p=[3n,-2n,0n,1n],d=F.d,deg=p.length-1;
   let out=[0n],pow=[1n];
   for(let i=0;i<=deg;i++){const s=p[i]*d**BigInt(deg-i);while(out.length<pow.length)out.push(0n);for(let j=0;j<pow.length;j++)out[j]+=s*pow[j];pow=mul(pow,[F.b,F.a]);}
   if(evalP(out,m)!==d**BigInt(deg)*evalP(p,R.x))throw Error("observable");
   tests++;maxDegree=Math.max(maxDegree,out.length-1);maxBits=Math.max(maxBits,...out.map(bit));
  }polys.push({name,tests,maxDegree,maxBits});
 }
 return {guards,tables,powers,polys};
}
function tsv(r){const h=Object.keys(r[0]);return [h.join("\t"),...r.map(x=>h.map(k=>x[k]).join("\t"))].join("\n")+"\n"}
function report(){return Object.fromEntries(Object.entries(run()).map(([k,v])=>[k,tsv(v)]))}
console.log(JSON.stringify(report()));
