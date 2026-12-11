// A05 exact controls, no dependencies.
function gcd(a,b){while(b){[a,b]=[b,a%b]}return a<0n?-a:a}
function q(a,b=1n){if(b<=0n)throw Error("denominator");const g=gcd(a,b);return [a/g,b/g]}
function add(x,y){return q(x[0]*y[1]+y[0]*x[1],x[1]*y[1])}
function mul(x,y){return q(x[0]*y[0],x[1]*y[1])}
function neg(x){return [-x[0],x[1]]}
function sub(x,y){return add(x,neg(y))}
function cmp(x,y){const d=x[0]*y[1]-y[0]*x[1];return d<0n?-1:d>0n?1:0}
function inv(x){return q(x[1],x[0])}
function pow2(n){return 1n<<BigInt(n)}
const one=q(1n),zero=q(0n);
function run(){
 const rows=[];
 for(let k=1;k<=6;k++){
  let systems=0,zeroSystems=0,survivalChecks=0,abelChecks=0,dualChecks=0;
  for(let mask=0;mask<2**k;mask++){
   const up=n=>((mask>>((n-1)%k))&1)!==0;
   const T=n=>n===0?0:up(n)?n+k:Math.max(0,n-k);
   let B=zero;
   for(let r=1;r<=k;r++)if(up(r))B=add(B,q(pow2(k-r),pow2(k)-1n));
   if((cmp(B,zero)===0)!==(mask===0))throw Error("zero classification");
   if(mask===0)zeroSystems++;
   const D=sub(one,B),surv=[];
   for(let t=0;t<=12;t++){
    const L=k*(t+1);let num=1n;
    for(let n=1;n<=L;n++){
     let x=n;for(let i=0;i<t;i++)x=T(x);
     if(x!==0)num+=pow2(L-n);
    }
    const exact=q(num,pow2(L));
    const formula=add(B,mul(D,q(1n,pow2(k*t))));
    if(cmp(exact,formula)!==0)throw Error("survival mismatch");
    surv.push(exact);survivalChecks++;
   }
   for(const z of [q(1n,2n),q(2n,3n),q(3n,4n)]){
    const F=add(mul(B,inv(sub(one,z))),mul(D,inv(sub(one,mul(z,q(1n,pow2(k)))))));
    const A=mul(sub(one,z),F);
    let prefix=zero,power=one;
    for(const s of surv){prefix=add(prefix,mul(power,s));power=mul(power,z);}
    const lower=mul(sub(one,z),prefix),upper=add(lower,power);
    if(cmp(A,lower)<0||cmp(A,upper)>0||cmp(A,B)<0)throw Error("Abel enclosure");
    if(cmp(sub(A,B),mul(sub(one,z),mul(D,inv(sub(one,mul(z,q(1n,pow2(k))))))))!==0)throw Error("Abel error identity");
    abelChecks++;
   }
   if(mask===0){
    const factor=q(pow2(k),pow2(k)-1n);
    for(let n=1;n<=32;n++){
     const v=mul(factor,q(1n,pow2(n))),incoming=mul(factor,q(1n,pow2(n+k)));
     if(cmp(sub(v,incoming),q(1n,pow2(n)))!==0)throw Error("dual balance");
     dualChecks++;
    }
   }
   systems++;
  }
  rows.push({k,systems,zeroSystems,survivalChecks,abelChecks,dualChecks});
 }
 let heavyChecks=0;
 for(let t=0;t<=64;t++){
  const N=t+64;let mass=q(1n,BigInt(N+1));
  for(let n=t+1;n<=N;n++)mass=add(mass,q(1n,BigInt(n*(n+1))));
  if(cmp(mass,q(1n,BigInt(t+1)))!==0)throw Error("heavy tail");
  heavyChecks++;
 }
 return {rows,heavyChecks};
}
function report(){const {rows,heavyChecks}=run(),keys=["k","systems","zeroSystems","survivalChecks","abelChecks","dualChecks"];return [keys.join("\t"),...rows.map(r=>keys.map(k=>r[k]).join("\t")),"# heavy_tail_checks\t"+heavyChecks].join("\n")+"\n";}
console.log(report().trimEnd());
