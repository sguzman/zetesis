// F04 exact finite holding controls. Run: node scripts/f04_grid.js
function runF04(){
 let assertions=0;const ok=(x,m)=>{if(!x)throw Error(m);assertions++};const sum=x=>x.reduce((a,b)=>a+b,0);
 const gcd=(a,b)=>{while(b)[a,b]=[b,a%b];return a};const frac=(a,b)=>{if(!b)return null;const g=gcd(a,b);return [a/g,b/g]};
 function profile(x){const n=x.length,S=sum(x),pair=sum(x.flatMap(a=>x.map(b=>Math.abs(a-b)))),sq=sum(x.map(a=>a*a));ok(x.every(v=>Number.isSafeInteger(v)&&v>=0),"valid balances");if(S)ok(pair<=2*(n-1)*S&&n*sq>=S*S&&sq<=S*S,"inequality bounds");return {n,total:S,min:Math.min(...x),max:Math.max(...x),gini:frac(pair,2*n*S),hhi:frac(sq,S*S)}}
 const defaults={opening:[0,10],grant:2,periods:6,decay:1,spend:[0,0],transfer:0,estate:"none",price:"flat",liquidity:20,inventory:8};
 function sim(o){
  // Two household positions (A, B or B's successor), merchant, and external conversion reserve in Z.
  // H stock conserved across merchant transfers; no sale of H actually executed in this control.
  let H=[...o.opening,0],mint=0,burn=0,estateBurn=0,decayBurn=0,transferred=0,spent=0,consumed=[0,0],receipts=[0,0],estateTransferred=0;
  const opening=sum(H),history=[],initial=profile(H.slice(0,2));
  for(let t=0;t<o.periods;t++){
   const before=[...H],burnBefore=burn,mintBefore=mint;
   // Candidate integer retention applies to ALL H accounts before issuance.
   for(let i=0;i<3;i++){const next=Math.floor(H[i]*o.decay);decayBurn+=H[i]-next;burn+=H[i]-next;H[i]=next}
   // B exits at period 3, successor enters same period; slot B is lineage, NOT same person.
   if(t===3&&o.estate!=="none"){
    const estate=H[1];H[1]=0;
    if(o.estate==="inherit"){H[1]=estate;estateTransferred+=estate}
    else{estateBurn+=estate;burn+=estate}
   }
   for(let i=0;i<2;i++){H[i]+=o.grant;mint+=o.grant;receipts[i]+=o.grant}
   const moved=Math.min(H[0],o.transfer);H[0]-=moved;H[1]+=moved;transferred+=moved;
   // Merchant accepts H at posted K H per whole basket, with explicit exogenous inventory.
   const K=o.price==="rise"?(t<3?1:4):o.price==="fall"?(t<3?4:1):2;
   let stock=o.inventory,periodConsumed=[0,0],periodSpent=0;
   for(let i=0;i<2;i++){
    const n=Math.min(o.spend[i],Math.floor(H[i]/K),stock),pay=n*K;
    H[i]-=pay;H[2]+=pay;stock-=n;consumed[i]+=n;periodConsumed[i]=n;spent+=pay;periodSpent+=pay;
   }
   ok(stock+sum(periodConsumed)===o.inventory&&stock>=0,"physical stock identity");
   ok(sum(H)+burn===opening+mint,"global H stock");
   ok(sum(H)+(burn-burnBefore)===sum(before)+(mint-mintBefore),"period stock");
   ok(burn===estateBurn+decayBurn,"burn decomposition");
   ok(H.every(x=>Number.isSafeInteger(x)&&x>=0),"nonnegative balances");
   // Hypothetical simultaneous liquidation at fixed unit quote 1 Z/H, no sale or change of H balances.
   // Reserve is independently supplied per snapshot; no cross-period cumulative claim.
   const household=sum(H.slice(0,2)),quotedQuarter=H.slice(0,2).map(x=>4*x/K);
   const cap=Math.min(household,o.liquidity),jointBasketCap=Math.min(Math.floor(cap/K),o.inventory);
   ok(cap<=household&&cap<=o.liquidity&&jointBasketCap*K<=cap&&jointBasketCap<=o.inventory,"execution upper bound");
   history.push({t,balances:[...H],grantReceipts:[...receipts],periodConsumed,periodSpent,burn,mint,quotedQuarter,jointBasketCap,householdProfile:profile(H.slice(0,2)),allAccountProfile:profile(H)});
  }
  const last=history.at(-1);
  ok(sum(receipts)===mint,"grant receipt reconciliation");
  ok(receipts.every(x=>x===o.periods*o.grant),"equal grants per occupied slot");
  return {opening,balances:H,mint,burn,decayBurn,estateBurn,estateTransferred,transferred,spent,consumed,receipts,history,initial,final:last.householdProfile,allAccountFinal:last.allAccountProfile,quotedQuarter:last.quotedQuarter,jointBasketCap:last.jointBasketCap};
 }
 const refs={};
 for(const [name,delta] of Object.entries({equalFlow:{periods:3},initialEqual:{opening:[0,0]},zeroGrant:{grant:0},unequalSpending:{spend:[2,0]},reverseSpending:{spend:[0,2]},transfer:{opening:[10,0],transfer:1},decay:{decay:0.5},decayZeroGrant:{decay:0.5,grant:0},inherit:{estate:"inherit"},burnEstate:{estate:"burn"},risingPrice:{price:"rise"},fallingPrice:{price:"fall"},zeroLiquidity:{liquidity:0},scarceGoods:{inventory:1,spend:[2,2]},merchantConcentration:{opening:[0,0],spend:[2,2]}}))refs[name]=sim({...defaults,...delta});
 ok(refs.equalFlow.balances.join()==="6,16,0","F01 F09");
 ok(refs.equalFlow.receipts.join()==="6,6","equal cumulative grants");
 ok(refs.unequalSpending.balances[1]>refs.unequalSpending.balances[0],"unequal saving");
 ok(refs.inherit.balances.join()===sim(defaults).balances.join(),"inherit full carry");
 ok(refs.burnEstate.estateBurn===16&&refs.burnEstate.balances[1]===6,"explicit estate burn");
 ok(refs.risingPrice.balances.join()===refs.fallingPrice.balances.join()&&refs.risingPrice.quotedQuarter[0]<refs.fallingPrice.quotedQuarter[0],"price-only value");
 ok(refs.zeroLiquidity.jointBasketCap===0&&refs.zeroLiquidity.quotedQuarter[1]>0,"quote not executable");
 ok(refs.merchantConcentration.balances[2]>0,"merchant retains spend");
 const fields=["mint","burn","decayBurn","estateBurn","estateTransferred","transferred","spent","jointBasketCap"];
 const aggregate={},cases={};let matched=0,paths=0,periods=0;
 // Separate estate-policy grids, each <=10,000 scenarios.
 for(const estate of ["none","inherit","burn"]){
  const A=Object.fromEntries(fields.map(k=>[k,0]));Object.assign(A,{householdTotal:0,merchant:0,consumed:0,equalFinal:0,zeroHousehold:0,quotedQuarter:0,slotReceipts:0,absoluteGap:0});
  aggregate[estate]=A;cases[estate]=0;
  for(const opening of [[0,0],[0,10],[10,0]])for(const grant of [0,2,4])for(const decay of [1,0.5])for(const spend of [[0,0],[2,0],[0,2],[2,2]])for(const transfer of [0,1])for(const price of ["flat","rise","fall"])for(const liquidity of [0,20])for(const inventory of [1,8]){
   const x=sim({opening,grant,periods:6,decay,spend,transfer,estate,price,liquidity,inventory});
   for(const k of fields)A[k]+=x[k];A.householdTotal+=x.final.total;A.merchant+=x.balances[2];A.consumed+=sum(x.consumed);A.equalFinal+=Number(x.final.min===x.final.max);A.zeroHousehold+=Number(x.final.total===0);A.quotedQuarter+=sum(x.quotedQuarter);A.slotReceipts+=sum(x.receipts);A.absoluteGap+=x.final.max-x.final.min;
   cases[estate]++;paths++;periods+=6;
  }
  ok(cases[estate]<=10000,"grid bound");
 }
 matched=cases.none;
 // Analytic one-step controls: equal additions preserve absolute gap, relative Gini nonincreasing; exact rational retention contracts gap.
 let analytic=0;
 for(const a of [0,1,4,10])for(const b of [0,1,4,10])for(const r of [0,1,2,4]){
  ok(Math.abs((a+r)-(b+r))===Math.abs(a-b),"equal additions preserve gap");
  if(a+b>0&&a+b+2*r>0)ok(Math.abs(a-b)*(a+b)<=Math.abs(a-b)*(a+b+2*r),"two-person relative inequality weakly decreases");
  ok(Math.abs(Math.floor(a/2)-Math.floor(b/2))<=Math.ceil(Math.abs(a-b)/2),"integer retention bound");
  analytic++;
 }
 return JSON.stringify({matched,paths,periods,analytic,assertions,cases,aggregate,refs,units:{quotedQuarter:"quarter basket",jointBasketCap:"whole baskets per final hypothetical snapshot"}})+"\n";
}
process.stdout.write(runF04());
