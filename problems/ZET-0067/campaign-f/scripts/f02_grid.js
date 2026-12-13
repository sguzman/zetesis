// F02 exact finite common-unit controls. Run: node scripts/f02_grid.js
function runF02(){
 let assertions=0;const ok=(x,m)=>{if(!x)throw Error(m);assertions++};const sum=x=>x.reduce((a,b)=>a+b,0);
 function gcd(a,b){while(b){[a,b]=[b,a%b]}return a}
 function frac(a,b){if(!b)return null;const g=gcd(a,b);return [a/g,b/g]}
 function profile(x,u){
  const n=x.length,S=sum(x),D=sum(x.map(a=>Math.max(0,u-a))),count=x.filter(a=>a>=u).length,pair=sum(x.flatMap(a=>x.map(b=>Math.abs(a-b)))),sq=sum(x.map(a=>a*a));
  ok(x.every(a=>Number.isSafeInteger(a)&&a>=0),"nonnegative exact inputs");
  if(n){ok((D===0)===(Math.min(...x)>=u),"floor equivalence");ok(pair<=2*(n-1)*S,"Gini bound")}
  if(S){ok(n*sq>=S*S&&sq<=S*S,"HHI bounds");ok((pair===0)===x.every(a=>a===x[0]),"Gini equality")}
  return {n,total:S,mean:frac(S,n),min:n?Math.min(...x):null,max:n?Math.max(...x):null,gini:frac(pair,2*n*S),hhi:frac(sq,S*S),shortfall:D,fulfilled:count};
 }
 function allocate(row,weights,B,h,mode,fallback,order){
  const known=row.map((v,i)=>v==="yes"?i:-1).filter(i=>i>=0),unknown=row.includes("unknown");let x=[0,0,0],unclassified=0,deferred=false,conflict=false;
  if(mode==="independent"){for(const i of known)x[i]=weights[i];deferred=unknown}
  else if(unknown)deferred=true;
  else if(!known.length)unclassified=fallback?B:0;
  else if(mode==="partition"){if(known.length!==1){conflict=true;deferred=true}else x[known[0]]=B}
  else{const W=sum(known.map(i=>weights[i]));if(!W)unclassified=fallback?B:0;else{
    for(const i of known)x[i]=Math.floor(B*weights[i]/W);
    const left=B-sum(x),sorted=[...known].sort((i,j)=>(B*weights[j]%W)-(B*weights[i]%W)||order.indexOf(i)-order.indexOf(j));
    for(let j=0;j<left;j++)x[sorted[j]]++;
    ok(sum(x)===B,"normalized conservation");for(const i of known)ok(Math.abs(x[i]*W-B*weights[i])<W,"rounding error < 1");
  }}
  ok(x.every((v,i)=>v===0||row[i]==="yes"),"only known eligible slots");ok(mode==="independent"||sum(x)+unclassified<=B,"family budget");
  return {base:h,slots:x,fallback:unclassified,total:h+sum(x)+unclassified,deferred,conflict};
 }
 const Y="yes",N="no",U="unknown",order=[0,1,2],modes=["independent","partition","normalized"];
 const fixtures={adequacy:[profile([1,1],2),profile([3,3],2)],concentration:[profile([0,4],2),profile([2,2],2)],zero:profile([0,0],2),empty:profile([],2)};
 ok(fixtures.adequacy[0].gini[0]===0&&fixtures.adequacy[0].fulfilled===0&&fixtures.adequacy[1].fulfilled===2,"equal but inadequate");ok(fixtures.concentration[0].gini.join()==="1,2"&&fixtures.concentration[0].hhi.join()==="1,1","concentration witness");ok(fixtures.zero.gini===null&&fixtures.empty.mean===null,"undefined metrics");
 const examples={};for(const [name,rows] of Object.entries({nested:[[Y,N,N],[Y,Y,N]],equalCount:[[Y,N,N],[N,Y,N]],empty:[[N,N,N],[Y,N,N]],unknown:[[Y,U,N],[Y,N,N]],overlap:[[Y,Y,Y],[Y,N,N]]})){
  examples[name]=Object.fromEntries(modes.map(m=>{const allocations=rows.map(r=>allocate(r,[1,3,2],6,2,m,true,order));return [m,{allocations,profile:profile(allocations.map(x=>x.total),5)}]}));
 }
 ok(examples.nested.independent.profile.total===9&&examples.nested.independent.profile.min===3&&examples.nested.independent.profile.max===6,"nested");
 const norm=allocate([Y,Y,N],[1,2,1],6,2,"normalized",false,order);ok(norm.slots.join()==="2,4,0","F05");
 const rounding=[allocate([Y,Y,Y],[1,1,1],2,2,"normalized",false,order),allocate([Y,Y,Y],[1,1,1],2,2,"normalized",false,[2,1,0])];ok(rounding[0].slots.join()==="1,1,0"&&rounding[1].slots.join()==="0,1,1","tie order");fixtures.rounding=rounding;
 fixtures.objectives=[profile([2,0],2),profile([1,1],2)];ok(fixtures.objectives[0].shortfall===fixtures.objectives[1].shortfall&&fixtures.objectives[0].fulfilled===1&&fixtures.objectives[1].min===1,"different objectives");
 const rows=[];for(const a of [Y,N,U])for(const b of [Y,N,U])for(const c of [Y,N,U])rows.push([a,b,c]);
 let paths=0;const aggregate={};
 for(const mode of modes){
  const A={total:0,shortfall:0,fulfilled:0,deferred:0,conflicts:0,equal:0,positive:0,cases:0};aggregate[mode]=A;
  for(const a of rows)for(const b of rows)for(const weights of [[1,1,1],[1,3,2]])for(const B of [2,6])for(const fallback of [false,true]){
   const x=[a,b].map(r=>allocate(r,weights,B,2,mode,fallback,order)),p=profile(x.map(z=>z.total),5),scaled=profile(x.map(z=>z.total*3),15);
   ok(JSON.stringify(p.gini)===JSON.stringify(scaled.gini)&&JSON.stringify(p.hhi)===JSON.stringify(scaled.hhi),"scale invariance");ok(x.every(z=>z.base===2),"baseline isolation");
   A.total+=p.total;A.shortfall+=p.shortfall;A.fulfilled+=p.fulfilled;A.deferred+=x.filter(z=>z.deferred).length;A.conflicts+=x.filter(z=>z.conflict).length;A.equal+=Number(p.min===p.max);A.positive+=Number(p.total>0);A.cases++;paths++;
  }
  ok(A.cases<=10000,"per-policy grid bound");
 }
 // Equal-budget control isolates allocation from total generosity. Common units, complete nonempty evidence.
 const matchedBudget=[];
 for(const B of [2,6])for(const weights of [[1,1,1],[1,3,2]])for(const a of rows.filter(r=>!r.includes(U)&&r.includes(Y)))for(const b of rows.filter(r=>!r.includes(U)&&r.includes(Y))){
  const independent=[a,b].map(r=>allocate(r,weights,B,2,"independent",false,order).total);
  const normalized=[a,b].map(r=>allocate(r,weights,B,2,"normalized",false,order).total);
  if(sum(independent)===sum(normalized)){const x=profile(independent,5),y=profile(normalized,5);ok(y.min>=x.min&&y.shortfall<=x.shortfall,"equal total uniform floor");matchedBudget.push({B,weights,a,b,independent,normalized});}
 }
 return JSON.stringify({matched:aggregate.independent.cases,paths,assertions,aggregate,fixtures,examples,matchedBudget})+"\n";
}
process.stdout.write(runF02());
