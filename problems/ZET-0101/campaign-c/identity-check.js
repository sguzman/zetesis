// Exact integer linear representations; rational inputs can be cleared by positive denominators.
const abs=x=>x<0n?-x:x;
function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a}
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n);
const mul=(a,M)=>a.map((_,j)=>a.reduce((s,x,i)=>s+x*M[i][j],0n));
function primitive(a){let g=a.reduce((g,x)=>gcd(g,x),0n);return g?a.map(x=>x/g):a}
function reduce(row,basis){let a=primitive(row);for(const {p,v} of basis){if(a[p]!==0n){const x=a[p],y=v[p];a=primitive(a.map((z,j)=>y*z-x*v[j]));}}return a}
function value(R,n){let a=R.u.slice();const k=BigInt(R.M.length);while(n){a=mul(a,R.M[Number(n%k)]);n/=k}return dot(a,R.v)}
function decide(R){
 const k=R.M.length,d=R.u.length,basis=[],queue=[];let tested=0,products=0;
 function insert(a,n,power,len){const v=reduce(a,basis),p=v.findIndex(x=>x!==0n);if(p<0)return;
  basis.push({p,v});queue.push({a,n,power,len});}
 insert(R.u,0n,1n,0);
 for(let i=0;i<queue.length;i++){
  const {a,n,power,len}=queue[i];
  for(let r=0;r<k;r++){const b=mul(a,R.M[r]);products++;
   const N=n+BigInt(r)*power;if(r){tested++;const y=dot(b,R.v);if(y!==0n)return {zero:false,n:N,y,len:len+1,rank:basis.length,tested,products};}
   insert(b,N,power*BigInt(k),len+1);
  }
 }
 if(reduce(R.u,basis).some(x=>x!==0n))throw Error("start");
 for(const {v} of basis)for(let r=0;r<k;r++){const b=mul(v,R.M[r]);if(reduce(b,basis).some(x=>x!==0n)||r&&dot(b,R.v)!==0n)throw Error("closure");}
 return {zero:true,rank:basis.length,tested,products};
}
// H[e][i][j] are coefficients of H(x) in F(x)=H(x)F(x^k), constants c=F(0).
function cartier(k,H,c,output){
 const q=c.length,D=H.length-1,L=Math.ceil(D/(k-1)),d=q*(L+1);
 const ix=(i,j)=>i*(L+1)+j;
 const M=Array.from({length:k},()=>Array.from({length:d},()=>Array(d).fill(0n)));
 for(let i=0;i<q;i++)for(let j=0;j<=L;j++)for(let e=0;e<=D;e++)for(let t=0;t<q;t++){
  const r=(j+e)%k,h=Math.floor((j+e)/k);M[r][ix(i,j)][ix(t,h)]+=H[e][i][t];
 }
 const u=Array(d).fill(0n),v=Array(d).fill(0n);u[ix(output,0)]=1n;for(let i=0;i<q;i++)v[ix(i,0)]=c[i];
 if(H[0].some((row,i)=>dot(row,c)!==c[i]))throw Error("constant consistency");
 return {u,v,M,d};
}
function coeff(k,H,c,N){const a=[c];for(let n=1;n<=N;n++){const z=c.map(()=>0n);for(let e=0;e<H.length&&e<=n;e++)if((n-e)%k===0){const prev=a[(n-e)/k];for(let i=0;i<c.length;i++)z[i]+=dot(H[e][i],prev);}a.push(z);}return a}
function run(){
 const rows=[];let maps=0,zeros=0,checks=0,products=0,oracleProducts=0,maxLen=0;
 for(let code=0;code<3**8;code++){let t=code;const M=Array.from({length:2},()=>Array.from({length:2},()=>Array.from({length:2},()=>{const x=BigInt(t%3-1);t=Math.floor(t/3);return x})));
  for(const v of [[0n,0n],[1n,0n],[0n,1n],[1n,-1n]]){const R={u:[1n,0n],v,M},a=decide(R);let nonzero=false;
   for(let n=1;n<=31;n++){const z=value(R,BigInt(n));if(z!==0n)nonzero=true;checks++;oracleProducts+=n.toString(2).length;}
   if(a.zero===nonzero||!a.zero&&(a.len>2||a.y!==value(R,a.n)))throw Error("identity");
   maps++;if(a.zero)zeros++;else maxLen=Math.max(maxLen,a.len);products+=a.products;
  }
 }
 rows.push({case:"exhaustive-integer",maps,zeros,checks,products,oracleProducts,maxLen});
 let seed=123456789;const rand=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n};
 let systems=0,functions=0,cartierChecks=0,zeroFunctions=0;
 for(const k of [2,3])for(const q of [1,2,3])for(let D=1;D<=4;D++)for(let trial=0;trial<12;trial++){
  const c=Array.from({length:q},()=>BigInt(rand(3)-1));
  const H=Array.from({length:D+1},(_,e)=>Array.from({length:q},(_,i)=>Array.from({length:q},(_,j)=>e===0?BigInt(i===j):BigInt(rand(3)-1))));
  const a=coeff(k,H,c,64);systems++;
  for(let i=0;i<q;i++){const R=cartier(k,H,c,i),z=decide(R);functions++;if(z.zero)zeroFunctions++;
   for(let n=0;n<=64;n++){if(value(R,BigInt(n))!==a[n][i]||z.zero&&n>0&&a[n][i]!==0n)throw Error("Cartier coefficient");cartierChecks++;}
   if(!z.zero&&(z.len>R.d||z.y!==value(R,z.n)))throw Error("Cartier witness");
  }
 }
 const delays=[];
 for(const r of [2,4,8,16,32,64]){
  const q=r+1,H=Array.from({length:2},()=>Array.from({length:q},()=>Array(q).fill(0n))),c=Array(q).fill(0n);c[r]=1n;H[0][r][r]=1n;
  for(let i=0;i<r-1;i++)H[0][i][i+1]=1n;H[1][r-1][r]=1n;
  const R=cartier(2,H,c,0),a=decide(R),expected=1n<<BigInt(r-1);
  if(a.zero||a.n!==expected||a.y!==1n)throw Error("delay");
  delays.push({components:r,dimension:R.d,witness:String(a.n),digits:a.len,products:a.products});
 }
 const pad={u:[1n,0n],v:[1n,0n],M:[[[1n,0n],[0n,1n]],[[0n,0n],[0n,0n]]]};
 if(!decide(pad).zero||value(pad,0n)!==1n)throw Error("empty word");
 return {rows,cartier:[{systems,functions,zeroFunctions,cartierChecks}],delays};
}
function tsv(rows){const keys=Object.keys(rows[0]);return [keys.join("\t"),...rows.map(r=>keys.map(k=>r[k]).join("\t"))].join("\n")+"\n";}
function report(){const x=run();return {linear:tsv(x.rows),cartier:tsv(x.cartier),delays:tsv(x.delays)};}
console.log(JSON.stringify(report()));
