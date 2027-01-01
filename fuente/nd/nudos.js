const S=require('./sim.js'),{cr,remu,largo,plano,paralela,det,aprieta}=S,fs=require('fs');
const OCHO=[[-15,0],[-8,0],[-4,.6],[0,2],[3.6,3.1],[6.8,1.9],[7.3,-.6],[5.4,-2.9],[2.6,-2.6],[0,.2],[-2.6,3.2],[-5.6,3.2],[-7.4,.8],[-6.6,-2.3],[-4,-3.8],[-.6,-3.3],[2.6,-1.3],[6,0],[10,.2],[16,.2]],SO='ouououou';
const SIMPLE=[[-15,0],[-6,0],[0,-.1],[3.4,.5],[5,2.6],[3.4,5.2],[0,6],[-3.4,5.2],[-4.8,2.6],[-3.9,-.4],[-2,-2.8],[.4,-2.3],[1.8,.1],[3,2.5],[5.6,3.9],[10,4.2],[16,4.2]],SS='ouououou'.slice(0,6);
const N={};
{const b=plano(OCHO,SO);N.ocho={C:[b],tira:[[0,'i'],[0,'f']]};}
{const b=plano(OCHO,SO,.8),w=.62,a=paralela(b,w),c=paralela(b,-w),e=b[b.length-1];const arc=[];for(let i=1;i<24;i++){const t=Math.PI/2-Math.PI*i/24,ab=.62+2.2*Math.sin(Math.PI*i/24)**.6;arc.push([e[0]+5*Math.cos(t),e[1]+Math.sin(t)*ab,0])}
 const X=remu(a,300),Y=remu(c,300).reverse();N.presilla={C:[[...X,...cr([X[299],[19,1.9,0],[22,1.4,0],[23.2,.2,0],[22,-1,0],[19,-1.5,0],Y[0]],14).slice(1,-1),...Y]],tira:[[0,'i'],[0,'f'],[0,.5,{m:1}]],doble:1,o:{acerca:-8}};
 const pal={r:1.6,eje:2,o:[21,.2,0]};N.aplicado={C:[[...X,...cr([X[299],[19,2,0],[21,2.5,0],[23.2,.2,0],[21,-2.1,0],[19,-1.6,0],Y[0]],14).slice(1,-1),...Y]],tubos:[pal],tira:[[0,'i'],[0,'f']],o:{acerca:-8}};
 N.empalmado={C:[X,Y],tira:[[0,'i'],[0,'f'],[1,'i'],[1,'f']]};
 // doble presilla: dos orejas por el ojo derecho y el seno vuelve por delante hasta rodear los chicotes
 const q=b.findIndex((p,i)=>i>b.length*.7&&p[0]>1.2&&p[1]>-2.6&&i>b.length*.75);
 const oreja=(P,s)=>{const H=P.slice(0,P.findIndex((p,i)=>i>P.length*.75&&p[0]>9));const e=H[H.length-1];return[H,e]};
 const bd=plano([[-15,0],[-8,0],[-4,.8],[0,2.4],[3.6,3.6],[7,2.3],[7.9,-.8],[6.2,-3.9],[3,-3.9],[0,-.2],[-2.6,3.2],[-5.6,3.4],[-7.6,.8],[-6.8,-2.6],[-4,-4.6],[-.8,-4],[2.4,-1.6],[6,-.4],[10,0],[16,0]],SO,.85);
 const mk=(s,fin)=>{const P=paralela(bd,s*w),[Q,e]=oreja(P,s),y=s*2.2;
   const vuelta=[[13,e[1]+s*.9,0],[18,y+s*1.6,0],[20.5,y+s*.6,0],[18,y-s*.9,-.2],[13,e[1]+s*.9,-1.2],[9.4,-.2+s*1.5,-2.2],[6.9,-.4+s*1.75,-2],[5,-.6+s*1.85,0],[3.2,-.4+s*1.5,2.1],[1.4,-.1+s*.8,2.9]];
   return cr([...remu(Q,120),...vuelta,...fin(s)],6)};
 const cu=s=>[[-2,0+s*.7,3],[-6.5,s*1.1,2.9],[-10.2,s*1.9,2],[-11.2,s*2.3,0],[-11.4,s*1.2,-1.5]],su=s=>[[.9,1.5+s*.7,3.8],[1.2,4.5+s*.9,4],[1.2,7.5+s*1.3,4],[1.1,9.3+s*.7,4]].map(([x,y,z])=>[x+s*.9,y-s*.7,z]);
 const jun=f=>{const A=mk(1,f),B=mk(-1,f).reverse();const a=A[A.length-1],c=B[0],m=[(a[0]+c[0])/2-(f===cu?.3:0),(a[1]+c[1])/2+(f===su?.8:0),(a[2]+c[2])/2-(f===cu?.3:0)];return[...A,...cr([a,m,c],10).slice(1,-1),...B]};
 const su5=s=>[...su(s).slice(0,2),[1.8,6.2+s*1.2,3.3],...su(s).slice(2)];
 const abre=s=>[[4,s*4.2,4.6],[10,s*6.4,5],[17,s*6.2,4.6],[22,s*4.2,4],[24.5,s*1.6,3.6]],atras=s=>[[2,s*5.4,3.4],[4,s*7,0],[7,s*6.6,-3.6],[10,s*4.6,-5.4],[11.5,s*1.7,-5.8]],casi=s=>[[-3,s*4.4,3.4],[-7,s*5,2],[-9.5,s*4.6,-.6],[-10.5,s*3.2,-3],[-10.8,s*1.3,-3.8]];
 const ET=[su5,abre,atras,casi,cu].map(jun);const T=jun(cu);let ia=0,ib=0;T.forEach((p,i)=>{if(i<T.length/2&&p[0]>T[ia][0])ia=i;if(i>T.length/2&&(ib===0||p[0]>T[ib][0]))ib=i});const s=[0];for(let i=1;i<T.length;i++)s.push(s[i-1]+S.len3(T[i],T[i-1]));const L=s[s.length-1];
 N.doble={C:[T],medio:ET,tira:[[0,'i'],[0,'f'],[0,s[ia]/L,{m:1}],[0,s[ib]/L,{m:1}]],base:bd,o:{acerca:-6}};}
const pesc=(v,x0)=>{ // viene de la izquierda junto al alma, vuelve envolviendo v vueltas y el chicote sale por dentro
 const P=[[-16,0,.55],[-4,0,.55],[x0,0,.55],[x0+2+v*1.3,0,.6]],r=1.95,xa=x0+3+v*1.3,n=v*10;P.push([xa+.9,.2,1.5]);for(let i=0;i<=n;i++){const a=Math.PI/2-2*Math.PI*i/10;P.push([xa-.2-i/n*(v*1.35+.4),r*Math.cos(a),r*Math.sin(a)])}
 const e=P[P.length-1];P.push([e[0]-1.1,1.3,1.2],[e[0]-.9,1.05,.2],[x0+2,.95,-.05],[xa+1,1,-.05],[xa+4,1.1,0],[xa+10,1.4,0]);return cr(P,10)};
N.simple={C:[pesc(1,-2),[[-16,0,-.5],[16,0,-.5]]],tira:[[0,'i'],[0,'f',{sigue:[.35,.65]}],[1,'i'],[1,'f']],o:{estira:1.06}};
{const A=pesc(2,-1.15),B=A.map(([x,y,z])=>[-x,y,-z]);B.forEach(p=>p[1]=-p[1]);const g=A.map(([x,y,z])=>[-x,-y,z]);// giro de 180° en el eje z conserva el sentido de las vueltas
 const B2=A.map(([x,y,z])=>[-x,y,-z]);N.pescador={C:[A,B2],tira:[[0,'i',{t:-1.6}],[0,'f',{sigue:[.35,.65]}],[1,'i',{t:1.6}],[1,'f',{sigue:[.35,.65]}]],o:{estira:1.08,hondo:.13,relaja:2500}};}
{const R=1.5,t=(x,a,r=R+.62)=>[x,r*Math.sin(a),r*Math.cos(a)],pi=Math.PI,W=[[-.6,-14,2.3],[-.6,-5,2.3]];// a=0 al frente, crece hacia arriba
 for(let a=0;a<=1.55*pi;a+=pi/5)W.push(t(-.6-1.3*a/(1.55*pi),a));W.push(t(-1.8,1.78*pi,R+1.1),t(-.8,1.93*pi,R+1.9),t(.8,2.07*pi,R+1.9),t(1.8,2.25*pi,R+1.1));for(let a=2.5*pi;a<=4*pi+.01;a+=pi/5)W.push(t(1.9-1.3*(a-2.5*pi)/(1.5*pi),a));W.push([.6,5,2.3],[.6,14,2.3]);
 N.ballestrinque={C:[cr(W,10)],tubos:[{r:R,eje:0,o:[0,0,0]}],tira:[[0,'i'],[0,'f']]};}
{N.dinamico={C:[cr([[-.9,-15,-1],[-.9,-6,-1.3],[-.9,-2,-2],[-.9,0,-2.1],[-.95,1.6,-1.4],[-1,2.2,0],[-1.1,1.5,1.6],[-1.1,0,2.2],[-1,-2.2,2.1],[-.5,-4.3,1.3],[.7,-4.9,.9],[1.9,-4,1.4],[2.3,-2,2.1],[2.3,0,2.2],[2.1,1.5,1.6],[1.8,2.2,0],[1.4,1.5,-1.6],[1.1,0,-2.1],[.9,-1.6,-1.6],[.8,-2.7,0],[.7,-3.6,1.6],[.7,-5.2,2.5],[.8,-8,2.4],[1,-15,2]],12)],tubos:[{r:1.3,eje:0,o:[0,0,0]}],tira:[[0,'i'],[0,'f']]};}
const prus=v=>{const R=.9,r=R+.62,pi=Math.PI,U=[];/* mitad de arriba, de la salida al puente */ U.push([16,.62,1.5],[6,.62,1.6],[2.4,.62,1.6]);const n=v*10;for(let i=0;i<=n-1;i++){const a=pi/2+2*pi*i/10;U.push([r*Math.cos(a),.62+1.2*i/10,r*Math.sin(a)])}U.push([1.5,.62+1.2*(v-.05),1.5],[.75,.62+1.2*v,2.5],[.45,1.2*v*.6,3]);
 return cr([...U,[.4,0,3.1],...U.slice().reverse().map(([x,y,z])=>[x,-y,z])],10)};
for(const v of[1,2])N['prusik'+v]={C:[prus(v)],tubos:[{r:.9,eje:1,o:[0,0,0]}],tira:[[0,'i'],[0,'f']]};
{const b=plano(SIMPLE.map(([x,y])=>[x>7?x:x*1.25,y*1.25]),SS,1.25),d=.55;N.agua={C:[remu(b.map(([x,y,z])=>[x,y,z-d]),300),remu(b.map(([x,y,z])=>[x,y,z+d]),300).reverse()],tira:[[0,'i'],[0,'f'],[1,'i'],[1,'f']]};}
module.exports=N;
if(require.main===module){const q=process.argv.slice(2),ks=q.length?q:Object.keys(N);for(const k of ks){const t0=Date.now(),n=N[k],tb=(n.tubos||[]).map(t=>{const a=t.o.slice(),b=t.o.slice();a[t.eje]-=25;b[t.eje]+=25;return remu([a,b],60)});const d0=det([...n.C,...tb]),r=aprieta(n.C,n.tira,n.tubos,n.o),f=r.fr[r.fr.length-1],tb1=(n.tubos||[]).map((t,i)=>{const o=r.tf[r.tf.length-1][i],a=o.slice(),b=o.slice();a[t.eje]-=25;b[t.eje]+=25;return remu([a,b],60)}),d1=det([...f,...tb1]);
  console.log(k,'det',d0,d1,d0===d1?'ok':'*** CAMBIÓ','inicio',r.ini0.toFixed(2),'salto',r.sal.toFixed(2),r.fin,r.k.toFixed(2),'min',r.peor.toFixed(2),'pasos',r.pasos,'cuadros',r.fr.length,(Date.now()-t0)+'ms');fs.writeFileSync(__dirname+'/s_'+k+'.json',JSON.stringify({C0:n.C,medio:n.medio,fr:r.fr,tf:r.tf}))}}
