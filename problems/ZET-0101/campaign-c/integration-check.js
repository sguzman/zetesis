// Exact dyadic interval tests, raw (not normalized) kernels.
const pow=(a,n)=>a**BigInt(n),P=n=>1n<<BigInt(n),abs=a=>a<0n?-a:a;
function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a}
function rat(a,b){if(b<=0n)throw Error("den");const g=gcd(a,b);return [a/g,b/g]}
function add([a,b],[c,d]){return rat(a*d+c*b,b*d)}
function neg([a,b]){return [-a,b]}
function fact(n){let z=1n;for(let i=2;i<=n;i++)z*=BigInt(i);return z}
function choose(n,r){return fact(n)/(fact(r)*fact(n-r))}
function floor(a,b){return a>=0n?a/b:-((-a+b-1n)/b)}
function ceil(a,b){return -floor(-a,b)}
function interval(B){let lo=0n,hi=0n,terms=0,maxDen=0;const S=P(B);
 return {put(a,b){if(b<=0n)throw Error("den");lo+=floor(a*S,b);hi+=ceil(a*S,b);terms++;maxDen=Math.max(maxDen,b.toString(2).length);},error(a,b,symmetric=false){hi+=ceil(a*S,b);if(symmetric)lo-=ceil(a*S,b);maxDen=Math.max(maxDen,b.toString(2).length)},out(){return {lo,hi,terms,maxDen,B}}};}
function weight(k,m,n){let d=1n;for(let i=0;i<=m;i++)d*=n+1n+k*BigInt(i);return [fact(m)*pow(k,m),d]}
function small(a,b,bits){return a*P(bits)<=b}
function direct(k,m,a,r,bits){
 const B=bits+24,I=interval(B);let n=a,j=0;
 while(true){I.put(...weight(k,m,n));j++;n=k*n+r;
  // future n_l >= n*k^l, weight <= m! k^m/n_l^(m+1)
  const num=fact(m)*pow(k,2*m+1),den=pow(n,m+1)*(pow(k,m+1)-1n);
  if(small(num,den,bits+4)){I.error(num,den);break;}
 }return {...I.out(),j};
}
function accelerated(k,m,a,r,bits){
 const B=bits+24,I=interval(B),J=Math.ceil(Math.sqrt(bits+4))+2,A=(k-1n)*a+r;
 const cs=Array.from({length:m+1},(_,i)=>(k-1n)*(1n+k*BigInt(i))-r);
 const C=cs[m];if(C<0n||cs.some(c=>c<0n))throw Error("offset");
 let n=a;for(let j=0;j<J;j++){I.put(...weight(k,m,n));n=k*n+r;}
 // use a finite geometric expansion of each partial fraction at j>=J.
 function rem(L){return [(k-1n)*P(m)*pow(C,L),pow(A,L+1)*pow(k,(J-1)*(L+1))*(pow(k,L+1)-1n)]}
 let L=1;while(!small(...rem(L),bits+4))L++;
 let used=0;
 for(let l=0;l<L;l++){
  let c=0n;for(let i=0;i<=m;i++)c+=(i%2?-1n:1n)*choose(m,i)*pow(cs[i],l);
  if(!c)continue;
  I.put((l%2?-1n:1n)*(k-1n)*c,pow(A,l+1)*pow(k,(J-1)*(l+1))*(pow(k,l+1)-1n));used++;
 }
 I.error(...rem(L),true);return {...I.out(),J,L,used};
}
function logWeight(k,a,r,s,n){return [pow(k-1n,s),pow((k-1n)*n+r,s)]}
function logExact(k,a,r,s){return rat(pow(k-1n,s)*pow(k,s),pow((k-1n)*a+r,s)*(pow(k,s)-1n))}
function logDirect(k,a,r,s,bits){const I=interval(bits+24);let n=a,j=0;while(true){
 I.put(...logWeight(k,a,r,s,n));n=k*n+r;j++;
 const [num,den]=logExact(k,n,r,s);if(small(num,den,bits+4)){I.error(num,den);break}
 }return {...I.out(),j}}
function valid(a,bits){if(a.lo>a.hi||a.hi-a.lo>P(a.B-bits))throw Error("width")}
function overlap(a,b){if(a.B!==b.B||a.lo>b.hi||b.lo>a.hi)throw Error("disjoint")}
function contains(I,[a,b]){const S=P(I.B);if(I.lo*b>a*S||I.hi*b<a*S)throw Error("outside")}
function polyMul(a,b){const c=Array(a.length+b.length-1).fill(0n);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]+=a[i]*b[j];return c}
function polyInt(p,shift=0){return p.reduce((v,x,i)=>add(v,[x,BigInt(i+shift+1)]),[0n,1n])}
function denseExact(k,m){let p=[1n];for(let j=0;j<m;j++)p=polyMul(p,Array(k).fill(1n));for(let j=1;j<m;j++)p=polyMul(p,[1n,-1n]);return polyInt(p,1)}
function parityExact(m,even){let p=[1n];for(let j=1;j<m;j++)p=polyMul(p,[1n,0n,-1n]);return polyInt(p,even?2:1)}
function prefix(k,m,pred,B,N){const I=interval(B);for(let n=1;n<=N;n++)if(pred(n))I.put(...weight(BigInt(k),m,BigInt(n))); // K <= k^m (1-x)^m.
 let d=1n;for(let j=2;j<=m+1;j++)d*=BigInt(N+j);I.error(pow(BigInt(k),m)*fact(m-1),d);return I.out()}
function run(){
 const rows=[],logs=[],controls=[];
 for(const [k,a,r] of [[2n,1n,0n],[2n,1n,1n],[3n,2n,1n],[3n,1n,2n]])for(const m of [1,2])for(const bits of [32,128,512]){
  const d=direct(k,m,a,r,bits),e=accelerated(k,m,a,r,bits);valid(d,bits);valid(e,bits);overlap(d,e);
  rows.push({k:String(k),a:String(a),r:String(r),m,bits,directTerms:d.j,prefix:e.J,expansionOrder:e.L,nonzeroExpansion:e.used,accelTerms:e.terms,directMaxDenBits:d.maxDen,accelMaxDenBits:e.maxDen,B:e.B,lo:String(e.lo),hi:String(e.hi),directLo:String(d.lo),directHi:String(d.hi)});
 }
 for(const [k,a,r] of [[2n,1n,0n],[2n,1n,1n],[3n,2n,1n],[3n,1n,2n]])for(const s of [2,3])for(const bits of [32,128,512]){
  const exact=logExact(k,a,r,s),d=logDirect(k,a,r,s,bits);valid(d,bits);contains(d,exact);
  logs.push({k:String(k),a:String(a),r:String(r),s,bits,num:String(exact[0]),den:String(exact[1]),directTerms:d.j,closedFormTerms:1,maxDenBits:d.maxDen});
 }
 for(const k of [2,3,4])for(const m of [1,2,3]){
  const exact=denseExact(k,m);contains(prefix(k,m,()=>true,128,256),exact);
  controls.push({case:"dense",k,m,num:String(exact[0]),den:String(exact[1])});
 }
 for(const m of [1,2,3])for(const even of [false,true]){
  const exact=parityExact(m,even);contains(prefix(2,m,n=>(n%2===0)===even,128,256),exact);
  controls.push({case:even?"even":"odd",k:2,m,num:String(exact[0]),den:String(exact[1])});
 }
 const z=interval(128).out();contains(z,[0n,1n]);controls.push({case:"zero",k:2,m:1,num:"0",den:"1"});
 return {rows,logs,controls};
}
function tsv(rows){const keys=Object.keys(rows[0]);return [keys.join("\t"),...rows.map(r=>keys.map(k=>r[k]).join("\t"))].join("\n")+"\n";}
function report(){const x=run();return {beta:tsv(x.rows),log:tsv(x.logs),controls:tsv(x.controls)};}
console.log(JSON.stringify(report()));
