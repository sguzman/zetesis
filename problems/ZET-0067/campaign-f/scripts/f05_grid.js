// F05 bounded exact allocation and resource controls. Run: node scripts/f05_grid.js
function runF05(){
 let assertions=0;const ok=(x,m)=>{if(!x)throw Error(m);assertions++},sum=x=>x.reduce((a,b)=>a+b,0);
 const modes=["baselineFirst","proportional","targetFirst"];
 function allocate(o,mode){
  const {N,u,K,R,Q,supp,reverse}=o;
  const caps=Array.from({length:N},(_,i)=>u+(supp==="skew"?(i===0?4:0):supp==="equal"?2:0));
  const C=Math.min(Math.floor(R/K),Q,sum(caps)),x=Array(N).fill(0);
  const order=Array.from({length:N},(_,i)=>reverse?N-1-i:i);
  let left=C;
  const take=(i,n)=>{ok(n>=0&&n<=left&&x[i]+n<=caps[i],"guarded allocation");x[i]+=n;left-=n};
  const roundRobin=limit=>{while(left){let changed=false;for(const i of order){if(left&&x[i]<limit(i)){take(i,1);changed=true}}if(!changed)break}};
  if(mode==="baselineFirst"){
   roundRobin(()=>u);roundRobin(i=>caps[i]);
  }else if(mode==="proportional"){
   const D=sum(caps);
   if(D){for(const i of order)take(i,Math.floor(C*caps[i]/D));
    const sorted=[...order].sort((i,j)=>(C*caps[j]%D)-(C*caps[i]%D)||order.indexOf(i)-order.indexOf(j));
    for(const i of sorted)if(left&&x[i]<caps[i])take(i,1);
   }
  }else{
   for(const i of order)if(left>=u)take(i,u);
   roundRobin(()=>u);roundRobin(i=>caps[i]);
  }
  const total=sum(x),baseline=sum(x.map(a=>Math.min(a,u))),supplement=total-baseline,served=x.filter(a=>a>=u).length,shortfall=N*u-baseline,min=Math.min(...x);
  ok(left===0&&total===C,"use available feasible capacity");
  ok(x.every((a,i)=>a>=0&&a<=caps[i]),"individual caps");
  ok(total*K<=R&&total<=Q,"financial and material guards");
  ok(baseline+supplement===total&&shortfall>=0,"baseline accounting");
  ok(served<=Math.min(N,Math.floor(C/u)),"target count bound");
  ok(shortfall>=Math.max(0,N*u-C),"shortfall lower bound");
  ok(min<=Math.floor(C/N),"minimum upper bound");
  if(mode==="baselineFirst"){ok(baseline===Math.min(C,N*u),"global baseline priority");ok(shortfall===Math.max(0,N*u-C),"minimum aggregate shortfall");ok(min>=Math.min(u,Math.floor(C/N)),"baseline maximin floor")}
  if(mode==="targetFirst")ok(served===Math.min(N,Math.floor(C/u)),"maximal target count");
  if(C>=N*u&&mode!=="proportional")ok(served===N,"priority full baseline feasible");
  return {x,caps,C,total,baseline,supplement,served,shortfall,min,spent:total*K,remainingR:R-total*K,remainingQ:Q-total};
 }
 const defs={N:3,u:2,K:2,R:10,Q:8,supp:"skew",reverse:false};
 const refs={};for(const [name,delta] of Object.entries({fundingShort:{},materialShort:{R:30,Q:3},ampleBaseline:{R:12,Q:8},ampleAll:{R:40,Q:12},equalBudgetConflict:{N:2,u:2,K:1,R:2,Q:2,supp:"none"},quotedNotJoint:{N:2,u:2,K:2,R:8,Q:2,supp:"none"},zeroResources:{R:0,Q:0},reverseTie:{N:2,u:2,K:1,R:1,Q:1,supp:"none",reverse:true}})){
  refs[name]=Object.fromEntries(modes.map(m=>[m,allocate({...defs,...delta},m)]));
 }
 ok(refs.fundingShort.baselineFirst.C===5&&refs.fundingShort.baselineFirst.served<3,"F11 funding short");
 ok(refs.quotedNotJoint.baselineFirst.C===2&&refs.quotedNotJoint.baselineFirst.shortfall===2,"F08 joint goods shortage");
 ok(refs.equalBudgetConflict.baselineFirst.x.join()==="1,1"&&refs.equalBudgetConflict.targetFirst.x.join()==="2,0","equal floor vs maximum count");
 ok(refs.ampleBaseline.proportional.shortfall>0&&refs.ampleBaseline.baselineFirst.shortfall===0,"supplement crowds baseline");
 const fields=["total","baseline","supplement","served","shortfall","min","spent","remainingR","remainingQ"];
 const staticAggregate=Object.fromEntries(modes.map(m=>[m,Object.fromEntries([...fields,"universal","eligible"].map(k=>[k,0]))]));
 let matched=0,staticPaths=0;
 for(const N of [2,3,4])for(const u of [1,2,3])for(const K of [1,2,4])for(const R of [0,3,8,16,32])for(const Q of [0,2,5,12])for(const supp of ["none","equal","skew"])for(const reverse of [false,true]){
  const o={N,u,K,R,Q,supp,reverse};matched++;
  const a=Object.fromEntries(modes.map(m=>[m,allocate(o,m)]));
  ok(modes.every(m=>a[m].spent===a.baselineFirst.spent&&a[m].total===a.baselineFirst.total),"matched actual expenditure");
  ok(a.baselineFirst.shortfall<=a.proportional.shortfall,"baseline shortfall dominance");
  ok(a.targetFirst.served>=a.baselineFirst.served&&a.targetFirst.served>=a.proportional.served,"max coverage bound");
  for(const m of modes){const A=staticAggregate[m],z=a[m];for(const k of fields)A[k]+=z[k];A.universal+=Number(z.served===N);A.eligible+=N;staticPaths++}
 }
 ok(matched<=10000,"per-policy static grid bound");
 function recurring(o,mode){
  let R=o.R0,Q=o.Q0,paid=0,consumed=0,baseline=0,shortfall=0,served=0,eligible=0,fullPeriods=0;
  let netCost=0,netGoods=0,minR=0,minQ=0,requiredR=0,requiredQ=0;
  const rows=[];
  for(let t=0;t<o.population.length;t++){
   const N=o.population[t],K=o.price==="rise"&&t>=3?4:2;
   const F=o.funding==="perPerson"?N*2:o.funding==="fixed"?8:0;
   const G=o.goods==="perPerson"?N*2:o.goods==="fixed"?4:0;
   // Full baseline feasibility counterfactual: ignore optional supplements and carry all unused resources.
   netCost+=N*o.u*K-F;netGoods+=N*o.u-G;
   requiredR=Math.max(requiredR,netCost);requiredQ=Math.max(requiredQ,netGoods);
   minR=Math.min(minR,o.R0-netCost);minQ=Math.min(minQ,o.Q0-netGoods);
   R+=F;Q+=G;
   const a=allocate({N,u:o.u,K,R,Q,supp:o.supp,reverse:t%2===1},mode);
   R=a.remainingR;Q=a.remainingQ;paid+=a.spent;consumed+=a.total;baseline+=a.baseline;shortfall+=a.shortfall;served+=a.served;eligible+=N;fullPeriods+=Number(a.served===N);
   rows.push({t,N,K,F,G,allocation:a.x,baseline:a.baseline,shortfall:a.shortfall,served:a.served,R,Q,requiredR,requiredQ});
   ok(R===o.R0+sum(rows.map(z=>z.F))-paid,"reserve prefix identity");
   ok(Q===o.Q0+sum(rows.map(z=>z.G))-consumed,"material prefix identity");
  }
  const feasible=o.R0>=requiredR&&o.Q0>=requiredQ;
  if(fullPeriods===o.population.length)ok(feasible,"actual full coverage implies baseline-only prefix feasibility");
  if(o.supp==="none"&&mode!=="proportional")ok(feasible===(fullPeriods===o.population.length),"baseline-only prefix iff for priority policy");
  ok(shortfall===eligible*o.u-baseline,"recurring shortfall accounting");
  return {rows,R,Q,paid,consumed,baseline,shortfall,served,eligible,fullPeriods,requiredR,requiredQ,feasible,terminalOnly:o.R0>=netCost&&o.Q0>=netGoods,minR,minQ};
 }
 const base={population:[2,2,2,2,2,2],u:2,R0:0,Q0:0,funding:"fixed",goods:"fixed",price:"flat",supp:"none"};
 const recurringRefs={};for(const [name,delta] of Object.entries({balanced:{},growing:{population:[2,3,4,4,3,2]},priceShock:{price:"rise"},reserveBuffer:{population:[2,3,4,4,3,2],R0:40,Q0:20},supplementCompetition:{supp:"skew",R0:16,Q0:8},noFunding:{funding:"zero"},perPersonFunding:{population:[2,3,4,4,3,2],funding:"perPerson",goods:"perPerson"},materialShock:{goods:"zero",R0:40}})){
  recurringRefs[name]=Object.fromEntries(modes.map(m=>[m,recurring({...base,...delta},m)]));
 }
 ok(recurringRefs.balanced.baselineFirst.fullPeriods===6,"balanced resources");
 ok(recurringRefs.growing.baselineFirst.fullPeriods<6,"population burden");
 ok(recurringRefs.priceShock.baselineFirst.requiredR===24,"price shock deficit");
 ok(recurringRefs.reserveBuffer.baselineFirst.fullPeriods===6,"adequate buffer");
 // Explicit F12 terminal-only counterexample: no borrowing, funding precedes payment.
 const demands=[2,2],funding=[0,4];let deficit=0,required=0;
 for(let t=0;t<2;t++){deficit+=demands[t]-funding[t];required=Math.max(required,deficit)}
 ok(deficit===0&&required===2,"F12 terminal not prefix");
 const recurringAggregate=Object.fromEntries(modes.map(m=>[m,Object.fromEntries(["paid","consumed","baseline","shortfall","served","eligible","fullPeriods","feasible","fullHorizon","terminalFalsePositive"].map(k=>[k,0]))]));
 let recurringMatched=0,recurringPaths=0;
 for(const population of [[2,2,2,2,2,2],[2,3,4,4,3,2],[4,3,2,2,3,4]])for(const u of [1,2])for(const R0 of [0,8,40])for(const Q0 of [0,4,20])for(const funding of ["zero","fixed","perPerson"])for(const goods of ["zero","fixed","perPerson"])for(const price of ["flat","rise"])for(const supp of ["none","skew"]){
  const o={population,u,R0,Q0,funding,goods,price,supp};recurringMatched++;
  const a=Object.fromEntries(modes.map(m=>[m,recurring(o,m)]));
  ok(modes.every(m=>a[m].paid===a.baselineFirst.paid&&a[m].consumed===a.baselineFirst.consumed),"matched recurring spending and material use");
  for(const m of modes){const x=a[m],A=recurringAggregate[m];for(const k of ["paid","consumed","baseline","shortfall","served","eligible","fullPeriods"])A[k]+=x[k];A.feasible+=Number(x.feasible);A.fullHorizon+=Number(x.fullPeriods===population.length);A.terminalFalsePositive+=Number(x.terminalOnly&&!x.feasible);recurringPaths++}
 }
 ok(recurringMatched<=10000,"per-policy recurring grid bound");
 return JSON.stringify({matched,staticPaths,recurringMatched,recurringPaths,recurringPeriods:recurringPaths*6,assertions,staticAggregate,recurringAggregate,refs,recurringRefs,prefixFixture:{demands,funding,terminalDeficit:deficit,required}})+"\n";
}
process.stdout.write(runF05());
