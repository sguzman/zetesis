// Digit-recursive residual compiler; least significant digit first.
function compile(k,delta,h){
 const Q=h.length,good=h.map(()=>false),w=h.map(()=>null);
 // Final digit must be nonzero; reverse reachability gives exact positive support.
 for(let q=0;q<Q;q++)for(let r=1;r<k;r++)if(h[delta[q][r]]){good[q]=true;w[q]=BigInt(r);break;}
 for(let pass=0;pass<Q;pass++)for(let q=0;q<Q;q++)if(!good[q])for(let r=0;r<k;r++)if(good[delta[q][r]]){good[q]=true;w[q]=BigInt(r)+BigInt(k)*w[delta[q][r]];break;}
 let visits=0,emits=0;
 function support(M){
  if(M===0)return h.map(()=>[]);
  const prev=support(Math.floor(M/k));
  return h.map((_,q)=>{
   const out=[];if(!good[q])return out;
   for(let r=0;r<k;r++){
    visits++;
    const p=delta[q][r];
    if(r>0&&r<=M&&h[p]){out.push(r);emits++;}
    for(const n of prev[p]){visits++;const v=k*n+r;if(v<=M){out.push(v);emits++;}}
   }
   return out;
  });
 }
 return {good,w,support,stats:()=>({visits,emits})};
}
function direct(k,delta,h,q,n){
 let steps=0;while(n){q=delta[q][n%k];n=Math.floor(n/k);steps++;}
 return {bad:!!h[q],steps};
}
function bigDirect(k,delta,h,q,n){
 const K=BigInt(k);while(n){q=delta[q][Number(n%K)];n/=K;}return !!h[q];
}
function enclosure(bits,indices){
 const B=bits+Math.ceil(Math.log2(bits+1))+2;let lo=0n;
 for(const n of indices){if(n<1||n>bits)throw Error("bounds");lo+=(1n<<BigInt(B-1-n))/BigInt(n+1);}
 const M=BigInt(bits),hi=lo+BigInt(indices.length)+((1n<<BigInt(B-bits-1))+M+1n)/(M+2n);
 if(hi-lo>(1n<<BigInt(B-bits)))throw Error("precision");
 return {B,lo:String(lo),hi:String(hi)};
}
function run(){
 const rows=[];
 for(const Q of [1,2,3]){
  let programs=0,functions=0,zeros=0,coeff=0,integrals=0,digits=0,visits=0,emits=0;
  const k=2,M=64;
  for(let c=0;c<Q**(Q*k);c++){
   let code=c;
   const delta=Array.from({length:Q},()=>Array.from({length:k},()=>{const d=code%Q;code=Math.floor(code/Q);return d}));
   for(let mask=0;mask<2**Q;mask++){
    const h=Array.from({length:Q},(_,q)=>(mask>>q)&1),f=compile(k,delta,h),s=f.support(M);
    programs++;
    for(let q=0;q<Q;q++){
     functions++;
     const set=new Set(s[q]),ref=[];
     if(set.size!==s[q].length)throw Error("duplicate");
     for(let n=1;n<=M;n++){const v=direct(k,delta,h,q,n);digits+=v.steps;if(v.bad)ref.push(n);if(set.has(n)!==v.bad)throw Error("coefficient");coeff++;}
     if(f.good[q]!==ref.some(n=>n<k**Q))throw Error("zero graph");
     if(!f.good[q])zeros++;else if(!bigDirect(k,delta,h,q,f.w[q]))throw Error("witness");
     if(JSON.stringify(enclosure(M,s[q]))!==JSON.stringify(enclosure(M,ref)))throw Error("interval");
     integrals++;
    }
    visits+=f.stats().visits;emits+=f.stats().emits;
   }
  }
  rows.push({Q,programs,functions,zeros,coeff,integrals,digits,visits,emits});
 }
 // Exactly one 1 in binary: zero, one, two-or-more 1s.
 const delta=[[0,1],[1,2],[2,2]],h=[0,1,0],f=compile(2,delta,h);
 const stress=[];
 for(const bits of [32,128,512,4096]){
  const g=compile(2,delta,h),s=g.support(bits)[0],expected=[];
  for(let n=1;n<=bits;n*=2)expected.push(n);
  if(s.slice().sort((a,b)=>a-b).join()!==expected.join())throw Error("powers");
  let directDigits=0;const ref=[];
  for(let n=1;n<=bits;n++){const x=direct(2,delta,h,0,n);directDigits+=x.steps;if(x.bad)ref.push(n);}
  const I=enclosure(bits,s);if(JSON.stringify(I)!==JSON.stringify(enclosure(bits,ref)))throw Error("stress enclosure");
  stress.push({bits,terms:s.length,visits:g.stats().visits,emits:g.stats().emits,directDigits,...I});
 }
 const huge=1n<<1000n;if(!bigDirect(2,delta,h,0,huge)||bigDirect(2,delta,h,0,huge+1n))throw Error("huge");
 return {rows,stress};
}
function tsv(rows){const keys=Object.keys(rows[0]);return [keys.join("\t"),...rows.map(r=>keys.map(k=>r[k]).join("\t"))].join("\n")+"\n";}
function report(){const {rows,stress}=run();return {small:tsv(rows),stress:tsv(stress)};}
console.log(JSON.stringify(report()));
