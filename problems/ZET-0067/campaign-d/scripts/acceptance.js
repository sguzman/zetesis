// D03 bounded two-currency engine.
function makeAcceptanceEngine(){
 const sum=a=>a.reduce((x,y)=>x+y,0),nat=x=>Number.isSafeInteger(x)&&x>=0;
 function init(H=[0,0,4,0,0],Z=[0,0,0,4,12],seed=0){
  const s={H:[...H],Z:[...Z],goods:[0,0,0,0,0],raw:0,p:2,m:3,v:4,n:2,openingH:sum(H),openingZ:sum(Z),openingReserve:Z[4],mint:0,burn:0,inflow:0,output:0,consumed:0,redeemedZ:0,expectedReuse:seed,t:0};audit(s);return s;
 }
 function audit(s){
  if(![...s.H,...s.Z,...s.goods,s.raw,s.mint,s.burn,s.inflow,s.output,s.consumed,s.redeemedZ,s.expectedReuse,s.t].every(nat))throw Error("integer invariant");
  if(sum(s.H)+s.burn!==s.openingH+s.mint||sum(s.Z)!==s.openingZ)throw Error("money conservation");
  if(s.raw+s.output!==s.inflow||sum(s.goods)+s.consumed!==s.output)throw Error("material conservation");
  if(s.Z[s.v]+s.redeemedZ!==s.openingReserve)throw Error("reserve accounting");
 }
 const config=(o={})=>({mode:"voluntary",grant:2,capacity:4,hours:2,replenish:4,wage:1,wholesale:1,retail:2,threshold:1,producerAccept:true,unitsPerZ:1,target:2,...o});
 function pay(s,c,a,b,cost){if(!nat(cost))throw Error("cost");if(s[c][a]<cost)return false;s[c][a]-=cost;s[c][b]+=cost;audit(s);return true}
 function sale(s,c,buyer,seller,qty,price,accept){
  if(!nat(qty)||!nat(price)||buyer===seller)throw Error("sale");const cost=qty*price;
  if(!accept||s.goods[seller]<qty||s[c][buyer]<cost)return false;
  s[c][buyer]-=cost;s[c][seller]+=cost;s.goods[seller]-=qty;s.goods[buyer]+=qty;audit(s);return true;
 }
 function redeem(s,i,z,unitsPerZ){
  if(!nat(z)||!nat(unitsPerZ)||unitsPerZ===0||!nat(i)||i>=s.n)throw Error("redeem");
  const h=z*unitsPerZ;if(s.H[i]<h||s.Z[s.v]<z)return false;
  s.H[i]-=h;s.burn+=h;s.Z[s.v]-=z;s.Z[i]+=z;s.redeemedZ+=z;audit(s);return true;
 }
 const afford=(bal,p,q)=>p===0?q:Math.min(q,Math.floor(bal/p));
 function step(s,c){
  if(!["direct","voluntary","redeem"].includes(c.mode)||![c.grant,c.capacity,c.hours,c.replenish,c.wage,c.wholesale,c.retail,c.threshold,c.unitsPerZ,c.target].every(nat)||c.unitsPerZ===0)throw Error("config");
  const expected=s.expectedReuse,acceptH=c.mode==="direct"||(c.mode==="voluntary"&&expected>=c.threshold);
  const before={output:s.output,burn:s.burn,redeemedZ:s.redeemedZ};
  s.raw+=c.replenish;s.inflow+=c.replenish;for(let i=0;i<s.n;i++){s.H[i]+=c.grant;s.mint+=c.grant}audit(s);
  let rem=c.capacity,wageH=0,wageZ=0;
  for(let i=0;i<s.n;i++){let left=Math.min(c.hours,s.raw,rem);
   for(const currency of (c.producerAccept?["H","Z"]:["Z"])){
    const n=afford(s[currency][s.p],c.wage,left);if(!pay(s,currency,s.p,i,n*c.wage))throw Error("wage");
    s.raw-=n;s.output+=n;s.goods[s.p]+=n;rem-=n;left-=n;
    if(currency==="H")wageH+=n*c.wage;else wageZ+=n*c.wage;audit(s);
   }
  }
  let reuse=0,wholesaleZ=0;
  for(const currency of (c.producerAccept?["H","Z"]:["Z"])){
   const n=afford(s[currency][s.m],c.wholesale,s.goods[s.p]);if(!sale(s,currency,s.m,s.p,n,c.wholesale,true))throw Error("wholesale");
   if(currency==="H")reuse+=n*c.wholesale;else wholesaleZ+=n*c.wholesale;
  }
  let retailH=0,retailZ=0;const consumed=[];
  for(let i=0;i<s.n;i++){
   let left=Math.max(0,c.target-s.goods[i]);
   if(acceptH){const n=afford(s.H[i],c.retail,Math.min(left,s.goods[s.m]));if(!sale(s,"H",i,s.m,n,c.retail,true))throw Error("retail H");left-=n;retailH+=n*c.retail}
   if(c.mode==="redeem"){const need=Math.max(0,Math.min(left,s.goods[s.m])*c.retail-s.Z[i]);const z=Math.min(need,s.Z[s.v],Math.floor(s.H[i]/c.unitsPerZ));if(!redeem(s,i,z,c.unitsPerZ))throw Error("redeem guard")}
   const n=afford(s.Z[i],c.retail,Math.min(left,s.goods[s.m]));if(!sale(s,"Z",i,s.m,n,c.retail,true))throw Error("retail Z");retailZ+=n*c.retail;
  }
  for(let i=0;i<s.n;i++){const n=Math.min(c.target,s.goods[i]);s.goods[i]-=n;s.consumed+=n;consumed.push(n);audit(s)}
  s.expectedReuse=reuse;s.t++;audit(s);
  return {acceptH,expected,reuse,wholesaleZ,wageH,wageZ,retailH,retailZ,output:s.output-before.output,consumed,redeemedZ:s.redeemedZ-before.redeemedZ,burn:s.burn-before.burn,reserve:s.Z[s.v]};
 }
 return {init,config,step,audit,sale,redeem,sum};
}
module.exports={makeAcceptanceEngine};
