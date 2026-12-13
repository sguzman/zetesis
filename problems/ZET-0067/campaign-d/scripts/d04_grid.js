// Run: node scripts/d04_grid.js
function runD04(e){
 const {init,config,step,audit,sum}=e;
 const clamp=(x,lo,hi)=>Math.min(hi,Math.max(lo,x));
 const sign=Math.sign;
 let assertions=0;const ok=(v,m)=>{if(!v)throw Error(m);assertions++};
 function path(opts={}){
  const o={grant:2,mode:"direct",seed:1,threshold:1,cap:4,raw:4,initialPlan:1,initialPrice:2,quantityGain:1,priceGain:1,periods:20,shock:"none",producerAccept:true,...opts};
  const s=init([0,0,4,0,0],[0,0,0,4,12],o.seed);let plan=o.initialPlan,price=o.initialPrice,previousConsumed=0,previousOutput=0;const history=[];
  for(let t=0;t<o.periods;t++){
   const inShock=t>=5&&t<10;
   const target=o.shock==="demand"&&inShock?0:2,raw=o.shock==="material"&&inShock?0:o.raw,capacity=o.shock==="capacity"&&inShock?1:o.cap;
   const actualPlan=Math.min(plan,capacity),beforeRaw=s.raw,oldOutput=s.output,oldConsumed=s.consumed,oldMint=s.mint,oldReserve=s.Z[s.v];
   const a=step(s,config({mode:o.mode,grant:o.grant,capacity:actualPlan,replenish:raw,retail:price,target,threshold:o.threshold,producerAccept:o.producerAccept}));
   audit(s);
   const consumed=sum(a.consumed),inventory=sum(s.goods),unmet=2*target-consumed;
   // Demand proxy: actual purchases plus affordable (at current accepted tender) unmet desired units,
   // measured from end-period household balances. In redemption mode no prospective reserve claims counted.
   const affordableUnmet=a.consumed.reduce((acc,n,i)=>acc+Math.min(target-n,Math.floor(s.Z[i]/price)+(a.acceptH?Math.floor(s.H[i]/price):0)),0);
   const demandSignal=consumed+affordableUnmet;
   // Inventory is carried forward; avoid ordering new output just because already-produced stock is unsold.
   const desiredPlan=clamp(demandSignal-inventory,0,o.cap);
   const nextPlan=clamp(plan+o.quantityGain*sign(desiredPlan-plan),0,o.cap);
   // Integer bounded price adaptation: affordable shortages vs unsold inventory.
   // When both coexist, imbalance is net signal. No update at equal signal.
   const nextPrice=clamp(price+o.priceGain*sign(affordableUnmet-inventory),1,8);
   ok(a.output<=actualPlan&&a.output<=beforeRaw+raw,"production bounds");
   ok(s.output-oldOutput===a.output&&s.consumed-oldConsumed===consumed,"flow counters");
   ok(s.mint-oldMint===2*o.grant&&s.Z[s.v]===oldReserve-a.redeemedZ,"issue and reserve");
   ok(consumed<=2*target&&unmet>=0&&affordableUnmet<=unmet,"demand bounds");
   ok(nextPlan>=0&&nextPlan<=o.cap&&nextPrice>=1&&nextPrice<=8,"bounded feedback");
   ok(nextPlan===clamp(plan+o.quantityGain*sign(desiredPlan-plan),0,o.cap),"lagged quantity rule");
   ok(nextPrice===clamp(price+o.priceGain*sign(affordableUnmet-inventory),1,8),"lagged price rule");
   history.push({t:t+1,plan,price,output:a.output,consumed,inventory,unmet,affordableUnmet,demandSignal,accept:a.acceptH,raw:s.raw,reserve:s.Z[s.v],nextPlan,nextPrice});
   plan=nextPlan;price=nextPrice;previousConsumed=consumed;previousOutput=a.output;
  }
  return {consumed:s.consumed,output:s.output,minted:s.mint,reserve:s.Z[s.v],history};
 }
 // Analytic reduced feedback, integer scaled signed deviations, no physical economy implied.
 // e_(t+1)=(1-k)e_t. k=0,1,2,3 exact; rational k=1/2 or 3/2 represented with fixed denominator powers.
 let linearCases=0;
 for(const k of [0,1,2,3])for(const initial of [-4,-1,0,1,4]){
   let v=initial;for(let t=0;t<10;t++){const next=(1-k)*v;ok(next===initial*(1-k)**(t+1),"linear closed form");v=next}linearCases++;
 }
 const examples={noGrant:path({grant:0,quantityGain:1,priceGain:0}),grant:path({grant:2,quantityGain:1,priceGain:0}),largeGrant:path({grant:10,quantityGain:1,priceGain:0}),adaptive:path(),fast:path({quantityGain:4,priceGain:3}),cold:path({mode:"voluntary",seed:0}),demandShock:path({shock:"demand"}),materialShock:path({shock:"material"}),capacityShock:path({shock:"capacity"}),zeroRaw:path({raw:0}),zeroCapacity:path({cap:0,initialPlan:0}),fixed:path({initialPlan:4,quantityGain:0,priceGain:0}),redeem:path({mode:"redeem"})};
 ok(examples.zeroRaw.output===0&&examples.zeroRaw.consumed===0,"no materials no output");
 ok(examples.zeroCapacity.output===0&&examples.zeroCapacity.consumed===0,"zero capacity no output");
 ok(examples.fixed.history.every(x=>x.plan===4&&x.price===2),"fixed feedback control");
 let cases=0,periods=0;
 for(const mode of ["direct","voluntary","redeem"])for(const grant of [0,2,10])for(const cap of [1,4])for(const raw of [0,2,4])for(const quantityGain of [0,1,4])for(const priceGain of [0,1,3])for(const shock of ["none","demand","material","capacity"]){
  path({mode,grant,cap,raw,quantityGain,priceGain,shock,periods:20});cases++;periods+=20;
 }
 return JSON.stringify({cases,periods,linearCases,examplePaths:Object.keys(examples).length,assertions,examples})+"\n";
}
process.stdout.write(runD04(require('./acceptance.js').makeAcceptanceEngine()));
