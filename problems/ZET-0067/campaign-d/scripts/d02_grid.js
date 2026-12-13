// Run from campaign-d: node scripts/d02_grid.js
function runD02(engine){
 const {state,config,check,trade,prepare,finish,period,total}=engine;
 let assertions=0;const ok=(v,label)=>{if(!v)throw Error(label);assertions++};
 const equal=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
 const same=(s,money,raw,goods,consumed)=>equal(s.money,money)&&s.raw===raw&&equal(s.goods,goods)&&s.consumed===consumed;
 let s=state(),c=config();let a=period(s,c);
 ok(same(s,[0,0,4,10],0,[0,0,0,0],4),"F01 state");
 ok(s.mint===4&&s.wages===4&&s.wholesale===4&&s.retail===8&&equal(a.consumed,[2,2]),"F01 flows");
 const f01={money:[...s.money],output:s.produced,consumed:s.consumed,mint:s.mint,turnover:s.wages+s.wholesale+s.retail};
 const exhausted=period(s,c);ok(total(exhausted.hours)===0&&s.produced===4&&s.consumed===4,"F01 next exhausted");
 s=state();period(s,config({grant:0}));ok(same(s,[0,0,4,6],0,[0,0,0,2],2),"F02 state");ok(s.mint===0&&s.produced===4,"F02 flows");
 const f02={output:s.produced,consumed:s.consumed,mint:s.mint,stock:total(s.money)};
 s=state();period(s,config({grant:10}));ok(same(s,[8,8,4,10],0,[0,0,0,0],4),"F03 state");ok(s.mint===20&&s.produced===4,"F03 flows");
 const f03={output:s.produced,consumed:s.consumed,mint:s.mint,stock:total(s.money)};
 s=state();a=period(s,config({hours:[0,0]}));ok(same(s,[2,2,4,6],4,[0,0,0,0],0),"F04 state");ok(s.mint===4&&s.wages===0&&total(a.hours)===0,"F04 unconditional");
 s=state();prepare(s,c);let snap=JSON.stringify(s);
 ok(!trade(s,0,3,3,2)&&JSON.stringify(s)===snap,"F05 rejected overdraw");
 ok(trade(s,0,3,2,2),"F05 valid");
 snap=JSON.stringify(s);ok(!trade(s,0,3,1,2)&&JSON.stringify(s)===snap,"F05 second spend");
 s=state();period(s,c);let prior=s.produced;a=period(s,config({replenish:3}));ok(s.produced-prior===3&&s.raw===0&&s.inflow===3,"F06 replenishment");
 s=state();period(s,config({accept:false}));ok(same(s,[4,4,4,2],0,[0,0,0,4],0),"F07 rejection");
 s=state([4,4,0,0],0,[0,0,0,3]);a=finish(s,c);ok(equal(a.consumed,[2,1]),"F08 order");
 s=state([4,4,0,0],0,[0,0,0,3]);a=finish(s,config({order:[1,0]}));ok(equal(a.consumed,[1,2]),"F08 reversed");
 s=state();a=period(s,config({mode:"funded"}));ok(s.mint===0&&total(s.money)===10&&a.ordered===2,"funded wholesale constraint");
 s=state([0,0,0,0],4);a=period(s,config({grant:0,wage:0,wholesale:0,retail:0}));ok(s.consumed===4&&total(s.money)===0,"zero price and wage");
 s=state([0,0,0,1],0);period(s,config({mode:"funded"}));ok(s.unpaid===4&&s.mint===0&&total(s.money)===1,"unfunded atomic grants");
 let cases=0,periods=0;
 for(const grant of [0,2,10])for(const raw of [0,1,4])for(const capacity of [0,2,4])for(const hours of [[0,0],[1,2],[2,2]])for(const producerCash of [0,2,4])for(const merchantCash of [0,2,6])for(const retail of [0,2])for(const replenish of [0,2]){
   s=state([0,0,producerCash,merchantCash],raw);
   c=config({grant,capacity,hours,retail,replenish});
   for(let t=0;t<3;t++){
     const oldProd=s.produced,oldRaw=s.raw,oldP=s.money[s.p],oldMint=s.mint,oldConsumed=s.consumed,oldStock=total(s.money);
     a=period(s,c);check(s);
     const prod=s.produced-oldProd;
     ok(prod===total(a.hours)&&prod===Math.min(capacity,total(hours),oldRaw+replenish,oldP),"grid production independently bounded");
     ok(a.hours.every((v,i)=>v<=hours[i]),"grid labor");
     ok(s.mint-oldMint===2*grant&&total(s.money)-oldStock===2*grant,"grid mint");
     ok(s.consumed-oldConsumed===total(a.consumed)&&a.consumed.every(v=>v<=c.target),"grid consumption");
     ok(a.unmet.every((v,i)=>v+a.consumed[i]===c.target),"grid unmet");
     ok(s.raw===oldRaw+replenish-prod,"grid raw");
     periods++;
   }
   cases++;
 }
 return JSON.stringify({fixtureGroups:8,additionalControls:4,gridCases:cases,gridPeriods:periods,explicitAssertions:assertions,F01:f01,F02:f02,F03:f03})+"\n";
}
process.stdout.write(runD02(require('./stockflow.js').makeEngine()));
