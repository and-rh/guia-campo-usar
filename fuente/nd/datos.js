// junta las simulaciones en app/nudos-datos.js: pocos cuadros por nudo, del trazado suelto al apretado
const fs=require('fs'),path=require('path'),S=require('./sim.js'),N=require('./nudos.js'),D={};
const R=x=>Math.round(x*100),sal=q=>q.map(c=>c.flatMap(p=>p.map(R)));
for(const k in N){const d=JSON.parse(fs.readFileSync(path.join(__dirname,`s_${k}.json`))),F=d.fr;
  const mv=[0];for(let i=1;i<F.length;i++){let m=0,n=0;F[i].forEach((c,a)=>c.forEach((p,b)=>{m+=S.len3(p,F[i-1][a][b]);n++}));mv.push(mv[i-1]+m/n)}
  const nq=8,ix=[...new Set(Array.from({length:nq},(_,j)=>{const t=mv.at(-1)*j/(nq-1);let i=0;while(i<F.length-1&&mv[i]<t)i++;return i}))];
  const dec=c=>{const n=c.length;if(n<5)return c;const m=Math.round((n-1)/1.8);return Array.from({length:m+1},(_,j)=>{const u=j*(n-1)/m,i=Math.min(n-2,Math.floor(u)),f=u-i;return c[i].map((x,q)=>x+(c[i+1][q]-x)*f)})};
  D[k]={f:ix.map(i=>sal(F[i].map(dec))),t:(N[k].tubos||[]).map((t,i)=>({r:t.r,e:t.eje,o:ix.map(j=>d.tf[j][i].map(R))}))};
  if(d.medio)D[k].m=d.medio.map(c=>{const n=c.length,m=Math.round(n/3.5);return sal([Array.from({length:m+1},(_,j)=>c[Math.round(j*(n-1)/m)])])});
}
const t='const NDAT='+JSON.stringify(D)+';\n';fs.writeFileSync(path.join(__dirname,'../nudos-datos.js'),t);console.log(Object.keys(D).join(' '),(t.length/1e3).toFixed(0)+' KB')
