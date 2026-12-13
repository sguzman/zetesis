// E05 synthetic authority and redress controls, not an identity system. Run: node scripts/e05_grid.js
function runE05(){
 let assertions=0;
 const ok=(v,m)=>{if(!v)throw Error(m);assertions++};
 const key=(...a)=>JSON.stringify(a);
 function decide(votes,q){
  const yes=votes.filter(v=>v==="yes").length,no=votes.filter(v=>v==="no").length;
  if(yes>=q&&no>=q)return "unknown";
  if(yes>=q)return "eligible";
  if(no>=q)return "ineligible";
  return "unknown";
 }
 function ledger(){
  const spent=new Set(),events=[],bindings=new Map();let minted=0;
  function bind(k,credential){bindings.set(k,credential)}
  function claim(k,t,credential,status,decision){
   if(bindings.get(k)!==credential||status==="revoked")return "invalid";
   if(status!=="fresh"||decision==="unknown")return "defer";
   if(decision!=="eligible")return "ineligible";
   const id=key("h",k,t);
   if(spent.has(id))return "replay";
   spent.add(id);events.push({id,k,t,amount:2});minted+=2;return "accepted";
  }
  const audit=()=>{ok(spent.size===events.length,"unique event keys");ok(minted===2*events.length,"money accounting")};
  return {bind,claim,spent,events,audit,get minted(){return minted},state:()=>JSON.stringify([[...spent],events,[...bindings],minted])};
 }
 function attempt(L,args,expected){
  const old=L.state(),r=L.claim(...args);
  if(expected!==undefined)ok(r===expected,"expected "+expected+" got "+r);
  if(r!=="accepted")ok(L.state()===old,"rejected or deferred unchanged");
  L.audit();return r;
 }
 let L=ledger();L.bind("p","old");
 attempt(L,["p",0,"old","fresh","eligible"],"accepted");
 L.bind("p","new");
 attempt(L,["p",0,"old","revoked","eligible"],"invalid");
 attempt(L,["p",0,"new","fresh","eligible"],"replay");
 attempt(L,["p",1,"new","unknown","eligible"],"defer");
 attempt(L,["p",1,"new","fresh","eligible"],"accepted");
 ok(L.minted===4,"credential revocation not person revocation");
 const fixtures={rotationMint:L.minted};
 L=ledger();L.bind("p","old");
 attempt(L,["p",0,"old","fresh","eligible"],"accepted");
 // Explicit erroneous enrollment split supplied as a fault, not a recovery algorithm.
 L.bind("p-other","new");
 attempt(L,["p-other",0,"new","fresh","eligible"],"accepted");
 fixtures.splitRecoveryEvents=L.events.length;
 ok(decide(["yes","no","unknown"],1)==="unknown","conflict defers");
 ok(decide(["yes","yes","unknown"],2)==="eligible","two affirmative");
 ok(decide(["yes","yes","unknown"],3)==="unknown","unanimity unavailable");
 ok(decide(["yes","yes","no"],2)==="eligible","majority model can be wrong");
 // All 27 possible vote triples at each threshold. Truth is not an input to the decision.
 let voteCases=0;
 for(const a of ["yes","no","unknown"])for(const b of ["yes","no","unknown"])for(const c of ["yes","no","unknown"])for(const q of [1,2,3]){
  const v=[a,b,c],r=decide(v,q),swapped=decide(v.map(x=>x==="yes"?"no":x==="no"?"yes":x),q);
  ok(r===decide([...v].reverse(),q),"order invariant votes");
  ok(swapped===(r==="eligible"?"ineligible":r==="ineligible"?"eligible":"unknown"),"symmetric decision");
  if(r==="eligible")ok(v.filter(x=>x==="yes").length>=q,"affirmative threshold");
  if(r==="ineligible")ok(v.filter(x=>x==="no").length>=q,"negative threshold");
  voteCases++;
 }
 const truth=(p,t)=>p!==3&&(p!==2||t<2);
 function simulate(o,q,appeal){
  const L=ledger(),attributed=[],unresolved=[],reviews=[],discrepancies=[];
  for(let p=0;p<4;p++)L.bind("k"+p,"c"+p);
  let attempts=0,initialDeferred=0,initialDenied=0,initialInvalid=0,recovered=0,reviewUnavailable=0;
  const handle=(p,t)=>p===1&&t>=1&&o.recovery==="split"?"other1":"k"+p;
  const credential=(p,t)=>p===1&&t>=1?"replacement":"c"+p;
  const status=(p,t)=>p===0&&t===1&&o.stale?"unknown":p===1&&t>=1&&o.recovery==="unavailable"?"unknown":"fresh";
  function votes(p,t){
   const actual=truth(p,t);
   return Array.from({length:3},(_,i)=>{
    const unavailable=o.outage>0&&(o.overlap?i<o.outage:i>=3-o.outage);
    if(unavailable)return "unknown";
    if(i<o.faults)return actual?"no":"yes";
    if(o.conflict&&p===0&&t===1&&i===2)return "no";
    return actual?"yes":"no";
   });
  }
  function submit(p,t,k,c,st,de,expected){
   const r=attempt(L,[k,t,c,st,de],expected);attempts++;
   if(r==="accepted")attributed.push({p,t});
   return r;
  }
  for(let t=0;t<4;t++){
   if(t===1){
    if(o.recovery==="safe")L.bind("k1","replacement");
    if(o.recovery==="split")L.bind("other1","replacement");
    // unavailable leaves binding unchanged; credential is not authenticated.
   }
   for(let p=0;p<4;p++){
    const k=handle(p,t),c=credential(p,t),st=status(p,t),decision=decide(votes(p,t),q);
    const result=submit(p,t,k,c,st,decision);
    if(result!=="accepted"){
     if(result==="defer")initialDeferred++;
     else if(result==="ineligible")initialDenied++;
     else if(result==="invalid")initialInvalid++;
     unresolved.push({p,t});
    }
    // Probe canonical replay with same authenticated evidence. For a deferred claim,
    // repeating unchanged evidence cannot create a grant.
    submit(p,t,k,c,st,decision,result==="accepted"?"replay":result);
   }
  }
  // Review is independent, explicitly assumed sound retrospective evidence; no actual oracle.
  // Review may repair status/binding but never discards existing spent state.
  if(appeal){
   for(const {p,t} of unresolved){
    reviews.push({p,caseHandle:o.reviewLink==="stable"?"case"+p:key("case",p,t)});
    if(!o.reviewAvailable){reviewUnavailable++;continue}
    // Assumed authorized recovery to original canonical handle where resolution remains sound.
    // In the injected split fault, review has the same erroneous resolution, not a hidden-truth oracle.
    const k=handle(p,t);
    const c="review-"+k;
    L.bind(k,c);
    const suppliedHistoricalEvidence=truth(p,t)?"eligible":"ineligible";
    if(submit(p,t,k,c,"fresh",suppliedHistoricalEvidence)==="accepted")recovered++;
   }
  }
  // Separate split history witness: late retry of an already-paid period using wrong new handle.
  // This is a modeled registry fault and its consequence, not a technique for real systems.
  if(o.recovery==="split"){
   const p=1,t=0,k="other1",c=L.state(); // do not read truth from ledger
   L.bind(k,"replacement");
   submit(p,t,k,"replacement","fresh",decide(votes(p,t),q));
  }
  // Hidden-truth evaluation only after outcomes.
  const counts=new Map();
  for(const {p,t} of attributed){const id=key(p,t);counts.set(id,(counts.get(id)||0)+1)}
  let eligible=0,missing=0,duplicates=0,falseAccepted=0,served=0,exactlyOnce=0;
  for(let p=0;p<4;p++)for(let t=0;t<4;t++){
   const n=counts.get(key(p,t))||0;
   if(truth(p,t)){eligible++;if(n===0)missing++;else served++;if(n===1)exactlyOnce++;duplicates+=Math.max(0,n-1)}else falseAccepted+=n;
  }
  ok(L.minted===2*(eligible-missing+duplicates+falseAccepted),"truth score accounting");
  ok(served+missing===eligible&&exactlyOnce<=served,"coverage accounting");
  let linkedReviewPairs=0;
  for(let i=0;i<reviews.length;i++)for(let j=i+1;j<reviews.length;j++)if(reviews[i].caseHandle===reviews[j].caseHandle)linkedReviewPairs++;
  ok(o.reviewLink!=="scoped"||linkedReviewPairs===0,"scoped review case equality");
  ok(!appeal||recovered<=reviews.length,"review recovery bound");
  return {eligible,served,exactlyOnce,missing,duplicates,falseAccepted,minted:L.minted,initialDeferred,initialDenied,initialInvalid,recovered,reviews:reviews.length,reviewUnavailable,linkedReviewPairs,attempts};
 }
 const modes=[1,2,3].flatMap(q=>[false,true].map(appeal=>({q,appeal,name:"q"+q+(appeal?"Review":"")})));
 const defaults={faults:0,outage:0,overlap:false,conflict:false,stale:false,recovery:"safe",reviewAvailable:true,reviewLink:"scoped"};
 const references={};
 for(const [n,delta] of Object.entries({healthy:{},oneFault:{faults:1},twoFaults:{faults:2},allFaults:{faults:3},oneOutage:{outage:1},allOutage:{outage:3},conflict:{conflict:true},stale:{stale:true},lostCredential:{recovery:"unavailable"},splitRecovery:{recovery:"split"},unavailableReview:{outage:3,reviewAvailable:false},linkedReview:{outage:3,reviewLink:"stable"}})){
  references[n]=Object.fromEntries(modes.map(m=>[m.name,simulate({...defaults,...delta},m.q,m.appeal)]));
 }
 ok(references.healthy.q2.missing===0&&references.healthy.q2.falseAccepted===0,"healthy majority");
 ok(references.twoFaults.q2.falseAccepted>0,"correlated false votes");
 ok(references.oneOutage.q3.missing>0&&references.oneOutage.q3Review.missing===0,"available independent redress");
 ok(references.lostCredential.q2.missing===3&&references.lostCredential.q2Review.missing===0,"recover legitimate withheld grants");
 ok(references.splitRecovery.q2.duplicates===1,"split continuity fault");
 ok(references.unavailableReview.q2Review.recovered===0,"no assumed appeal availability");
 ok(references.linkedReview.q2Review.linkedReviewPairs>0,"review linkage exposure");
 let matched=0,paths=0,attempts=0;
 const fields=Object.keys(references.healthy.q1);
 const aggregate=Object.fromEntries(modes.map(m=>[m.name,Object.fromEntries(fields.map(k=>[k,0]))]));
 for(const faults of [0,1,2,3])for(const outage of [0,1,2,3])for(const overlap of [false,true])for(const conflict of [false,true])for(const stale of [false,true])for(const recovery of ["safe","unavailable","split"])for(const reviewAvailable of [false,true])for(const reviewLink of ["scoped","stable"]){
  const o={faults,outage,overlap,conflict,stale,recovery,reviewAvailable,reviewLink};matched++;
  for(const q of [1,2,3]){
   const plain=simulate(o,q,false),redress=simulate(o,q,true);
   ok(redress.missing<=plain.missing,"sound review cannot remove already served entitlement in model");
   // A recovery split may itself introduce an extra accepted key; review not general fraud cure.
   for(const [name,x] of [["q"+q,plain],["q"+q+"Review",redress]]){
    for(const k of fields)aggregate[name][k]+=x[k];
    attempts+=x.attempts;paths++;
   }
  }
 }
 return JSON.stringify({matched,paths,voteCases,referencePaths:Object.keys(references).length*modes.length,attempts,assertions,fixtures,references,aggregate})+"\n";
}
process.stdout.write(runE05());
