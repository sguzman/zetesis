// Exact rational dyadic enclosures for normalized kernel comparisons.
const ceil=(a,b)=>(a+b-1n)/b;
const fact=m=>{let f=1n;for(let i=2;i<=m;i++)f*=BigInt(i);return f};
const pow2=n=>1n<<BigInt(n);
function weight(m,n){if(m===0)return [1n,(n+1n)*pow2(n+1n)];let d=1n;for(let j=1;j<=m+1;j++)d*=n+BigInt(j);return [BigInt(m*(m+1))*fact(m),d]}
function tail(m,N){if(m===0)return [1n,(N+2n)*pow2(N+1n)];let d=1n;for(let j=2;j<=m+1;j++)d*=N+BigInt(j);return [BigInt(m*(m+1))*fact(m-1),d]}
function sparseTail(m,n){if(m===0)return tail(0,n);return [BigInt(m*(m+1))*fact(m),n**BigInt(m+1)*(pow2(m+1)-1n)]}
function atanhLog(a,d,B){ // log((d+a)/(d-a)), 0<a<d
 const S=pow2(B);let l=0n,u=0n,an=a,dn=d,j=0;
 while(true){let num=2n*an*S,den=dn*BigInt(2*j+1);l+=num/den;u+=ceil(num,den);j++;
  an*=a*a;dn*=d*d;
  const rn=2n*an*d*d*S,rd=dn*BigInt(2*j+1)*(d*d-a*a);
  if(rn<=rd){u+=ceil(rn,rd);return {l,u,terms:j};}
 }
}
function norm(raw,m,mass,S){if(m!==0)return raw;return {l:raw.l*S/mass.u,u:ceil(raw.u*S,mass.l),terms:raw.terms}}
function sumBound(m,indices,t,B,mass){const S=pow2(B);let l=0n,u=0n;for(const n of indices){const [a,d]=weight(m,n);l+=a*S/d;u+=ceil(a*S,d)}if(t){u+=ceil(t[0]*S,t[1])}return norm({l,u,terms:indices.length},m,mass,S)}
function target(m,b){ // sufficient coefficient cutoff from generic tail, allocating half error; baseline mass > 19/100
 const ok=n=>{const [a,d]=tail(m,n);return m===0?a*100n*pow2(b+1)<=d*19n:a*pow2(b+1)<=d};
 let lo=0n,hi=1n;while(!ok(hi))hi*=2n;while(lo<hi){const mid=(lo+hi)/2n;if(ok(mid))hi=mid;else lo=mid+1n}return lo;
}
function log2ceil(a,b){if(a<=b)return 0;let e=a.toString(2).length-b.toString(2).length;if(e<0)e=0;if(a>b*pow2(e))e++;else if(e>0&&a<=b*pow2(e-1))e--;return e}
function visibility(m,n,mass,S){const [a,d]=weight(m,n);if(m!==0)return String(log2ceil(d,a));const lo=log2ceil(d*mass.l,a*S),hi=log2ceil(d*mass.u,a*S);return lo===hi?String(lo):lo+".."+hi}
function run(){
 const vis=[],results=[],checks=[];
 const BM=96,SM=pow2(BM),ln=atanhLog(1n,3n,BM),mass={l:ln.l-SM/2n,u:ln.u-SM/2n};
 if(mass.l*100n<=19n*SM||mass.u*5n>=SM)throw Error("mass bound");
 for(const n of [10n,100n,1000n,1000000n])for(const m of [0,1,2])vis.push({n:String(n),kernel:m,bits:visibility(m,n,mass,SM)});
 for(const m of [1,2])for(let N=0n;N<=128n;N++){const [a,d]=tail(m,N),[c,e]=tail(m,N+1n),[f,g]=weight(m,N+1n);if(a*e*g!==c*d*g+f*d*e)throw Error("telescoping");}
 for(const b of [32,128,512])for(const m of [0,1,2]){
  const B=b+20,S=pow2(B),ln2=atanhLog(1n,3n,B),mass={l:ln2.l-S/2n,u:ln2.u-S/2n},N=target(m,b);
  function row(name,v,ops){if(v.u<v.l||v.u-v.l>pow2(B-b))throw Error("width "+name);results.push({bits:b,kernel:m,case:name,generic_cutoff:String(N),terms:v.terms,work:ops,B,lo:String(v.l),hi:String(v.u)});}
  row("dense",{l:S,u:S,terms:0},"closed");
  const single=sumBound(m,[1000000n],null,B,mass);row("singleton-1e6",single,"one weight");
  const powers=[];let n=1n;
  while(true){powers.push(n);const [a,d]=sparseTail(m,n);if(m===0?a*100n*pow2(b+4)<=d*19n:a*pow2(b+4)<=d)break;n*=2n;}
  const sv=sumBound(m,powers,sparseTail(m,n),B,mass);row("powers-of-two",sv,"sparse terms");
  let odd,even;
  if(m===0){const l=atanhLog(1n,7n,B);odd=norm({l:l.l/2n,u:ceil(l.u,2n),terms:l.terms},m,mass,S);even={l:S-odd.u,u:S-odd.l,terms:odd.terms};}
  else if(m===1){odd={l:2n*(S-ln2.u),u:2n*(S-ln2.l),terms:ln2.terms};even={l:S-odd.u,u:S-odd.l,terms:odd.terms};}
  else {odd={l:9n*S-12n*ln2.u,u:9n*S-12n*ln2.l,terms:ln2.terms};even={l:S-odd.u,u:S-odd.l,terms:odd.terms};}
  row("odd",odd,"log series");row("even",even,"log series");
  const M=128n;
  for(const [name,answer,pred] of [["odd",odd,n=>n%2n===1n],["even",even,n=>n%2n===0n],["powers",sv,n=>(n&(n-1n))===0n]]){
   const list=[];for(let n=1n;n<=M;n++)if(pred(n))list.push(n);
   const direct=sumBound(m,list,tail(m,M),B,mass);
   if(answer.l>direct.u||direct.l>answer.u)throw Error("direct disjoint");
   checks.push({bits:b,kernel:m,case:name,direct_terms:list.length,overlap:true});
  }
 }
 return {vis,results,checks};
}
function tsv(rows){const keys=Object.keys(rows[0]);return [keys.join("\t"),...rows.map(r=>keys.map(k=>r[k]).join("\t"))].join("\n")+"\n";}
function report(){const {vis,results,checks}=run();return {visibility:tsv(vis),evaluation:tsv(results),checks:tsv(checks)};}
console.log(JSON.stringify(report()));
