// G03 finite synthetic transition controls; no live interface.
function createG03(mode,opening,policy){
 const sum=a=>a.reduce((s,x)=>s+x,0);
 let S={mode,H:[0,0,0,0],Z:[0,0,0,0],reserve:opening,minted:0,burned:0,inflow:0,spent:[],records:[],corrections:[]};
 // indices 0,1,2 subjects, 3 merchant/producer; reserve is separate treasury or backing vault.
 const key=c=>JSON.stringify([c.slot,c.subject,c.period]);
 const rate=c=>c.slot==="h"?(c.period>=policy.changeAt?policy.newRate:policy.rate):policy.supplement;
 const view=()=>JSON.stringify(S);
 function audit(){
  const a=[...S.H,...S.Z,S.reserve,S.minted,S.burned,S.inflow];
  if(!a.every(x=>Number.isSafeInteger(x)&&x>=0))throw Error("integer stock");
  if(sum(S.H)+S.burned!==S.minted)throw Error("H stock");
  if(sum(S.Z)+S.reserve!==opening+S.inflow)throw Error("Z stock");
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
function runG03(){
 let assertions=0;const ok=(x,m)=>{if(!x)throw Error(m);assertions++};
 const modes=["issue","funded","backed"];
 const base={rate:2,newRate:4,changeAt:2,supplement:1,budget:3,family:"independent",fallback:false,catchup:true,adopt:0};
 const c=(subject,account,period,delta={})=>({subject,account,period,slot:"h",bound:true,auth:true,status:"fresh",verdict:"yes",...delta});
 function attempt(L,claim,now,expected){
  const before=L.view(),r=L.claim(claim,now);
  if(expected!==undefined)ok(r===expected,"expected "+expected+" got "+r);
  if(r!=="paid")ok(L.view()===before,"nonpaid state unchanged");
  ok(L.audit(),"audit");
  return r;
 }
 const fixtures={};
 for(const m of modes){
  const L=createG03(m,20,base);attempt(L,c("a",0,0),0,"paid");
  attempt(L,c("a",1,0),0,"replay");attempt(L,c("b",1,0),0,"paid");
  attempt(L,c("a",0,0,{slot:"a",verdict:"unknown"}),0,"evidence");
  attempt(L,c("a",0,1),2,"paid");attempt(L,c("a",0,2),2,"paid");
  ok(L.state().records.map(x=>x.amount).join()==="2,2,2,4","historical amount");
  const before=L.state();ok(L.correction(before.spent[0],-2,true),"correction");
  ok(JSON.stringify(L.state().H)===JSON.stringify(before.H)&&JSON.stringify(L.state().Z)===JSON.stringify(before.Z)&&L.state().reserve===before.reserve,"audit only");
  ok(!L.correction(before.spent[0],-2,true),"correction replay");
  fixtures[m]={healthy:L.state()};
  const F=createG03(m,1,base);
  attempt(F,c("a",0,0),0,m==="issue"?"paid":"resource");ok(F.deposit(1),"funding");
  attempt(F,c("a",0,0),1,m==="issue"?"replay":"paid");attempt(F,c("a",1,0),1,"replay");
  fixtures[m].retry=F.state();
  const D=createG03(m,8,base);
  attempt(D,c("a",0,0),0,"paid");attempt(D,c("a-split",0,0),0,"paid");
  // both supplied keys represent one synthetic person; second eligible physical person absent.
  ok(D.state().records.length===2&&D.state().records.reduce((s,r)=>s+r.amount,0)===4,"balanced identity error");
  fixtures[m].split={state:D.state(),missing:1,duplicate:1};
  const T=createG03(m,8,base);attempt(T,c("a",0,0),0,"paid");
  const currency=m==="funded"?"Z":"H";ok(T.transfer(currency,0,3,2),"merchant receives");
  const snapshot=T.view();ok(!T.transfer(currency,0,1,1)&&T.view()===snapshot,"overdraw no mutation");
  if(m==="backed"){ok(T.redeem(3,2),"merchant redeem");ok(T.state().reserve===6&&T.state().burned===2&&T.state().Z[3]===2,"redemption all holders")}
  else ok(!T.redeem(3,2),"no redemption promise");
  fixtures[m].merchant=T.state();
  for(const family of ["partition","normalized"]){
   const X=createG03(m,10,{...base,family,fallback:true});
   attempt(X,c("a",0,0,{slot:"family",members:["yes","unknown"]}),0,"evidence");
   attempt(X,c("a",0,0),0,"paid");
   attempt(X,c("a",0,0,{slot:"family",members:["yes","yes"]}),0,family==="partition"?"conflict":"paid");
   if(family==="partition")attempt(X,c("a",0,0,{slot:"family",members:["no","yes"]}),0,"paid");
   attempt(X,c("a",1,0,{slot:"family",members:["no","yes"]}),0,"replay");
   attempt(X,c("b",1,0,{slot:"family",members:["no","no"]}),0,"paid");
   ok(X.state().records[1].awards.reduce((s,v)=>s+v,0)===3,"atomic family award");
   fixtures[m][family]=X.state();
  }
 }
 const B=createG03("backed",5,base);
 attempt(B,c("a",0,0),0,"paid");attempt(B,c("b",1,0),0,"paid");
 attempt(B,c("c",2,0),0,"resource");ok(B.deposit(1),"new backing");attempt(B,c("c",2,0),1,"paid");
 ok(B.redeem(0,2),"redeem 2");ok(B.state().reserve===4&&B.state().minted-B.state().burned===4,"backed fixture");
 fixtures.backing=B.state();
 const aggregate={};let matched=0,paths=0,attempts=0;
 for(const mode of modes){
  const A={paid:0,replay:0,resource:0,evidence:0,invalid:0,denied:0,expired:0,conflict:0,minted:0,burned:0,settledUnits:0};aggregate[mode]=A;
  let cases=0;
  for(const opening of [0,1,4,8])for(const funding of [0,2,6])for(const family of ["independent","partition","normalized"])for(const fallback of [false,true])for(const catchup of [false,true])for(const verdict of ["yes","no","unknown"])for(const status of ["fresh","stale","revoked"])for(const split of [false,true])for(const bound of [false,true]){
   const L=createG03(mode,opening,{...base,family,fallback,catchup});
   const a=(x,t)=>{const r=attempt(L,x,t);A[r]++;attempts++;return r};
   a(c("a",0,0,{verdict,status,bound}),0);
   a(c(split?"a-split":"a",1,0),0);
   a(c("b",2,0),0);
   a(c("a",0,0,{slot:family==="independent"?"a":"family",members:["yes",verdict]}),0);
   a(c("a",0,0,{slot:family==="independent"?"b":"family",members:["no","no"]}),0);
   ok(L.deposit(funding),"deposit");
   a(c("a",0,0),1);a(c("a",1,0),1);
   a(c("b",2,0),1);a(c("b",2,1),1);
   a(c("a",0,2),2);a(c("a",1,2),2);
   const x=L.state();const tender=mode==="funded"?"Z":"H";
   ok(L.transfer(tender,0,3,x[tender][0]),"guarded spend");
   if(mode==="backed"){const y=L.state();ok(L.redeem(3,y.H[3]),"guarded redeem")}
   const y=L.state();ok(L.audit(),"closing audit");
   A.minted+=y.minted;A.burned+=y.burned;A.settledUnits+=y.records.reduce((s,r)=>s+r.amount,0);
   cases++;paths++;
  }
  ok(cases<=10000,"grid bound");matched=cases;
 }
 return JSON.stringify({matched,paths,attempts,assertions,aggregate,fixtures})+"\n";
}
if(require.main===module)process.stdout.write(runG03());
module.exports={createG03,runG03};
