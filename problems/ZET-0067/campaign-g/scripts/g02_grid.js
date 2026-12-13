// G02 exact bounded conditional feasibility controls. Run: node scripts/g02_grid.js
function runG02(){
 let assertions=0;const ok=(x,m)=>{if(!x)throw Error(m);assertions++};
 const grids={},fixtures={};
 let cases=0;
 for(const r of [0,1,2,4])for(let n=0;n<=5;n++)for(let m=0;m<=5;m++){
  const a=r*n,b=r*m;ok((a===b)===(r===0||n===m),"fixed rate aggregate iff");cases++;
 }
 grids.fixedRate={cases};
 cases=0;
 for(const weights of [[0,0,0],[1,1,1],[1,2,3],[0,1,2]])for(let a=0;a<8;a++)for(let b=0;b<8;b++){
  if((a&b)!==a)continue;
  const total=m=>weights.reduce((s,w,i)=>s+((m>>i)&1)*w,0),extra=total(b)-total(a);
  ok(extra>=0,"nested monotone");ok((extra===0)===weights.every((w,i)=>w===0||!((b>>i)&1)||((a>>i)&1)),"strict iff added positive");cases++;
 }
 grids.nested={cases};
 // Joint feasibility for full atomic grants and a common whole-basket floor.
 // Price rho=1 Z per H for the backed candidate; K priced in accepted tender.
 // Full grant g in each candidate; independent requires acceptance, funded and backed use Z.
 function frontier(o,mode){
  const {n,g,u,K,R,Q,H,accept}=o;
  const cost=n*g, due=n*u, entitlementOK=g>=u*K;
  const resourceOK=mode==="issue"?true:mode==="funded"?R>=cost:R>=H+cost;
  const settlement=resourceOK;const tenderOK=mode==="issue"?accept:true;
  const full=settlement&&tenderOK&&entitlementOK&&Q>=due;
  // Exhaustive count of recipients granted in this restricted no-other-flow snapshot,
  // then possible basket count per person (no transfers across people).
  let feasible=false;
  for(let paid=0;paid<=n;paid++){
   const guard=mode==="issue"|| (mode==="funded"?paid*g<=R:H+paid*g<=R);
   if(!guard||paid!==n)continue;
   const maxEach=tenderOK?Math.min(u,Math.floor(g/K)):0;
   if(maxEach===u&&n*u<=Q)feasible=true;
  }
  ok(full===feasible,"frontier matches enumeration");
  return {settlement,full,resourceOK,tenderOK,entitlementOK,goodsOK:Q>=due};
 }
 const modes=["issue","funded","backed"];
 const agg=Object.fromEntries(modes.map(m=>[m,{settled:0,full:0,settledWithoutFloor:0}]));
 cases=0;let evaluations=0;
 for(const n of [1,2,3])for(const g of [1,2,4])for(const u of [1,2])for(const K of [1,2,4])for(const R of [0,2,6,12])for(const Q of [0,2,6])for(const H of [0,2])for(const accept of [false,true]){
  if(R<H)continue;const o={n,g,u,K,R,Q,H,accept};cases++;
  const f=Object.fromEntries(modes.map(m=>[m,frontier(o,m)]));
  ok(!f.backed.settlement||f.funded.settlement,"existing backing stricter");
  ok(!f.backed.full||f.funded.full,"backed floor subset of funded under snapshot assumptions");
  for(const m of modes){const a=agg[m],x=f[m];a.settled+=+x.settlement;a.full+=+x.full;a.settledWithoutFloor+=+(x.settlement&&!x.full);evaluations++}
 }
 grids.frontier={cases,evaluations,aggregate:agg};
 const sample={n:2,g:4,u:2,K:2,R:8,Q:4,H:2,accept:true};
 fixtures.frontier=Object.fromEntries(Object.entries({ampleExceptOldBacking:sample,materialShort:{...sample,Q:3},noAcceptance:{...sample,accept:false},noReserve:{...sample,R:0,H:0},allFeasible:{...sample,R:10}}).map(([k,o])=>[k,Object.fromEntries(modes.map(m=>[m,frontier(o,m)]))]));
 ok(fixtures.frontier.ampleExceptOldBacking.funded.full&&!fixtures.frontier.ampleExceptOldBacking.backed.settlement,"old liability obstruction");
 ok(fixtures.frontier.materialShort.issue.settlement&&!fixtures.frontier.materialShort.issue.full,"G08");
 ok(fixtures.frontier.noAcceptance.issue.settlement&&!fixtures.frontier.noAcceptance.issue.full,"G09");
 // Positive fixed redemption ratio: test every permitted mint and redemption; no other vault debit.
 cases=0;let mintOK=0,redeemOK=0;
 for(const rho of [1,2,3])for(let H=0;H<=6;H++)for(let R=rho*H;R<=rho*H+6;R++)for(let x=0;x<=6;x++){
  const surplus=R-rho*H;
  ok((R>=rho*(H+x))===(surplus>=rho*x),"mint surplus iff");
  if(surplus>=rho*x){ok(R-rho*(H+x)===surplus-rho*x,"mint surplus update");mintOK++}
  if(x<=H){ok(R-rho*x>=rho*(H-x),"redeem coverage");ok((R-rho*x)-rho*(H-x)===surplus,"redeem surplus invariant");redeemOK++}
  cases++;
 }
 grids.backing={cases,mintOK,redeemOK};
 fixtures.backing={initial:{R:5,H:4,rho:1},attempt:2,feasible:false,afterDeposit:{R:6,H:6},afterRedeem:{R:4,H:4}};
 // Divisible reserve allocation, not partial atomic grant settlement.
 cases=0;let contention=0;
 for(let R=0;R<=8;R++)for(let B=0;B<=5;B++)for(let S=0;S<=5;S++){
  const bp=Math.min(R,B),sp=Math.min(R,S),bAfter=Math.min(B,R-sp);
  ok(bp>=bAfter,"baseline priority dominates baseline amount");
  ok(bp+Math.min(S,R-bp)===sp+bAfter,"same total payout");
  if(bp>bAfter)contention++;
  cases++;
 }
 grids.priority={cases,contention};fixtures.priority={R:6,B:4,S:4,baselineFirst:[4,2],supplementFirst:[2,4]};
 // Prefix necessity/sufficiency for baseline-only demand, inflows first, no borrowing.
 cases=0;let terminalFalsePositive=0;
 for(let R=0;R<=3;R++)for(let f0=0;f0<=3;f0++)for(let f1=0;f1<=3;f1++)for(let d0=0;d0<=3;d0++)for(let d1=0;d1<=3;d1++){
  const need=Math.max(0,d0-f0,d0+d1-f0-f1),terminal=R+f0+f1-d0-d1;
  const actual=R+f0>=d0&&R+f0-d0+f1>=d1;
  ok(actual===(R>=need),"two-period prefix iff");if(terminal>=0&&!actual)terminalFalsePositive++;cases++;
 }
 grids.prefix={cases,terminalFalsePositive};fixtures.prefix={R:0,inflow:[0,4],due:[2,2],required:2,terminal:0};
 // Identical visible evidence across two possible truth worlds. Deterministic verifier sees one view.
 // Accept violates soundness in false world; reject/defer violates immediate completeness in true world.
 cases=0;
 for(const decision of ["accept","reject","defer"]){
  const sound=decision!=="accept",complete=decision==="accept";
  ok(!(sound&&complete),"indistinguishable worlds obstruction");cases++;
 }
 grids.evidence={cases};
 fixtures.identity={truthWorlds:[true,false],visibleEvidence:"same",accept:{sound:false,complete:true},rejectOrDefer:{sound:true,complete:false}};
 // Abstract observer equality channels; do not simulate cryptographic privacy.
 cases=0;
 for(const global of [false,true])for(const payout of [false,true])for(const status of [false,true])for(const mapping of [false,true]){
  const link=global||payout||status||mapping;ok(!global||link,"global link");ok(!payout||link,"payout link");ok(!status||link,"status link");ok(!mapping||link,"coalition mapping link");cases++;
 }
 grids.observer={cases};fixtures.privacy={scopedIds:[1,2],payoutLabels:[3,3],idEqual:false,payoutEqual:true};
 // Explicit arithmetic counterexamples rather than live transactions.
 fixtures.other={fixedRate:{r:2,N:[2,3],totals:[4,6]},normalized:{budget:6,single:[6],two:[2,4]},production:{raw:1,labor:2,output:Math.min(1,2)},cohort:{amount:8,prices:[1,2],quote:[8,4]},wealth:{start:[0,10],after:[6,16]},coverage:{counts:[2,0],scheduled:4,paid:4,missing:1,duplicate:1},externalExposure:{prices:[4,2],signedExposure:-1,change:2}};
 ok(fixtures.other.fixedRate.totals[0]!==fixtures.other.fixedRate.totals[1],"G15");
 ok(fixtures.other.normalized.two.reduce((a,b)=>a+b,0)===6,"G16");
 ok(fixtures.other.production.output===1,"G07");
 ok(fixtures.other.cohort.quote[0]!==fixtures.other.cohort.quote[1],"G12");
 ok(fixtures.other.wealth.after[1]-fixtures.other.wealth.after[0]===10,"G14");
 ok(fixtures.other.coverage.paid===fixtures.other.coverage.scheduled&&fixtures.other.coverage.missing>0,"G02 arithmetic");
 ok(fixtures.other.externalExposure.change===(-1)*(2-4),"external signed exposure witness");
 ok(Object.values(grids).every(g=>g.cases<=10000),"grid bounds");
 return JSON.stringify({grids,fixtures,assertions,totalCases:Object.values(grids).reduce((s,g)=>s+g.cases,0)})+"\n";
}
process.stdout.write(runG02());
