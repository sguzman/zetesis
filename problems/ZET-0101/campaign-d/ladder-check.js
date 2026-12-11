// D02: exact dyadic interval exponent-ladder evaluator for bounded digit tables.
const abs=x=>x<0n?-x:x;
const pow=(x,n)=>x**BigInt(n),p2=n=>1n<<BigInt(n);
function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a}
function rat(a,b=1n){if(!b)throw Error("den");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return [a/g,b/g]}
const add=([a,b],[c,d])=>rat(a*d+b*c,b*d);
const mul=([a,b],[c,d])=>rat(a*c,b*d);
const sub=(a,b)=>add(a,[-b[0],b[1]]);
const div=([a,b],[c,d])=>rat(a*d,b*c);
function floor(a,b){return a>=0n?a/b:-((-a+b-1n)/b)}
const ceil=(a,b)=>-floor(-a,b);
function scale(I,a,b){if(a<0n)return [floor(I[1]*a,b),ceil(I[0]*a,b)];return [floor(I[0]*a,b),ceil(I[1]*a,b)]}
const plus=(I,J)=>[I[0]+J[0],I[1]+J[1]];
function val(P,q,n){while(n){q=P.delta[q][n%P.k];n=Math.floor(n/P.k)}return BigInt(P.h[q])}
function inverse(P,K){const q=P.h.length,A=Array.from({length:q},(_,i)=>Array.from({length:2*q},(_,j)=>rat(j<q?BigInt(i===j)*K-BigInt(P.delta[i].filter(x=>x===j).length):BigInt(i===j-q))));
 for(let i=0;i<q;i++){const j=A.findIndex((r,l)=>l>=i&&r[i][0]!==0n);if(j<0)throw Error("singular");[A[i],A[j]]=[A[j],A[i]];const p=A[i][i];A[i]=A[i].map(x=>div(x,p));for(let l=0;l<q;l++)if(l!==i){const c=A[l][i];A[l]=A[l].map((x,m)=>sub(x,mul(c,A[i][m])))}}
 const V=A.map(r=>r.slice(q).map(x=>mul(x,rat(K))));
 for(let i=0;i<q;i++)for(let j=0;j<q;j++){let a=mul(rat(K),V[i][j]);for(const t of P.delta[i])a=sub(a,V[t][j]);if(a[0]!==BigInt(i===j)*K*a[1]||V[i][j][0]<0n)throw Error("inverse")}
 return V;
}
function ladder(P,bits,N=8){
 const k=P.k,K=BigInt(k),q=P.h.length,B=BigInt(Math.max(...P.h.map(Math.abs)));
 const T=Math.ceil((bits+32)/2)+4,W=bits+T+40,U=p2(W),H=BigInt(N);
 const vals=Array.from({length:q},(_,i)=>Array.from({length:k*N},(_,n)=>val(P,i,n)));
 const kp=Array.from({length:T+1},(_,i)=>pow(K,i)),np=pow(H,T);
 const tailNum=B*BigInt(T-1+N),tailDen=BigInt(T-1)*np;
 const F=Array(T);let terms=0,solves=0,prefixTerms=0,solveTerms=0,maxDenBits=0;
 function note(d){maxDenBits=Math.max(maxDenBits,d.toString(2).length)}
 function weighted(I,a,d){terms++;note(d);return scale(I,a,d)}
 for(let t=T-1;t>=2;t--){
  const L=T-t,bb=Array(L+1).fill(1n);for(let j=1;j<=L;j++)bb[j]=bb[j-1]*BigInt(t+j-1)/BigInt(j);
  const rhs=Array.from({length:q},()=>[0n,0n]);
  for(let n=N;n<k*N;n++){const d=pow(BigInt(n),t);note(d);for(let i=0;i<q;i++){rhs[i]=plus(rhs[i],scale([U,U],vals[i][n],d));prefixTerms++}}
  let rem=0n;
  for(let r=1;r<k;r++){
   let rp=1n;for(let j=1;j<L;j++){rp*=BigInt(r);const a=(j%2?-1n:1n)*bb[j]*rp,d=kp[t+j];for(let i=0;i<q;i++)rhs[i]=plus(rhs[i],weighted(F[t+j][P.delta[i][r]],a,d));}
   rem+=bb[L]*rp*BigInt(r);
  }
  const rd=kp[T]*tailDen;note(rd);const e=ceil(U*rem*tailNum,rd);for(let i=0;i<q;i++){rhs[i][0]-=e;rhs[i][1]+=e;}
  const V=inverse(P,kp[t]);solves++;
  F[t]=V.map(row=>row.reduce((z,[a,d],j)=>{solveTerms++;note(d);return plus(z,scale(rhs[j],a,d))},[0n,0n]));
 }
 function evaluate(s,a,d){
  a=BigInt(a);d=BigInt(d);const L=T-s,ans=Array.from({length:q},()=>[0n,0n]);
  for(let n=1;n<N;n++){const den=pow(BigInt(n)*d+a,s),num=pow(d,s);note(den);for(let i=0;i<q;i++){ans[i]=plus(ans[i],scale([U,U],vals[i][n]*num,den));prefixTerms++}}
  let c=1n,ap=1n,dp=1n;
  for(let j=0;j<L;j++){if(j){c=c*BigInt(s+j-1)/BigInt(j);ap*=a;dp*=d;}for(let i=0;i<q;i++)ans[i]=plus(ans[i],weighted(F[s+j][i],(j%2?-1n:1n)*c*ap,dp));}
  c=c*BigInt(s+L-1)/BigInt(L);ap*=a;dp*=d;
  const er=ceil(U*c*ap*tailNum,dp*tailDen);note(dp*tailDen);
  for(const I of ans){I[0]-=er;I[1]+=er;if(I[1]-I[0]>p2(W-bits))throw Error("precision");}
  return ans;
 }
 return {evaluate,W,T,stats:()=>({terms,solves,prefixTerms,solveTerms,maxDenBits,digitStarts:q*(k*N-1)})};
}
function direct(P,s,a,d,W,N){const U=p2(W),q=P.h.length,B=BigInt(Math.max(...P.h.map(Math.abs))),out=Array.from({length:q},()=>[0n,0n]);a=BigInt(a);d=BigInt(d);
 for(let n=1;n<=N;n++){const den=pow(BigInt(n)*d+a,s),num=pow(d,s);for(let i=0;i<q;i++)out[i]=plus(out[i],scale([U,U],val(P,i,n)*num,den))}
 const e=ceil(B*U,BigInt(s-1)*pow(BigInt(N),s-1));for(const I of out){I[0]-=e;I[1]+=e}return out;
}
function overlap(I,J){return I[0]<=J[1]&&J[0]<=I[1]}
function convert(I,W,V){return W>=V?scale(I,1n,p2(W-V)):scale(I,p2(V-W),1n)}
function atan(z,W){const U=p2(W);let I=[0n,0n],n=0;while(true){const d=BigInt(2*n+1)*pow(BigInt(z),2*n+1);if(d>U){const e=ceil(U,d);return [I[0]-e,I[1]+e]}I=plus(I,scale([U,U],n%2?-1n:1n,d));n++}}
function zeta2(W){const U=p2(W),I=plus(scale(atan(5,W),16n,1n),scale(atan(239,W),-4n,1n));return [floor(I[0]*I[0],6n*U),ceil(I[1]*I[1],6n*U)]}
function run(){
 const cases=[
 {name:"dense",k:2,delta:[[0,0]],h:[1]},
 {name:"odd",k:2,delta:[[1,2],[1,1],[2,2]],h:[0,0,1]},
 {name:"thue-morse",k:2,delta:[[0,1],[1,0]],h:[0,1]},
 {name:"signed-thue-morse",k:2,delta:[[0,1],[1,0]],h:[1,-1]},
 {name:"ternary-msd-one",k:3,delta:[[0,1,2],[0,1,2],[0,1,2]],h:[0,1,0]},
 {name:"zero",k:2,delta:[[0,0]],h:[0]}
 ];
 const rows=[],checks=[];let total=0;
 for(const P of cases)for(const bits of [32,128,512]){
  const L=ladder(P,bits),Z=zeta2(L.W);let count=0;
  for(const [s,a,d] of [[2,0,1],[2,1,3],[3,1,1]]){
   const I=L.evaluate(s,a,d),D=direct(P,s,a,d,L.W,2048);
   for(let q=0;q<P.h.length;q++){if(!overlap(I[q],D[q]))throw Error("direct overlap");count++;
    rows.push({case:P.name,bits,s,alpha:a+"/"+d,state:q,W:L.W,T:L.T,lo:String(I[q][0]),hi:String(I[q][1])});}
   if(s===2&&a===0){
    if(P.name==="dense"&&!overlap(I[0],Z))throw Error("zeta");
    if(P.name==="odd"&&!overlap(I[0],scale(Z,3n,4n)))throw Error("odd zeta");
    if(P.name==="thue-morse"&&!overlap(plus(I[0],I[1]),Z))throw Error("complement");
    if(P.name==="signed-thue-morse"&&!overlap(plus(I[0],I[1]),[0n,0n]))throw Error("signed");
    if(P.name==="zero"&&!overlap(I[0],[0n,0n]))throw Error("zero");
   }
   if(bits===512&&(P.name==="thue-morse"||P.name==="ternary-msd-one")){
    const M=ladder(P,bits,16),J=M.evaluate(s,a,d);
    for(let q=0;q<I.length;q++)if(!overlap(I[q],convert(J[q],M.W,L.W)))throw Error("alternate N");
   }
  }
  total+=count;checks.push({case:P.name,bits,states:P.h.length,intervals:count,...L.stats(),directOracleStarts:count*2048,genericDirectCutoff:String(P.h.some(x=>x!==0)?p2(bits+1):0n)});
 }
 return {rows,checks,total};
}
function tsv(rows){const keys=Object.keys(rows[0]);return [keys.join("\t"),...rows.map(r=>keys.map(k=>r[k]).join("\t"))].join("\n")+"\n"}
function report(){const x=run();return {intervals:tsv(x.rows),costs:tsv(x.checks)}}
console.log(JSON.stringify(report()));
