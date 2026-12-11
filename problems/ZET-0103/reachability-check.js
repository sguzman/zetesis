// A02: guarded affine summaries, exact residue tables, and verified block powers.
const mod=(x,m)=>((x%m)+m)%m;
function gcd(a,b){while(b)[a,b]=[b,a%b];return a<0n?-a:a}
function inv(a,m){if(m===1n)return 0n;let u=1n,v=0n,b=m;a=mod(a,m);while(b){const q=a/b;[a,b]=[b,a%b];[u,v]=[v,u-q*v]}if(a!==1n)throw Error("inverse");return mod(u,m)}
const I={a:1n,b:0n,d:1n,r:0n,M:1n,n:0};
const bit=x=>(x<0n?-x:x).toString(2).length;
function step(P,x){const [a,b,d]=P.rules[Number(x%BigInt(P.k))];return (a*x+b)/d}
function branch(P,r){const [a,b,d]=P.rules[r];return {a,b,d,r:BigInt(r),M:BigInt(P.k),n:1}}
function member(F,x){return F!==null&&x>=0n&&mod(x-F.r,F.M)===0n}
function at(F,x){if(!member(F,x))throw Error("guard");const v=F.a*x+F.b;if(v%F.d||v<0n)throw Error("value");return v/F.d}
// Chronological composition: G after F. Pull G's domain back along F.
function compose(F,G){
 if(F===null||G===null)return null;
 if((F.a*F.r+F.b)%F.d||F.a*F.M%F.d)throw Error("bad summary");
 const y0=(F.a*F.r+F.b)/F.d,s=F.a*F.M/F.d,h=G.r-y0,g=gcd(s,G.M);
 if(h%g)return null;
 const N=G.M/g,t=mod((h/g)*inv(s/g,N),N);
 return {a:G.a*F.a,b:G.a*F.b+G.b*F.d,d:G.d*F.d,r:F.r+F.M*t,M:F.M*N,n:F.n+G.n};
}
function summary(P,w){let F=I;for(const r of w)F=compose(F,branch(P,r));return F}
function power(F,n){let R=I,A=F,ops=0;while(n){if(n%2){R=compose(R,A);ops++}n=Math.floor(n/2);if(n){A=compose(A,A);ops++}}return {F:R,ops}}
function trace(P,x,n){let w=[];for(let i=0;i<n;i++){w.push(Number(x%BigInt(P.k)));x=step(P,x)}return {x,w}}
function word(z,k,n){const w=[];for(let i=0;i<n;i++){w.push(z%k);z=Math.floor(z/k)}return w}
function eq(F,G){return F===null||G===null?F===G:Object.keys(F).every(k=>F[k]===G[k])}
function unit(k,aa,tt){const K=BigInt(k);return {k,rules:aa.map((a,r)=>[BigInt(a),BigInt(tt[r])*K-BigInt(a*r),K])}}
const maps=[
 ["mixed",{k:2,rules:[[1n,0n,2n],[1n,1n,1n]]}],
 ["constant",{k:3,rules:[[0n,0n,1n],[0n,1n,1n],[0n,1n,1n]]}],
 ["translation",{k:2,rules:[[1n,1n,1n],[1n,1n,1n]]}],
 ["halving",{k:2,rules:[[1n,0n,2n],[1n,-1n,2n]]}],
 ["ternary-unit",unit(3,[1,2,4],[0,1,2])],
 ["quaternary-unit",unit(4,[1,3,5,7],[0,1,2,3])],
 ["quinary-unit",unit(5,[1,2,3,4,6],[0,1,2,3,4])]
];

// A05 finite partition certificates. Source paths are verified by A02 guards.
function cell(C,i){const {H,M}=C;if(i<H)return {x:BigInt(i),s:0n};const r=BigInt(i-H),m=BigInt(M),h=BigInt(H);return {x:h+mod(r-h,m),s:m}}
function id(C,x){return x<BigInt(C.H)?Number(x):C.H+Number(x%BigInt(C.M))}
function affineOn(F,c){const a=F.a*c.s,b=F.a*c.x+F.b;if(a%F.d||b%F.d)throw Error("noninteger");return {x:b/F.d,s:a/F.d}}
function contains(F,c){return member(F,c.x)&&c.s%F.M===0n}
function hasTarget(y,target){return y.s===0n?y.x===target:target>=y.x&&(target-y.x)%y.s===0n}
function allTarget(y,target){return y.x===target&&y.s===0n}
function imageIn(C,y,label,stats){
 if(y.s===0n){stats.imageChecks++;return C.cells[id(C,y.x)].label===label}
 let x=y.x;while(x<BigInt(C.H)){stats.imageChecks++;if(C.cells[id(C,x)].label!==label)return false;x+=y.s}
 const p=BigInt(C.M)/gcd(y.s,BigInt(C.M));for(let t=0n;t<p;t++){stats.imageChecks++;if(C.cells[id(C,x+t*y.s)].label!==label)return false}
 return true;
}
function check(P,target,C){
 const stats={cells:0,prefixes:0,imageChecks:0};
 try{
 if(!Number.isSafeInteger(C.H)||C.H<0||C.H>256||!Number.isSafeInteger(C.M)||C.M<1||C.M>256||C.cells.length!==C.H+C.M)return {ok:false,...stats};
 for(let i=0;i<C.cells.length;i++){
  const z=C.cells[i],c=cell(C,i);stats.cells++;
  if(!["R","A","U"].includes(z.label))return {ok:false,...stats};
  if(z.label==="U"){if(z.kind!=="unknown"||z.word.length)return {ok:false,...stats};continue;}
  if(!Array.isArray(z.word)||z.word.length>128||!z.word.every(r=>Number.isInteger(r)&&r>=0&&r<P.k))return {ok:false,...stats};
  let F=I,all=false,any=false;
  for(let j=0;j<=z.word.length;j++){
   if(!F||!contains(F,c))return {ok:false,...stats};
   const y=affineOn(F,c);stats.prefixes++;all||=allTarget(y,target);any||=hasTarget(y,target);
   if(j<z.word.length)F=compose(F,branch(P,z.word[j]));
  }
  const y=affineOn(F,c);
  if(z.label==="R"){
   if(z.kind==="hit"){if(!all)return {ok:false,...stats};}
   else if(z.kind==="rank"){if(!z.word.length||y.x>=c.x||y.s>c.s||!imageIn(C,y,"R",stats))return {ok:false,...stats};}
   else return {ok:false,...stats};
  }else if(z.kind!=="avoid"||!z.word.length||any||!imageIn(C,y,"A",stats))return {ok:false,...stats};
 }
 return {ok:true,...stats};
 }catch{return {ok:false,...stats};}
}
const R=(kind,word)=>({label:"R",kind,word}),A=word=>({label:"A",kind:"avoid",word}),U=()=>({label:"U",kind:"unknown",word:[]});
function cert(H,M,fn){const C={H,M,cells:[]};for(let i=0;i<H+M;i++)C.cells.push(fn(cell(C,i),i));return C}
function bounded(P,m,target,N=128){let x=m;const seen=new Set();for(let t=0;t<=N;t++){if(x===target)return {label:"R",time:t};if(seen.has(x))return {label:"A",time:t};seen.add(x);if(t<N)x=step(P,x)}return {label:"U",time:N}}
function run05(){
 const graph=[],covers=[],negative=[],transforms=[];
 // Exhaust small finite graphs, all target subsets, all Boolean fixed points.
 for(let q=1;q<=4;q++){let graphs=0,systems=0,fp=0,nonunique=0,states=0,dual=0,ranks=0,avoid=0,transform=0;
  for(let z=0;z<q**q;z++){const f=word(z,q,q);graphs++;
   for(let target=0;target<1<<q;target++){systems++;
    const op=h=>target|f.reduce((v,j,i)=>v|((h>>j&1)<<i),0);let l=0;for(let i=0;i<q;i++)l=op(l);if(op(l)!==l)throw Error("lfp");
    const mask=(1<<q)-1;let v=mask;for(let i=0;i<q;i++)v=(mask^target)&f.reduce((s,j,i)=>s|((v>>j&1)<<i),0);
    if(v!==(mask^l))throw Error("dual");dual++;
    let fixed=0;for(let h=0;h<=mask;h++)if(op(h)===h){fixed++;if((h&l)!==l)throw Error("not least");}fp+=fixed;nonunique+=+(fixed>1);
    // independently follow finite orbit; rank = first time; avoidance set checked by one-step closure.
    const distance=[];for(let m=0;m<q;m++){let x=m,t=0;const seen=new Set();while(!(target>>x&1)&&!seen.has(x)){seen.add(x);x=f[x];t++}distance.push(target>>x&1?t:Infinity)}
    for(let m=0;m<q;m++){const t=distance[m];if((t<Infinity)!==Boolean(l>>m&1))throw Error("orbit");states++;
     if(t===Infinity){if(target>>m&1||distance[f[m]]!==Infinity)throw Error("avoid");avoid++;}
     else if(t>0){if(distance[f[m]]!==t-1)throw Error("rank");ranks++;}
     // z=1/2, scale 2^q, compute discounted fixed point by q iterations.
     let d=Array(q).fill(0n);const S=1n<<BigInt(q);for(let i=0;i<q;i++)d=d.map((_,j)=>target>>j&1?S:d[f[j]]/2n);
     const expected=t===Infinity?0n:S>>BigInt(t);if(d[m]!==expected)throw Error("discount");transform++;
    }
   }
  }graph.push({q,graphs,systems,fp,nonunique,states,dual,ranks,avoid,transform});
 }
 const half=maps[3][1],mix=maps[0][1],translation=maps[2][1];
 const partial={k:3,rules:[[1n,0n,3n],[1n,3n,1n],[0n,0n,1n]]};
 const toggle={k:2,rules:[[0n,1n,1n],[0n,0n,1n]]};
 const cases=[
 ["halving-all",half,0n,cert(1,2,(c,i)=>i===0?R("hit",[]):R("rank",[Number(c.x%2n)]))],
 ["mixed-positive",mix,1n,cert(4,2,(c,i)=>i===0?A([0]):i===1?R("hit",[]):i===2?R("rank",[0]):i===3?R("rank",[1,0]):R("rank",c.x%2n?[1,0]:[0]))],
 ["partial-ternary",partial,0n,cert(1,3,(c,i)=>i===0?R("hit",[]):i===1?U():i===2?A([1]):R("hit",[2]))],
 ["translation-target",translation,7n,cert(8,2,(c,i)=>i<7?R("hit",trace(translation,c.x,7-i).w):i===7?R("hit",[]):A([Number(c.x%2n)]))],
 ["toggle-target",toggle,7n,cert(8,2,(c,i)=>i===7?R("hit",[]):A([Number(c.x%2n)]))]
 ];
 for(const [name,P,target,C] of cases){
  const v=check(P,target,C);if(!v.ok)throw Error("certificate "+name+" "+JSON.stringify(v));
  let reach=0,avoid=0,unknown=0,unknownHit=0,unknownCycle=0,censored=0,contradictions=0;
  for(let m=0n;m<512n;m++){
   const label=C.cells[id(C,m)].label,o=bounded(P,m,target);if(label==="R")reach++;if(label==="A")avoid++;if(label==="U"){unknown++;unknownHit+=+(o.label==="R");unknownCycle+=+(o.label==="A");}
   if(o.label==="U")censored++;if(label==="R"&&o.label==="A"||label==="A"&&o.label==="R")contradictions++;
  }if(contradictions)throw Error("oracle contradiction");
  const huge=(1n<<1000n)+7n;const hugeLabel=C.cells[id(C,huge)].label;
  covers.push({name,H:C.H,M:C.M,reachCells:C.cells.filter(x=>x.label==="R").length,avoidCells:C.cells.filter(x=>x.label==="A").length,unknownCells:C.cells.filter(x=>x.label==="U").length,prefixes:v.prefixes,imageChecks:v.imageChecks,reach,avoid,unknown,unknownHit,unknownCycle,censored,contradictions,hugeLabel});
  // reject corrupted certified obligations: zero-length ranks or avoidance, false hit, wrong word.
  for(let i=0;i<C.cells.length;i++){const x=C.cells[i];if(x.kind==="rank"||x.kind==="avoid"){
   const B=JSON.parse(JSON.stringify(C));B.cells[i].word=[];if(check(P,target,B).ok)throw Error("empty tamper");negative.push({case:name,cell:i,edit:"empty-"+x.kind,rejected:true});
   const D=JSON.parse(JSON.stringify(C));D.cells[i].word=[(Number(cell(C,i).x%BigInt(P.k))+1)%P.k];if(check(P,target,D).ok)throw Error("guard tamper");negative.push({case:name,cell:i,edit:"wrong-residue",rejected:true});
  }}
 }
 // Noncircularity: every state avoids target 7 under identity except 7 itself.
 const identity={k:2,rules:[[1n,0n,1n],[1n,0n,1n]]};
 const bad=cert(8,2,(c,i)=>i===7?R("hit",[]):R("rank",[Number(c.x%2n)]));if(check(identity,7n,bad).ok)throw Error("circular");negative.push({case:"identity",cell:0,edit:"circular-rank",rejected:true});
 const bad2=cert(0,2,()=>A([0]));if(check(half,0n,bad2).ok)throw Error("target invariant");negative.push({case:"halving",cell:0,edit:"avoid-target",rejected:true});
 // interior hit must be excluded even when endpoint returns to same state.
 const bad3=cert(0,2,(c,i)=>A(i?[1,0]:[0,1]));if(check(toggle,1n,bad3).ok)throw Error("interior avoidance");negative.push({case:"toggle",cell:0,edit:"interior-target-cycle",rejected:true});
 // Halving has unbounded first arrival at zero: start 2^N takes N+1.
 for(const N of [0,1,2,4,8,16,32,64,127]){const m=1n<<BigInt(N),a=bounded(half,m,0n,N),b=bounded(half,m,0n,N+1);if(a.label!=="U"||b.label!=="R"||b.time!==N+1)throw Error("censor");
  transforms.push({N,start:String(m),finiteHit:false,nextHit:true,firstTime:b.time,discountAtHalf:"1/"+String(1n<<BigInt(b.time))});
 }
 return {graph,covers,negative,transforms};
}
function tsv05(r){const h=Object.keys(r[0]);return [h.join("\t"),...r.map(x=>h.map(k=>x[k]).join("\t"))].join("\n")+"\n"}
function report05(){return Object.fromEntries(Object.entries(run05()).map(([k,v])=>[k,tsv05(v)]))}
console.log(JSON.stringify(report05()));
