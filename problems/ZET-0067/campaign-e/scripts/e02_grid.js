// E02 bounded synthetic trust controls. Run: node scripts/e02_grid.js
function runE02(){
 let assertions=0;
 const ok=(x,m)=>{if(!x)throw Error(m);assertions++};
 const id=(...x)=>JSON.stringify(x);
 function ledger(mode,rate){
  const settled=new Set(),events=[],balances=new Map();
  let minted=0;
  function claim(record,req){
   // No hidden truth or physical-person identifier in this interface.
   if(!record||!record.authentic||!record.trusted||req.account!==record.account||req.credential!==record.credential)return "invalid";
   if(req.version!==1||!["h","s"].includes(req.slot)||![0,1].includes(req.period))return "invalid";
   if(!record.available||(mode==="quarantine"&&record.flag))return "defer";
   const status=record[req.slot];
   if(status==="unknown")return "defer";
   if(status==="false")return "ineligible";
   if(status!=="true")throw Error("status");
   const key=mode==="local"?id(record.issuer,record.local):record.canonical;
   if(key===null)return "defer";
   const event=id(req.slot,key,req.period);
   if(settled.has(event))return "replay";
   settled.add(event);events.push({event,slot:req.slot,period:req.period,account:req.account,amount:rate});
   balances.set(req.account,(balances.get(req.account)||0)+rate);minted+=rate;
   return "accepted";
  }
  const snapshot=()=>JSON.stringify({settled:[...settled],events,balances:[...balances],minted});
  return {claim,snapshot,events,settled,balances,get minted(){return minted}};
 }
 const rec=(i,o={})=>({issuer:"I0",local:"l"+i,canonical:"k"+i,credential:"c"+i,account:"a"+i,authentic:true,trusted:true,available:true,flag:false,h:"true",s:"unknown",...o});
 const req=(r,o={})=>({credential:r.credential,account:r.account,slot:"h",period:0,version:1,...o});
 function attempt(L,r,request,expected){
  const before=L.snapshot(),res=L.claim(r,request);if(expected!==undefined)ok(res===expected,"expected "+expected+" got "+res);
  if(res!=="accepted")ok(L.snapshot()===before,"rejected/deferred claim unchanged");
  ok(L.events.length===L.settled.size,"key safety");
  ok([...L.balances.values()].reduce((a,x)=>a+x,0)===L.minted,"balance accounting");
  return res;
 }
 function score(events,truth,rate){
  const counts=Array(truth.length).fill(0);let unknown=0;
  for(const p of events){if(p===null)unknown++;else counts[p]++}
  let eligible=0,served=0,exactlyOnce=0,missing=0,duplicates=0,falseAccepted=0;
  for(let p=0;p<truth.length;p++){const n=counts[p];if(truth[p]){eligible++;if(n===0)missing++;else served++;if(n===1)exactlyOnce++;duplicates+=Math.max(0,n-1)}else falseAccepted+=n}
  const issued=events.length*rate;
  ok(issued===rate*(eligible-missing+duplicates+falseAccepted+unknown),"truth accounting");
  return {eligible,served,exactlyOnce,missing,duplicates,falseAccepted,unknown,issued,target:eligible*rate,coverage:eligible?served/eligible:null};
 }
 const fixtures={};
 let L=ledger("resolved",2),a=rec(0);
 attempt(L,a,req(a),"accepted");attempt(L,a,req(a),"replay");fixtures.F01=L.events.length;
 let renewed=rec(0,{credential:"new",account:"new-wallet"});
 attempt(L,renewed,req(renewed),"replay");attempt(L,renewed,req(renewed,{version:2}),"invalid");attempt(L,renewed,req(renewed,{period:1}),"accepted");fixtures.F02=L.events.length;
 L=ledger("resolved",2);let b=rec(1);
 attempt(L,a,req(a),"accepted");attempt(L,b,req(b),"accepted");fixtures.F03=score([0,0],[true],2);ok(fixtures.F03.duplicates===1,"duplicate enrollment");
 L=ledger("resolved",2);b=rec(1,{canonical:a.canonical});
 attempt(L,a,req(a),"accepted");attempt(L,b,req(b),"replay");fixtures.F04=score([0],[true,true],2);ok(fixtures.F04.missing===1,"wrong merge");
 fixtures.F05=score([0,0],[true,true],2);ok(fixtures.F05.issued===fixtures.F05.target&&fixtures.F05.missing===1&&fixtures.F05.duplicates===1,"cancelling errors");
 L=ledger("resolved",2);attempt(L,a,req(a),"accepted");fixtures.F06=score([0],[false],2);ok(fixtures.F06.falseAccepted===1,"authentic false predicate");
 L=ledger("resolved",2);attempt(L,a,req(a,{slot:"s"}),"defer");attempt(L,a,req(a),"accepted");fixtures.F07=L.minted;
 b=rec(1,{issuer:"I1",canonical:a.canonical});
 let local=ledger("local",2),resolved=ledger("resolved",2);
 for(const r of [a,b]){attempt(local,r,req(r),"accepted");attempt(resolved,r,req(r),r===a?"accepted":"replay")}
 fixtures.F08={local:local.events.length,resolved:resolved.events.length};
 L=ledger("resolved",2);a=rec(0,{available:false});attempt(L,a,req(a),"defer");fixtures.F10=score([],[true],2);
 L=ledger("resolved",2);a=rec(0,{account:"delegate"});b=rec(1,{account:"delegate"});attempt(L,a,req(a),"accepted");attempt(L,b,req(b),"accepted");fixtures.F12={events:L.events.length,delegateBalance:L.balances.get("delegate")};ok(fixtures.F12.delegateBalance===4,"delegated wallet");
 L=ledger("resolved",2);a=rec(0);attempt(L,a,req(a,{account:"unbound"}),"invalid");b=rec(0,{authentic:false});attempt(L,b,req(b),"invalid");b=rec(0,{trusted:false});attempt(L,b,req(b),"invalid");b=rec(0,{h:"false"});attempt(L,b,req(b),"ineligible");attempt(L,null,req(a),"invalid");attempt(L,rec(0,{canonical:null}),req(a),"defer");
 L=ledger("resolved",0);attempt(L,a,req(a),"accepted");attempt(L,a,req(a),"replay");ok(L.minted===0&&L.events.length===1,"zero-rate replay");
 fixtures.zeroRate=score([0,0],[true,true],0);ok(fixtures.zeroRate.duplicates===1&&fixtures.zeroRate.missing===1,"zero-rate event errors");
 fixtures.unknown=score([0,null],[true],2);ok(fixtures.unknown.unknown===1,"unknown attribution");
 fixtures.empty=score([],[],2);ok(fixtures.empty.coverage===null,"zero denominator");
 let matched=0,paths=0,attempts=0;
 const metrics=["eligible","served","exactlyOnce","missing","duplicates","falseAccepted","unknown","issued","target","deferred","replay","invalid","ineligible"];
 const aggregate=Object.fromEntries(["local","resolved","quarantine"].map(k=>[k,Object.fromEntries(metrics.map(m=>[m,0]))]));
 const reference={};
 function run(mode,o){
  const truth=[true,true,true,false],L=ledger(mode,o.rate),rows=[];
  // Ground-truth p exists only outside ledger: canonical and local records are synthetic supplied inputs.
  rows.push({p:0,r:rec(0,{flag:o.flags===2})});
  if(!o.missing)rows.push({p:1,r:rec(1,{flag:o.flags===2})});
  rows.push({p:2,r:rec(2,{issuer:"I1",canonical:o.merge?"k0":"k2",available:!o.outage,flag:o.flags===2&&o.merge})});
  rows.push({p:3,r:rec(3,{h:o.falsePositive?"true":"false"})});
  if(o.duplicate)rows.push({p:0,r:rec(4,{issuer:"I1",canonical:o.split?"k4":"k0",available:!o.outage,flag:o.flags>0})});
  if(o.reverse)rows.reverse();
  const attributed=[],status={deferred:0,replay:0,invalid:0,ineligible:0};
  for(const {p,r} of rows){
   const result=attempt(L,r,req(r));attempts++;
   if(result==="accepted")attributed.push(p);else status[result==="defer"?"deferred":result]++;
   const rotated={...r,credential:r.credential+"r",account:r.account+"r"};
   const again=attempt(L,rotated,req(rotated));attempts++;
   if(again==="accepted")throw Error("rotation admitted duplicate");
   status[again==="defer"?"deferred":again]++;
  }
  const m=score(attributed,truth,o.rate);ok(m.issued===L.minted,"score ledger reconciliation");
  return {...m,...status};
 }
 for(const duplicate of [false,true])for(const split of [false,true])for(const merge of [false,true])for(const missing of [false,true])for(const falsePositive of [false,true])for(const outage of [false,true])for(const flags of [0,1,2])for(const reverse of [false,true])for(const rate of [0,2]){
  const o={duplicate,split,merge,missing,falsePositive,outage,flags,reverse,rate};
  for(const mode of Object.keys(aggregate)){const m=run(mode,o);for(const k of metrics)aggregate[mode][k]+=m[k];paths++}
  matched++;
 }
 const defaults={duplicate:false,split:false,merge:false,missing:false,falsePositive:false,outage:false,flags:0,reverse:false,rate:2};
 for(const [name,delta] of Object.entries({healthy:{},duplicate:{duplicate:true},unresolvedSplit:{duplicate:true,split:true,flags:1},wrongMerge:{merge:true},balancedError:{duplicate:true,split:true,missing:true},issuerFault:{falsePositive:true},outage:{outage:true},falseQuarantine:{flags:2},combined:{duplicate:true,split:true,merge:true,flags:1}})){
  reference[name]=Object.fromEntries(Object.keys(aggregate).map(mode=>[mode,run(mode,{...defaults,...delta})]));
 }
 ok(reference.healthy.resolved.exactlyOnce===3,"healthy coverage");
 ok(reference.duplicate.local.duplicates===1&&reference.duplicate.resolved.duplicates===0,"cross issuer dedup");
 ok(reference.unresolvedSplit.resolved.duplicates===1&&reference.unresolvedSplit.quarantine.duplicates===0,"flagged split quarantine");
 ok(reference.wrongMerge.resolved.missing===1,"false merge");
 ok(reference.falseQuarantine.quarantine.missing===2,"false quarantine exclusion");
 ok(reference.balancedError.resolved.issued===reference.balancedError.resolved.target&&reference.balancedError.resolved.duplicates===1&&reference.balancedError.resolved.missing===1,"balanced errors");
 return JSON.stringify({matched,paths,referencePaths:Object.keys(reference).length*3,attempts,assertions,aggregate,fixtures,reference})+"\n";
}
process.stdout.write(runE02());
