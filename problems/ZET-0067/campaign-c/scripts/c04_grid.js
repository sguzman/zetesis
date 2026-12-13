// C04 synthetic defensive stress controls; node scripts/c04_grid.js
function grid(){
 const gcd=(a,b)=>{while(b){[a,b]=[b,a%b]}return a<0n?-a:a};
 const F=(n,d=1n)=>{n=BigInt(n);d=BigInt(d);if(d<=0n)throw Error("denominator");const g=gcd(n,d);return [n/g,d/g]};
 const add=(a,b)=>F(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),sub=(a,b)=>add(a,[-b[0],b[1]]),mul=(a,b)=>F(a[0]*b[0],a[1]*b[1]),div=(a,b)=>F(a[0]*b[1],a[1]*b[0]),cmp=(a,b)=>{const v=a[0]*b[1]-b[0]*a[1];return v<0n?-1:v>0n?1:0};
 const min=(a,b)=>cmp(a,b)<=0?a:b,zero=F(0),one=F(1),max=(a,b)=>cmp(a,b)>=0?a:b;
 const out=(x,y,u)=>div(mul(y,u),add(x,u));
 let checks=0,pool=0,demand=0,reserve=0,recovery=0,concentration=0,exposure=0;
 const ok=(c,m)=>{if(!c)throw Error(m);checks++};
 for(const X of [10,100,1000])for(const Y of [10,100,1000])for(const G of [1,10,100])for(const N of [1,10,100])for(const f of [F(1,4),F(1,2),one])for(const shock of [0,10,100]){
   const x=F(X),y=F(Y),u=F(G*N),v=F(shock),sx=mul(x,f),sy=mul(y,f),postX=add(sx,v),postY=sub(sy,out(sx,sy,v));
   const before=div(out(x,y,u),F(N)),after=div(out(postX,postY,u),F(N)),q0=div(y,x),q1=div(postY,postX);
   ok(cmp(div(sy,sx),q0)===0,"proportional withdrawal preserves quote");
   ok(cmp(after,before)<=0,"joint grant proceeds deteriorate");
   ok(cmp(q1,q0)<=0,"quote drawdown nonnegative");
   ok(cmp(mul(postX,postY),mul(sx,sy))===0,"postshock invariant");
   ok(cmp(mul(after,F(N)),postY)<0,"reserve cap");
   if(shock===0&&cmp(f,one)===0)ok(cmp(after,before)===0,"no shock control");
   pool++;
 }
 for(const A of [0,10,100,1000])for(const B of [1,10])for(const Q of [1,10,100])for(const f of [zero,F(1,2),one]){
   const a=F(A),b=F(B),q=F(Q),sh=mul(a,f),price=div(max(zero,sub(a,q)),b),newprice=div(max(zero,sub(sh,q)),b);
   ok(cmp(newprice,price)<=0,"demand contraction");
   ok(cmp(mul(newprice,min(sh,q)),mul(price,min(a,q)))<=0,"revenue contraction");
   demand++;
 }
 for(const R of [0,50,100,150,200])for(const H of [0,50,100])for(const M of [0,50,100])for(const f of [zero,F(1,2),one]){
   const r=F(R),h=F(H),m=F(M),rh=mul(r,f),rm=sub(r,rh),total=add(h,m);
   const hp=min(r,h),mp=min(sub(r,hp),m);
   const hs=min(rh,h),ms=min(rm,m);
   const hm=min(sub(r,min(r,m)),h);
   const pr=cmp(total,zero)===0?zero:min(one,div(r,total));
   const hpr=mul(h,pr),mpr=mul(m,pr);
   ok(cmp(add(hp,mp),min(r,total))===0,"priority joint");
   ok(cmp(add(hpr,mpr),min(r,total))===0,"pro rata joint");
   ok(cmp(hp,hm)>=0&&cmp(hp,hpr)>=0&&cmp(hp,hs)>=0,"baseline priority dominance");
   ok(cmp(add(hs,ms),min(r,total))<=0,"segregation may strand");
   ok(cmp(hs,rh)<=0&&cmp(ms,rm)<=0,"segregated caps");
   reserve++;
 }
 for(const deficit of [0,10,100])for(const funding of [0,5,10,50])for(const continuing of [0,5,10])for(const T of [0,1,5,20]){
   let gap=F(deficit);for(let t=0;t<T;t++)gap=max(zero,add(gap,F(continuing-funding)));
   const closed=max(zero,F(deficit+T*(continuing-funding)));
   ok(cmp(gap,closed)===0,"constant net recovery");
   if(funding<=continuing&&deficit>0)ok(cmp(gap,F(deficit))>=0,"no positive deficit recovery");
   recovery++;
 }
 for(const N of [1,2,5,10,100])for(const h of [zero,F(1,2),one]){
   if(N===1&&cmp(h,one)!==0)continue;
   const rest=N===1?zero:div(sub(one,h),F(N-1));
   const index=add(mul(h,h),mul(F(N-1),mul(rest,rest)));
   ok(cmp(index,div(one,F(N)))>=0&&cmp(index,one)<=0,"HHI bounds");
   ok(cmp(add(h,mul(F(N-1),rest)),one)===0,"shares sum");
   concentration++;
 }
 for(const p0 of [1,10,100])for(const p1 of [0,1,10,100])for(const notional of [0,1,10]){
   const loss=mul(F(notional),sub(F(p0),F(p1)));
   ok(cmp(loss,zero)===0||((cmp(loss,zero)>0)===(p0>p1)),"external linear exposure sign");
   exposure++;
 }
 return `pool_cases=${pool} demand_cases=${demand} reserve_cases=${reserve} recovery_cases=${recovery} concentration_cases=${concentration} exposure_cases=${exposure} assertions=${checks}\n`;
}
process.stdout.write(grid());
