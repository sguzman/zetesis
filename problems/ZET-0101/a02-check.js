// No dependencies. Sentinel m is absorbing success.
function det(a) {
  a=a.map(row=>row.map(BigInt));
  const n=a.length; let sign=1n, prev=1n;
  for(let k=0;k<n-1;k++){
    let i=k; while(i<n&&a[i][k]===0n)i++;
    if(i===n)return 0n;
    if(i!==k){[a[i],a[k]]=[a[k],a[i]];sign=-sign;}
    const p=a[k][k];
    for(let r=k+1;r<n;r++){
      for(let c=k+1;c<n;c++){
        const v=a[r][c]*p-a[r][k]*a[k][c];
        if(v%prev!==0n)throw Error("non-exact Bareiss division");
        a[r][c]=v/prev;
      }
      a[r][k]=0n;
    }
    prev=p;
  }
  return n===0?1n:sign*a[n-1][n-1];
}
function run(){
  const rows=[];
  for(let m=0;m<=5;m++){
    let total=0,zero=0,nonzero=0,mixed=0,states=0,checks=0;
    for(let code=0;code<(m+1)**m;code++){
      let d=code;const f=[];
      for(let i=0;i<m;i++){f.push(d%(m+1));d=Math.floor(d/(m+1));}
      const residual=[],rank=[];
      for(let i=0;i<m;i++){
        let s=i,t=0;const seen=new Set();
        while(s!==m&&!seen.has(s)){seen.add(s);s=f[s];t++;}
        residual.push(s===m?0:1);rank.push(s===m?t:null);
      }
      const truth=residual.every(x=>x===0);
      const matrix=Array.from({length:m},(_,i)=>Array.from({length:m},(_,j)=>Number(i===j)-Number(f[i]===j)));
      if(det(matrix)!==(truth?1n:0n))throw Error("determinant mismatch");
      checks++;
      let v=Array(m).fill(1);
      for(let k=0;k<m;k++)v=f.map(j=>j===m?0:v[j]);
      if(v.some((x,i)=>x!==residual[i]))throw Error("powering mismatch");
      checks++;
      for(let i=0;i<m;i++){
        const j=f[i];
        if(residual[i]===0){if(rank[i]!==1+(j===m?0:rank[j]))throw Error("rank mismatch");}
        else if(j===m||residual[j]!==1)throw Error("closure mismatch");
        checks++;
      }
      total++;states+=m;
      if(truth)zero++;else{nonzero++;if(residual.some(x=>x===0))mixed++;}
    }
    rows.push({m,total,zero,nonzero,mixed,states,checks});
  }
  return rows;
}
function report(){
  const rows=run(),keys=["m","total","zero","nonzero","mixed","states","checks"];
  return [keys.join("\t"),...rows.map(r=>keys.map(k=>r[k]).join("\t"))].join("\n")+"\n";
}
console.log(report().trimEnd());
