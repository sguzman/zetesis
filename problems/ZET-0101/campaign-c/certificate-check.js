// C05: certificate producer and separately implemented finite checker.
// Wire format: JSON, signed decimal strings for exact integers; bounded machine indices.
const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const nat=(x,n)=>Number.isSafeInteger(x)&&x>=0&&x<n;
const integer=x=>typeof x==="string"&&/^(0|-?[1-9][0-9]*)$/.test(x);
const bits=x=>x===0||x===1;
const vec=(v,d)=>Array.isArray(v)&&v.length===d&&v.every(integer);
const abs=x=>x<0n?-x:x;
function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a}
function rat(a,b=1n){if(b===0n)throw Error("zero denom");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return [a/g,b/g]}
const add=([a,b],[c,d])=>rat(a*d+c*b,b*d);
const neg=([a,b])=>[-a,b];
const sub=(a,b)=>add(a,neg(b));
const prod=([a,b],[c,d])=>rat(a*c,b*d);
const div=([a,b],[c,d])=>rat(a*d,b*c);
const wire=a=>a.map(String);
const rowmul=(a,M)=>M[0].map((_,j)=>a.reduce((s,x,i)=>s+x*M[i][j],0n));
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n);
function digitWord(n,k){const w=[];while(n){w.push(Number(n%BigInt(k)));n/=BigInt(k)}return w}
function canonical(w,k){return Array.isArray(w)&&w.length>0&&w.every(x=>nat(x,k))&&w.at(-1)!==0}
function validProgram(P){
 const q=P.h?.length,k=P.k;
 return Number.isSafeInteger(k)&&k>=2&&q>0&&P.h.every(bits)&&nat(P.start,q)&&Array.isArray(P.delta)&&P.delta.length===q&&P.delta.every(a=>Array.isArray(a)&&a.length===k&&a.every(x=>nat(x,q)));
}
function graphProduce(P){
 const {k,delta,h,start}=P,seen=new Set([start]),queue=[{q:start,w:[]}];
 let proof=null;
 outer:for(let i=0;i<queue.length;i++)for(let r=0;r<k;r++){
  const {q,w}=queue[i],t=delta[q][r],word=[...w,r];
  if(r&&h[t]){let x=start;const trace=[x];for(const d of word){x=delta[x][d];trace.push(x)}
   proof={kind:"nonzero",word,trace};break outer}
  if(!seen.has(t)){seen.add(t);queue.push({q:t,w:word})}
 }
 if(!proof)proof={kind:"zero",invariant:[...seen].sort((a,b)=>a-b)};
 return {delta:delta.map(x=>x.slice()),h:h.slice(),start,
 equations:delta.map(a=>({terms:a.map((to,r)=>({r,to})),P:a.slice(1).map(to=>h[to])})),proof};
}
// Checker uses original program, not the producer's graph or search.
function graphCheck(P,C){
 if(!validProgram(P)||!C||C.start!==P.start||!eq(C.delta,P.delta)||!eq(C.h,P.h))return false;
 const {k,h,delta,start}=P,Q=h.length;
 if(!Array.isArray(C.equations)||C.equations.length!==Q)return false;
 for(let q=0;q<Q;q++){
  const e=C.equations[q];
  if(!e||!Array.isArray(e.terms)||e.terms.length!==k||!Array.isArray(e.P)||e.P.length!==k-1)return false;
  const seen=new Set();
  for(const t of e.terms){if(!t||!nat(t.r,k)||seen.has(t.r)||t.to!==delta[q][t.r])return false;seen.add(t.r)}
  for(let r=1;r<k;r++)if(e.P[r-1]!==h[delta[q][r]])return false;
 }
 const p=C.proof;
 if(!p)return false;
 if(p.kind==="zero"){
  if(!Array.isArray(p.invariant)||!p.invariant.every(x=>nat(x,Q)))return false;
  const S=new Set(p.invariant);if(!S.has(start)||S.size!==p.invariant.length)return false;
  for(const q of S)for(let r=0;r<k;r++){const t=delta[q][r];if(!S.has(t)||r!==0&&h[t]!==0)return false}
  return true;
 }
 if(p.kind==="nonzero"){
  if(!canonical(p.word,k)||!Array.isArray(p.trace)||p.trace.length!==p.word.length+1||p.trace[0]!==start)return false;
  for(let i=0;i<p.word.length;i++)if(!nat(p.trace[i],Q)||p.trace[i+1]!==delta[p.trace[i]][p.word[i]])return false;
  return h[p.trace.at(-1)]===1;
 }
 return false;
}
function validLinear(R){
 const d=R.u?.length;return d>0&&vec(R.u,d)&&vec(R.v,d)&&Array.isArray(R.M)&&R.M.length>=2&&R.M.every(m=>Array.isArray(m)&&m.length===d&&m.every(a=>vec(a,d)));
}
function unpack(R){return {u:R.u.map(BigInt),v:R.v.map(BigInt),M:R.M.map(m=>m.map(a=>a.map(BigInt)))}}
function primitive(a){const g=a.reduce((z,x)=>gcd(z,x),0n);return g?a.map(x=>x/g):a}
function reduce(a,B){let z=primitive(a);for(const v of B){const p=v.findIndex(x=>x!==0n);if(z[p]){const x=z[p],y=v[p];z=primitive(z.map((t,j)=>y*t-x*v[j]))}}return z}
function relation(a,B){
 let z=a.slice(),scale=1n,c=B.map(()=>0n);
 for(let i=0;i<B.length;i++){const v=B[i],p=v.findIndex(x=>x!==0n),x=z[p],y=v[p];if(!x)continue;
  z=z.map((t,j)=>y*t-x*v[j]);scale*=y;c=c.map(t=>y*t);c[i]+=x;
 }
 if(z.some(x=>x))throw Error("not in span");
 return {scale:String(scale),coeff:wire(c)};
}
function linearProduce(R){
 const {u,v,M}=unpack(R),B=[],queue=[];
 function insert(a,w){const z=reduce(a,B);if(z.some(x=>x)){B.push(z);queue.push({a,w})}}
 insert(u,[]);
 for(let i=0;i<queue.length;i++)for(let r=0;r<M.length;r++){
  const {a,w}=queue[i],b=rowmul(a,M[r]),word=[...w,r],y=dot(b,v);
  if(r&&y)return {kind:"nonzero",word,value:String(y)};
  insert(b,word);
 }
 return {kind:"zero",basis:B.map(wire),initial:relation(u,B),closure:B.map(a=>M.map(m=>relation(rowmul(a,m),B)))};
}
// This checker does not perform elimination or trust pivots or rank.
function linearCheck(R,C){
 if(!validLinear(R)||!C)return false;
 const {u,v,M}=unpack(R),d=u.length;
 if(C.kind==="nonzero"){
  if(!canonical(C.word,M.length)||!integer(C.value)||BigInt(C.value)===0n)return false;
  let a=u;for(const r of C.word)a=rowmul(a,M[r]);return dot(a,v)===BigInt(C.value);
 }
 if(C.kind!=="zero"||!Array.isArray(C.basis)||C.basis.length>d||!C.basis.every(b=>vec(b,d)))return false;
 const B=C.basis.map(a=>a.map(BigInt)),l=B.length;
 function check(a,z){
  if(!z||!integer(z.scale)||BigInt(z.scale)===0n||!vec(z.coeff,l))return false;
  const s=BigInt(z.scale),c=z.coeff.map(BigInt);
  for(let j=0;j<d;j++){let t=0n;for(let i=0;i<l;i++)t+=c[i]*B[i][j];if(t!==s*a[j])return false}return true;
 }
 if(!check(u,C.initial)||!Array.isArray(C.closure)||C.closure.length!==l)return false;
 for(let i=0;i<l;i++){
  if(!Array.isArray(C.closure[i])||C.closure[i].length!==M.length)return false;
  for(let r=0;r<M.length;r++){const a=rowmul(B[i],M[r]);if(!check(a,C.closure[i][r])||r&&dot(a,v)!==0n)return false}
 }
 return true;
}
function validMoment(P){
 const q=P.A?.length;
 if(!q||!Number.isSafeInteger(P.k)||P.k<2||!Number.isSafeInteger(P.s)||P.s<2||P.s>16||!Number.isSafeInteger(P.r)||!Number.isSafeInteger(P.N)||P.N<1)return false;
 if(BigInt(P.k-1)*BigInt(P.N)+BigInt(P.r)<=0n)return false;
 const K=BigInt(P.k)**BigInt(P.s);
 return P.A.every(a=>vec(a,q)&&a.reduce((z,x)=>z+abs(BigInt(x)),0n)<K)&&Array.isArray(P.P)&&P.P.length===q&&P.P.every(p=>Array.isArray(p)&&p.every(t=>Number.isSafeInteger(t.n)&&t.n>=P.N&&integer(t.c)));
}
function momentRhs(P){const k=BigInt(P.k),r=BigInt(P.r),s=BigInt(P.s);return P.P.map(p=>p.reduce((z,t)=>add(z,rat(BigInt(t.c)*(k-1n)**s,((k-1n)*BigInt(t.n)+r)**s)),rat(0n)))}
function momentProduce(P){
 const K=BigInt(P.k)**BigInt(P.s),q=P.A.length,y=momentRhs(P);
 const a=P.A.map((row,i)=>[...row.map((v,j)=>rat(BigInt(i===j)*K-BigInt(v))),prod(rat(K),y[i])]);
 for(let i=0;i<q;i++){
  const t=a.findIndex((r,j)=>j>=i&&r[i][0]!==0n);if(t<0)throw Error("singular");[a[i],a[t]]=[a[t],a[i]];
  const p=a[i][i];a[i]=a[i].map(x=>div(x,p));
  for(let j=0;j<q;j++)if(j!==i){const v=a[j][i];a[j]=a[j].map((x,l)=>sub(x,prod(v,a[i][l])))}
 }
 return {J:a.map(row=>wire(row[q]))};
}
function momentCheck(P,C){
 if(!validMoment(P)||!C||!Array.isArray(C.J)||C.J.length!==P.A.length||!C.J.every(t=>vec(t,2)&&BigInt(t[1])>0n))return false;
 const J=C.J.map(t=>rat(...t.map(BigInt))),K=BigInt(P.k)**BigInt(P.s),rhs=momentRhs(P);
 for(let i=0;i<J.length;i++){
  let z=prod(rat(K),J[i]);for(let j=0;j<J.length;j++)z=sub(z,prod(rat(BigInt(P.A[i][j])),J[j]));
  if(sub(z,prod(rat(K),rhs[i]))[0]!==0n)return false;
 }
 return true;
}
function clone(x){return JSON.parse(JSON.stringify(x))}
function run(){
 const rows=[],fixtures=[];let graphs=0,zero=0,words=0,graphTamper=0,linear=0,linearZero=0,linearTamper=0,moments=0,momentTamper=0;
 function reject(check,P,C,edit){const x=clone(C);edit(x);if(check(P,x))throw Error("accepted tamper");}
 for(let Q=1;Q<=3;Q++)for(let code=0;code<Q**(2*Q);code++)for(let mask=0;mask<2**Q;mask++){
  let t=code;const delta=Array.from({length:Q},()=>Array.from({length:2},()=>{const v=t%Q;t=Math.floor(t/Q);return v})),h=Array.from({length:Q},(_,i)=>(mask>>i)&1);
  for(let start=0;start<Q;start++){
   const P={k:2,delta,h,start},C=graphProduce(P);if(!graphCheck(P,clone(C)))throw Error("graph");
   let bad=false;for(let n=1;n<2**Q;n++){let q=start;for(const r of digitWord(BigInt(n),2))q=delta[q][r];bad ||= h[q]===1;words++}
   if(bad===(C.proof.kind==="zero"))throw Error("oracle");graphs++;
   if(C.proof.kind==="zero")zero++;
   const edits=[x=>x.delta[0].push(0),x=>x.h[0]^=1,x=>x.equations[0].terms.pop(),x=>x.equations[0].P[0]^=1,x=>x.equations[0].terms[1].r=0];
   if(C.proof.kind==="zero")edits.push(x=>x.proof.invariant=x.proof.invariant.filter(q=>q!==start));
   else edits.push(x=>{x.proof.word.push(0);x.proof.trace.push(0)},x=>x.proof.trace[0]=Q);
   for(const edit of edits){reject(graphCheck,P,C,edit);graphTamper++}
  }
 }
 rows.push({kind:"digit-graph",valid:graphs,zero,oracleChecks:words,rejected:graphTamper});
 // All 2x2 binary digit matrix pairs over {-1,0,1}, four terminal columns.
 for(let code=0;code<3**8;code++){
  let t=code;const M=Array.from({length:2},()=>Array.from({length:2},()=>Array.from({length:2},()=>{const a=String(t%3-1);t=Math.floor(t/3);return a})));
  for(const v of [["0","0"],["1","0"],["0","1"],["1","-1"]]){
   const R={u:["1","0"],v,M},C=linearProduce(R);if(!linearCheck(R,clone(C)))throw Error("linear");linear++;
   if(C.kind==="zero"){linearZero++;reject(linearCheck,R,C,x=>x.initial.scale="0");linearTamper++;reject(linearCheck,R,C,x=>x.initial.coeff.push("0"));linearTamper++;
    if(C.basis.length){reject(linearCheck,R,C,x=>x.closure[0].pop());linearTamper++;}}
   else{reject(linearCheck,R,C,x=>x.value="0");reject(linearCheck,R,C,x=>x.word.push(0));linearTamper+=2}
  }
 }
 rows.push({kind:"linear-span",valid:linear,zero:linearZero,oracleChecks:0,rejected:linearTamper});
 for(const k of [2,3])for(const s of [2,3])for(const r of [-1,0,1])for(const a of [-1,0,1,2])for(const q of [1,2,3]){
  const P={k,s,r,N:2,A:Array.from({length:q},(_,i)=>Array.from({length:q},(_,j)=>String(i===j?a:j===(i+1)%q?1:0))),P:Array.from({length:q},(_,i)=>[{n:i+2,c:String(i+1)}])};
  const C=momentProduce(P);if(!momentCheck(P,clone(C)))throw Error("moment");moments++;
  reject(momentCheck,P,C,x=>x.J[0][0]=String(BigInt(x.J[0][0])+1n));reject(momentCheck,P,C,x=>x.J[0][1]="0");momentTamper+=2;
 }
 const shifted={k:2,s:2,r:-1,N:2,A:[["1"]],P:[[{n:2,c:"1"}]]},SC=momentProduce(shifted);
 if(!momentCheck(shifted,SC)||!eq(SC.J,[["4","3"]]))throw Error("shift");
 fixtures.push({case:"shifted-powers-moment",program:shifted,certificate:SC});
 // Digit program accepting exactly 2^200+1: 201-digit LSD word.
 const w=[1,...Array(199).fill(0),1],Q=w.length+2,sink=Q-1;
 const P={k:2,start:0,h:Array.from({length:Q},(_,i)=>+(i===w.length)),delta:Array.from({length:Q},(_,i)=>[0,1].map(r=>i<w.length&&r===w[i]?i+1:sink))};
 const C=graphProduce(P);if(!graphCheck(P,C)||!eq(C.proof.word,w))throw Error("huge");fixtures.push({case:"201-digit-witness",program:P,certificate:C});
 rows.push({kind:"matched-moment",valid:moments+1,zero:0,oracleChecks:0,rejected:momentTamper});
 return {rows,fixtures};
}
function report(){const {rows,fixtures}=run();const keys=Object.keys(rows[0]);return {results:[keys.join("\t"),...rows.map(r=>keys.map(k=>r[k]).join("\t"))].join("\n")+"\n",fixtures:JSON.stringify(fixtures,null,2)+"\n"}}
console.log(JSON.stringify(report()));
