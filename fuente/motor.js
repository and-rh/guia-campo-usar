// Visor 3D. Dibuja un Modelo de geo.js y solo repinta cuando algo cambia.
const MOV=!matchMedia('(prefers-reduced-motion:reduce)').matches;
const COL={'4×4':0xd9a35c,'2×4':0xecca8f,'2×6':0xe3ba7a,'1×4':0xf0d9ab,'Terciado':0xb9793c,cuna:0xff6a13,acero:0x6b737b};
const colorDe=p=>p.mat==='acero'||/Acero|Perno/.test(p.m)?COL.acero:/^Cuña/.test(p.n)?COL.cuna:/Terciado/.test(p.m)?COL.Terciado:COL[p.m]||COL['4×4'];
function veta(){const c=document.createElement('canvas');c.width=256;c.height=64;const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,256,64);
  let s=7;const r=()=>(s=(s*16807)%2147483647)/2147483647;for(let i=0;i<34;i++){g.strokeStyle=`rgba(90,45,10,${.05+r()*.17})`;g.lineWidth=.6+r()*1.6;const y=r()*64,a=r()*3;g.beginPath();for(let x=0;x<=256;x+=16)g.lineTo(x,y+Math.sin(x/256*Math.PI*2+a)*2);g.stroke()}
  const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;return t}
function solido(p){const A=p.p.map(q=>aMundo(p.f,q[0],q[1],p.a)),B=p.p.map(q=>aMundo(p.f,q[0],q[1],p.b)),n=A.length,c=[0,0,0];
  for(const q of[...A,...B])q.forEach((v,i)=>c[i]+=v/(2*n));
  const P=[],N=[],U=[],gl=Math.hypot(...p.g)||1,gu=[p.g[0]/gl,p.g[1]/gl];
  const uv=(q,w)=>[(q[0]*gu[0]+q[1]*gu[1])/90,(-q[0]*gu[1]+q[1]*gu[0]+w)/22];
  const tri=(a,b,d,ua,ub,ud)=>{const e=[0,1,2].map(i=>b[i]-a[i]),f=[0,1,2].map(i=>d[i]-a[i]);let m=[e[1]*f[2]-e[2]*f[1],e[2]*f[0]-e[0]*f[2],e[0]*f[1]-e[1]*f[0]];const l=Math.hypot(...m);if(l<1e-6)return;m=m.map(v=>v/l);
    if(m.reduce((s,v,i)=>s+v*(a[i]-c[i]),0)<0){m=m.map(v=>-v);[b,d,ub,ud]=[d,b,ud,ub]}P.push(...a,...b,...d);N.push(...m,...m,...m);U.push(...ua,...ub,...ud)};
  for(const[R,w]of[[A,p.a],[B,p.b]])for(let i=1;i<n-1;i++)tri(R[0],R[i],R[i+1],uv(p.p[0],w),uv(p.p[i],w),uv(p.p[i+1],w));
  for(let i=0;i<n;i++){const j=(i+1)%n,a=uv(p.p[i],p.a),b=uv(p.p[j],p.a),d=uv(p.p[j],p.b),e=uv(p.p[i],p.b);tri(A[i],A[j],B[j],a,b,d);tri(A[i],B[j],B[i],a,d,e)}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));g.userData.c=c;return g}
class Visor{
  constructor(){const r=this.r=new THREE.WebGLRenderer({antialias:true,alpha:true});r.setPixelRatio(Math.min(devicePixelRatio||1,2));r.domElement.className='lienzo';r.domElement.tabIndex=0;r.domElement.setAttribute('aria-label','Modelo 3D. Flechas para girar, más y menos para acercar.');
    this.cap=document.createElement('div');this.cap.className='capa';this.cap.setAttribute('aria-hidden','true');
    this.es=new THREE.Scene;this.cam=new THREE.PerspectiveCamera(32,1,5,8000);this.es.add(new THREE.HemisphereLight(0xffffff,0xb0a79c,2.1));const d=new THREE.DirectionalLight(0xffffff,2.1);d.position.set(3,6,5);this.es.add(d);const d2=new THREE.DirectionalLight(0xffffff,.7);d2.position.set(-5,2,-4);this.es.add(d2);
    this.tx=veta();this.gr=new THREE.Group;this.es.add(this.gr);this.th=.65;this.ph=1.2;this.ds=1;this.pan=new THREE.Vector3;this.t=0;this.tt=0;this.paso=-1;this.ver={cotas:false,clavos:true,nombres:false,entorno:true};this.sel=null;this.solo=null;
    this.ro=new ResizeObserver(()=>this.talla());this.gestos();matchMedia('(prefers-color-scheme:dark)').addEventListener('change',()=>this.pinta())}
  en(el){if(this.casa!==el){this.ro.disconnect();el.prepend(this.r.domElement,this.cap);this.casa=el;this.ro.observe(el);this.talla()}}
  talla(){const w=this.casa.clientWidth,h=this.casa.clientHeight;if(!w||!h)return;this.w=w;this.h=h;this.r.setSize(w,h);this.cam.aspect=w/h;this.cam.updateProjectionMatrix();this.ajusta();this.pinta()}
  limpia(){this.gr.traverse(o=>{o.geometry?.dispose();if(o.material&&!o.material.fijo)o.material.dispose()});this.gr.clear()}
  carga(M,mantener){this.limpia();this.M=M;this.ms=[];this.sel=null;this.solo=null;const bb=new THREE.Box3,v=new THREE.Vector3;
    const cg=new THREE.CylinderGeometry(.28,.28,2.6,6),ch=new THREE.CylinderGeometry(.95,.95,.5,10);cg.translate(0,-.2,0);ch.translate(0,1,0);
    for(const p of M.piezas){const G=new THREE.Group,g=solido(p),m=new THREE.MeshLambertMaterial({color:colorDe(p),map:p.mat==='acero'||/Acero|Perno/.test(p.m)?null:this.tx,polygonOffset:true,polygonOffsetFactor:1,polygonOffsetUnits:1}),me=new THREE.Mesh(g,m);me.userData.p=p;me.visible=!p.oculto;G.add(me);
      const ed=new THREE.LineSegments(new THREE.EdgesGeometry(g,20),new THREE.LineBasicMaterial({color:0x2a1a0c,transparent:true,opacity:.75}));ed.visible=!p.oculto;G.add(ed);
      let K=null;if(p.k.length){K=new THREE.Group;const mk=new THREE.MeshLambertMaterial({color:0x17181a});for(const ge of[cg,ch]){const I=new THREE.InstancedMesh(ge,mk,p.k.length);p.k.forEach((k,i)=>{const q=new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,1,0),new THREE.Vector3(...k.n).normalize());I.setMatrixAt(i,new THREE.Matrix4().compose(new THREE.Vector3(...k.p),q,new THREE.Vector3(1,1,1)))});K.add(I)}G.add(K)}
      this.gr.add(G);this.ms.push({p,G,me,ed,K,col:m.color.clone()});g.computeBoundingBox();bb.union(g.boundingBox)}
    this.ent=new THREE.Group;const cm=(o)=>{const m=new THREE.MeshLambertMaterial({color:0xa9a49c,transparent:true,opacity:o,depthWrite:false});return m};
    for(const c of M.ctx){const g=new THREE.BoxGeometry(c.x1-c.x0,c.y1-c.y0,c.z1-c.z0);g.translate((c.x0+c.x1)/2,(c.y0+c.y1)/2,(c.z0+c.z1)/2);this.ent.add(new THREE.Mesh(g,cm(.34)),new THREE.LineSegments(new THREE.EdgesGeometry(g),new THREE.LineBasicMaterial({color:0x77726b})));v.set(c.x0,c.y0,c.z0);}
    if(M.losa){const l=M.losa,a=rad(l.ang),c=Math.cos(a),s=Math.sin(a),f={o:[0,l.y0,0],u:[c,s,0],v:[-s,c,0],w:[0,0,1]},g=solido({p:rect(l.x0/c,l.x1/c,0,l.esp),a:l.z0,b:l.z1,f,g:[1,0]});this.ent.add(new THREE.Mesh(g,cm(.3)),new THREE.LineSegments(new THREE.EdgesGeometry(g,20),new THREE.LineBasicMaterial({color:0x77726b})))}
    const c=new THREE.Vector3;bb.getCenter(c);bb.getSize(v);
    if(M.escombro){let s=11;const r=()=>(s=s*16807%2147483647)/2147483647,[a,b]=M.escombro;for(let i=0;i<26;i++){const k=8+r()*16,g=new THREE.DodecahedronGeometry(k,0);g.scale(1,.55,1);g.rotateY(r()*6);const x=a+r()*Math.max(20,b-a),hh=(1-(x-a)/Math.max(20,b-a))*26;g.translate(x,k*.3+r()*hh*.6,(r()<.5?-1:1)*(18+r()*55));this.ent.add(new THREE.Mesh(g,new THREE.MeshLambertMaterial({color:0x9c968d,flatShading:true})))}}
    if(!M.sinPiso){const y=Math.min(0,...M.piezas.filter(p=>p.mat!=='acero'&&!/Acero/.test(p.m)).flatMap(p=>p.f===MARCOS.xz?[p.a]:p.p.map(q=>aMundo(p.f,q[0],q[1],p.a)[1]))),R=Math.max(v.x,v.z)*.75+60,g=new THREE.CircleGeometry(R,48);g.rotateX(-Math.PI/2);g.translate(c.x,y-.4,c.z);const pi=new THREE.Mesh(g,new THREE.MeshBasicMaterial({color:0x8d877e,transparent:true,opacity:.24,depthWrite:false}));pi.renderOrder=-1;this.ent.add(pi)}
    this.gr.add(this.ent);this.bb=bb;this.cen=c;this.esf=v.length()/2;if(!mantener){this.ds=1;this.pan.set(0,0,0)}this.ajusta();this.pone(this.paso)}
  pone(i){this.paso=i;for(const o of this.ms){const s=o.p.s;let v=i<0||s<=i;if(this.solo)v=this.solo===o.p;o.G.visible=v;const viejo=i>=0&&s<i&&!this.solo;o.me.material.color.copy(o.col);if(viejo)o.me.material.color.lerp(new THREE.Color(0xd6d2cb),.72);o.ed.material.opacity=viejo?.3:.8;
      if(this.sel===o.p){o.me.material.emissive.set(0x1c5cff);o.me.material.emissiveIntensity=.55}else o.me.material.emissive.set(0);if(o.K)o.K.visible=this.ver.clavos}
    this.ent.visible=this.ver.entorno&&!this.solo;this.rotulos();this.pinta()}
  rotulos(){this.cap.textContent='';this.ro2=[];const add=(t,c,f)=>{const s=document.createElement('span');s.className=c;s.textContent=t;this.cap.append(s);this.ro2.push([s,f])};
    if(this.lin){this.gr.remove(this.lin);this.lin.traverse(o=>{o.geometry?.dispose();o.material?.dispose()})}this.lin=new THREE.Group;this.gr.add(this.lin);
    if(this.ver.cotas&&!this.solo)for(const k of this.M.cotas){const A=new THREE.Vector3(...k.a),B=new THREE.Vector3(...k.b),d=B.clone().sub(A).normalize(),n=(Math.abs(d.y)>.9?new THREE.Vector3(1,0,0):new THREE.Vector3(0,1,0).addScaledVector(d,-d.y).normalize()).multiplyScalar(6);
      const g=new THREE.BufferGeometry().setFromPoints([A,B,A.clone().add(n),A.clone().sub(n),B.clone().add(n),B.clone().sub(n)]),l=new THREE.LineSegments(g,new THREE.LineBasicMaterial({color:0x0b57d0,depthTest:false}));l.renderOrder=9;this.lin.add(l);const m=A.add(B).multiplyScalar(.5);add(k.t,'cota',()=>m)}
    if(this.ver.nombres&&!this.solo){const v=new Set;for(const o of this.ms)if(o.G.visible&&!v.has(o.p.n)){v.add(o.p.n);const c=new THREE.Vector3(...o.me.geometry.userData.c),e=new THREE.Vector3(...o.p.e);add(o.p.n,'nom',()=>c.clone().addScaledVector(e,this.t))}}}
  // Distancia para que quepan todas las piezas, abiertas a t, mirando desde (th,ph)
  cabe(th,ph,t){const S=Math.sin(ph),F=[S*Math.sin(th),Math.cos(ph),S*Math.cos(th)],R=[Math.cos(th),0,-Math.sin(th)],U=[F[1]*R[2]-F[2]*R[1],F[2]*R[0]-F[0]*R[2],F[0]*R[1]-F[1]*R[0]],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],v=Math.tan(this.cam.fov*Math.PI/360)*(1-(this.bajo?100:20)/this.h),h=Math.tan(this.cam.fov*Math.PI/360)*this.cam.aspect*(this.bajo?.8:.96);
    let D=0;const c=this.cen.toArray();for(const o of this.ms){const b=o.me.geometry.boundingBox;for(let i=0;i<8;i++){const q=[i&1?b.max.x:b.min.x,i&2?b.max.y:b.min.y,i&4?b.max.z:b.min.z].map((x,j)=>x-c[j]+o.p.e[j]*t);if(/Estaca|Anclaje/.test(o.p.n)&&q[1]+c[1]<-20)q[1]=-20-c[1];D=Math.max(D,dot(q,F)+Math.max(Math.abs(dot(q,R))/h,Math.abs(dot(q,U))/v))}}return Math.max(D,60)}
  ajusta(){if(this.M&&this.w)this.D0=this.cabe(this.th,this.ph,this.t)}
  vista(n){const v={d:[.65,1.2],f:[0,1.5707],l:[1.5707,1.5707],a:[0,.02]}[n];this.pan.set(0,0,0);this.ds=1;this.va(v)}
  va([th,ph]){const d0=this.D0,d1=this.cabe(th,ph,this.t);if(!MOV){this.th=th;this.ph=ph;this.D0=d1;return this.pinta()}const a=this.th,b=this.ph,t0=performance.now(),d=((th-a+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI;clearInterval(this.an);const f=()=>{const k=Math.min(1,(performance.now()-t0)/380),e=1-(1-k)**3;this.th=a+d*e;this.ph=b+(ph-b)*e;this.D0=d0+(d1-d0)*e;this.pinta();if(k<1&&this.anim===f)requestAnimationFrame(f)};this.anim=f;f()}
  abre(t,suave){this.tt=t;if(!suave||!MOV){this.t=t;this.ajusta();return this.pinta()}const a=this.t,t0=performance.now(),f=()=>{const k=Math.min(1,(performance.now()-t0)/600);this.t=a+(t-a)*(1-(1-k)**3);this.ajusta();this.pinta();if(k<1&&this.ab===f)requestAnimationFrame(f)};this.ab=f;f()}
  pinta(){if(this.pd||!this.M||!this.w)return;this.pd=1;requestAnimationFrame(()=>{this.pd=0;this.dibuja()})}
  dibuja(){for(const o of this.ms){o.G.position.set(...o.p.e).multiplyScalar(this.t);if(o.K){const n=o.p.k[0].n;o.K.position.set(...n).multiplyScalar(this.t*16)}}
    if(this.lin)this.lin.visible=this.t<.03;const s=Math.sin(this.ph);let c=this.cen,D=this.D0*this.ds;
    if(this.solo){const g=this.ms.find(o=>o.p===this.solo).me.geometry;g.computeBoundingSphere();D=Math.max(14,g.boundingSphere.radius)*4.4/Math.min(1,this.cam.aspect)*this.ds;c=g.boundingSphere.center.clone().addScaledVector(new THREE.Vector3(...this.solo.e),this.t)}
    const T=c.clone().add(this.pan),C=this.cam;C.position.set(T.x+D*s*Math.sin(this.th),T.y+D*Math.cos(this.ph),T.z+D*s*Math.cos(this.th));C.near=D/50;C.far=D*8;C.updateProjectionMatrix();C.lookAt(T);C.setViewOffset(this.w,this.h,0,this.bajo||0,this.w,this.h);this.D=D;
    this.r.render(this.es,C);const v=new THREE.Vector3,us=[];for(const[e,f]of this.ro2||[]){v.copy(f()).project(C);let x=(v.x+1)/2*this.w,y=(1-v.y)/2*this.h;const an=e._w||=e.offsetWidth;for(let i=0;i<8&&us.some(u=>Math.abs(u[0]-x)<(u[2]+an)/2+2&&Math.abs(u[1]-y)<22);i++)y+=22;us.push([x,y,an]);x=Math.max(34,Math.min(this.w-34,x));y=Math.max(12,Math.min(this.h-12,y));e.style.transform=`translate(${x}px,${y}px) translate(-50%,-50%)`;e.hidden=v.z>1||(e.className==='cota'&&this.t>.03)}}
  gira(dx,dy){this.anim=null;this.th-=dx*.009;this.ph=Math.max(.02,Math.min(1.75,this.ph-dy*.009));this.pinta()}
  zoom(k){this.ds=Math.max(.12,Math.min(2.5,this.ds*k));this.pinta()}
  mueve(dx,dy){const k=2*this.D*Math.tan(this.cam.fov*Math.PI/360)/this.h,m=this.cam.matrix.elements;this.pan.add(new THREE.Vector3(m[0],m[1],m[2]).multiplyScalar(-dx*k)).add(new THREE.Vector3(m[4],m[5],m[6]).multiplyScalar(dy*k));this.pinta()}
  gestos(){const el=this.r.domElement,P=new Map;let mv=0,ini=0;
    el.addEventListener('pointerdown',e=>{try{el.setPointerCapture(e.pointerId)}catch{}P.set(e.pointerId,[e.clientX,e.clientY]);if(P.size===1){mv=0;ini=performance.now()}else mv=99});
    el.addEventListener('pointermove',e=>{const a=P.get(e.pointerId);if(!a)return;const b=[e.clientX,e.clientY],dx=b[0]-a[0],dy=b[1]-a[1];if(P.size===1){mv+=Math.abs(dx)+Math.abs(dy);if(e.buttons===2||e.shiftKey)this.mueve(dx,dy);else if(mv>5)this.gira(dx,dy)}else if(P.size===2){const o=[...P].find(([i])=>i!==e.pointerId)[1],d=(p)=>Math.hypot(p[0]-o[0],p[1]-o[1]);this.zoom(d(a)/Math.max(10,d(b)));this.mueve(dx/2,dy/2)}P.set(e.pointerId,b)});
    const fin=e=>{if(P.delete(e.pointerId)&&e.type==='pointerup'&&mv<8&&performance.now()-ini<600)this.toca(e)};el.addEventListener('pointerup',fin);el.addEventListener('pointercancel',fin);el.addEventListener('contextmenu',e=>e.preventDefault());
    el.addEventListener('wheel',e=>{e.preventDefault();this.zoom(Math.exp(e.deltaY*.0012))},{passive:false});
    el.addEventListener('keydown',e=>{const k={ArrowLeft:[20,0],ArrowRight:[-20,0],ArrowUp:[0,20],ArrowDown:[0,-20]}[e.key];if(k){e.preventDefault();this.gira(...k)}else if(e.key==='+')this.zoom(.85);else if(e.key==='-')this.zoom(1.18)})}
  toca(e){const b=this.r.domElement.getBoundingClientRect(),r=new THREE.Raycaster;r.setFromCamera(new THREE.Vector2((e.clientX-b.left)/b.width*2-1,1-(e.clientY-b.top)/b.height*2),this.cam);const h=r.intersectObjects(this.ms.filter(o=>o.G.visible&&!o.p.oculto).map(o=>o.me),false)[0];this.elige(h?h.object.userData.p:null)}
  elige(p){this.sel=p;if(!p)this.solo=null;this.pone(this.paso);this.alTocar?.(p)}
  aisla(p){this.solo=p;this.pone(this.paso)}
}
