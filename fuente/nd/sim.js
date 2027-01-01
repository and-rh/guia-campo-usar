// Genera nudos-datos.js: cada nudo parte de su trazado suelto y se aprieta con una simulación de cuerda (diámetro 1).
const fs=require('fs');
const sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],add=(a,b,k=1)=>[a[0]+b[0]*k,a[1]+b[1]*k,a[2]+b[2]*k],len=a=>Math.hypot(...a),un=a=>{const l=len(a)||1;return a.map(x=>x/l)};
const cr=(P,n=24)=>{const o=[];for(let i=0;i<P.length-1;i++){const a=P[i-1]||P[i].map((x,k)=>2*x-P[i+1][k]),b=P[i],c=P[i+1],d=P[i+2]||P[i+1].map((x,k)=>2*x-P[i][k]);
  const t1=Math.sqrt(len3(a,b))||1e-3,t2=Math.sqrt(len3(b,c))||1e-3,t3=Math.sqrt(len3(c,d))||1e-3;
  for(let j=0;j<n;j++){const t=j/n;o.push(b.map((_,k)=>{const m1=t2*((b[k]-a[k])/t1-(c[k]-a[k])/(t1+t2)+(c[k]-b[k])/t2),m2=t2*((c[k]-b[k])/t2-(d[k]-b[k])/(t2+t3)+(d[k]-c[k])/t3);const q=t*t,u=q*t;return(2*u-3*q+1)*b[k]+(u-2*q+t)*m1+(-2*u+3*q)*c[k]+(u-q)*m2}))}}o.push(P[P.length-1].slice());return o};
const len3=(a,b)=>Math.hypot(...a.map((x,i)=>x-b[i]));
const remu=(P,n)=>{const s=[0];for(let i=1;i<P.length;i++)s.push(s[i-1]+len3(P[i],P[i-1]));const L=s[s.length-1],o=[];let j=0;for(let i=0;i<n;i++){const t=L*i/(n-1);while(j<P.length-2&&s[j+1]<t)j++;const f=(t-s[j])/((s[j+1]-s[j])||1);o.push(P[j].map((x,k)=>x+(P[j+1][k]-x)*f))}return o};
const largo=P=>P.reduce((a,p,i)=>i?a+len3(p,P[i-1]):0,0);
// trazado plano con cruces: da altura z según la serie 'o' (sobre) / 'u' (bajo)
function plano(W,serie,amp=.75){const P=cr(W,20),n=P.length,X=[];for(let i=0;i<n-1;i++)for(let j=i+2;j<n-1;j++){const[a,b,c,d]=[P[i],P[i+1],P[j],P[j+1]],D=(b[0]-a[0])*(d[1]-c[1])-(b[1]-a[1])*(d[0]-c[0]);if(!D)continue;const t=((c[0]-a[0])*(d[1]-c[1])-(c[1]-a[1])*(d[0]-c[0]))/D,u=((c[0]-a[0])*(b[1]-a[1])-(c[1]-a[1])*(b[0]-a[0]))/D;if(t>=0&&t<1&&u>=0&&u<1)X.push([i+t,j+u])}
  const E=X.flatMap(([a,b],k)=>[[a,k],[b,k]]).sort((a,b)=>a[0]-b[0]);if(E.length!==serie.length)throw`cruces ${E.length/2}, serie ${serie}: ${X.map(x=>P[x[0]|0].map(v=>v.toFixed(1)))}`;
  const ve={};E.forEach(([,k],i)=>(ve[k]||=[]).push(serie[i]));for(const k in ve)if(ve[k][0]===ve[k][1])throw'cruce incoherente '+k;
  const K=[[0,0],...E.map(([s],i)=>[s,serie[i]==='o'?amp:-amp]),[n-1,0]];let j=0;return P.map((p,i)=>{while(j<K.length-2&&K[j+1][0]<i)j++;const[a,za]=K[j],[b,zb]=K[j+1],t=Math.max(0,Math.min(1,(i-a)/((b-a)||1)));return[p[0],p[1],za+(zb-za)*(1-Math.cos(Math.PI*t))/2]})}
const paralela=(P,w)=>P.map((p,i)=>{const a=P[Math.max(0,i-1)],b=P[Math.min(P.length-1,i+1)],t=un([b[0]-a[0],b[1]-a[1],0]);return[p[0]-t[1]*w,p[1]+t[0]*w,p[2]]});
// determinante del nudo (coloreo de Fox) uniendo las cuerdas por fuera: igual antes y después = no se atravesaron
function det(Cs){let P=[];Cs.forEach((c,i)=>{const q=remu(c,Math.min(400,c.length));if(i){const a=P[P.length-1],b=q[0],R=60+i*17;P.push([a[0],a[1],a[2]+R],[a[0]+R,a[1]+R*1.3,R+a[2]],[b[0]+R,b[1]+R*1.3,R+b[2]],[b[0],b[1],b[2]+R])}P.push(...q)});
  {const a=P[P.length-1],b=P[0],R=90;P.push([a[0],a[1],a[2]+R],[a[0]-R*1.1,a[1]+R*1.7,a[2]+R],[b[0]-R*1.3,b[1]+R*1.9,b[2]+R],[b[0],b[1],b[2]+R])}
  const c1=Math.cos(.31),s1=Math.sin(.31),c2=Math.cos(.17),s2=Math.sin(.17);P=P.map(([x,y,z])=>{const u=x*c1+z*s1,w=z*c1-x*s1;return[u,y*c2-w*s2,w*c2+y*s2]});
  const n=P.length,X=[];for(let i=0;i<n;i++)for(let j=i+2;j<n;j++){if(!i&&j===n-1)continue;const a=P[i],b=P[i+1],c=P[j],d=P[(j+1)%n],D=(b[0]-a[0])*(d[1]-c[1])-(b[1]-a[1])*(d[0]-c[0]);if(!D)continue;const t=((c[0]-a[0])*(d[1]-c[1])-(c[1]-a[1])*(d[0]-c[0]))/D,u=((c[0]-a[0])*(b[1]-a[1])-(c[1]-a[1])*(b[0]-a[0]))/D;if(t>=0&&t<1&&u>=0&&u<1){const za=a[2]+(b[2]-a[2])*t,zb=c[2]+(d[2]-c[2])*u;X.push(za>zb?[i+t,j+u]:[j+u,i+t])}}
  const m=X.length;if(!m)return 1;const U=X.map(x=>x[1]).sort((a,b)=>a-b),arc=s=>{let k=0;while(k<m&&U[k]<s)k++;return k%m};const p=1000003;const M=X.map(([o,u])=>{const r=Array(m).fill(0),i=U.indexOf(u);r[arc(o)]+=2;r[i]-=1;r[(i+1)%m]-=1;return r});
  const A=M.slice(0,m-1).map(r=>r.slice(0,m-1).map(x=>((x%p)+p)%p)),pw=(b,e)=>{let r=1n;b=BigInt(b);e=BigInt(e);const q=BigInt(p);while(e){if(e&1n)r=r*b%q;b=b*b%q;e>>=1n}return Number(r)},mu=(a,b)=>Number(BigInt(a)*BigInt(b)%BigInt(p));let d=1;
  for(let i=0;i<m-1;i++){let k=i;while(k<m-1&&!A[k][i])k++;if(k===m-1)return 0;if(k!==i){[A[k],A[i]]=[A[i],A[k]];d=p-d}d=mu(d,A[i][i]);const v=pw(A[i][i],p-2);for(let r=i+1;r<m-1;r++)if(A[r][i]){const f=mu(A[r][i],v);for(let c=i;c<m-1;c++)if(A[i][c])A[r][c]=(A[r][c]+p-mu(f,A[i][c]))%p}}return Math.min(d,p-d)}
// simulación: la cuerda se acorta de a poco con las puntas sujetas, sin poder atravesarse, hasta que ya no cede
const H=.36;
function aprieta(Cs,suj,tubos=[],{pasos=9000,baja=1.1e-4,hondo=.1,estira=1.045,relaja=0,acerca=0,R=.5,radio=.84}={}){
  const X=[],ini=[];for(const c of Cs){const q=remu(c,Math.round(largo(c)/H)+1);ini.push([X.length,X.length+q.length]);X.push(...q)}
  const hs=ini.map(([a,b])=>len3(X[a],X[a+1]));const n=X.length,de=new Int32Array(n);ini.forEach(([a,b],k)=>{for(let i=a;i<b;i++)de[i]=k});
  const fj=suj.map(([c,w,o={}])=>{const[a,b]=ini[c],i=w==='i'?a:w==='f'?b-1:Math.round(a+(b-1-a)*w),z=o.sigue&&[a+Math.round((b-a)*o.sigue[0]),a+Math.round((b-a)*o.sigue[1])];const cen=()=>{let m=0;for(let k=z[0];k<z[1];k++)m+=X[k][0];return m/(z[1]-z[0])};return{i,m:o.m,t:o.t,p:X[i].slice(),z,cen,d:z?X[i][0]-cen():0}});
  const recta=Cs.map(c=>largo(c)<len3(c[0],c[c.length-1])*1.01);tubos=tubos.map(t=>({...t,o:t.o.slice()}));const tf=[];const foto=()=>tf.push(tubos.map(t=>t.o.slice()))&&ini.map(([a,b])=>X.slice(a,b).map(p=>p.slice())),fr=[foto()];let sal=0,hon=0,par=[],k=1,fin='pasos',s=0,tope=pasos;
  for(;s<tope;s++){k*=1-baja;const h=hs.map((x,q)=>recta[q]?x:x*k),hm=Math.min(...h),sep=Math.ceil(1.5/hm);
    if(s%8===0){par=[];const G=new Map,c=1.5,key=(a,b,d)=>(a+500)*1e6+(b+500)*1e3+d+500;for(let i=0;i<n;i++){const q=key(Math.floor(X[i][0]/c),Math.floor(X[i][1]/c),Math.floor(X[i][2]/c));let g=G.get(q);if(!g)G.set(q,g=[]);g.push(i)}
      for(let i=0;i<n;i++){const a=Math.floor(X[i][0]/c),b=Math.floor(X[i][1]/c),d=Math.floor(X[i][2]/c);for(let u=-1;u<2;u++)for(let v=-1;v<2;v++)for(let w=-1;w<2;w++){const g=G.get(key(a+u,b+v,d+w));if(g)for(const j of g)if(j>i&&(de[i]!==de[j]||j-i>sep))par.push(i,j)}}}
    if(fin==='tenso'&&relaja&&s<tope-500)for(const f of fj)if(f.t){const d=f.t/(relaja-500),[a,b]=ini[de[f.i]];f.p[0]+=d;for(let i=a;i<b;i++)X[i][0]+=d}
    if(acerca&&s<2600){const d=acerca/2600;for(const f of fj)if(f.m)f.p[0]+=d;for(const t of tubos)t.o[0]+=d}
    const P0=X.map(p=>p.slice());
    for(let it=0;it<22;it++){
      ini.forEach(([a,b],q)=>{const L0=h[q],m=Math.max(2,Math.round(1.4/L0)),Lm=m*L0*radio,une=(i,j,L,f0)=>{const p=X[i],q=X[j],dx=q[0]-p[0],dy=q[1]-p[1],dz=q[2]-p[2],l=Math.sqrt(dx*dx+dy*dy+dz*dz)||1e-6,f=(l-L)/l*.5*f0;p[0]+=dx*f;p[1]+=dy*f;p[2]+=dz*f;q[0]-=dx*f;q[1]-=dy*f;q[2]-=dz*f;return l};
        if((s+it)&1)for(let i=b-2;i>=a;i--)une(i,i+1,L0,1);else for(let i=a;i<b-1;i++)une(i,i+1,L0,1);
        for(let i=a;i<b-m;i++){const p=X[i],q=X[i+m];if(Math.hypot(p[0]-q[0],p[1]-q[1],p[2]-q[2])<Lm)une(i,i+m,Lm,.5)}});
      for(let q=0;q<par.length;q+=2){const p=X[par[q]],r=X[par[q+1]],dx=r[0]-p[0],dy=r[1]-p[1],dz=r[2]-p[2],l2=dx*dx+dy*dy+dz*dz;if(l2<1){const l=Math.sqrt(l2)||1e-6,f=(l-1)/l*.5;p[0]+=dx*f;p[1]+=dy*f;p[2]+=dz*f;r[0]-=dx*f;r[1]-=dy*f;r[2]-=dz*f}}
      for(const t of tubos){const o=[0,1,2].filter(q=>q!==t.eje);for(const p of X){const a=p[o[0]]-t.o[o[0]],b=p[o[1]]-t.o[o[1]],l=Math.hypot(a,b);if(l<t.r+R){const f=(t.r+R)/(l||1e-6);p[o[0]]=t.o[o[0]]+a*f;p[o[1]]=t.o[o[1]]+b*f}}}
      for(const f of fj){X[f.i]=f.p.slice();if(f.z)X[f.i][0]=f.cen()+f.d}}
    let m=0;for(let i=0;i<n;i++)m=Math.max(m,len3(X[i],P0[i]));sal=Math.max(sal,m);
    if(s%40===0){hon=0;for(let q=0;q<par.length;q+=2)hon=Math.max(hon,1-len3(X[par[q]],X[par[q+1]]));let es=0;ini.forEach(([a,b],q)=>{if(!recta[q])es=Math.max(es,largo(X.slice(a,b))/(h[q]*(b-a-1)))});fr.push(foto());if(hon>hondo){fin='apretado';break}if(es>estira&&!(acerca&&s<2600)&&!fin.startsWith('t')){fin='tenso';if(!relaja)break;tope=s+relaja;baja=0}}}
  let ini0=9;{const F=fr[0].flatMap((c,q)=>c.map((p,i)=>[p,q,i]));for(let i=0;i<F.length;i++)for(let j=i+1;j<F.length;j++)if(F[i][1]!==F[j][1]||F[j][2]-F[i][2]>5)ini0=Math.min(ini0,len3(F[i][0],F[j][0]))}return{ini0,tf,fr,sal,peor:1-hon,pasos:s,fin,k}}
module.exports={cr,remu,largo,plano,paralela,det,aprieta,add,sub,un,len3};
