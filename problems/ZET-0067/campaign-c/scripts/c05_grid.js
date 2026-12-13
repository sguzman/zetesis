// C05 exact synthetic frontier controls; node scripts/c05_grid.js
function grid(){
 const gcd=(a,b)=>{while(b){[a,b]=[b,a%b]}return a<0n?-a:a};
 const F=(n,d=1n)=>{n=BigInt(n);d=BigInt(d);if(d<=0n)throw Error("denominator");const g=gcd(n,d);return [n/g,d/g]};
 const add=(a,b)=>F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),sub=(a,b)=>add(a,[-b[0],b[1]]),mul=(a,b)=>F(a[0]*b[0],a[1]*b[1]),div=(a,b)=>F(a[0]*b[1],a[1]*b[0]),cmp=(a,b)=>{const v=a[0]*b[1]-b[0]*a[1];return v<0n?-1:v>0n?1:0},min=(a,b)=>cmp(a,b)<=0?a:b;
 const floor=a=>a[0]/a[1];
 let cases=0,prefix=0,checks=0,whole=0,pooled=0,market=0;
 const ok=(v,m)=>{if(!v)throw Error(m);checks++};
 for(const N of [1,5,20,100])for(const g of [1,5,20])for(const K of [1,5,10])for(const R of [0,10,100,1000])for(const Q of [0,5,50,500])for(const u of [1,2]){
   // Identical baseline nominal claim g Z/person at initial reference price 1.
   // Three routes have same available Z R and same goods Q; no supplementary claim.
   const target=F(N*u*K),available=F(R),stock=F(Q),n=F(N),k=F(K),claim=F(N*g);
   const pay=min(available,claim),poolout=R===0?F(0):div(mul(available,claim),add(available,claim)); // x=y=R
   const eqFund=min(F(floor(div(pay,mul(n,k)))),F(floor(div(stock,n))));
   const eqMarket=min(F(floor(div(poolout,mul(n,k)))),F(floor(div(stock,n))));
   const maxServed=min(n,min(F(floor(div(pay,F(u*K)))),F(floor(div(stock,F(u))))));
   const funded=(g>=u*K&&R>=N*u*K&&Q>=N*u);
   ok((cmp(eqFund,F(u))>=0)===funded,"funded frontier");
   ok(cmp(eqMarket,eqFund)<=0,"equal resource market proceeds bound");
   ok(cmp(mul(n,mul(eqFund,k)),pay)<=0,"equal allocation funded");
   ok(cmp(mul(n,eqFund),stock)<=0,"equal allocation goods");
   ok(cmp(mul(maxServed,F(u)),stock)<=0,"target count goods bound");
   ok(cmp(mul(maxServed,F(u*K)),pay)<=0,"target count funding bound");
   ok(cmp(pay,available)<=0&&cmp(poolout,available)<=0,"resource cap");
   if(R>0)ok(cmp(poolout,pay)<0,"finite pool strict discount");
   // A fixed-price full-redemption commitment is valid only at R>=N*g.
   const backed=R>=N*g;
   ok(!backed||cmp(pay,claim)===0,"backed full redemption");
   // Max fully served individuals additionally cannot exceed each personal entitlement.
   const count=g>=u*K?maxServed:F(0);
   ok(cmp(count,n)<=0,"target population cap");
   if(funded)pooled++;
   if(cmp(eqMarket,F(u))>=0)market++;
   if(backed&&funded)whole++;
   cases++;
 }
 for(const R0 of [0,5,20])for(const F1 of [0,5,20])for(const F2 of [0,5,20])for(const C1 of [0,5,20])for(const C2 of [0,5,20]){
   const first=R0+F1-C1,second=first+F2-C2;
   const feasible=first>=0&&second>=0;
   const prefixRule=R0>=Math.max(0,C1-F1,C1+C2-F1-F2);
   ok(feasible===prefixRule,"minimum opening reserve");
   prefix++;
 }
 return `frontier_cases=${cases} prefix_cases=${prefix} funded_target_pass=${pooled} market_target_pass=${market} fully_backed_target_pass=${whole} assertions=${checks}\n`;
}
process.stdout.write(grid());
