// E03 synthetic lifecycle controls. Run: node scripts/e03_grid.js
function runE03(){
 let assertions=0;const ok=(x,m)=>{if(!x)throw Error(m);assertions++};
 const key=(...a)=>JSON.stringify(a);
 // Abstract truth and evidence supplied separately; no personal data.
 const truth=(p,t)=>({h:p.birth<=t&&t<p.exit,age:t-p.birth<3?"young":"adult",a:p.aFrom<=t,b:p.bFrom<=t});
 function snapshot(p,t,delay,version){
  const x=truth(p,t),known=delay<=t;
  return {period:t,version,h:known?(x.h?"true":"false"):"unknown",age:known&&x.h?x.age:"unknown",a:known&&x.h?(x.a?"true":"false"):"unknown",b:known&&x.h?(x.b?"true":"false"):"unknown"};
 }
 const rate=(slot,t)=>slot==="h"?(t<3?2:3):slot==="age"?2:1;
 function ledger(){
  const settled=new Map(),adjustments=new Map();let minted=0,overdue=0;
  function claim(k,slot,t,version,evidence,now,late){
   if(!["h","age","a","b"].includes(slot)||!Number.isInteger(t)||t<0||t>5||now<t||version!==(t<3?1:2)||evidence.period!==t||evidence.version!==version)return "invalid";
   const id=key(k,slot,t);
   if(settled.has(id))return "replay";
   if(now>t&&!late)return "expired";
   const status=slot==="h"?evidence.h:evidence.h==="false"?"false":evidence.h==="unknown"?"unknown":slot==="age"?evidence.age==="unknown"?"unknown":"true":evidence[slot];
   if(status==="unknown")return "defer";
   if(status!=="true")return "ineligible";
   const member=slot==="age"?evidence.age:slot;
   const units=rate(slot,t);settled.set(id,{k,slot,t,member,units});minted+=units;return "accepted";
  }
  // Correction is a separately authorized audit record, not a second grant or clawback.
  function correction(k,slot,t,revision,correctedUnits,authorized){
   const id=key(k,slot,t),rid=key(id,revision),old=settled.get(id);
   if(!authorized||!old||!Number.isInteger(revision)||revision!==1||!Number.isInteger(correctedUnits)||correctedUnits<0)return "invalid";
   if(adjustments.has(rid))return "replay";
   adjustments.set(rid,{id,original:old.units,correctedUnits,delta:correctedUnits-old.units});
   overdue+=correctedUnits-old.units;return "recorded";
  }
  const audit=()=>{ok(minted===[...settled.values()].reduce((a,x)=>a+x.units,0),"mint reconciliation");ok(overdue===[...adjustments.values()].reduce((a,x)=>a+x.delta,0),"adjustment reconciliation")};
  return {claim,correction,settled,adjustments,audit,get minted(){return minted},get overdue(){return overdue},state:()=>JSON.stringify([[...settled],[...adjustments],minted,overdue])};
 }
 function call(L,args,expected){
  const before=L.state(),r=L.claim(...args);if(expected!==undefined)ok(r===expected,"claim "+expected+" got "+r);
  if(r!=="accepted")ok(before===L.state(),"reject/defer no mutation");L.audit();return r;
 }
 const p={birth:1,exit:5,aFrom:2,bFrom:3};
 let L=ledger(),s=snapshot(p,0,0,1);
 call(L,["p","h",0,1,s,0,true],"ineligible");
 s=snapshot(p,1,0,1);call(L,["p","h",1,1,s,1,true],"accepted");
 call(L,["p","h",1,1,s,1,true],"replay");
 s=snapshot(p,5,0,2);call(L,["p","h",5,2,s,5,true],"ineligible");
 s=snapshot(p,3,0,2);call(L,["p","h",3,2,s,3,true],"accepted");
 call(L,["p","h",3,1,s,3,true],"invalid");
 ok(L.minted===5,"historical version rate");
 const f={birthDeathAndVersion:L.minted};
 L=ledger();s=snapshot(p,3,0,2);
 for(const slot of ["h","age","a","b"])call(L,["p",slot,3,2,s,3,true],"accepted");
 const changed={...s,age:"adult"};call(L,["p","age",3,2,changed,3,true],"replay");
 ok(L.minted===7,"overlap and partition");f.overlap=L.minted;
 L=ledger();s=snapshot(p,2,3,1);
 call(L,["p","h",2,1,s,2,true],"defer");
 const lateEvidence={...snapshot(p,2,0,1)};
 call(L,["p","h",2,1,lateEvidence,4,false],"expired");
 call(L,["p","h",2,1,lateEvidence,4,true],"accepted");
 call(L,["p","h",2,1,lateEvidence,4,true],"replay");
 ok(L.minted===2,"late historical rate");f.late=L.minted;
 L=ledger();s={...snapshot(p,2,0,1),a:"unknown"};
 call(L,["p","a",2,1,s,2,true],"defer");call(L,["p","h",2,1,s,2,true],"accepted");f.baselineIsolation=L.minted;
 let before=L.state();ok(L.correction("p","h",2,1,0,false)==="invalid"&&L.state()===before,"unauthorized correction");
 ok(L.correction("p","h",2,1,0,true)==="recorded"&&L.overdue===-2&&L.minted===2,"negative adjustment nonfinancial");
 before=L.state();ok(L.correction("p","h",2,1,3,true)==="replay"&&L.state()===before,"correction replay");
 call(L,["p","h",2,1,s,4,true],"replay");L.audit();f.correction={minted:L.minted,delta:L.overdue};
 let matched=0,paths=0,attempts=0;
 const aggregate={strict:{scheduled:0,minted:0,missingEvents:0,lateRecovered:0,eligibleEvents:0},catchup:{scheduled:0,minted:0,missingEvents:0,lateRecovered:0,eligibleEvents:0}};
 for(const birth of [0,1,2])for(const exit of [3,5,6])for(const aFrom of [0,2,4])for(const bFrom of [0,3,6])for(const delay of [0,2,4,6])for(const supplementDelay of [0,2])for(const reverse of [false,true]){
  const person={birth,exit,aFrom,bFrom};matched++;
  for(const late of [false,true]){
   const L=ledger(),stats={scheduled:0,minted:0,missingEvents:0,lateRecovered:0,eligibleEvents:0},expected=[];
   for(let t=0;t<6;t++){
    const x=truth(person,t);const version=t<3?1:2;const ev=snapshot(person,t,delay,version);
    if(t<supplementDelay){ev.age="unknown";ev.a="unknown";ev.b="unknown"}
    const slots=reverse?["b","a","age","h"]:["h","age","a","b"];
    for(const slot of slots){
     const eligible=x.h&&(slot==="h"||slot==="age"||x[slot]);
     if(eligible){stats.scheduled+=rate(slot,t);stats.eligibleEvents++;expected.push([slot,t])}
     const res=call(L,["p",slot,t,version,ev,t,late]);attempts++;
     if(res==="accepted"){ok(eligible,"no false grants in sound evidence grid");call(L,["p",slot,t,version,ev,t,late],"replay");attempts++}
     // Sound retrospective evidence becomes available at max of relevant cutoffs, if within horizon.
     const now=Math.max(t,delay,slot==="h"?0:supplementDelay);
     if(res==="defer"&&now<6){
      const historical=snapshot(person,t,0,version);
      const recovered=call(L,["p",slot,t,version,historical,now,late]);attempts++;
      if(recovered==="accepted"){ok(eligible&&now>t,"valid catchup");stats.lateRecovered++}
     }
    }
   }
   stats.minted=L.minted;stats.missingEvents=expected.filter(([slot,t])=>!L.settled.has(key("p",slot,t))).length;
   ok(stats.minted<=stats.scheduled,"scheduled cap");ok(L.settled.size+stats.missingEvents===stats.eligibleEvents,"event completeness identity");
   if(late&&delay<6)ok(stats.missingEvents===0,"complete sound catchup within horizon");
   const name=late?"catchup":"strict";for(const k of Object.keys(stats))aggregate[name][k]+=stats[k];paths++;
  }
 }
 return JSON.stringify({matched,paths,attempts,assertions,fixtures:f,aggregate})+"\n";
}
process.stdout.write(runE03());
