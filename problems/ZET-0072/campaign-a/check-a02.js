// Run: node check-a02.js; no dependencies.
const gcd=(a,b)=>b===0n?(a<0n?-a:a):gcd(b,a%b);
const rat=(a,b=1n)=>{let g=gcd(a,b);return [a/g,b/g]};
const add=(a,b)=>rat(a[0]*b[1]+b[0]*a[1],a[1]*b[1]);
const mul=(a,b)=>rat(a[0]*b[0],a[1]*b[1]);
const z=()=>Array.from({length:8},()=>[0n,1n]);
const prod=(a,b)=>{let c=z();for(let i=0;i<8;i++)for(let j=0;i+j<8;j++)c[i+j]=add(c[i+j],mul(a[i],b[j]));return c};
const comp=(f,g)=>{let p=z();p[0]=[1n,1n];let c=z();for(let i=0;i<8;i++){for(let j=0;j<8;j++)c[j]=add(c[j],mul(f[i],p[j]));p=prod(p,g)}return c};
let f=z();f[1]=[1n,1n];f[3]=[-1n,6n];f[5]=[1n,120n];f[7]=[-1n,5040n];let g=z();g[1]=[1n,1n];
let checks=0;
for(let N=0n;N<=12n;N++){const targets=[rat(-N,6n),rat(5n*N*N-4n*N,120n),rat(-N*(175n*N*N-336n*N+164n),15120n)];const actual=[g[3],g[5],g[7]];for(let i=0;i<3;i++){if(actual[i].join("/")!==targets[i].join("/"))throw Error("mismatch at "+N+" degree "+(3+2*i));checks++}g=comp(f,g)}
console.log(checks+"/39 comparisons passed");
