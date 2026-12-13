// G04 finite research runner; G03-derived ledger adapter, no live interface.
// G03 finite synthetic transition controls; no live interface.
function createG04Ledger(mode,opening,policy,merchantSeed){
 const sum=a=>a.reduce((s,x)=>s+x,0);
 let S={mode,H:[0,0,0,0],Z:[0,0,0,merchantSeed],reserve:opening,minted:0,burned:0,inflow:0,spent:[],records:[],corrections:[]};
 // indices 0,1,2 subjects, 3 merchant/producer; reserve is separate treasury or backing vault.
 const key=c=>JSON.stringify([c.slot,c.subject,c.period]);
 const rate=c=>c.slot==="h"?(c.period>=policy.changeAt?policy.newRate:policy.rate):policy.supplement;
 const view=()=>JSON.stringify(S);
 function audit(){
  const a=[...S.H,...S.Z,S.reserve,S.minted,S.burned,S.inflow];
  if(!a.every(x=>Number.isSafeInteger(x)&&x>=0))throw Error("integer stock");
  if(sum(S.H)+S.burned!==S.minted)throw Error("H stock");
  if(sum(S.Z)+S.reserve!==opening+merchantSeed+S.inflow)throw Error("Z stock");
  if(mode==="backed"&&S.reserve<sum(S.H))throw Error("backing");
  if(S.spent.length!==new Set(S.spent).size||S.records.length!==S.spent.length)throw Error("key history");
  if(S.records.some((r,i)=>r.key!==S.spent[i]))throw Error("record history");
  return true;
 }
 function deposit(n){if(!Number.isSafeInteger(n)||n<0)return false;S.reserve+=n;S.inflow+=n;audit();return true}
 function claim(c,now){
  if(!Number.isInteger(c.period)||c.period<0||c.period>now||!["h","a","b","family"].includes(c.slot)||!Number.isInteger(c.account)||c.account<0||c.account>=3||typeof c.subject!=="string"||!c.bound||!c.auth||c.status==="revoked")return "invalid";
  if(S.spent.includes(key(c)))return "replay";
  if(c.status!=="fresh"||c.verdict==="unknown")return "evidence";
  if(c.verdict!=="yes")return "denied";
  if(c.period<policy.adopt||(!policy.catchup&&c.period<now))return "expired";
  let amount=rate(c),awards=null;
  if(c.slot==="family"){
   if(!Array.isArray(c.members)||c.members.length!==2||c.members.some(x=>!["yes","no","unknown"].includes(x)))return "invalid";
   if(c.members.includes("unknown"))return "evidence";
   const yes=c.members.map((x,i)=>x==="yes"?i:-1).filter(i=>i>=0);
   if(policy.family==="partition"&&yes.length>1)return "conflict";
   amount=policy.budget;awards=[0,0,0];
   if(!yes.length){if(!policy.fallback)return "denied";awards[2]=amount}
   else if(policy.family==="partition")awards[yes[0]]=amount;
   else{
    const W=sum(yes.map(i=>i+1));
    for(const i of yes)awards[i]=Math.floor(amount*(i+1)/W);
    let left=amount-sum(awards);
    for(const i of [...yes].sort((a,b)=>(amount*(b+1)%W)-(amount*(a+1)%W)||a-b)){if(left){awards[i]++;left--}}
    if(left||sum(awards)!==amount)throw Error("family budget");
   }
  }
  if((c.slot==="a"||c.slot==="b")&&policy.family!=="independent"||c.slot==="family"&&policy.family==="independent")return "invalid";
  if(mode==="funded"&&S.reserve<amount||mode==="backed"&&S.reserve-sum(S.H)<amount)return "resource";
  if(mode==="funded"){S.reserve-=amount;S.Z[c.account]+=amount}else{S.H[c.account]+=amount;S.minted+=amount}
  S.spent.push(key(c));S.records.push({key:key(c),slot:c.slot,subject:c.subject,period:c.period,paidAt:now,account:c.account,amount,awards});audit();return "paid";
 }
 function transfer(currency,a,b,n){
  if(!["H","Z"].includes(currency)||![a,b].every(i=>Number.isInteger(i)&&i>=0&&i<4)||!Number.isSafeInteger(n)||n<0||S[currency][a]<n)return false;
  S[currency][a]-=n;S[currency][b]+=n;audit();return true;
 }
 function redeem(a,n){
  if(mode!=="backed"||!Number.isInteger(a)||a<0||a>=4||!Number.isSafeInteger(n)||n<0||S.H[a]<n||S.reserve<n)return false;
  S.H[a]-=n;S.burned+=n;S.reserve-=n;S.Z[a]+=n;audit();return true;
 }
 function correction(k,delta,authorized){
  if(!authorized||!S.spent.includes(k)||!Number.isSafeInteger(delta)||S.corrections.some(c=>c.key===k))return false;
  S.corrections.push({key:k,delta});audit();return true;
 }
 return {state:()=>JSON.parse(view()),view,audit,claim,deposit,transfer,redeem,correction};
}

function runG04(createLedger){
 let assertions=0,attempts=0;const ok=(x,m)=>{if(!x)throw Error(m);assertions++},sum=x=>x.reduce((a,b)=>a+b,0);
 const modes=["issue","funded","backed"],T=6,policy={rate:2,newRate:2,changeAt:99,supplement:1,budget:3,family:"independent",fallback:false,catchup:true,adopt:0};
 function sim(o,mode){
  const L=createLedger(mode,o.R,{...policy,catchup:o.catchup},4);
  const active=(p,t)=>p===0||p===1&&(!o.turnover||t<4)||p===2&&o.turnover&&t>=2;
  const truth=(slot,p,t)=>active(p,t)&&(slot==="h"||p!==1);
  const subject=p=>"p"+p;
  const attr=k=>k==="p0-split"?0:Number(k.slice(1));
  const slots=["h","a"],allClaims=[],history=[],consumed=[0,0,0],exposure=[0,0,0],grantQuoteQuarter=[0,0,0];
  const results={paid:0,replay:0,resource:0,evidence:0,invalid:0,denied:0,expired:0,conflict:0};
  let raw=0,goods=0,rawIn=0,produced=0,eaten=0,wages=0,spentH=0,spentZ=0,late=0,full=0,shortfall=0,eligiblePeriods=0;
  function addClaim(p,t,slot,split=false){
   const k=split?"p0-split":subject(p);
   allClaims.push({p,slot,subject:k,period:t,done:false,split});
  }
  for(let t=0;t<T;t++){
   ok(L.deposit(o.funding),"external funding");
   raw+=o.raw;rawIn+=o.raw;
   const people=[0,1,2].filter(p=>active(p,t)),order=t%2===0?people:[...people].reverse(),K=o.price==="rise"&&t>=3?4:2,accept=o.accept==="always"||o.accept==="recover"&&t>=3;
   for(const p of people){exposure[p]++;eligiblePeriods++;for(const slot of slots)if(truth(slot,p,t))addClaim(p,t,slot)}
   // Faults are synthetic supplied evidence only; truth used to construct inputs and score outcomes, not ledger.
   if(o.fault==="split"&&t===1)addClaim(0,t,"h",true);
   if(o.fault==="false"&&!active(2,t))addClaim(2,t,"h");
   const pending=allClaims.filter(c=>!c.done&&(c.period===t||o.catchup)).sort((a,b)=>(a.slot==="h"?0:1)-(b.slot==="h"?0:1)||Number(b.period===t)-Number(a.period===t)||a.period-b.period||a.p-b.p||Number(a.split)-Number(b.split));
   const beforeRecords=L.state().records.length;
   for(const c of pending){
    const delay=o.delay&&c.p===1&&c.period<2&&t<2;
    // For false claims, stipulated incorrect positive evidence persists. No oracle in engine.
    const verdict=delay?"unknown":"yes";
    const claim={subject:c.subject,account:c.p,period:c.period,slot:c.slot,bound:true,auth:true,status:"fresh",verdict};
    const before=L.view(),r=L.claim(claim,t);attempts++;results[r]++;
    if(r!=="paid")ok(L.view()===before,"nonpaid financial/history immutability");
    if(r==="paid"||r==="replay"||r==="denied"||r==="expired"||r==="invalid")c.done=true;
    if(r==="paid"){late+=+(c.period<t);grantQuoteQuarter[c.p]+=4*(c.slot==="h"?2:1)/K}
   }
   // Wage one Z per feasible basket, one raw unit and one active person's one labor unit.
   let periodMade=0,periodWage=0;
   for(const p of order){
    if(periodMade>=3||raw<1||L.state().Z[3]<1)break;
    ok(L.transfer("Z",3,p,1),"wage transfer");
    raw--;goods++;produced++;wages++;periodMade++;periodWage++;
   }
   // B redeems all active household H, not inactive holdings; backing remains for outstanding H.
   if(mode==="backed")for(const p of order){const h=L.state().H[p];ok(L.redeem(p,h),"active holder redemption")}
   const periodConsumed=[0,0,0];
   for(const p of order){
    let demand=2;
    for(const tender of ["Z","H"]){
     if(tender==="H"&&(mode!=="issue"||!accept))continue;
     const qty=Math.min(demand,goods,Math.floor(L.state()[tender][p]/K));
     ok(L.transfer(tender,p,3,qty*K),"retail debit credit");
     goods-=qty;demand-=qty;periodConsumed[p]+=qty;consumed[p]+=qty;eaten+=qty;
     if(tender==="H")spentH+=qty*K;else spentZ+=qty*K;
    }
    full+=+(periodConsumed[p]>=1);shortfall+=Math.max(0,1-periodConsumed[p]);
   }
   const state=L.state(),outstanding=sum(state.H);
   ok(raw+produced===rawIn&&goods+eaten===produced,"material balance");
   ok(periodMade===periodWage&&periodMade<=people.length,"labor and wages");
   ok(L.audit(),"monetary audit");
   ok(state.Z.reduce((a,b)=>a+b,0)+state.reserve===o.R+4+state.inflow,"Z boundary");
   ok(mode!=="backed"||state.reserve>=outstanding,"all-holder backing");
   ok(state.records.slice(beforeRecords).every(r=>r.paidAt===t&&r.period<=t),"historical receipt times");
   history.push({t,N:people.length,price:K,accept,raw,goods,produced:periodMade,wages:periodWage,consumed:periodConsumed,reserve:state.reserve,outstanding,merchantZ:state.Z[3],merchantH:state.H[3]});
  }
  const s=L.state(),score={};
  for(const slot of slots){
   let N=0,missing=0,duplicates=0,falseAccepted=0,exactlyOnce=0,accepted=0;
   for(let t=0;t<T;t++)for(let p=0;p<3;p++){
    const n=s.records.filter(r=>r.slot===slot&&r.period===t&&attr(r.subject)===p).length;
    accepted+=n;
    if(truth(slot,p,t)){N++;missing+=+(n===0);exactlyOnce+=+(n===1);duplicates+=Math.max(0,n-1)}else falseAccepted+=n;
   }
   ok(accepted===N-missing+duplicates+falseAccepted,"truth event accounting");
   score[slot]={N,missing,duplicates,falseAccepted,exactlyOnce,accepted};
  }
  ok(full+shortfall===eligiblePeriods,"target one accounting");
  ok(sum(consumed)===eaten&&sum(exposure)===eligiblePeriods,"cohort sums");
  ok(s.records.length===results.paid,"paid records");
  ok(s.records.reduce((a,r)=>a+r.amount,0)===2*score.h.accepted+score.a.accepted,"nominal grant accounting");
  return {score,results,history,consumed,exposure,grantQuoteQuarter,produced,eaten,wages,spentH,spentZ,late,full,shortfall,eligiblePeriods,closing:s,free:mode==="backed"?s.reserve-sum(s.H):s.reserve};
 }
 const defaults={R:12,funding:4,raw:3,turnover:false,delay:false,fault:"none",catchup:true,accept:"always",price:"flat"};
 const refs={};
 for(const [name,delta] of Object.entries({healthy:{},zeroFunding:{R:0,funding:0},cold:{accept:"never"},recovery:{accept:"recover"},scarce:{raw:1},priceShock:{price:"rise"},delayStrict:{delay:true,catchup:false},delayCatchup:{delay:true},split:{fault:"split"},falseGrant:{fault:"false"},turnover:{turnover:true},combined:{R:0,funding:2,raw:1,turnover:true,delay:true,fault:"split",accept:"recover",price:"rise"}})){
  refs[name]=Object.fromEntries(modes.map(m=>[m,sim({...defaults,...delta},m)]));
 }
 ok(refs.zeroFunding.issue.score.h.missing===0&&refs.zeroFunding.funded.score.h.missing===12,"nominal no funding contrast");
 ok(refs.delayStrict.issue.score.h.missing===2&&refs.delayCatchup.issue.score.h.missing===0,"historical evidence recovery");
 ok(refs.split.issue.score.h.duplicates===1&&refs.falseGrant.issue.score.h.falseAccepted===6,"identity scoring");
 ok(refs.turnover.issue.score.h.N===14,"cohort population");
 ok(refs.cold.issue.spentH===0,"cold direct H");
 // Grid totals exclude reference paths; attempt count separate.
 const refAttempts=attempts;let matched=0,paths=0;const aggregate=Object.fromEntries(modes.map(m=>[m,Object.fromEntries(["N","missing","duplicates","falseAccepted","exactlyOnce","suppMissing","paid","late","resource","evidence","eaten","produced","wages","full","shortfall","eligiblePeriods","spentH","spentZ","reserve","free","outstanding","quotedQuarter"].map(k=>[k,0]))]));
 const outcomes=[];
 for(const R of [0,12])for(const funding of [0,4])for(const raw of [1,3])for(const turnover of [false,true])for(const delay of [false,true])for(const fault of ["none","split","false"])for(const catchup of [false,true])for(const accept of ["always","never","recover"])for(const price of ["flat","rise"]){
  const o={R,funding,raw,turnover,delay,fault,catchup,accept,price};matched++;
  const row={o};
  for(const m of modes){
   const x=sim(o,m),A=aggregate[m];
   const z={N:x.score.h.N,missing:x.score.h.missing,duplicates:x.score.h.duplicates,falseAccepted:x.score.h.falseAccepted,exactlyOnce:x.score.h.exactlyOnce,suppMissing:x.score.a.missing,paid:x.results.paid,late:x.late,resource:x.results.resource,evidence:x.results.evidence,eaten:x.eaten,produced:x.produced,wages:x.wages,full:x.full,shortfall:x.shortfall,eligiblePeriods:x.eligiblePeriods,spentH:x.spentH,spentZ:x.spentZ,reserve:x.closing.reserve,free:x.free,outstanding:sum(x.closing.H),quotedQuarter:sum(x.grantQuoteQuarter)};
   for(const k of Object.keys(A))A[k]+=z[k];row[m]=z;paths++;
  }
  // F/B equivalence under these particular routes, zero opening H, and no direct H spend.
  for(const k of ["missing","duplicates","falseAccepted","suppMissing","eaten","produced","full","shortfall","spentZ","free"])ok(row.funded[k]===row.backed[k],"restricted F/B equivalence "+k);
  outcomes.push(row);
 }
 ok(matched<=10000,"matched grid bound");
 return JSON.stringify({matched,paths,periods:paths*T,attempts:attempts-refAttempts,refAttempts,assertions,aggregate,refs,outcomes})+"\n";
}
if(require.main===module)process.stdout.write(runG04(createG04Ledger));
module.exports={runG04,createG04Ledger};
