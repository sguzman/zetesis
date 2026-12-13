// D05 matched-resource comparison. Run: node scripts/d05_grid.js
function runD05(){
 const sum=a=>a.reduce((x,y)=>x+y,0),min=Math.min,max=Math.max,clamp=(v,l,h)=>min(h,max(l,v));
 let assertions=0;const ok=(v,m)=>{if(!v)throw Error(m);assertions++};
 function simulate(policy,options={}){
  const o={reserve:12,funding:2,grant:2,raw:4,capacity:4,accept:true,initialPlan:1,priceGain:0,periods:20,...options};
  // Accounts A,B,P,M,T. Opening resources identical across policies.
  const H=[0,0,0,0,0],Z=[0,0,4,6,o.reserve],G=[0,0,0,0,0];
  const openingZ=sum(Z);let X=0,inflow=0,funded=0,mint=0,burn=0,output=0,consumed=0,unpaid=0,scheduled=0,settled=0,paidZ=0,plan=o.initialPlan,price=2,redeemed=0,turnoverH=0,turnoverZ=0;const history=[];
  function audit(){
   ok([...H,...Z,...G,X,inflow,funded,mint,burn,output,consumed,unpaid,scheduled,settled,paidZ,redeemed,turnoverH,turnoverZ].every(x=>Number.isSafeInteger(x)&&x>=0),"nonnegative integer");
   ok(sum(H)+burn===mint&&sum(Z)===openingZ+funded,"currency conservation");
   ok(X+output===inflow&&sum(G)+consumed===output,"material conservation");
   ok(Z[4]+paidZ+redeemed===o.reserve+funded,"treasury conservation");
   ok(policy!=="backed"||Z[4]>=sum(H),"all outstanding backing");
   ok(scheduled===settled+unpaid,"entitlement ledger");
  }
  function transfer(a,from,to,n){if(a[from]<n)throw Error("overdraw");a[from]-=n;a[to]+=n}
  function trade(a,buyer,seller,qty,unit){if(G[seller]<qty)throw Error("inventory");transfer(a,buyer,seller,qty*unit);G[seller]-=qty;G[buyer]+=qty;if(a===H)turnoverH+=qty*unit;else turnoverZ+=qty*unit;audit()}
  function redeem(i,n){if(policy!=="backed"||H[i]<n||Z[4]<n)throw Error("redemption");H[i]-=n;burn+=n;transfer(Z,4,i,n);redeemed+=n;audit()}
  const affordable=(a,i,p)=>Math.floor(a[i]/p);
  for(let t=0;t<o.periods;t++){
   const prevOut=output,prevCons=consumed,prevSettled=settled,prevUnpaid=unpaid,prevRedeemed=redeemed,prevPaid=paidZ,prevMint=mint;
   X+=o.raw;inflow+=o.raw;Z[4]+=o.funding;funded+=o.funding;audit();
   // Equal cohort all-or-nothing. No preferential funding by account order.
   const request=2*o.grant;
   const feasible=policy==="issue"|| (policy==="funded"?Z[4]>=request:Z[4]-sum(H)>=request);
   scheduled+=request;
   if(feasible){settled+=request;if(policy==="funded"){for(let i=0;i<2;i++)transfer(Z,4,i,o.grant);paidZ+=request}else{H[0]+=o.grant;H[1]+=o.grant;mint+=request}}
   else unpaid+=request;
   audit();
   let left=min(plan,o.capacity,X),periodWages=0;
   // All participants accept Z; H wage/wholesale route only in independent-issue acceptance case.
   const tenders=policy==="issue"&&o.accept?[H,Z]:[Z];
   for(let i=0;i<2;i++){let hours=min(2,left);for(const a of tenders){const n=min(hours,a[2]);transfer(a,2,i,n);if(a===H)turnoverH+=n;else turnoverZ+=n;periodWages+=n;hours-=n;left-=n;X-=n;G[2]+=n;output+=n;audit()}}
   for(const a of tenders){const n=min(a[3],G[2]);trade(a,3,2,n,1)}
   const eaten=[];
   for(let i=0;i<2;i++){
    let need=2;
    if(policy==="issue"&&o.accept){const n=min(need,G[3],affordable(H,i,price));trade(H,i,3,n,price);need-=n}
    if(policy==="backed"){const cost=min(need,G[3])*price;redeem(i,min(H[i],max(0,cost-Z[i])))}
    const n=min(need,G[3],affordable(Z,i,price));trade(Z,i,3,n,price);const c=G[i];G[i]=0;consumed+=c;eaten.push(c);audit()
   }
   // Backed tokens remain fully redeemable even if households save them. No forced liquidation.
   const inventory=sum(G),unmet=4-sum(eaten);
   const affordableUnmet=eaten.reduce((a,n,i)=>a+min(2-n,Math.floor((Z[i]+(policy==="backed"?H[i]:0))/price)+(policy==="issue"&&o.accept?affordable(H,i,price):0)),0);
   const desired=clamp(sum(eaten)+affordableUnmet-inventory,0,o.capacity);
   const nextPlan=clamp(plan+Math.sign(desired-plan),0,o.capacity),nextPrice=clamp(price+o.priceGain*Math.sign(affordableUnmet-inventory),1,8);
   ok(output-prevOut===periodWages&&output-prevOut<=min(plan,o.capacity,4),"production bound");
   ok(consumed-prevCons===sum(eaten)&&sum(eaten)<=4&&eaten.every(x=>x<=2),"actual consumption");
   ok(settled-prevSettled===(feasible?request:0)&&unpaid-prevUnpaid===(feasible?0:request),"cohort settlement");
   ok(policy==="funded"?mint===0&&paidZ-prevPaid===settled-prevSettled:mint-prevMint===settled-prevSettled&&paidZ===0,"policy flow distinction");
   ok(policy==="backed"||redeemed===0,"no implicit redemption");
   history.push({period:t+1,output:output-prevOut,consumed:sum(eaten),eaten,plan,price,reserve:Z[4],outstanding:sum(H),freeReserve:policy==="backed"?Z[4]-sum(H):Z[4],unpaid:unpaid-prevUnpaid,redeemed:redeemed-prevRedeemed,unmet});
   plan=nextPlan;price=nextPrice;
  }
  audit();
  return {policy,consumed,output,fullyServed:history.reduce((a,x)=>a+x.eaten.filter(n=>n===2).length,0),mint,burn,scheduled,settled,unpaid,reserve:Z[4],outstanding:sum(H),freeReserve:policy==="backed"?Z[4]-sum(H):Z[4],funded,paidZ,redeemed,turnoverH,turnoverZ,history};
 }
 const policies=["issue","funded","backed"];
 const examples={};
 for(const [label,o] of Object.entries({reference:{},noFunding:{funding:0},ampleFunding:{funding:4},rejected:{accept:false},scarceGoods:{raw:1},priceFeedback:{priceGain:1},zeroFundingZeroReserve:{funding:0,reserve:0},largeGrant:{grant:10},zeroGrant:{grant:0}})){
   examples[label]=policies.map(k=>simulate(k,o));
 }
 ok(examples.zeroFundingZeroReserve[1].settled===0&&examples.zeroFundingZeroReserve[2].mint===0,"zero funding controls");
 ok(examples.zeroFundingZeroReserve[0].mint===80,"independent issuance without reserve");
 ok(examples.zeroGrant.every(x=>x.mint===0&&x.unpaid===0),"zero grant");
 ok(examples.scarceGoods.every(x=>x.output<=20),"physical scarcity");
 let pairs=0,paths=0,periods=0;const best={issue:0,funded:0,backed:0,ties:0};const fullTarget={issue:0,funded:0,backed:0};const aggregate={issue:0,funded:0,backed:0};
 for(const reserve of [0,12,40])for(const funding of [0,2,4])for(const grant of [0,2,10])for(const raw of [1,4])for(const capacity of [2,4])for(const accept of [false,true])for(const priceGain of [0,1]){
  const o={reserve,funding,grant,raw,capacity,accept,priceGain};
  const runs=policies.map(k=>simulate(k,o));const top=max(...runs.map(x=>x.consumed));const winners=runs.filter(x=>x.consumed===top);
  if(winners.length===1)best[winners[0].policy]++;else best.ties++;
  for(const x of runs){aggregate[x.policy]+=x.consumed;if(x.consumed===80)fullTarget[x.policy]++}
  ok(runs.every(x=>x.funded===20*funding&&x.scheduled===40*grant&&x.output<=20*raw),"matched envelopes");
  ok(runs[0].unpaid===0&&runs[0].reserve===reserve+20*funding,"unbacked route not spending external reserve");
  pairs++;paths+=3;periods+=60;
 }
 return JSON.stringify({pairs,paths,periods,examplePaths:27,assertions,best,fullTarget,aggregate,examples})+"\n";
}
process.stdout.write(runD05());
