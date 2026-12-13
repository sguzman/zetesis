// F03 exact cohort controls. Run: node scripts/f03_grid.js
function runF03(){
 let assertions=0;const ok=(x,m)=>{if(!x)throw Error(m);assertions++};
 const sum=a=>a.reduce((s,x)=>s+x,0);
 // Exact real-value accounting in 1/4 basket units, discount in 1/4096 age-weight units.
 // K in {1,2,4}; horizon <= 12, ages <= 11; all arithmetic remains safe integer.
 const A=4;
 const rate=(t,change)=>change&&t>=4?4:2;
 const price=(t,path)=>path==="rise"?(t<4?1:t<7?2:4):path==="fall"?(t<4?4:t<7?2:1):2;
 const weight=(age,discount)=>discount===1?4096:4096/(2**age);
 function run(o,mode){
  const people=[{id:0,birth:0,delay:o.delayA},{id:1,birth:o.birthB,delay:o.delayB}];
  const ledger=[],pending=[],cohorts=[];
  for(const p of people){
   let scheduled=0,observed=0,postAdoption=0,missing=0,paid=0,late=0,unobserved=0;
   let quotedHistorical=0,quotedPaid=0,discounted=0,historicalDiscounted=0,ageWindowPaid=0,calendarPaid=0;
   const records=[];
   for(let age=0;age<A;age++){
    const t=p.birth+age,g=rate(t,o.change);
    scheduled+=g;
    if(t>=o.horizon){unobserved++;continue}
    observed++;
    if(t<o.adopt){pending.push({person:p.id,t,reason:"preAdoption",amount:g});continue}
    postAdoption++;
    // Eligibility evidence available at enrollment (birth + delay), never from current status substituted for past.
    const due=Math.max(t,p.birth+p.delay);
    if(due>=o.horizon||due>t&&mode==="strict"){
      missing++;pending.push({person:p.id,t,reason:due>=o.horizon?"outsideHorizon":"cutoff",amount:g});continue;
    }
    // This toy reference explicitly assumes authorized historical settlement even after the 4-period observation window.
    // The age window is NOT a death/exit; lifetime status outside the window is not modeled.
    const u=due,realHist=g*4/price(t,o.pricePath),realPay=g*4/price(u,o.pricePath);
    const w=weight(u-p.birth,o.discount),wh=weight(age,o.discount);
    ok(Number.isSafeInteger(realHist)&&Number.isSafeInteger(realPay)&&Number.isSafeInteger(w),"exact scaling");
    paid+=g;late+=Number(u>t);quotedHistorical+=realHist;quotedPaid+=realPay;
    discounted+=realPay*w;historicalDiscounted+=realHist*wh;
    if(u-p.birth<A)ageWindowPaid+=g;
    if(u>=2&&u<6)calendarPaid+=g;
    const event={person:p.id,entitlement:t,payment:u,amount:g,quotedHistoricalQuarter:realHist,quotedPaidQuarter:realPay};
    records.push(event);ledger.push(event);
   }
   const observedScheduled=sum(Array.from({length:A},(_,age)=>p.birth+age).filter(t=>t<o.horizon).map(t=>rate(t,o.change)));
   const adoptedScheduled=sum(Array.from({length:A},(_,age)=>p.birth+age).filter(t=>t<o.horizon&&t>=o.adopt).map(t=>rate(t,o.change)));
   ok(paid<=adoptedScheduled&&adoptedScheduled<=observedScheduled&&observedScheduled<=scheduled,"nested schedules");
   ok(observed+unobserved===A,"censoring identity");
   ok(records.length+missing===postAdoption,"adopted event accounting");
   ok(records.every(e=>e.payment>=e.entitlement&&e.payment<o.horizon&&e.amount===rate(e.entitlement,o.change)),"historical rate and time");
   ok(new Set(records.map(e=>e.entitlement)).size===records.length,"canonical event uniqueness");
   if(o.discount===1)ok(discounted===quotedPaid*4096,"undiscounted scaling");
   if(o.pricePath==="flat")ok(quotedHistorical===quotedPaid,"constant price no repricing");
   if(o.pricePath==="flat"&&o.discount===0.5)ok(discounted<=historicalDiscounted,"delay discount at fixed price");
   cohorts.push({birth:p.birth,scheduled,observedScheduled,adoptedScheduled,observed,unobserved,postAdoption,missing,paid,late,quotedHistorical,quotedPaid,discounted,historicalDiscounted,ageWindowPaid,calendarPaid,fullyObserved:unobserved===0});
  }
  ok(sum(cohorts.map(c=>c.paid))===sum(ledger.map(e=>e.amount)),"ledger cohort reconciliation");
  const population=Array.from({length:o.horizon},(_,t)=>people.filter(p=>p.birth<=t&&t<p.birth+A).length);
  const activeCalendarObligation=sum(population.map((n,t)=>n*rate(t,o.change)));
  ok(activeCalendarObligation===sum(cohorts.map(c=>c.observedScheduled)),"population-time schedule identity");
  return {cohorts,ledger,pending,population,activeCalendarObligation};
 }
 const defaults={birthB:4,delayA:0,delayB:2,adopt:0,horizon:10,change:false,pricePath:"flat",discount:1};
 const refs={};
 for(const [name,delta] of Object.entries({equalAge:{delayB:0},verificationDelay:{},adoption:{birthB:2,adopt:2,delayB:0},risingPrices:{delayB:0,pricePath:"rise"},fallingPrices:{delayB:0,pricePath:"fall"},rateChange:{delayB:0,change:true},discountDelay:{discount:0.5},repricedCatchup:{pricePath:"rise",discount:0.5},censored:{horizon:6,delayB:0},lateBeyondWindow:{delayB:5,horizon:11},unresolved:{delayB:7,horizon:10}})){
  refs[name]={strict:run({...defaults,...delta},"strict"),catchup:run({...defaults,...delta},"catchup")};
 }
 ok(refs.equalAge.strict.cohorts.every(c=>c.paid===8),"equal duration constant rate");
 ok(refs.verificationDelay.strict.cohorts[1].paid===4&&refs.verificationDelay.catchup.cohorts[1].paid===8,"F06 recovered");
 ok(refs.adoption.catchup.cohorts[0].paid===4&&refs.adoption.catchup.cohorts[1].paid===8,"no preadoption promise");
 ok(refs.risingPrices.strict.cohorts[0].quotedPaid>refs.risingPrices.strict.cohorts[1].quotedPaid,"equal nominal unequal real quote");
 ok(refs.rateChange.strict.cohorts[0].paid===8&&refs.rateChange.strict.cohorts[1].paid===16,"rate change cohort");
 ok(refs.censored.catchup.cohorts[1].unobserved===2&&!refs.censored.catchup.cohorts[1].fullyObserved,"censored not missing");
 ok(refs.lateBeyondWindow.catchup.cohorts[1].paid===8&&refs.lateBeyondWindow.catchup.cohorts[1].ageWindowPaid===0,"receipt vs attribution");
 const delayFixture={immediate:{nominal:2,discounted:2},late:{nominal:2,discounted:1}};ok(2*weight(0,0.5)===8192&&2*weight(1,0.5)===4096,"F07");
 // F13 scoring identity for one duplicate and one missing among two eligible events.
 const counts=[2,0],missing=counts.filter(n=>n===0).length,duplicates=sum(counts.map(n=>Math.max(0,n-1)));
 ok(2*sum(counts)===2*(2-missing+duplicates)&&missing===1&&duplicates===1,"F13");
 const fields=["scheduled","observedScheduled","adoptedScheduled","observed","unobserved","postAdoption","missing","paid","late","quotedHistorical","quotedPaid","discounted","historicalDiscounted","ageWindowPaid","calendarPaid"];
 const aggregate=Object.fromEntries(["strict","catchup"].map(m=>[m,Object.fromEntries(fields.map(k=>[k,0]))]));
 let matched=0,paths=0,completePairs=0,equalPaid={strict:0,catchup:0},equalQuoted={strict:0,catchup:0};
 for(const birthB of [1,3,5])for(const delayA of [0,2,5])for(const delayB of [0,2,5])for(const adopt of [0,2,4])for(const horizon of [6,9,12])for(const change of [false,true])for(const pricePath of ["flat","rise","fall"])for(const discount of [1,0.5]){
  const o={birthB,delayA,delayB,adopt,horizon,change,pricePath,discount};
  const a=run(o,"strict"),b=run(o,"catchup");matched++;paths+=2;
  for(let i=0;i<2;i++){
   ok(b.cohorts[i].paid>=a.cohorts[i].paid,"catchup monotone nominal");
   ok(b.cohorts[i].missing<=a.cohorts[i].missing,"catchup weakly fewer missing");
  }
  if(a.cohorts.every(c=>c.fullyObserved)){
   completePairs++;
   for(const [m,x] of [["strict",a],["catchup",b]]){
    if(x.cohorts[0].paid===x.cohorts[1].paid)equalPaid[m]++;
    if(x.cohorts[0].quotedPaid===x.cohorts[1].quotedPaid)equalQuoted[m]++;
   }
  }
  for(const [m,x] of [["strict",a],["catchup",b]])for(const c of x.cohorts)for(const k of fields)aggregate[m][k]+=c[k];
 }
 ok(matched<=10000,"grid size");
 return JSON.stringify({matched,paths,referencePaths:Object.keys(refs).length*2,completePairs,equalPaid,equalQuoted,assertions,aggregate,refs,delayFixture,attributionFixture:{counts,missing,duplicates},units:{quoted:"quarter basket",discounted:"1/16384 basket"}})+"\n";
}
process.stdout.write(runF03());
