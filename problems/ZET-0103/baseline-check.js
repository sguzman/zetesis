// A01: exact generic residue-affine controls; no Collatz-specific experiment.
const mod=(x,m)=>((x%m)+m)%m;
const gcd=(a,b)=>{while(b)[a,b]=[b,a%b];return a<0n?-a:a};
function inv(a,m){let x=1n,y=0n,b=m;while(b){const q=a/b;[a,b]=[b,a%b];[x,y]=[y,x-q*y]}if(a!==1n)throw Error("nonunit");return mod(x,m)}
const bits=x=>(x<0n?-x:x).toString(2).length;
function rule(P,x){return P.rules[Number(mod(x,BigInt(P.k)))]}
function checkMap(P){const k=BigInt(P.k);if(P.rules.length!==P.k)throw Error("rules");for(let r=0;r<P.k;r++){const [a,b,d]=P.rules[r];if(a<0n||d<=0n||mod(a*k,d)||mod(a*BigInt(r)+b,d)||a*BigInt(r)+b<0n)throw Error("map")}}
function next(P,x){const [a,b,d]=rule(P,x);return (a*x+b)/d}
function trace(P,m,n){const x=[m],word=[];for(let i=0;i<n;i++){word.push(Number(mod(x[i],BigInt(P.k))));x.push(next(P,x[i]))}return {x,word}}
function affine(P,w){let a=1n,b=0n,d=1n;const guards=[];for(const r of w){guards.push([a,b,d,r]);const [A,B,D]=P.rules[r];[a,b,d]=[A*a,A*b+B*d,D*d]}return {a,b,d,guards}}
function admissible(P,F,m){const k=BigInt(P.k);return F.guards.every(([a,b,d,r])=>mod(a*m+b-BigInt(r)*d,k*d)===0n)}
// One-hot polynomial witness. The source rule is linear in the quotient on its branch.
function witness(P,m,n){const {x,word}=trace(P,m,n),k=BigInt(P.k);return {x,u:word.map((r,i)=>(x[i]-BigInt(r))/k),s:word.map(r=>Array.from({length:P.k},(_,j)=>BigInt(j===r)))}}
function valid(P,m,n,end,W){const k=BigInt(P.k);if(W.x.length!==n+1||W.u.length!==n||W.s.length!==n||W.x[0]!==m||W.x[n]!==end||W.x.some(x=>x<0n)||W.u.some(x=>x<0n))return false;for(let i=0;i<n;i++){const s=W.s[i];if(s.length!==P.k||s.some(b=>b*(b-1n)!==0n)||s.reduce((a,b)=>a+b,0n)!==1n)return false;let r=0n,v=0n;for(let j=0;j<P.k;j++){const [a,b,d]=P.rules[j];r+=BigInt(j)*s[j];v+=s[j]*((a*k/d)*W.u[i]+(a*BigInt(j)+b)/d)}if(W.x[i]!==k*W.u[i]+r||W.x[i+1]!==v)return false}return true}
function code(P,m,n){let x=m,z=0n,p=1n,k=BigInt(P.k);for(let i=0;i<n;i++){z+=mod(x,k)*p;p*=k;x=next(P,x)}return z}
function wordOf(z,k,n){const w=[];for(let i=0;i<n;i++){w.push(Number(z%k));z/=k}return w}
function firstHit(x,t){const j=x.findIndex(v=>v===t);return j<0?null:j}
function unitMap(k,aa,tt){const K=BigInt(k);return {k,rules:aa.map((a,r)=>{a=BigInt(a);return [a,BigInt(tt[r])*K-a*BigInt(r),K]})}}
function run(){
 const maps=[
 ["affine-growth",{k:2,rules:[[2n,1n,1n],[2n,1n,1n]]}],
 ["identity",{k:2,rules:[[1n,0n,1n],[1n,0n,1n]]}],
 ["cycle",{k:2,rules:[[0n,1n,1n],[0n,0n,1n]]}],
 ["halving",{k:2,rules:[[1n,0n,2n],[1n,-1n,2n]]}],
 ["mixed-denominator",{k:2,rules:[[1n,0n,2n],[1n,1n,1n]]}],
 ["ternary-unit",unitMap(3,[1,2,4],[0,1,2])],
 ["quaternary-unit",unitMap(4,[1,3,5,7],[0,1,2,3])],
 ["quinary-unit",unitMap(5,[1,2,3,4,6],[0,1,2,3,4])]
 ];
 const rows=[],codes=[],negative=[];
 for(const [name,P] of maps){checkMap(P);let pairs=0,guardChecks=0,poly=0,tamper=0,maxABits=0,maxDBits=0,maxBBits=0,maxXBits=0,hitChecks=0;
 for(let m=0n;m<128n;m++)for(const n of [0,1,2,4,8,16,32]){
  const R=trace(P,m,n),F=affine(P,R.word),W=witness(P,m,n),end=R.x[n];
  if(!admissible(P,F,m)||F.a*m+F.b!==F.d*end||!valid(P,m,n,end,W))throw Error("equivalence "+name);
  pairs++;guardChecks+=n;poly++;
  maxABits=Math.max(maxABits,bits(F.a));maxBBits=Math.max(maxBBits,bits(F.b));maxDBits=Math.max(maxDBits,bits(F.d));maxXBits=Math.max(maxXBits,...R.x.map(bits));
  if(n>0){const U={x:W.x.slice(),u:W.u.slice(),s:W.s.map(x=>x.slice())};U.u[0]++;if(valid(P,m,n,end,U))throw Error("quotient tamper");tamper++;U.u[0]--;U.s[0][0]=2n;if(valid(P,m,n,end,U))throw Error("selector tamper");tamper++;}
  for(const t of [0n,1n,7n]){const f=firstHit(R.x,t),prod=R.x.reduce((a,x)=>a*(x===t?0:1),1);if((f===null)!==(prod===1))throw Error("hit");hitChecks++;}
 }
 rows.push({name,pairs,guardChecks,poly,tamper,hitChecks,maxABits,maxBBits,maxDBits,maxXBits});
 }
 for(const [name,P] of maps.filter(([n])=>n.endsWith("-unit"))){
 const k=BigInt(P.k),depth=P.k===5?5:6;let words=0,lifts=0,shiftChecks=0,prefixChecks=0,largestModulus=0;
 for(let n=1;n<=depth;n++){
  const M=k**BigInt(n),seen=new Set();largestModulus=Number(M);
  for(let z=0n;z<M;z++){
   const w=wordOf(z,k,n),F=affine(P,w);if(F.d!==M||gcd(F.a,M)!==1n)throw Error("unit");
   const r=mod(-F.b*inv(F.a,M),M);if(seen.has(String(r)))throw Error("not bijective");seen.add(String(r));
   for(const m of [r,r+M]){
    const R=trace(P,m,n);if(code(P,m,n)!==z||!admissible(P,F,m)||F.a*m+F.b!==M*R.x[n])throw Error("code");
    if(code(P,next(P,m),n-1)!==z/k)throw Error("shift");
    if(n>1&&code(P,m,n-1)!==z%(M/k))throw Error("prefix");
    lifts++;shiftChecks++;if(n>1)prefixChecks++;
   }words++;
  }
 }codes.push({name,depth,words,lifts,shiftChecks,prefixChecks,largestModulus});
 }
 // Mixed denominators: endpoint integrality does not imply the guessed guards.
 const P=maps.find(x=>x[0]==="mixed-denominator")[1],F=affine(P,[1]),m=2n;
 if(admissible(P,F,m)||(F.a*m+F.b)%F.d!==0n||next(P,m)===(F.a*m+F.b)/F.d)throw Error("mixed counterexample");
 negative.push({case:"mixed-guard",start:"2",word:"1",formalEnd:String((F.a*m+F.b)/F.d),actualEnd:String(next(P,m)),result:"endpoint integral but guard false"});
 // Nonunit uniform denominator: constant map, all numerators divisible, no unique endpoint class.
 const V={k:3,rules:[[0n,0n,3n],[0n,0n,3n],[0n,0n,3n]]};checkMap(V);const G=affine(V,[1]);
 if(admissible(V,G,0n)||(G.a*0n+G.b)%G.d!==0n||code(V,0n,2)===code(V,3n,2)&&0n%9n===3n%9n)throw Error("nonunit");
 if(code(V,0n,2)!==code(V,3n,2))throw Error("nonunit collision");
 negative.push({case:"nonunit",start:"0,3",word:"1",formalEnd:"0",actualEnd:"0",result:"endpoint integral, guard false; two distinct residues share two-digit code"});
 const C=maps.find(x=>x[0]==="cycle")[1],R=trace(C,1n,1);if(firstHit(R.x,1n)!==0||R.x[1]===1n)throw Error("time zero");
 negative.push({case:"endpoint-vs-ever",start:"1",word:"1",formalEnd:"0",actualEnd:"0",result:"target 1 already hit at time zero, endpoint not target"});
 return {rows,codes,negative};
}
function tsv(rows){const keys=Object.keys(rows[0]);return [keys.join("\t"),...rows.map(r=>keys.map(k=>r[k]).join("\t"))].join("\n")+"\n"}
function report(){const x=run();return {baseline:tsv(x.rows),coding:tsv(x.codes),negative:tsv(x.negative)}}
console.log(JSON.stringify(report()));
