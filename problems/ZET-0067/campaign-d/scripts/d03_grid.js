// Run: node scripts/d03_grid.js
function runD03(e){
 let assertions=0;const ok=(x,m)=>{if(!x)throw Error(m);assertions++};const {init,config,step,audit,redeem,sale,sum}=e;
 function example(mode,seed,opts={}){
  const s=init(undefined,undefined,seed),history=[];
  for(let t=0;t<6;t++){const a=step(s,config({mode,...opts}));history.push({accept:a.acceptH,output:a.output,consumed:sum(a.consumed),reuse:a.reuse,retailH:a.retailH,retailZ:a.retailZ,redeemed:a.redeemedZ,reserve:a.reserve})}
  return {history,total:s.consumed,H:sum(s.H),Z:sum(s.Z),reserve:s.Z[s.v],mint:s.mint,burn:s.burn};
 }
 const direct=example("direct",0),cold=example("voluntary",0),warm=example("voluntary",1),redemption=example("redeem",0),haircut=example("redeem",0,{unitsPerZ:2}),stop=example("voluntary",1,{producerAccept:false});
 ok(cold.history.every(x=>!x.accept&&x.reuse===0&&x.retailH===0),"cold H acceptance trap");
 ok(warm.history[0].accept&&warm.history[1].reuse>0,"warm H reuse");
 ok(direct.history.every(x=>x.accept),"direct control");
 ok(redemption.reserve+redemption.burn===12,"finite 1:1 redemption");
 ok(haircut.burn===2*(12-haircut.reserve),"haircut burn");
 let s=init(),snap=JSON.stringify(s);
 ok(!redeem(s,0,1,1)&&JSON.stringify(s)===snap,"unfunded redeem rejects");
 ok(!sale(s,"H",0,3,1,0,false)&&JSON.stringify(s)===snap,"nonacceptance rejects");
 ok(stop.history[0].accept&&!stop.history[1].accept,"reuse removed causes lagged rejection");
 let cases=0,periods=0;
 for(const mode of ["direct","voluntary","redeem"])for(const seed of [0,1,4])for(const grant of [0,2,10])for(const reserve of [0,4,12])for(const producerAccept of [false,true])for(const capacity of [0,2,4])for(const unitsPerZ of [1,2])for(const threshold of [1,3]){
  s=init([0,0,4,0,0],[0,0,0,4,reserve],seed);const c=config({mode,grant,producerAccept,capacity,unitsPerZ,threshold});
  for(let t=0;t<6;t++){const oldH=sum(s.H),oldZ=sum(s.Z),oldReserve=s.Z[s.v],prev=s.expectedReuse,a=step(s,c);audit(s);
   ok(a.acceptH===(mode==="direct"||(mode==="voluntary"&&prev>=threshold)),"lagged acceptance");
   ok(a.acceptH||a.retailH===0,"no unaccepted H retail");
   ok(producerAccept||a.reuse===0,"supplier acceptance");
   ok(a.output<=capacity&&sum(a.consumed)<=2*c.target,"physical limits");
   ok(sum(s.H)+a.burn===oldH+2*grant&&sum(s.Z)===oldZ,"currency balances");
   ok(a.redeemedZ<=oldReserve&&s.Z[s.v]===oldReserve-a.redeemedZ&&a.burn===a.redeemedZ*unitsPerZ,"redemption accounting");
   ok(mode==="redeem"||a.redeemedZ===0,"no hidden subsidy");
   ok(s.expectedReuse===a.reuse,"lag update");periods++;
  }cases++;
 }
 return JSON.stringify({cases,periods,assertions,direct,cold,warm,redemption,haircut,stop})+"\n";
}
process.stdout.write(runD03(require('./acceptance.js').makeAcceptanceEngine()));
