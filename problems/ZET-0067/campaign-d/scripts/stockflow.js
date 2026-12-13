// D02 deterministic integer reference engine; no dependencies.
function makeEngine(){
 const total=a=>a.reduce((x,y)=>x+y,0);
 const nat=x=>Number.isSafeInteger(x)&&x>=0;
 const requireNat=x=>{if(!nat(x))throw Error("invalid nonnegative safe integer")};
 const config=(o={})=>({grant:2,capacity:4,hours:[2,2],wage:1,wholesale:1,retail:2,target:2,replenish:0,accept:true,mode:"mint",order:[0,1],...o});
 function state(money=[0,0,4,6],raw=4,goods=[0,0,0,0]){
   if(money.length!==goods.length||money.length<3)throw Error("roles");
   [...money,...goods,raw].forEach(requireNat);
   return {money:[...money],goods:[...goods],raw,n:money.length-2,p:money.length-2,m:money.length-1,openingMoney:total(money),openingRaw:raw,openingGoods:total(goods),mint:0,inflow:0,produced:0,consumed:0,wages:0,wholesale:0,retail:0,unpaid:0,period:0};
 }
 function check(s){
   [...s.money,...s.goods,s.raw,s.mint,s.inflow,s.produced,s.consumed,s.wages,s.wholesale,s.retail,s.unpaid,s.period].forEach(requireNat);
   if(total(s.money)!==s.openingMoney+s.mint)throw Error("money balance");
   if(s.raw+s.produced!==s.openingRaw+s.inflow)throw Error("raw balance");
   if(total(s.goods)+s.consumed!==s.openingGoods+s.produced)throw Error("finished goods balance");
 }
 function transfer(s,from,to,value){
   requireNat(value);
   if(!Number.isInteger(from)||!Number.isInteger(to)||from<0||to<0||from>=s.money.length||to>=s.money.length)throw Error("account");
   if(s.money[from]<value)return false;
   if(from!==to){requireNat(s.money[to]+value);s.money[from]-=value;s.money[to]+=value}
   check(s);return true;
 }
 function trade(s,buyer,seller,qty,price,accepted=true){
   requireNat(qty);requireNat(price);const cost=qty*price;requireNat(cost);
   if(!Number.isInteger(buyer)||!Number.isInteger(seller)||buyer<0||seller<0||buyer>=s.money.length||seller>=s.money.length||buyer===seller)throw Error("trade accounts");
   if(!accepted||s.goods[seller]<qty||s.money[buyer]<cost)return false;
   requireNat(s.money[seller]+cost);requireNat(s.goods[buyer]+qty);
   s.money[buyer]-=cost;s.money[seller]+=cost;s.goods[seller]-=qty;s.goods[buyer]+=qty;check(s);return true;
 }
 const afford=(money,price,limit)=>price===0?limit:Math.min(limit,Math.floor(money/price));
 function prepare(s,c){
   [c.grant,c.capacity,c.wage,c.wholesale,c.retail,c.target,c.replenish,...c.hours].forEach(requireNat);
   if(c.hours.length!==s.n||c.order.length!==s.n||new Set(c.order).size!==s.n||c.order.some(i=>!Number.isInteger(i)||i<0||i>=s.n)||!["mint","funded"].includes(c.mode))throw Error("config");
   check(s);
   s.raw+=c.replenish;s.inflow+=c.replenish;check(s);
   for(let i=0;i<s.n;i++){
     if(c.mode==="mint"){s.money[i]+=c.grant;s.mint+=c.grant;check(s)}
     else if(!transfer(s,s.m,i,c.grant)){s.unpaid+=c.grant;check(s)}
   }
   const hours=Array(s.n).fill(0);
   let remaining=c.capacity;
   for(const i of c.order){
     const qty=afford(s.money[s.p],c.wage,Math.min(c.hours[i],s.raw,remaining));
     if(!transfer(s,s.p,i,qty*c.wage))throw Error("wage guard");
     s.wages+=qty*c.wage;s.raw-=qty;s.produced+=qty;s.goods[s.p]+=qty;remaining-=qty;hours[i]=qty;check(s);
   }
   const ordered=afford(s.money[s.m],c.wholesale,s.goods[s.p]);
   if(!trade(s,s.m,s.p,ordered,c.wholesale))throw Error("wholesale guard");
   s.wholesale+=ordered*c.wholesale;check(s);
   return {hours,ordered};
 }
 function finish(s,c){
   const purchased=Array(s.n).fill(0),consumed=Array(s.n).fill(0);
   for(const i of c.order){
     const need=Math.max(0,c.target-s.goods[i]);
     const qty=c.accept?afford(s.money[i],c.retail,Math.min(need,s.goods[s.m])):0;
     if(qty>0&&!trade(s,i,s.m,qty,c.retail,c.accept))throw Error("retail guard");
     s.retail+=qty*c.retail;purchased[i]=qty;check(s);
   }
   for(let i=0;i<s.n;i++){const qty=Math.min(c.target,s.goods[i]);s.goods[i]-=qty;s.consumed+=qty;consumed[i]=qty;check(s)}
   s.period++;check(s);
   return {purchased,consumed,unmet:consumed.map(q=>c.target-q)};
 }
 function period(s,c){return {...prepare(s,c),...finish(s,c)}}
 return {state,config,check,transfer,trade,prepare,finish,period,total};
}
module.exports = {makeEngine};
