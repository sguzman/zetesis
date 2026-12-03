
// Exact rational fixture checker; no floating point arithmetic.
const gcd=(a,b)=>b===0n?(a<0n?-a:a):gcd(b,a%b);
const q=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(b===0n)throw Error("zero denominator");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return [a/g,b/g]};
const add=(a,b)=>q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>q(-a[0],a[1]),sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>q(a[0]*b[1],a[1]*b[0]),abs=a=>q(a[0]<0n?-a[0]:a[0],a[1]),le=(a,b)=>a[0]*b[1]<=b[0]*a[1],str=a=>a[1]===1n?String(a[0]):a.join("/");
const sum=xs=>xs.reduce(add,q(0)),pow=(a,n)=>Array.from({length:n},()=>a).reduce(mul,q(1));
const parse=s=>q(...s.split("/").map(BigInt));
const poly=(cs,x)=>sum(cs.map((c,i)=>mul(c,pow(x,i))));
const integral=(cs,a,b)=>sum(cs.map((c,i)=>div(mul(c,sub(pow(b,i+1),pow(a,i+1))),q(i+1))));
const rule=(cs,a,b,n)=>{const h=div(sub(b,a),q(n));return mul(h,sum(Array.from({length:n},(_,i)=>poly(cs,add(a,mul(q(i),h))))))};
const correction=(cs,a,b,n,r)=>{const h=div(sub(b,a),q(n)),s=div(h,q(r));return sum(Array.from({length:n},(_,i)=>{const x=add(a,mul(q(i),h));return mul(s,sum(Array.from({length:r},(_,j)=>sub(poly(cs,add(x,mul(q(j),s))),poly(cs,x)))))}))};
const cases=[
["V01",["0"],0,1,2,2,"0",["0","0","0","0","0","0"]],
["V02",["3"],0,1,2,3,"0",["3","0","3","3","0","0"]],
["V03",["0","1"],0,1,1,2,"1",["0","1/4","1/4","1/2","1/4","1/4"]],
["V04",["0","1"],0,1,2,2,"1",["1/4","1/8","3/8","1/2","1/8","1/8"]],
["V05",["0","-1"],0,1,1,2,"1",["0","-1/4","-1/4","-1/2","-1/4","1/4"]],
["V06",["0","0","1"],0,1,1,2,"2",["0","1/8","1/8","1/3","5/24","1/2"]],
["V07",["0","1"],2,4,2,3,"1",["5","2/3","17/3","6","1/3","1/3"]],
["V08",["0","0","1"],2,2,1,2,"0",["0","0","0","0","0","0"]],
["V09",["0","-1/2","1"],0,1,1,2,"3/2",["0","0","0","1/12","1/12","3/8"]],
["V10",["0","0","1"],0,1,2,2,"2",["1/8","3/32","7/32","1/3","11/96","1/4"]]];
const rows=cases.map(([id,c,a,b,n,r,L,expected])=>{const cs=c.map(parse);a=q(a);b=q(b);const coarse=rule(cs,a,b,n),d=correction(cs,a,b,n,r),fine=rule(cs,a,b,n*r),I=integral(cs,a,b),err=sub(sub(I,coarse),d),bound=div(mul(parse(L),pow(sub(b,a),2)),q(2*n*r));const observed=[coarse,d,fine,I,err,bound].map(str);const pass=observed.join(",")===expected.join(",")&&str(add(coarse,d))===str(fine)&&le(abs(err),bound);return [id,observed.join(","),expected.join(","),pass?"pass":"fail"]});
const cs=[q(0),q(1)], a=q(0),b=q(1);const seq=[1,2,4,8].map(n=>str(rule(cs,a,b,n)));const ds=[1,2,4].map(n=>str(correction(cs,a,b,n,2)));const v11=seq.join(",")+";"+ds.join(",")+";"+str(sum([]));rows.push(["V11",v11,"0,1/4,3/8,7/16;1/4,1/8,1/16;0",v11==="0,1/4,3/8,7/16;1/4,1/8,1/16;0"?"pass":"fail"]);
const witness=[q(0),q(0),q(1,4),q(-1),q(1)];const v12=[str(poly(witness,q(0))),str(poly(witness,q(1,2))),str(integral(witness,a,b))].join(",");rows.push(["V12",v12,"0,0,positive",v12==="0,0,1/30"?"pass":"fail"]);
const output="id\tobserved\texpected\tstatus\n"+rows.map(r=>r.join("\t")).join("\n")+"\n";

console.log(output.trimEnd());
if(rows.some(r=>r[3]!=='pass'))process.exitCode=1;
