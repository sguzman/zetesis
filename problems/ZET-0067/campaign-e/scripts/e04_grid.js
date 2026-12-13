// Ideal equality-only synthetic observer control. NOT cryptography. Run: node scripts/e04_grid.js
function runE04(){
 let assertions=0;const ok=(x,m)=>{if(!x)throw Error(m);assertions++};
 // Ideal opaque labels: only equality is modeled. These counters are NOT cryptographic tokens.
 function transcript(mode,o){
  const labels=new Map();const label=(kind,...parts)=>{const k=JSON.stringify([kind,...parts]);if(!labels.has(k))labels.set(k,labels.size+1);return labels.get(k)};
  const rows=[];for(let p=0;p<o.n;p++)for(let f=0;f<2;f++)for(let t=0;t<2;t++){
   if(f===1&&o.rare&&p!==0)continue;
   const scope=f*2+t;
   const identifier=mode==="global"?label("id",p):mode==="family"?label("id",p,f):label("id",p,scope);
   const payout=o.payout==="stable"?label("pay",p):o.payout==="shared"?label("pay",p%2):label("pay",p,scope);
   const status=o.status==="stable"?label("status",p):o.status==="group"?label("status",p%2):label("status",p,scope);
   const view={identifier,payout,status,scope,amount:2,timing:o.timing==="stable"?p%2:t};
   if(o.coalition)view.registryLink=label("registry",p);
   rows.push({truth:p,view});
  }
  return rows;
 }
 function score(rows,kind){
  let truePairs=0,differentPairs=0,tp=0,fp=0,sameFamilyTrue=0,sameFamilyLinked=0,crossFamilyTrue=0,crossFamilyLinked=0;
  for(let i=0;i<rows.length;i++)for(let j=i+1;j<rows.length;j++){
   const a=rows[i],b=rows[j];if(a.view.scope===b.view.scope)continue;
   const same=a.truth===b.truth;
   const fields=kind==="idOnly"?["identifier"]:kind==="allEquality"?["identifier","payout","status","registryLink"]:["identifier","payout","status","registryLink","timing"];
   const linked=fields.some(k=>a.view[k]!==undefined&&a.view[k]===b.view[k]);
   if(same){truePairs++;if(linked)tp++;if(Math.floor(a.view.scope/2)===Math.floor(b.view.scope/2)){sameFamilyTrue++;if(linked)sameFamilyLinked++}else{crossFamilyTrue++;if(linked)crossFamilyLinked++}}
   else{differentPairs++;if(linked)fp++}
  }
  ok(tp<=truePairs&&fp<=differentPairs&&sameFamilyLinked+crossFamilyLinked===tp,"pair counts");
  return {truePairs,differentPairs,tp,fp,sameFamilyTrue,sameFamilyLinked,crossFamilyTrue,crossFamilyLinked};
 }
 const modes=["global","family","scoped"],kinds=["idOnly","allEquality","plusTiming"];
 const defaults={n:8,payout:"fresh",status:"fresh",timing:"period",coalition:false,rare:false};
 const references={};
 for(const [name,delta] of Object.entries({isolated:{},reusedPayout:{payout:"stable"},reusedStatus:{status:"stable"},sharedPayout:{payout:"shared"},sharedStatus:{status:"group"},timing:{timing:"stable"},registryCoalition:{coalition:true},rareMembership:{rare:true}})){
  references[name]=Object.fromEntries(modes.map(m=>{const rows=transcript(m,{...defaults,...delta});return [m,Object.fromEntries(kinds.map(k=>[k,score(rows,k)]))]}));
 }
 ok(references.isolated.global.idOnly.tp===48,"F09 global equality");
 ok(references.isolated.family.idOnly.tp===16&&references.isolated.scoped.idOnly.tp===0,"scope separation");
 ok(references.reusedPayout.scoped.allEquality.tp===48,"stable payout links");
 ok(references.reusedStatus.scoped.allEquality.tp===48,"stable status links");
 ok(references.sharedPayout.scoped.allEquality.fp>0,"shared payout is not unique identity");
 ok(references.registryCoalition.scoped.allEquality.tp===48,"stipulated registry linkage");
 ok(references.timing.scoped.plusTiming.fp>0,"timing false links");
 // Separate finite observer knowledge control. Membership is disclosed by slot itself.
 // With known eligibility set size m and no further distinguishing information,
 // candidate subjects for that observed membership are precisely that set.
 const anonymity=[];for(const n of [4,8,16])for(const m of [1,2,4])if(m<=n){
  const candidates=Array.from({length:m},(_,i)=>i);
  ok(candidates.length===m,"membership candidate count");anonymity.push({population:n,knownEligible:m,unique:m===1});
 }
 // F11 ideal nullifier and atomic spent set. Test registration faults and stable scopes.
 // The trusted presentation abstraction supplies opaque identifiers, not a real hash or secret.
 function settle(registrations,scope,collision){
  const ids=new Map(),spent=new Set(),accepted=[];let replays=0;
  for(const r of registrations){
   const k=JSON.stringify([scope,collision?"shared":r.handle]);
   if(!ids.has(k))ids.set(k,ids.size+1);
   const token=ids.get(k);
   for(let repeat=0;repeat<2;repeat++){
    if(spent.has(token)){replays++;continue}
    spent.add(token);accepted.push(r.person);
   }
  }
  ok(spent.size===accepted.length,"atomic abstract token safety");
  const counts=new Map();for(const p of accepted)counts.set(p,(counts.get(p)||0)+1);
  return {accepted:accepted.length,replays,duplicates:[...counts.values()].reduce((s,n)=>s+Math.max(0,n-1),0),missing:new Set(registrations.map(r=>r.person)).size-counts.size};
 }
 const nullifiers={unique:settle([{person:0,handle:"a"},{person:1,handle:"b"}],"h0",false),duplicateEnrollment:settle([{person:0,handle:"a"},{person:0,handle:"b"}],"h0",false),falseCollision:settle([{person:0,handle:"a"},{person:1,handle:"b"}],"h0",true)};
 ok(nullifiers.unique.accepted===2&&nullifiers.unique.replays===2,"unique enrollment replay");
 ok(nullifiers.duplicateEnrollment.duplicates===1,"duplicate enrollment not cured");
 ok(nullifiers.falseCollision.missing===1,"collision exclusion");
 // Explicit stable scope across wallet or version change, with independent next-period scope.
 const spent=new Set();const abstractClaim=(slot,period,handle)=>{const k=JSON.stringify([slot,period,handle]);if(spent.has(k))return false;spent.add(k);return true};
 ok(abstractClaim("h",0,"a")&&!abstractClaim("h",0,"a")&&abstractClaim("h",1,"a")&&abstractClaim("family",0,"a"),"canonical scope continuity");
 let matched=0,paths=0,comparisons=0;const aggregate=Object.fromEntries(modes.map(m=>[m,Object.fromEntries(kinds.map(k=>[k,{truePairs:0,differentPairs:0,tp:0,fp:0}]))]));
 for(const n of [4,8,16])for(const payout of ["fresh","stable","shared"])for(const status of ["fresh","stable","group"])for(const timing of ["period","stable"])for(const coalition of [false,true])for(const rare of [false,true]){
  matched++;
  for(const mode of modes){const rows=transcript(mode,{n,payout,status,timing,coalition,rare});paths++;
   const by=Object.fromEntries(kinds.map(k=>[k,score(rows,k)]));
   ok(by.idOnly.tp<=by.allEquality.tp&&by.allEquality.tp<=by.plusTiming.tp,"more observations cannot remove equality links");
   ok(by.idOnly.fp<=by.allEquality.fp&&by.allEquality.fp<=by.plusTiming.fp,"additional heuristic false matches");
   ok(mode!=="scoped"||by.idOnly.tp===0,"ideal scoped identifier no cross-scope equality");
   ok(!coalition||by.allEquality.tp===by.allEquality.truePairs,"coalition mapping links");
   for(const k of kinds){const x=by[k];comparisons+=x.truePairs+x.differentPairs;for(const m of Object.keys(aggregate[mode][k]))aggregate[mode][k][m]+=x[m]}
  }
 }
 return JSON.stringify({matched,paths,comparisons,assertions,references,anonymity,nullifiers,aggregate})+"\n";
}
process.stdout.write(runE04());
