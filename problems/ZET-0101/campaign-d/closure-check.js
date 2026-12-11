// Exact rational state-dependent shift solver and independent finite polynomial controls.
const abs=x=>x<0n?-x:x;
function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a}
function R(a,b=1n){a=BigInt(a);b=BigInt(b);if(!b)throw Error("den");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return [a/g,b/g]}
const add=([a,b],[c,d])=>R(a*d+b*c,b*d),neg=([a,b])=>[-a,b],sub=(a,b)=>add(a,neg(b)),mul=([a,b],[c,d])=>R(a*c,b*d),div=([a,b],[c,d])=>R(a*d,b*c),eq=(a,b)=>a[0]===b[0]&&a[1]===b[1],le=([a,b],[c,d])=>a*d<=c*b;
const str=a=>a.join("/"),zero=R(0),one=R(1),pow=(a,s)=>R(a[0]**BigInt(s),a[1]**BigInt(s)),mag=a=>R(abs(a[0]),a[1]);
function shifts(k,q,E){
 const adj=Array.from({length:q},()=>[]),K=R(k);
 for(const [i,j,r] of E){adj[i].push([j,div(one,K),R(r,k)]);adj[j].push([i,K,R(-r)])}
 const af=Array(q),A=Array(q);
 for(let start=0;start<q;start++)if(!af[start]){
  af[start]=[one,zero];const queue=[start];let fixed=null;
  for(let p=0;p<queue.length;p++){const i=queue[p],[a,b]=af[i];for(const [j,c,d] of adj[i]){
   const u=mul(c,a),v=add(mul(c,b),d);
   if(!af[j]){af[j]=[u,v];queue.push(j);continue}
   const den=sub(u,af[j][0]),num=sub(af[j][1],v);
   if(!den[0]){if(num[0])return null;continue}
   const t=div(num,den);if(fixed&&!eq(t,fixed))return null;fixed=t;
  }}
  let lo=zero,hi=one;
  for(const i of queue){const [a,b]=af[i],l=div(neg(b),a),h=div(sub(one,b),a);if(le(lo,l))lo=l;if(le(h,hi))hi=h}
  if(!le(lo,hi)||fixed&&(!le(lo,fixed)||!le(fixed,hi)))return null;
  const t=fixed||lo;for(const i of queue)A[i]=add(mul(af[i][0],t),af[i][1]);
 }
 if(E.some(([i,j,r])=>!eq(A[j],div(add(A[i],R(r)),K))))throw Error("edge validation");
 return A;
}
function solve(k,s,P,E,A){
 const q=P.length,K=R(BigInt(k)**BigInt(s)),C=Array.from({length:q},(_,i)=>Array.from({length:q},(_,j)=>R(i===j?K[0]:0n)));
 for(const [i,j,r,w] of E)C[i][j]=sub(C[i][j],R(w));
 const b=P.map((p,i)=>p.reduce((z,[n,w])=>add(z,div(R(w),pow(add(R(n),A[i]),s))),zero));
 const max=E.reduce((z,[i,j,r,w])=>(z[i]+=abs(BigInt(w)),z),Array(q).fill(0n)).reduce((a,b)=>a>b?a:b,0n);
 if(max>=K[0])throw Error("contraction");
 const M=C.map((row,i)=>[...row,mul(K,b[i])]);
 for(let i=0;i<q;i++){const p=M.findIndex((row,j)=>j>=i&&row[i][0]!==0n);if(p<0)throw Error("singular");[M[i],M[p]]=[M[p],M[i]];const t=M[i][i];M[i]=M[i].map(x=>div(x,t));for(let j=0;j<q;j++)if(j!==i){const t=M[j][i];M[j]=M[j].map((x,l)=>sub(x,mul(t,M[i][l]))) }}
 const J=M.map(row=>row[q]);
 for(let i=0;i<q;i++){const v=C[i].reduce((z,c,j)=>add(z,mul(c,J[j])),zero);if(!eq(v,mul(K,b[i])))throw Error("solution")}
 return {J,b,max,K:K[0]};
}
function polyIter(k,P,E,depth){
 let f=P.map(()=>new Map());
 for(let d=0;d<depth;d++){
  const g=P.map(p=>{const m=new Map();for(const [n,w] of p)m.set(n,(m.get(n)||0n)+BigInt(w));return m});
  for(const [i,j,r,w] of E)for(const [n,c] of f[j]){const t=k*n+r;g[i].set(t,(g[i].get(t)||0n)+BigInt(w)*c)}
  f=g;
 }return f;
}
function checkMoment(k,s,P,E,A,depth){
 const {J,b,max,K}=solve(k,s,P,E,A),f=polyIter(k,P,E,depth);
 const mass=P.map((p,i)=>p.reduce((z,[n,w])=>add(z,div(R(abs(BigInt(w))),pow(add(R(n),A[i]),s))),zero)).reduce((a,b)=>le(a,b)?b:a,zero);
 const rho=R(max,K),err=div(mul(mass,pow(rho,depth)),sub(one,rho));
 let terms=0;
 for(let i=0;i<P.length;i++){let v=zero;for(const [n,c] of f[i]){v=add(v,div(R(c),pow(add(R(n),A[i]),s)));terms++}if(!le(mag(sub(J[i],v)),err))throw Error("polynomial enclosure")}
 return {J,terms};
}
function val(P,n){let q=P.start;while(n){q=P.delta[q][n%P.k];n=Math.floor(n/P.k)}return P.h[q]}
function relation(Ps,weights,target){const k=Ps[0].k,queue=[{q:Ps.map(p=>p.start),w:[]}],seen=new Set([queue[0].q.join(",")]);let edges=0;
 for(let i=0;i<queue.length;i++)for(let r=0;r<k;r++){const {q,w}=queue[i],t=q.map((x,j)=>Ps[j].delta[x][r]),word=[...w,r];edges++;
  if(r&&t.reduce((a,x,j)=>a+weights[j]*Ps[j].h[x],0)!==target)return {equal:false,witness:word,edges};
  const key=t.join(",");if(!seen.has(key)){seen.add(key);queue.push({q:t,w:word})}
 }return {equal:true,states:seen.size,edges};
}
function run(){
 const results=[],examples=[],relations=[],periodic=[];let accepted=0,rejected=0,comparisons=0,terms=0;
 for(let mask=0;mask<256;mask++){
  const E=[];for(let i=0;i<2;i++)for(let j=0;j<2;j++)for(let r=0;r<2;r++)if(mask&(1<<(4*i+2*j+r)))E.push([i,j,r,1]);
  const A=shifts(2,2,E);if(!A){rejected++;continue}accepted++;
  const P=[[[1,1]],[[1,2]]],v=checkMoment(2,3,P,E,A,5);comparisons+=2;terms+=v.terms;
 }
 results.push({case:"all-two-state-binary-edge-subsets",graphs:256,accepted,rejected,comparisons,polynomialTerms:terms});
 const E=[[0,0,0,1],[0,1,1,1],[1,2,0,1]],P=[[[1,1]],[[1,1]],[[1,1]]],A=shifts(2,3,E),v=checkMoment(2,2,P,E,A,10);
 if(!eq(v.J[0],R(1036,675))||A.map(str).join(",")!=="0/1,1/2,1/4")throw Error("example");
 const f=polyIter(2,P,E,10)[0];for(let n=1;n<512;n++){let x=n;while(x%2===0)x/=2;if((f.get(n)||0n)!==BigInt([1,3,5].includes(x)))throw Error("support")}
 examples.push({case:"branching-matched",shifts:A.map(str).join(","),moments:v.J.map(str).join(","),polynomialTerms:v.terms});
 const cyc=[[0,1,1,1],[1,0,0,1]],cycA=shifts(2,2,cyc),cycV=checkMoment(2,2,[[[1,1]],[[1,1]]],cyc,cycA,8);examples.push({case:"two-residue-cycle",shifts:cycA.map(str).join(","),moments:cycV.J.map(str).join(","),polynomialTerms:cycV.terms});
 if(shifts(2,1,[[0,0,0,1],[0,0,1,1]])!==null)throw Error("conflicting cycles");
 let a=R(1,3);const orbit=[];for(let j=0;j<=8;j++){orbit.push(str(a));a=div(a,R(2))}if(new Set(orbit).size!==9)throw Error("orbit");
 examples.push({case:"coprime-denominator-counterexample",shifts:orbit.join(","),moments:"not-closed",polynomialTerms:0});
 const t={k:2,start:0,delta:[[0,1],[1,0]],h:[0,1]},c={...t,start:1},dup={k:2,start:0,delta:[[2,3],[3,2],[0,1],[1,0]],h:[0,1,0,1]};
 for(const [name,Ps,w,target,want] of [["complement",[t,c],[1,1],1,true],["equivalent-distinct",[t,dup],[1,-1],0,true],["inequivalent",[t,c],[1,-1],0,false]]){
  const x=relation(Ps,w,target);if(x.equal!==want)throw Error("relation");
  if(x.equal){for(let n=1;n<=512;n++)if(Ps.reduce((z,p,j)=>z+w[j]*val(p,n),0)!==target)throw Error("relation oracle")}
  else {const n=x.witness.reduce((z,d,i)=>z+d*2**i,0);if(Ps.reduce((z,p,j)=>z+w[j]*val(p,n),0)===target)throw Error("witness")}
  relations.push({case:name,equal:x.equal,edges:x.edges,states:x.states||0,witness:x.witness?.join("")||"-"});
 }
 for(const p of [2,3,5])for(const s of [2,3])for(const alpha of [R(0),R(1,3)]){
  let lhs=zero,rhs=zero;const M=8;
  for(let n=1;n<=p*M;n++)lhs=add(lhs,div(one,pow(add(R(n),alpha),s)));
  for(let r=1;r<=p;r++)for(let j=0;j<M;j++)rhs=add(rhs,div(R(1,BigInt(p)**BigInt(s)),pow(add(R(j),div(add(R(r),alpha),R(p))),s)));
  if(!eq(lhs,rhs))throw Error("periodic");periodic.push({period:p,s,alpha:str(alpha),terms:p*M,match:true});
 }
 return {results,examples,relations,periodic};
}
function tsv(rows){const k=Object.keys(rows[0]);return [k.join("\t"),...rows.map(r=>k.map(x=>r[x]).join("\t"))].join("\n")+"\n"}
function report(){const x=run();return Object.fromEntries(Object.entries(x).map(([k,v])=>[k,tsv(v)]))}
console.log(JSON.stringify(report()));
