// A03: exact integer controls, no dependencies.
function run(){
 const rows=[];
 for(let a=1;a<=12;a++){
  let positive=0,negative=0,checks=0,orbits=0,steps=0;
  for(let d=0;d<=5;d++){
   const T=n=>n===0?0:n%2?2*a*n:Math.max(0,Math.floor(n/(2*a))-d);
   const rank=n=>n%2?2*a*n+1:n;
   let certificate=true;
   for(let r=0;r<4*a;r++){
    const lo=r===0?1:0;
    if(r%2){checks++;continue;}
    const c=Math.floor(r/(2*a))-d;
    const k0=Math.max(lo,Math.ceil((1-c)/2));
    const odd=((c%2)+2)%2===1;
    const slope=4*a-(odd?4*a:2);
    const intercept=r-(odd?2*a*c+1:c);
    if(slope<0||slope*k0+intercept<1)certificate=false;
    checks++;
    if(k0>lo){if(4*a*lo+r<1)throw Error("clipped branch");checks++;}
   }
   if(certificate!==(d>=1))throw Error("symbolic certificate classification");
   checks++;
   if(d===0){
    if(T(1)!==2*a||T(2*a)!==1)throw Error("cycle witness");
    negative++;checks++;
   }else positive++;
   for(let n=1;n<=256;n++){
    let x=n,t=0;const seen=new Set();
    while(x!==0&&!seen.has(x)){
     seen.add(x);const y=T(x);
     if(d>=1&&rank(y)>=rank(x))throw Error("rank not decreasing");
     x=y;t++;
     if(t>rank(n)+2)throw Error("control budget exceeded");
    }
    if(d>=1&&(x!==0||t>rank(n)))throw Error("termination mismatch");
    if(d===0&&n===1&&x===0)throw Error("negative control");
    orbits++;steps+=t;
   }
  }
  rows.push({a,positive,negative,checks,orbits,steps});
 }
 return rows;
}
function report(){
 const rows=run(),keys=["a","positive","negative","checks","orbits","steps"];
 return [keys.join("\t"),...rows.map(r=>keys.map(k=>r[k]).join("\t"))].join("\n")+"\n";
}
console.log(report().trimEnd());
