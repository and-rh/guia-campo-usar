// Nudos en 3D. La forma sale de nudos-datos.js (simulación de cuerda); aquí se dibuja, se arma por pasos y se aprieta.
// v: tramo visible de cada cuerda. {d:h} = avanza el seno doblado; {m:h} = las dos puntas salen desde el medio.
const CU=[0x2f74dd,0xf58a1f],PUNTA=0xd01f2e;
const NU=[
 {id:'ocho',t:'Ocho simple',u:'Tope al final de la cuerda y comienzo de otros ochos',c:'[B3:7]',g:'figura 8',lo:[0,0,11,7],ap:4.2,
  p:[['Haz el primer seno','Devuelve la punta y crúzala por encima de la cuerda firme.',[.57]],['Rodea la cuerda firme','Pasa la punta por debajo de la cuerda firme, hacia el otro lado.',[.72]],['Entra en el primer seno','Mete la punta por el primer seno, desde arriba, y sácala por el otro lado. Queda un 8.',[1]]],
  us:['Comenzar el ocho aplicado y el empalmado. [B3:7]','Tope al final de la cuerda, para que nadie se pase de largo al bajar. [B3:7]','Tope arriba, para que la cuerda no se escape por el equipo. [B3:7]'],oj:['Deja las hebras ordenadas, sin cruces de más, y tira de las dos puntas. [B3:6]']},
 {id:'presilla',t:'Ocho con presilla',u:'Enganchar personas, camillas y líneas',c:'[B3:7]',g:'lazo gaza figura 8',lo:[4,0,14,7],ap:5.2,
  p:[['Dobla la cuerda','Junta dos tramos y trabaja con la cuerda doble. El extremo doblado es el que avanza.',[{d:.14}]],['Haz el primer seno','Devuelve el extremo doblado y crúzalo por encima de la cuerda firme.',[{d:.265}]],['Rodea la cuerda firme','Pásalo por debajo de la cuerda firme, hacia el otro lado.',[{d:.335}]],['Entra en el primer seno','Mételo por el primer seno y sácalo. Ese extremo es la presilla.',[{d:.5}]]],
  us:['Líneas de seguridad, personas que se bajan, camillas y otros equipos, y líneas de anclaje. [B3:7]'],oj:['Las dos hebras van juntas y paralelas en todo el nudo. [B3:6]','Haz un nudo de seguridad con la punta, lo más cerca posible. [B3:4]']},
 {id:'doble',t:'Ocho con doble presilla',u:'Anclar en dos puntos',c:'[B3:7]',g:'orejas conejo ecualizado',lo:[4,0,16,9],ap:5.6,
  p:[['Empieza el ocho con la cuerda doble','Igual que el ocho con presilla: cruza el extremo doblado por encima de la cuerda firme.',[{d:.17}]],['Rodea la cuerda firme','Pásalo por debajo, hacia el otro lado.',[{d:.215}]],['Saca dos orejas','Mete las dos hebras por el primer seno, pero no saques el extremo doblado: quedan dos orejas a un lado y el seno arriba.',0,'m',0],['Abre el seno y pásalo por las orejas','Abre el seno. Las dos orejas pasan por dentro de él.',0,'m',1],['Llévalo por detrás','Sigue con el seno por detrás del nudo.',0,'m',2.2],['Abraza la cuerda firme','El seno termina rodeando la cuerda firme, al otro lado de las orejas.',0,'m',4]],
  us:['Anclarse desde dos puntos diferentes. [B3:7]','Hacer un anclaje ecualizado. [B3:7]','También líneas de seguridad, personas que se bajan y camillas. [B3:7]'],oj:['Ajusta el largo de las dos orejas antes de apretar.','Ordena las hebras y aprieta tirando de todos los extremos. [B3:6]']},
 {id:'aplicado',t:'Ocho aplicado',u:'Rodear un árbol, un poste o un anclaje cerrado',c:'[B3:8]',g:'trazado reconstruido arbol poste',lo:[4,0,14,7],ap:5.4,ce:[6,0,0,10.5,6],
  p:[['Haz un ocho simple','Hazlo lejos de la punta, para que alcance a dar la vuelta y volver.',[.42]],['Rodea el anclaje','Pasa la punta alrededor del poste o del árbol.',[.555]],['Sigue el mismo camino de vuelta','Entra por donde salió la cuerda y ve pegado a la primera hebra.',[.77]],['Completa el recorrido','Sigue cada curva del primer nudo hasta salir junto a la cuerda firme.',[1]]],
  us:['Anclarse a algo alto o cerrado, donde no se puede pasar un lazo ya hecho. [B3:8]'],oj:['No lo confundas con el ocho empalmado. Aquí es una sola cuerda que vuelve. [B3:8]','Las hebras van paralelas, sin montarse. [B3:6] [B3:8]']},
 {id:'empalmado',t:'Ocho empalmado',u:'Unir dos cuerdas',c:'[B3:8]',g:'union flamenco',lo:[0,0,13,7],ap:4.6,
  p:[['Haz un ocho simple','Con la primera cuerda, la azul.',[1,0]],['Entra con la otra cuerda','La naranja viene desde el lado contrario. Entra junto a la punta azul.',[1,.35]],['Sigue el contorno','Copia cada curva del primer nudo, pegada a la hebra azul.',[1,.7]],['Sal por el otro lado','La punta naranja sale junto a la cuerda azul firme.',[1,1]]],
  us:['Unir dos cuerdas. [B3:8]','Cerrar una cuerda como anilla, uniendo sus dos extremos. [B3:8]'],oj:['Practica primero con dos cuerdas de distinto color, como en este dibujo. [B3:8]','Las puntas entran desde direcciones opuestas. [B3:8]']},
 {id:'simple',t:'Nudo simple',u:'Asegurar otro nudo y comenzar el de agua',c:'[B3:6]',g:'seguridad medio nudo',lo:[2,0,9,5],ap:4,
  p:[['Pon la punta junto a la cuerda','La azul es la punta que sobra. La naranja es la cuerda firme.',[.38,1]],['Da una vuelta','Envuelve la cuerda firme con la punta y vuelve hacia atrás.',[.62,1]],['Pasa por dentro','Mete la punta por dentro de la vuelta.',[1,1]]],
  us:['Nudo de seguridad para otros nudos. [B3:6]','Comienzo del nudo de agua. [B3:6]'],oj:['Como seguro, apriétalo bien y déjalo pegado al nudo que protege. [B3:6]']},
 {id:'pescador',t:'Doble pescador',u:'Asegurar otros nudos',c:'[B3:6]',g:'cordin anilla',lo:[0,0,10,5],ap:5.4,ce:[0,0,0,8,5],
  p:[['Junta las dos puntas','Vienen desde lados contrarios. Con la azul, empieza a envolver la naranja.',[.38,1,'r']],['Da dos vueltas','Las vueltas van hacia atrás, hacia la punta naranja.',[.8,1,'r']],['Pasa por dentro','Mete la punta azul por dentro de sus dos vueltas.',[1,1,'r']],['Haz lo mismo con la otra','La naranja da dos vueltas sobre la azul y pasa por dentro.',[1,1]]],
  us:['Nudo de seguridad para otros nudos. [B3:6]'],oj:['Bien hecho, las vueltas quedan planas por una cara y como una doble X por la otra. [B3:6]','Cada punta sale por el lado contrario al que entró. [B3:6]','Después de una carga puede costar desatarlo. [B3:6]']},
 {id:'ballestrinque',t:'Ballestrinque',u:'Amarrar la camilla y hacer tracción',c:'[B3:8]',g:'poste camilla',lo:[0,0,8,9],ap:4.4,th:.35,
  p:[['Da una vuelta al poste','Pasa la cuerda por encima y por detrás.',[.43]],['Cruza por delante','Cruza la cuerda sobre la primera vuelta.',[.57]],['Da otra vuelta','Pasa de nuevo por detrás, al otro lado del cruce.',[.74]],['Mete la punta bajo el cruce','La punta sale por debajo del cruce. Las dos puntas quedan paralelas.',[1]]],
  us:['Asegurar un peso y hacer tracción. [B3:8]','Tracción en un sistema de cintas en camilla. [B3:8]'],oj:['Asegura la punta libre con un nudo de seguridad. [B3:8]','En trabajos de fuerza, no lo dejes sin un rescatista que lo vigile. [B3:8]']},
 {id:'dinamico',t:'Dinámico (Munster)',u:'Frenar en la línea de seguridad',c:'[B3:9]',g:'munter italiano freno mosqueton',lo:[0,-3.5,8,11],ap:5.6,th:.45,
  p:[['Pasa la cuerda por el mosquetón','Entra desde atrás y sale hacia adelante.',[.44]],['Crúzala por delante','La cuerda da la vuelta por delante de la que entra.',[.58]],['Vuelve al mosquetón','Entra otra vez, ahora desde adelante hacia atrás.',[.74]],['Sal por el seno','La cuerda sale hacia adelante por dentro del seno. Ese lado es el que frena.',[1]]],
  us:['Frenar una posible caída de la carga en la línea de seguridad. [B3:9]'],oj:['No lo uses como sistema de descenso controlado. [B3:9]','Es de emergencia o para usos cortos. Prefiere otros sistemas de freno. [B3:9]']},
 {id:'prusik',t:'Prusik',u:'Bloquear y regular sobre otra cuerda',c:'[B3:9]',g:'cordin bloqueador autobloqueante',da:'prusik2',lo:[3,0,10,7],ap:5,th:.6,
  p:[['Cruza el cordín sobre la cuerda','Es un cordín cerrado en anilla. Pon un extremo doblado sobre la cuerda firme.',[{m:.07}],'prusik1'],['Da la primera vuelta','Lleva el resto por detrás de la cuerda y pásalo por dentro del seno.',[{m:.5}],'prusik1'],['Da la segunda vuelta','Repite por dentro de la primera vuelta. Las dos hebras salen juntas por el centro, bajo el seno.',[{m:.5}],'prusik2']],
  us:['Regular el largo de los arneses de la camilla. [B3:9]','Freno y seguro en sistemas de tracción. [B3:9]','Reemplaza al ascendedor mecánico. [B3:9]'],oj:['El cordín debe ser más delgado que la cuerda. [B3:9]','BRU limita a dos vueltas, como en este dibujo [B3:9]. La lámina de GOA muestra tres [G:6-28]. Sigue la norma de tu grupo.','Si se aprieta durante un descenso, puede que no se suelte. [B3:9]']},
 {id:'agua',t:'Nudo de agua',u:'Unir cintas. Solo cintas',c:'[B3:9]',g:'cinta tubular anilla',cin:1,lo:[0,2,11,7.5],qf:3,ce:[.5,1.8,0,8,5.5],fi:'Ordena las cintas, sin torcerlas, y tira de las cuatro puntas. Aquí está a medio apretar, para que se vean las dos cintas.',
  p:[['Haz un nudo simple en una cinta','Con la cinta azul, sin torcerla.',[1,0]],['Entra con la otra cinta','La naranja viene desde el lado contrario. Entra junto a la punta azul.',[1,.35]],['Sigue el mismo camino','Va plana sobre la azul en todo el recorrido.',[1,.7]],['Sal por el otro lado','La punta naranja sale junto a la cinta azul firme.',[1,1]]],
  us:['Unir dos cintas o cerrar una como anilla. [B3:9]','Confeccionar el arnés. [B3:9]'],oj:['Nunca en cuerda redonda: se puede soltar. [B3:10]','Deja al menos 5 cm de cinta en cada punta, con el nudo ya apretado. [B3:10]','Una cinta torcida dentro del nudo resbala con poca carga. [B3:10]','Revísalo seguido, porque tiende a soltarse. Más seguro con un nudo de seguridad en cada punta. [B3:10]']}];

function trama(cinta){const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,64,64);
  if(cinta){g.fillStyle='rgba(0,0,0,.13)';for(let x=0;x<64;x+=8)g.fillRect(x,0,3,64);}
  else{g.strokeStyle='rgba(0,0,0,.26)';g.lineWidth=3;for(let i=-4;i<9;i++){g.beginPath();g.moveTo(i*16,0);g.lineTo(i*16+64,64);g.moveTo(i*16+8,64);g.lineTo(i*16+72,0);g.stroke()}}
  const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;return t}
const v3={s:(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],d:(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],x:(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],u:a=>{const l=Math.hypot(a[0],a[1],a[2])||1;return[a[0]/l,a[1]/l,a[2]/l]},l:(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t]};
// curva suave que pasa por todos los puntos
function suave(P,n){const o=[];for(let i=0;i<P.length-1;i++){const a=P[i-1]||P[i],b=P[i],c=P[i+1],d=P[i+2]||c;for(let j=0;j<n;j++){const t=j/n,q=t*t,u=q*t;o.push([0,1,2].map(k=>.5*(2*b[k]+(c[k]-a[k])*t+(2*a[k]-5*b[k]+4*c[k]-d[k])*q+(3*b[k]-a[k]-3*c[k]+d[k])*u)))}}o.push(P.at(-1));return o}
// tubo con tapas. nor: dirección del grosor en cada punto (cinta plana)
function tubo(P,r,{s0=0,nor,gr,cer}={}){const n=P.length,K=nor?14:12,V=[],N=[],U=[],I=[];let e=null,s=s0;
  for(let i=0;i<n;i++){const t=v3.u(v3.s(P[cer?(i+1)%n:Math.min(n-1,i+1)],P[cer?(i+n-1)%n:Math.max(0,i-1)]));if(i)s+=Math.hypot(...v3.s(P[i],P[i-1]));
    let w=nor?nor[i]:e||(Math.abs(t[2])<.8?[0,0,1]:[0,1,0]);const k=v3.d(w,t);e=v3.u([w[0]-t[0]*k,w[1]-t[1]*k,w[2]-t[2]*k]);const b=v3.x(t,e);
    for(let j=0;j<=K;j++){const a=j/K*2*Math.PI,c=Math.cos(a),q=Math.sin(a);let x=c*r,y=q*r,nx=c,ny=q;if(nor){x=gr*Math.sign(c)*Math.abs(c)**.35;y=r*Math.sign(q)*Math.abs(q)**.6;nx=c*1.6;ny=q*.6}
      V.push(P[i][0]+e[0]*x+b[0]*y,P[i][1]+e[1]*x+b[1]*y,P[i][2]+e[2]*x+b[2]*y);N.push(...v3.u([e[0]*nx+b[0]*ny,e[1]*nx+b[1]*ny,e[2]*nx+b[2]*ny]));U.push(s/1.6,j/K*2)}
    if(i)for(let j=0;j<K;j++){const a=(i-1)*(K+1)+j,c=i*(K+1)+j;I.push(a,a+1,c,c,a+1,c+1)}}
  if(!cer)for(const[i,g]of[[0,-1],[n-1,1]]){const t=v3.u(v3.s(P[Math.min(n-1,i+1)],P[Math.max(0,i-1)])).map(x=>x*g),o=V.length/3;V.push(...P[i].map((x,k)=>x+t[k]*(nor?0:r*.25)));N.push(...t);U.push(0,0);for(let j=0;j<=K;j++){const q=(i*(K+1)+j)*3;V.push(V[q],V[q+1],V[q+2]);N.push(...t);U.push(0,0)}for(let j=0;j<K;j++)g>0?I.push(o,o+1+j,o+2+j):I.push(o,o+2+j,o+1+j)}
  const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.Float32BufferAttribute(V,3));G.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));G.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));G.setIndex(I);return G}

class VisorNudo extends Visor{
  constructor(){super();this.r.domElement.setAttribute('aria-label','Nudo en 3D. Flechas para girar, más y menos para acercar.');const m=(c,t)=>{const x=new THREE.MeshLambertMaterial({color:c,map:t||null,side:THREE.DoubleSide});x.fijo=1;return x};
    this.tc=trama(0);this.ti=trama(1);this.mt={c:CU.map(c=>m(c,this.tc)),i:CU.map(c=>m(c,this.ti)),p:m(PUNTA),a:m(0x8b949c),s:m(0x9b7a55),g:m(0x8f9a55,this.tc)};this.ms=[];this.ro2=[]}
  nudo(n){this.n=n;this.M=n;this.ds=1;this.pan.set(0,0,0);this.e=this.estado(-1);this.arma();this.ajusta();this.pinta()}
  estado(i){const n=this.n,p=n.p[i],D=NDAT[p&&/^prusik/.test(p[3])?p[3]:n.da||n.id];
    if(!p)return{D,k:'f',q:i<0||i>=n.p.length?this.n.qf??D.f.length-1:0,v:[1,1],cam:this.cerca(D)};
    return{D,k:p[3]==='m'?'m':'f',q:p[4]||0,v:p[2]||[1,1],cam:[n.lo[0],n.lo[1],0,n.lo[2],n.lo[3]]}}
  cerca(D){if(this.n.ce)return this.n.ce;if(D.cen)return D.cen;const P=[];for(const c of D.f.at(-1))for(let i=0;i<c.length;i+=3)P.push([c[i]/100,c[i+1]/100,c[i+2]/100]);// centro del nudo: donde hay más cuerda junta
    let b=-1,m;for(const p of P){const q=P.filter(x=>Math.hypot(...v3.s(x,p))<2.6);if(q.length>b){b=q.length;m=q.reduce((a,x)=>[a[0]+x[0]/q.length,a[1]+x[1]/q.length,a[2]+x[2]/q.length],[0,0,0])}}return D.cen=[...m,this.n.ap*1.15,this.n.ap]}
  va2(i){const a=this.e,b=this.estado(i),sig=this.n.p[i]&&i>0?this.estado(i-1):null;let d=a;
    if(a.D!==b.D||a.k!==b.k)d=sig&&sig.D===b.D&&sig.k===b.k?sig:{...b,v:b.v.map(v=>v.m?{m:.19}:v)};
    if(sig&&sig.D===b.D&&sig.k===b.k&&i===this.ui+1&&a.q<=b.q)d={...sig,cam:a.cam};d={...d,cam:a.cam};this.ui=i;
    if(!MOV){this.e=b;this.arma();this.ajusta();return this.pinta()}
    const num=v=>typeof v==='object'?v.d??v.m:v||0,mez=(x,y,t)=>{if(y==='r'||x==='r')return y;const z=num(x)+(num(y)-num(x))*t;return y?.d!=null?{d:z}:y?.m!=null?{m:z}:z},t0=performance.now(),T=i<0||i>=this.n.p.length?2200:b.k==='m'?1500:1700;
    const f=()=>{if(this.an2!==f)return;const t=Math.min(1,(performance.now()-t0)/T),s=t<.5?2*t*t:1-2*(1-t)**2;this.e={...b,q:d.q+(b.q-d.q)*s,v:b.v.map((y,j)=>mez(d.v[j]??y,y,s)),cam:b.cam.map((y,j)=>d.cam[j]+(y-d.cam[j])*Math.min(1,s*1.4))};this.arma();this.ajusta();this.pinta();if(t<1)requestAnimationFrame(f);else this.e=b};this.an2=f;f()}
  puntos(c){const{D,k,q}=this.e,F=D[k],i=Math.min(F.length-2,Math.floor(q)),t=q-i,A=F[i][c],B=F[i+1][c],o=[];for(let j=0;j<A.length;j+=3)o.push([0,1,2].map(x=>(A[j+x]+(B[j+x]-A[j+x])*t)/100));return o}
  arma(){for(const o of[...this.gr.children]){o.geometry.dispose();this.gr.remove(o)}const{D,q,v,k}=this.e,n=this.n,F=D[k],cin=n.cin,pone=(g,m)=>this.gr.add(new THREE.Mesh(g,m)),T=[];
    for(let c=0;c<F[0].length;c++)T.push(suave(this.puntos(c),F[0][c].length>700?2:4));
    const nor=cin&&T.map((P,c)=>{const O=T[1-c],o=P.map((p,i)=>{const z=O[O.length-1-Math.round(i*(O.length-1)/(P.length-1))];return v3.u(v3.s(z,p))});return o.map((_,i)=>{let a=[0,0,0];for(let j=-6;j<=6;j++){const w=o[Math.max(0,Math.min(o.length-1,i+j))];a=a.map((x,q)=>x+w[q])}return v3.u(a).map(x=>c?-x:x)})});
    T.forEach((P,c)=>{let w=v[c]??1;const N=P.length-1,cor=(a,b,inv)=>{const i0=Math.max(0,Math.floor(a*N)),i1=Math.min(N,Math.floor(b*N)),Q=P.slice(i0,i1+1),f=b*N-i1;if(f>.02&&i1<N)Q.push(v3.l(P[i1],P[i1+1],f));return Q},mat=(cin?this.mt.i:this.mt.c)[n.id==='prusik'?1:c];
      if(w===0||w==null)return;if(c===1&&v[2]==='r'){const Q=suave([[16,0,-.5],[6,.1,-.5],[0,0,-.5],[-14.4,0,-.5]],14);pone(tubo(Q,.5),mat);return}
      let Q,ps=[];
      if(w.d!=null){if(w.d>.498)Q=P;else{const A=cor(0,w.d),B=cor(1-w.d,1),a=A.at(-1),b=B[0],t=v3.u(v3.s(a,A.at(-3)||a)),m=v3.l(a,b,.5),l=Math.hypot(...v3.s(a,b))*.5;Q=[...A,...[1,2,3,4,5,6].map(i=>{const g=Math.PI*i/7;return v3.l(v3.l(a,b,(1-Math.cos(g))/2),v3.l(a,b,(1-Math.cos(g))/2).map((x,k)=>x+t[k]*Math.max(l,1.2)),Math.sin(g))}),...B]}}
      else if(w.m!=null)Q=w.m>.498?P:cor(.5-w.m,.5+w.m);else{Q=w>=1?P:cor(0,w);if(!(n.id==='simple'&&c))ps=[Q]}
      if(Q.length<3)return;
      if(w.d!=null||n.id==='doble'||n.id==='presilla'){const M=Q.length>>1,rg=(s)=>{let i=M,j=M,a=0;while(a<s&&i>1&&j<Q.length-2){a+=Math.hypot(...v3.s(Q[i],Q[i-1]));i--;j++}return[i,j]},[i,j]=rg(1.3);
        if(n.id==='doble'){const[a,b]=w.d!=null&&w.d<.498?[i,j]:rg(k==='m'?15:17);pone(tubo(Q.slice(0,a+1),.5),mat);pone(tubo(Q.slice(b),.5),mat);if(a<i){pone(tubo(Q.slice(a,i+1),.5),this.mt.c[1]);pone(tubo(Q.slice(j,b+1),.5),this.mt.c[1])}}else pone(tubo(Q,.5),mat);
        if(k==='m'||w.d!=null)pone(tubo(Q.slice(i,j+1),.53),this.mt.p);else if(n.id==='doble')pone(tubo(Q.slice(i,j+1),.5),this.mt.c[1]);return}
      if(cin){const a=nor[c].slice(0,Q.length);while(a.length<Q.length)a.push(a.at(-1));const O=T[1-c],ac=.36;// acerca las dos cintas hasta tocarse
        Q=Q.map((p,i)=>{const z=O[O.length-1-Math.round(i*(O.length-1)/(P.length-1))],l=Math.hypot(...v3.s(z,p)),k=Math.max(0,(l-.34)/2)/(l||1);return v3.l(p,z,k)});pone(tubo(Q,c?.84:1.08,{nor:a,gr:.15}),mat);const u=Q.length-1;if(u>6){let i=u,s=0;while(i>1&&s<1.1){s+=Math.hypot(...v3.s(Q[i],Q[i-1]));i--}pone(tubo(Q.slice(i),c?.87:1.11,{nor:a.slice(i),gr:.18}),this.mt.p)}return}
      pone(tubo(Q,.5),mat);
      for(const R of ps){let i=R.length-1,s=0;while(i>1&&s<1.1){s+=Math.hypot(...v3.s(R[i],R[i-1]));i--}pone(tubo(R.slice(i),.55),this.mt.p)}});
    D.t.forEach(t=>{const i=Math.min(t.o.length-2,Math.floor(q)),a=v3.l(t.o[i],t.o[i+1],q-i).map(x=>x/100);if(n.id==='dinamico'){const C=[];const Y=13,X=5.2,r=3.2;for(const[x,y,g]of[[X-r,r,-90],[X-r,Y-r,0],[r-X,Y-r,90],[r-X,r,180]])for(let j=0;j<=8;j++){const h=(g+j*90/8)*Math.PI/180;C.push([x+r*Math.cos(h),y+r*Math.sin(h),0])}pone(tubo(C,t.r,{cer:0}),this.mt.a);pone(tubo([C.at(-1),v3.l(C.at(-1),C[0],.5),C[0]],t.r),this.mt.a);return}
      const L=n.id==='prusik'?15:n.id==='aplicado'?7:9,A=a.slice(),B=a.slice();A[t.e]-=L;B[t.e]+=L;pone(tubo([A,v3.l(A,B,.3),v3.l(A,B,.7),B],t.r),n.id==='prusik'?this.mt.g:this.mt.s)})
    const c=this.e.cam;this.cen=new THREE.Vector3(c[0],c[1],c[2])}
  cabe(){const c=this.e?.cam;if(!c)return 60;const v=Math.tan(this.cam.fov*Math.PI/360),b=this.bajo?110:20;return Math.max(c[3]/(v*this.cam.aspect),c[4]/(v*(1-b/this.h)))*1.04}
  pone(){} rotulos(){} toca(){} limpia(){} carga(){}
}
let VN=null;
function indiceNu(){return`<ul class="mod">${NU.map(n=>fila('n-'+n.id,n.t,n.u,'n-'+n.id)).join('')}</ul>`}
function paginaNu(n){return`<div class="ap"><div class="esc" id="escena">${hayGL?'':sinGL}<div class="vis"><button id="mas" aria-label="Acercar">+</button><button id="men" aria-label="Alejar">−</button></div><div class="desc"><button id="gi">◀&#xFE0E; Girar</button><button id="apr">Ver suelto</button><button id="gd">Girar ▶&#xFE0E;</button></div></div>
  <div class="an pan"><div class="cab"><h1>${n.t}</h1><p>${n.u}. ${cita(n.c)}</p></div><div class="pa" id="pa"></div>
  <h2>Cuándo usarlo</h2><ul>${n.us.map(x=>`<li>${cita(x)}</li>`).join('')}</ul><h2>Cuidado</h2>${n.oj.map(x=>`<div class="ojo">${cita(x)}</div>`).join('')}<div class="ojo">Peinado, apretado y con nudo de seguridad. Si hay duda, que lo revise otro rescatista. ${cita('[B3:4] [B3:5] [B3:6]')}</div>
  <p class="n">Los pasos son un dibujo de la guía. La forma del nudo sigue la del manual. La punta que se mueve va en rojo.</p><a class="sgt" href="#f-nudos">Ver todos los nudos</a></div></div>`}
function montaNu(n){const fin=n.p.length;let i=-1,su=false;if(hayGL)try{VN||=new VisorNudo;VN.bajo=24;VN.th=n.th??.3;VN.ph=1.25;VN.nudo(n);VN.en($('#escena'))}catch(e){hayGL=false;$('#escena').insertAdjacentHTML('afterbegin',sinGL)}
  const bot=()=>$('#apr').textContent=i>=0&&i<fin||su?'Apretar':'Ver suelto';
  const pan=()=>{const p=n.p[i],u=i===fin;$('#pa').innerHTML=`<div class="ps ${i<0?'uno':''}"><button id="ant" ${i<0?'hidden':''}>Anterior</button><button id="sig" class="sig">${i<0?'Ver cómo se hace':u?'Empezar de nuevo':'Siguiente'}</button></div><div aria-live="polite">${i<0?`<p>Se hace en ${fin+1} pasos.</p>`:`<p class="n">Paso ${i+1} de ${fin+1}</p><h2>${u?'Peina y aprieta':p[0]}</h2><p>${u?(n.fi||'Ordena las hebras, que no se monten, y tira de todos los extremos.')+' '+cita('[B3:6]'):p[1]}</p>`}</div><h3>Todos los pasos</h3><ol class="ls">${[...n.p.map(x=>x[0]),'Peina y aprieta'].map((t,j)=>`<li><button data-j="${j}" ${j===i?'aria-current="step"':''}>${j+1}. ${t}</button></li>`).join('')}</ol>`;bot()};
  const ir=(j,nb)=>{i=j;su=false;if(hayGL)VN.va2(j);pan();if(!nb&&j>=0&&innerWidth<900)scrollBy({top:$('#pa').getBoundingClientRect().top-$('#escena').getBoundingClientRect().bottom,behavior:'instant'})};
  $('#pa').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.id==='sig')ir(i===fin?0:i+1);else if(b.id==='ant')ir(i-1);else if(b.dataset.j)ir(+b.dataset.j)};
  $('#apr').onclick=()=>{if(i>=0&&i<fin)return ir(fin,1);if(!hayGL)return;su=!su;su?VN.suelta():VN.va2(i);bot()};
  if(hayGL){$('#gi').onclick=()=>VN.gir(1);$('#gd').onclick=()=>VN.gir(-1);$('#mas').onclick=()=>VN.zoom(.8);$('#men').onclick=()=>VN.zoom(1.25)}pan()}
// suelto: el mismo nudo con las hebras separadas, para ver el recorrido
VisorNudo.prototype.suelta=function(){const n=this.n,E=this.estado;this.estado=i=>i===-9?{...E.call(this,-1),q:0,cam:[n.lo[0],n.lo[1],0,n.lo[2],n.lo[3]]}:E.call(this,i);this.va2(-9);this.estado=E};
VisorNudo.prototype.gir=function(s){this.va([this.th+s*Math.PI/4,this.ph])};
