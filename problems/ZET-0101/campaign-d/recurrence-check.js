// D01 exact rational tests of canonical residue and Taylor identities.
const abs=x=>x<0n?-x:x;
function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a}
function R(a,b=1n){if(b<0n){a=-a;b=-b}if(!b)throw Error("den");const g=gcd(a,b);return [a/g,b/g]}
const add=([a,b],[c,d])=>R(a*d+b*c,b*d);
const mul=([a,b],[c,d])=>R(a*c,b*d);
const neg=([a,b])=>[-a,b];
const sub=(a,b)=>add(a,neg(b));
const le=([a,b],[c,d])=>a*d<=c*b;
const equal=(a,b)=>a[0]===b[0]&&a[1]===b[1];
const pow=(x,s)=>x**BigInt(s);
function choose(n,j){let c=1n;for(let i=1;i<=j;i++)c=c*BigInt(n-i+1)/BigInt(i);return c}
function weight(n,s,[a,b]){return R(pow(b,s),pow(BigInt(n)*b+a,s))}
function val(P,q,n){while(n){q=P.delta[q][n%P.k];n=Math.floor(n/P.k)}return BigInt(P.h[q])}
function sum(P,q,s,a,lo,hi){let t=R(0n);for(let n=lo;n<=hi;n++){const v=val(P,q,n);if(v)t=add(t,mul(R(v),weight(n,s,a)))}return t}
function residue(P,q,s,a,M){let t=R(0n);const k=P.k,K=BigInt(k);
 for(let r=1;r<k;r++)t=add(t,mul(R(BigInt(P.h[P.delta[q][r]])),weight(r,s,a)));
 for(let r=0;r<k;r++){const beta=R(a[0]+BigInt(r)*a[1],K*a[1]);t=add(t,mul(R(1n,pow(K,s)),sum(P,P.delta[q][r],s,beta,1,M)))}
 return t}
function taylor(P,q,s,a,N,M,L){
 let exact=sum(P,q,s,a,N,M),approx=R(0n);const B=BigInt(Math.max(...P.h.map(Math.abs)));
 for(let j=0;j<L;j++){const c=mul(R((j%2?-1n:1n)*choose(s+j-1,j)),R(pow(a[0],j),pow(a[1],j)));
  approx=add(approx,mul(c,sum(P,q,s+j,R(0n),N,M)))}
 // Exact finite-term uniform remainder, using sum of positive n^(-s-L).
 let mass=R(0n);for(let n=N;n<=M;n++)mass=add(mass,weight(n,s+L,R(0n)));
 const bound=mul(R(B*choose(s+L-1,L)*pow(a[0],L),pow(a[1],L)),mass);
 const error=sub(exact,approx);if(!le(neg(bound),error)||!le(error,bound))throw Error("Taylor");
 return {exact,approx,bound}
}
function run(){
 const rows=[];let seed=8675309;const rnd=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n};
 const groups=[["exhaustive-binary",[]],["sampled-ternary",[]],["named",[]]];
 for(let code=0;code<16;code++)for(let h=0;h<9;h++){
  let z=code;const delta=Array.from({length:2},()=>Array.from({length:2},()=>{const a=z%2;z=Math.floor(z/2);return a}));
  groups[0][1].push({k:2,delta,h:[h%3-1,Math.floor(h/3)-1]});
 }
 for(let trial=0;trial<48;trial++)groups[1][1].push({k:3,delta:Array.from({length:3},()=>Array.from({length:3},()=>rnd(3))),h:Array.from({length:3},()=>rnd(5)-2)});
 groups[2][1].push({k:2,delta:[[0,0]],h:[1]},{k:2,delta:[[0,0]],h:[0]},{k:2,delta:[[0,1],[1,0]],h:[0,1]},{k:2,delta:[[0,1],[1,0]],h:[1,-1]},{k:2,delta:[[1,2],[1,1],[2,2]],h:[0,0,1]},{k:3,delta:[[0,1,2],[0,1,2],[0,1,2]],h:[0,1,0]});
 for(const [name,programs] of groups){let coefficients=0,residues=0,taylors=0,boundaries=0,states=0;
  for(const P of programs)for(let q=0;q<P.h.length;q++){states++;
   for(let n=1;n<=32;n++)for(let r=0;r<P.k;r++){if(val(P,q,P.k*n+r)!==val(P,P.delta[q][r],n))throw Error("coeff");coefficients++}
   for(const a of [R(0n),R(1n,3n),R(5n,2n)])for(const s of [2,3,5]){
    for(const M of [0,3,8]){const hi=P.k*(M+1)-1;if(!equal(sum(P,q,s,a,1,hi),residue(P,q,s,a,M)))throw Error("residue");residues++}
    for(const L of [1,3,6]){taylor(P,q,s,a,4,12,L);taylors++}
    if(a[0]){const term=mul(R(BigInt(P.h[q])),weight(0,s,a));if(!equal(sum(P,q,s,a,0,12),add(term,sum(P,q,s,a,1,12))))throw Error("zero term");boundaries++}
   }
  }
  rows.push({group:name,programs:programs.length,states,coefficients,residues,taylors,boundaries});
 }
 // All residues give k^j distinct shifts at a fixed depth, including alpha=0.
 const shifts=[];
 for(const k of [2,3,5])for(const j of [1,2,4,6]){
  const K=BigInt(k),den=pow(K,j),S=new Set();
  for(let t=0n;t<den;t++)S.add(R(1n+3n*t,3n*den).join("/"));
  if(BigInt(S.size)!==den)throw Error("shift");
  shifts.push({k,depth:j,distinct:S.size});
 }
 return {rows,shifts};
}
function tsv(rows){const keys=Object.keys(rows[0]);return [keys.join("\t"),...rows.map(r=>keys.map(k=>r[k]).join("\t"))].join("\n")+"\n"}
function report(){const x=run();return {controls:tsv(x.rows),shifts:tsv(x.shifts)}}
console.log(JSON.stringify(report()));
