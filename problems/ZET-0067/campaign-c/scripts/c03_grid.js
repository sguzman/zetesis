// C03 exact synthetic controls. Run: node scripts/c03_grid.js (no dependencies).
function exactGrid(){
 const gcd=(a,b)=>{while(b!==0n){[a,b]=[b,a%b]}return a<0n?-a:a};
 const F=(n,d=1n)=>{n=BigInt(n);d=BigInt(d);if(d===0n)throw Error("zero denominator");if(d<0n){n=-n;d=-d}let g=gcd(n,d);return [n/g,d/g]};
 const add=(a,b)=>F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),sub=(a,b)=>add(a,[-b[0],b[1]]),mul=(a,b)=>F(a[0]*b[0],a[1]*b[1]),div=(a,b)=>F(a[0]*b[1],a[1]*b[0]),cmp=(a,b)=>{const d=a[0]*b[1]-b[0]*a[1];return d<0n?-1:d>0n?1:0};
 const min=(a,b)=>cmp(a,b)<=0?a:b;
 let checks=0,market=0,pool=0,sequence=0,reserve=0,coupling=0;
 const ok=(v,msg)=>{if(!v)throw Error(msg);checks++};
 for(const A of [0,1,10,100])for(const B of [1,2,10])for(const Q of [0,1,5,10,100,200]){
   const fill=F(Math.min(A,Q)),price=div(F(Math.max(A-Q,0)),F(B)),rev=mul(price,fill);
   ok(cmp(price,F(0))>=0,"nonnegative price");
   ok(cmp(sub(F(A),mul(F(B),price)),fill)===0,"demand clearing");
   ok(cmp(fill,F(Q))<=0,"available quantity");
   ok(cmp(rev,div(F(A*A),F(4*B)))<=0,"revenue bound");
   market++;
 }
 const sale=(x,y,u)=>div(mul(y,u),add(x,u));
 for(const X of [1,10,100,1000])for(const Y of [1,10,100,1000])for(const U of [0,1,5,10,100,1000]){
   const x=F(X),y=F(Y),u=F(U),v=sale(x,y,u),quote=div(y,x),remaining=sub(y,v);
   ok(cmp(mul(add(x,u),remaining),mul(x,y))===0,"pool invariant");
   ok(cmp(v,y)<0,"finite reserve");
   ok(cmp(v,mul(quote,u))<=0,"quote bound");
   if(U>0)ok(cmp(div(v,u),quote)<0,"strict slippage");
   ok(cmp(sale(x,y,add(u,F(1))),v)>0,"monotone output");
   pool++;
 }
 for(const X of [1,10,100])for(const Y of [1,10,100])for(const U of [0,1,5,10])for(const V of [0,1,5,10]){
   const x=F(X),y=F(Y),u=F(U),v=F(V),first=sale(x,y,u),second=sale(add(x,u),sub(y,first),v),joint=sale(x,y,add(u,v));
   ok(cmp(add(first,second),joint)===0,"telescoping joint output");
   ok(cmp(add(sale(x,y,u),sale(x,y,v)),joint)>=0,"standalone overstatement");
   if(U>0&&V>0)ok(cmp(second,sale(x,y,v))<0,"later seller discount");
   if(U===V&&U>0)ok(cmp(first,second)>0,"equal grant order asymmetry");
   sequence++;
 }
 for(const N of [1,2,10,100])for(const G of [1,2,10])for(const E of [F(1,2),F(1),F(2)])for(const R of [0,1,10,100,1000]){
   const claim=mul(F(G),E),total=mul(F(N),claim),paid=min(F(R),total),per=div(paid,F(N));
   ok(cmp(mul(per,F(N)),paid)===0,"pro rata conservation");
   ok(cmp(per,claim)<=0,"no excess promise");
   ok((cmp(per,claim)===0)===(cmp(F(R),total)>=0),"full redemption iff funded");
   reserve++;
 }
 for(const R of [0,1,10,100])for(const H of [0,1,10,100])for(const M of [0,1,10,100]){
   const before=min(F(R),F(H)),after=min(sub(F(R),min(F(R),F(M))),F(H));
   ok(cmp(after,before)<=0,"shared reserve monotonic");
   ok(cmp(add(min(F(R),F(M)),after),F(R))<=0,"joint funding cap");
   coupling++;
 }
 return `market_cases=${market} pool_cases=${pool} sequence_cases=${sequence} reserve_cases=${reserve} coupling_cases=${coupling} assertions=${checks}\n`;
}
process.stdout.write(exactGrid());
