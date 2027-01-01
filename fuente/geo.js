// Geometría: todas las piezas son polígonos convexos extruidos. Unidades: cm. x = largo, y = alto, z = profundidad.
const MARCOS={
  xy:{o:[0,0,0],u:[1,0,0],v:[0,1,0],w:[0,0,1]},
  zy:{o:[0,0,0],u:[0,0,1],v:[0,1,0],w:[1,0,0]},
  xz:{o:[0,0,0],u:[1,0,0],v:[0,0,1],w:[0,1,0]}
};
const aMundo=(f,u,v,w)=>[0,1,2].map(i=>f.o[i]+f.u[i]*u+f.v[i]*v+f.w[i]*w);
// Conserva el lado a*x+b*y<=c
function corta(p,a,b,c){const r=[];for(let i=0;i<p.length;i++){const P=p[i],Q=p[(i+1)%p.length],d=a*P[0]+b*P[1]-c,e=a*Q[0]+b*Q[1]-c;
  if(d<=1e-9)r.push(P);if((d<-1e-9&&e>1e-9)||(d>1e-9&&e<-1e-9)){const t=d/(d-e);r.push([P[0]+(Q[0]-P[0])*t,P[1]+(Q[1]-P[1])*t])}}return r}
function barra(x1,y1,x2,y2,w,ext=0){const l=Math.hypot(x2-x1,y2-y1),c=(x2-x1)/l,s=(y2-y1)/l,h=w/2;x1-=c*ext;y1-=s*ext;x2+=c*ext;y2+=s*ext;
  return[[x1+s*h,y1-c*h],[x2+s*h,y2-c*h],[x2-s*h,y2+c*h],[x1-s*h,y1+c*h]]}
const rect=(a,b,c,d)=>[[a,c],[b,c],[b,d],[a,d]];
// Patrones: columnas alternadas de 2 y 1 clavos (5, 8, 11, 14, 17, 20), triángulo de 3 y cuadrado de 4
function pat(n,cx,cy,ang,len,wid){const a=ang*Math.PI/180,c=Math.cos(a),s=Math.sin(a);let p=[];
  if(n===3)p=[[-len/2,-wid/2],[len/2,-wid/2],[len/2,wid/2]];
  else if(n===4)p=[[-len/2,-wid/2],[len/2,-wid/2],[len/2,wid/2],[-len/2,wid/2]];
  else if(n===7)p=[...Array(7)].map((_,i)=>[-len/2+i*len/6,(i%2?1:-1)*wid/2]);
  else if((n-2)%3===0){const k=(n-2)/3,d=len/k;for(let i=0;i<=k;i++){const x=-len/2+i*d;p.push([x,-wid/2],[x,wid/2]);if(i<k)p.push([x+d/2,0])}}
  else p=[...Array(n)].map((_,i)=>[-len/2+i*len/Math.max(1,n-1),(i%2?1:-1)*wid/2]);
  return p.map(([x,y])=>[cx+x*c-y*s,cy+x*s+y*c])}
class Modelo{
  constructor(){this.piezas=[];this.pasos=[];this.cotas=[];this.ctx=[];this.avisos=[]}
  paso(t,x,c){this.pasos.push({t,x,c});return this}
  // o: n nombre, m material, L largo cm, corte, p polígono, a,b cotas de extrusión, f marco, e desplazamiento al descomponer, k clavos
  pon(o){o.f=typeof o.f==='object'?o.f:MARCOS[o.f||'xy'];o.s=Math.max(0,this.pasos.length-1);o.e=o.e||[0,0,0];o.k=o.k||[];this.piezas.push(o);return o}
  // Caja alineada a los ejes; la veta sigue el lado más largo
  caja(n,m,x0,x1,y0,y1,z0,z1,o={}){const dx=x1-x0,dy=y1-y0,dz=z1-z0;const z=dz>=dx&&dz>=dy;
    return this.pon({n,m,L:Math.round(Math.max(dx,dy,dz)),p:z?rect(z0,z1,y0,y1):rect(x0,x1,y0,y1),a:z?x0:z0,b:z?x1:z1,f:z?'zy':'xy',g:z?[1,0]:dx>=dy?[1,0]:[0,1],...o})}
  // Madero plano entre dos puntos del marco f
  liston(n,m,x1,y1,x2,y2,w,a,b,o={}){const{ext=0,lim,...r}=o;let pl=barra(x1,y1,x2,y2,w,ext);if(lim)pl=corta(pl,...lim);return this.pon({n,m,L:Math.round(Math.hypot(x2-x1,y2-y1)+2*ext),p:pl,a,b,g:[x2-x1,y2-y1],...r})}
  // Par de cuñas: lo encierra el rectángulo u0..u1 (espesor) x v0..v1 (largo). dir: eje del largo
  cunas(m,f,u0,u1,v0,v1,a,b,e1,e2,o={}){const L=Math.round(v1-v0),P=q=>o.largoU?q.map(([u,v])=>[v,u]):q,g=o.largoU?[1,0]:[0,1];
    this.pon({n:'Cuña',m,L,corte:'en diagonal',p:P([[u0,v0],[u1,v0],[u0,v1]]),a,b,f,g,e:e1});
    this.pon({n:'Cuña',m,L,corte:'en diagonal',p:P([[u1,v1],[u0,v1],[u1,v0]]),a,b,f,g,e:e2})}
  // Placa de terciado de 18 mm en una o ambas caras z; k: puntos [x,y]
  placa(n,x0,x1,y0,y1,k,o={}){const{lados=[1,-1],z=0,h=5,p,sep=45,...r}=o;for(const s of lados){const a=s>0?z+h:z-h-1.8,b=a+1.8;
    this.pon({n,m:'Terciado 18 mm',L:null,med:r.med||`${Math.round(x1-x0)}×${Math.round(y1-y0)}`,p:p||rect(x0,x1,y0,y1),a,b,g:[0,1],e:[0,0,s*sep],k:k.map(q=>({p:[q[0],q[1],s>0?b:a],n:[0,0,s]})),ck:'placa',...r})}}
  cota(a,b,t){this.cotas.push({a,b,t})}
  muro(x0,x1,y0,y1,z0,z1,t='muro'){this.ctx.push({x0,x1,y0,y1,z0,z1,t})}
}
const kz=(pts,z,s)=>pts.map(q=>({p:[q[0],q[1],z],n:[0,0,s]}));      // cara z
const kx=(pts,x,s)=>pts.map(q=>({p:[x,q[1],q[0]],n:[s,0,0]}));      // cara x, puntos [z,y]
const ky=(pts,y,s)=>pts.map(q=>({p:[q[0],y,q[1]],n:[0,s,0]}));      // cara y, puntos [x,z]
const kf=(f,pts,w,s=1)=>pts.map(q=>({p:aMundo(f,q[0],q[1],w),n:f.w.map(c=>c*s)}));
