// Apuntalamientos. Cada texto lleva su cita: [B4:45] = BRU Lección 4, página 45 del PDF; [R7:15] = RUPEC Lección 7; [G:2-16] = GOA 2022.
const rad=a=>a*Math.PI/180;
const SEPARA=[0,0,0];
const revisa=M=>M.paso('Revisar las cuñas','Con todo armado, volver a apretar las cuñas que quedaron sueltas, golpeando las dos al mismo tiempo. Revisarlas cada 12 horas y después de cada réplica.','[G:2-5] [B4:42]');

// ---------- Inclinado (sólido o aéreo) ----------
function inclinado(M,H,A,o={}){
  const z=o.z||0,aer=o.aereo,ba=aer?5:10,t=Math.tan(rad(A)),sA=Math.sin(rad(A)),cA=Math.cos(rad(A));
  const sop=o.sop||(A===60?75:60),nc=o.nc||(A===60?17:14);
  const xe=13.8+(H-ba-3.8)/t, L=Math.hypot(xe-10,H-ba);
  const fz={...MARCOS.xy,o:[0,0,z]};
  const cl=x=>H-5*cA-t*(x-13.8+5*sA);            // línea central del transmisor
  const y0=aer?Math.min(70,H*.3):0, altoR=H+sop+5-y0;
  const P=o.P||((t,x,c)=>M.paso(t,x,c));
  const base=Math.max(xe+10+60+5,altoR-0);
  const x0=10+ (L*0) ;
  P('Preparar el receptor',`Armar lejos de la zona de caída (1,5 veces la altura de la estructura). Receptor de 4×4 de ${Math.round(altoR)} cm. Clavar arriba el soporte superior de 2×4 × ${sop} cm con ${nc} clavos, con su borde inferior a la altura del punto de apoyo.`,aer?'[B4:46] [B4:47]':'[B4:43] [B4:45]');
  M.caja('Receptor','4×4',0,10,y0,y0+altoR,z-5,z+5,{e:[-35,0,0],pul:'Recibe la carga lateral del muro y la reparte. Debe tocar el muro en todo su largo; los huecos se rellenan.',ci:'[B4:42] [B4:43]'});
  M.caja('Soporte superior','2×4',10,15,H,H+sop,z-5,z+5,{e:[25,30,0],ci:aer?'[B4:47]':'[B4:45]',pul:`${nc} clavos en columnas alternadas de 2 y 1. Evita que el transmisor resbale hacia arriba.`,k:kx(pat(nc,z,H+sop/2,90,sop-10,6),15,1)});
  if(!aer){
    P('Unir receptor y difusor',`Difusor de 4×4, igual o más largo que el receptor. Unir en escuadra con placas de 30×30 cm por ambos lados: 8 clavos en el receptor y 5 en el difusor.`,'[B4:43] [B4:35]');
    M.caja('Difusor','4×4',10,10+base,0,10,z-5,z+5,{e:[0,-35,0],pul:'Recoge la carga lateral y la reparte en el suelo. Del mismo grosor que receptor y transmisor.',ci:'[B4:42]'});
    M.placa('Placa de la esquina',0,30,0,30,[...pat(8,5,15,90,24,6),...pat(5,20,5,0,12,6)],{z});
  }
  P('Cortar e instalar el transmisor',`Largo de punta a punta: ${Math.round(L)} cm. ${aer?'Arriba lleva corte en ángulo y corte de retorno de 38 mm.':'Cortar ambos extremos en ángulo y con corte de retorno.'} Deslizarlo por el receptor hasta topar bajo el soporte superior, a ras y en contacto total.`,aer?'[B4:46]':'[B4:43] [B4:44]');
  const far=800,nx=sA*5,ny=cA*5;
  let p=barra(13.8-nx-far*cA,H-ny+far*sA,13.8-nx+far*cA,H-ny-far*sA,10);
  p=corta(p,-1,0,-10);p=corta(p,0,1,H);p=corta(p,0,-1,-ba);p=corta(p,1,0,xe);
  M.pon({n:'Transmisor','m':'4×4',L:Math.round(L),corte:`${90-A}° y ${A}° con retorno`,p,a:z-5,b:z+5,g:[cA,-sA],e:[45,35,0],pul:`Largo de punta a punta medido en el modelo. Regla del manual: altura del punto de apoyo menos el alto del difusor, por ${A===60?'1,15':'1,41'}.`,ci:'[B4:41]'});
  P('Placas del punto de apoyo','Placas de 30×30 cm × 18 mm por ambos lados: 8 clavos en el receptor y 5 en el transmisor.','[B4:44] [B4:35]');
  const d=11,px=10+d*cA,py=cl(10)-d*sA;
  M.placa('Placa superior',0,30,H-30,H,[...pat(8,5,H-15,90,24,6),...pat(5,px+2,py-1,-A,11,6)],{z});
  if(aer){
    const yl=y0+14,xl=13.8-5*sA+(H-5*cA-yl)/t;
    P('Largueros inferiores','Largueros de 2×4 por ambos lados, horizontales, desde el receptor hasta el transmisor, lo más bajo que permita el terreno. Entre ambos va un espaciador de 4×4.','[B4:48]');
    for(const s of[1,-1]){const a=s>0?z+5:z-10;M.caja('Larguero inferior','2×4',-0,xl+14,yl-5,yl+5,a,a+5,{e:[0,0,s*60],k:kz([...pat(3,5,yl,0,5,5),...pat(3,xl,yl,0,6,5)],s>0?z+10:z-10,s)})}
    M.caja('Espaciador','4×4',xl/2-10,xl/2+10,yl-5,yl+5,z-5,z+5,{e:[0,-30,0]});
    const mx=(10+xe)/2*0.92,my=cl(mx);
    if(my>yl+45){P('Diagonales','Diagonales de 2×4 por ambos lados, desde la parte más baja posible del receptor hasta la mitad del transmisor.','[B4:48]');
    for(const s of[1,-1]){const a=s>0?z+5:z-10;M.liston('Diagonal','2×4',5,yl+18,mx,my,10,a,a+5,{ext:6,e:[0,0,s*75],k:kz([...pat(3,5,yl+18,0,5,5),...pat(3,mx,my,0,5,5)],s>0?z+10:z-10,s)})}}
    P('Base canal','Armar la base con 2 laterales de 2×6×90 cm (7 clavos de 4" cada uno), fondo de 2×4×90 cm y tope de 2×4×45 cm (11 clavos). Meter el pie del transmisor contra el tope y fijarlo con 5 clavos de 4" por lado.','[B4:37] [B4:38]');
    baseCanal(M,xe,z,cl);
    const xc=xe+45;
    P('Anclaje al suelo','Detrás de la base: madero de 4×4 y 2 estacas de 1 m. Dejar 10 cm entre la base y el madero, para las cuñas.','[B4:47]');
    anclaje(M,xc,z);
    P('Fijar al muro','Perno de soporte al muro a través del receptor. Con pernos o fierros de sujeción el manual lo considera clase 3.','[B4:47]');
    for(const y of[y0+35,H-45])M.caja('Perno a muro','Acero ½"',-20,12,y-.8,y+.8,z-.8,z+.8,{e:[60,0,0],mat:'acero',L:null});
    P('Cuñas: apretar al final','Par de cuñas de 4×4 entre la base y el madero. Golpear las dos al mismo tiempo, hasta que el sistema quede firme contra el muro. GOA las pone suaves antes de fijar al muro y las aprieta otra vez después.','[B4:46] [B4:42] [G:3-13]');
    cunasAncla(M,xc,z);
    M.cota([xe,ba,z+22],[10,H,z+22],`${Math.round(L)} cm`);M.cota([-12,0,z],[-12,H,z],`${Math.round(H)} cm`);M.cota([10,-8,z+22],[xe,-8,z+22],`${Math.round(xe-10)} cm`);
  }else{
    P('Placas del pie',`Placas de 30×30 cm por ambos lados: 8 clavos en el difusor y 5 en el transmisor. GOA clava el lado del difusor después de apretar las cuñas, para poder ajustar. [G:3-17]`,'[B4:44] [B4:35]');
    const qx=xe-d*cA-3;M.placa('Placa del pie',xe-30,xe,0,30,[...pat(8,xe-15,5,0,24,6),...pat(5,qx,cl(qx),-A,11,6)],{z});
    const mx=(10+xe)/2,my=cl(mx);
    if(my>68){P('Diagonales','Dos diagonales de 2×4, una por lado, desde la parte baja del receptor hasta el punto medio del transmisor. 3 clavos en cada extremo.','[B4:42] [B4:30]');
    for(const s of[1,-1]){const a=s>0?z+5:z-10;M.liston('Diagonal','2×4',5,40,mx,my,10,a,a+5,{ext:6,...(o.ras?{lim:[sA,cA,sA*13.8+cA*H]}:{}),e:[0,0,s*75],ci:'[B4:42]',pul:'Reduce el riesgo de pandeo del transmisor.',k:kz([...pat(3,5,40,0,5,5),...pat(3,mx,my,0,5,5)],s>0?z+10:z-10,s)})}}
    P('Soporte inferior','Soporte de 2×4 de mínimo 60 cm con 14 clavos, detrás del pie del transmisor. Dejar 10 cm entre los dos, para las cuñas.','[B4:45] [B4:42]');
    M.caja('Soporte inferior','2×4',xe+10,xe+70,10,15,z-5,z+5,{e:[35,25,0],ci:'[B4:45]',k:ky(pat(14,xe+40,z,0,50,6),15,1)});
    P('Anclaje al suelo','Madero de 4×4 con 2 estacas de 1 m detrás del difusor. Dejar 10 cm entre los dos, para las cuñas.','[B4:44] [B4:45]');
    anclaje(M,10+base,z);
    P('Cuñas: apretar al final','Dos pares de cuñas de 4×4. Primero las de atrás del difusor, para que el receptor quede firme contra el muro. Después las del pie del transmisor, hasta que el sistema tome carga. Golpear las dos de cada par al mismo tiempo.','[B4:44] [B4:42] [G:3-17]');
    cunasAncla(M,10+base,z);M.cunas('4×4','xz',xe,xe+10,z-22.5,z+22.5,10,20,[0,20,-45],[0,20,45]);
    M.cota([-12,0,z],[-12,H,z],`${Math.round(H)} cm`);M.cota([xe+4,ba+4,z+14],[14,H+4,z+14],`${Math.round(L)} cm`);M.cota([10,-10,z+14],[xe,-10,z+14],`${Math.round(xe-10)} cm`);
  }
  return{xe,L,t,sA,cA,cl,base,altoR,sop,nc,ba};
}
function baseCanal(M,xe,z,cl){
  const a=xe-45,b=xe+45;
  M.caja('Fondo de base canal','2×4',a,b,0,5,z-5,z+5,{e:[0,-30,0]});
  M.caja('Tope de base canal','2×4',xe,b,5,10,z-5,z+5,{e:[30,25,0],k:ky(pat(11,xe+22.5,z,0,37,6),10,1)});
  const in_=cl?cl(0)-cl(1):1,q=cl?(cl(0)-10)/in_:0,an=-Math.atan(in_)*180/Math.PI;
  for(const s of[1,-1]){const w=s>0?z+5:z-10;M.caja('Lateral de base canal','2×6',a,b,0,15,w,w+5,{e:[0,0,s*40],k:kz([...pat(7,xe,2.5,0,80,2.4),...(cl?pat(5,q,10,an,7,5):[])],s>0?z+10:z-10,s)})}
}
function anclaje(M,x,z,n=2){
  M.caja('Madero de anclaje','4×4',x+10,x+20,0,10,z-50,z+50,{e:[40,0,0]});
  for(let i=0;i<n;i++){const zz=z-30+60*i/(n-1);M.caja('Estaca','Acero 1" × 1 m',x+14,x+16.5,-75,25,zz-1.2,zz+1.2,{e:[40,60,0],mat:'acero'})}
}

// ---------- Verticales ----------
const cunasAncla=(M,x,z)=>M.cunas('4×4','xz',x,x+10,z-22.5,z+22.5,0,10,[0,15,-45],[0,15,45]);

function marco(M,H,S,o={}){ // dos transmisores con larguero y diagonales (RUPEC / GOA 2 postes)
  const solo=o.solo||(()=>1),z=o.z||0,s=o.cara||1,x=S/2,P=o.P||((a,b,c)=>M.paso(a,b,c)),w=s>0?z+5:z-10,zf=s>0?z+10:z-10,top=H-10,mid=(20+top)/2;
  if(solo(1)){P('Receptor y transmisores',`Receptor de 4×4 de ${Math.round(S+10+60)} cm, con 30 cm de saliente a cada lado. Transmisores de 4×4 de ${Math.round(H-30)} cm a ${S} cm entre ejes. Comprobar la escuadra comparando las dos diagonales.`,'[R7:15] [G:2-31]');
  M.caja('Receptor','4×4',-x-35,x+35,top,H,z-5,z+5,{e:[0,40,0],ci:'[R7:13] [R7:15]',pul:'Recoge el peso de arriba. La saliente no debe superar 30 cm.'});
  for(const q of[-x,x])M.caja('Transmisor','4×4',q-5,q+5,20,top,z-5,z+5,{ci:'[R7:14]',pul:'Largo = altura libre menos receptor, difusor y cuñas.'});
  P('Larguero central','Horizontal de 2×4 al centro, antes que las diagonales. 3 clavos en cada transmisor.','[B4:30] [G:2-27]');
  M.caja('Larguero','2×4',-x-7,x+7,mid-5,mid+5,w,w+5,{e:[0,0,s*55],k:kz([...pat(3,-x,mid,0,5,5),...pat(3,x,mid,0,5,5)],zf,s)});
  }const g=(q,a,b)=>[...pat(4,q,a,0,6,6),...pat(4,q,b,0,6,n6)],n6=7;
  const pl=(n,q,y,a,b,l)=>M.placa(n,q<0?q-5:q-10,q<0?q+10:q+5,y,y+30,g(q,a,b),{lados:l,z,med:'15×30'});
  const dia=(y1,y2)=>M.liston('Diagonal','2×4',-x,y1,x+4,y2,10,w,w+5,{ext:7,e:[0,0,s*75],k:kz([...pat(3,-x,y1,0,5,5),...pat(3,x+4,y2,0,5,4)],zf,s)});
  if(solo(1)){P('Medias placas superiores','Placas de 30×15 cm × 18 mm: 4 clavos en el receptor y 4 en el transmisor.','[R7:15] [G:2-11]');
  pl('Media placa superior',-x,top-20,top+5,top-10,[1,-1]);pl('Media placa superior',x,top-20,top+5,top-10,[-s]);
  P('Diagonal de arriba','Diagonal de 2×4 que alcanza el receptor. 3 clavos por unión. Hasta aquí se puede armar afuera.','[G:2-27]');dia(mid+14,top+5)}
  if(solo(2)){P('Difusor','Entrar el marco y centrarlo bajo la carga. Difusor de 4×4 del mismo largo que el receptor, nivelado y en línea con él.','[R7:14] [G:2-27]');
  M.caja('Difusor','4×4',-x-35,x+35,0,10,z-5,z+5,{e:[0,-45,0],ci:'[R7:13]'});
  }if(solo(3)){P('Cuñas','Un par de cuñas bajo cada transmisor. Comprobar que esté a plomo y golpear las dos al mismo tiempo, hasta que el marco apriete contra la losa.','[R7:14] [G:2-27]');
  for(const q of[-x,x])M.cunas('4×4','xy',10,20,q-22.5,q+22.5,z-5,z+5,[-45,-15,0],[45,-15,0],{largoU:1});
  }if(solo(4)){P('Diagonal de abajo','Con las cuñas ya apretadas, diagonal de 2×4 que alcanza el difusor. 3 clavos por unión.','[G:2-27] [G:2-5]');dia(mid-14,5);
  P('Medias placas inferiores','Placas de 30×15 cm para encerrar las cuñas: 4 clavos en el difusor y 4 en el transmisor.','[R7:15] [G:2-11]');
  pl('Media placa inferior',-x,0,5,25.5,[1,-1]);pl('Media placa inferior',x,0,5,25.5,[-s]);
  }return{x,top,mid};
}
function cubo(M,H,S){
  const h=S/2;let n=0;
  const nada=()=>{},dos=k=>{for(const[z,cara]of[[h,1],[-h,-1]])marco(M,H,S,{z,cara,P:nada,solo:n=>n===k})};
  marco(M,H,S,{z:h,cara:1,solo:n=>n===1,P:(a,b,c)=>M.paso('Primer marco: '+a.toLowerCase(),b,c)});
  M.paso('Segundo marco','Armar un marco igual usando el primero como plantilla. Las diagonales deben quedar en X vistas entre marcos.','[R7:20] [G:2-31]');
  marco(M,H,S,{z:-h,cara:-1,P:nada,solo:n=>n===1});
  M.paso('Ubicar los marcos sobre sus difusores',`Difusores de 4×4 a nivel. Poner los marcos encima, a ${S} cm entre ejes, la misma distancia que entre transmisores.`,'[R7:20] [G:2-31]');dos(2);
  M.paso('Cuñas','Un par de cuñas bajo cada transmisor. Golpear las dos al mismo tiempo, hasta que los marcos aprieten contra la losa. Revisar la separación.','[G:2-31]');dos(3);
  const top=H-10,mid=(20+top)/2;
  M.paso('Unir con horizontales','Largueros de 2×4 por ambos costados. Empezar por el más bajo y subir.','[R7:20] [G:2-31]');
  for(const s of[1,-1]){const a=s>0?h+5:-h-10;for(const y of[mid,top-12])M.pon({n:'Larguero de unión',m:'2×4',L:S+10,p:rect(-h-5,h+5,y-5,y+5),a,b:a+5,f:'zy',g:[1,0],e:[s*60,0,0],k:kx([...pat(3,-h,y,0,5,5),...pat(3,h,y,0,5,5)],s>0?h+10:-h-10,s)})}
  M.paso('Diagonales de unión','Diagonales de 2×4 en cada rectángulo que queda. No juntar demasiadas diagonales en un mismo punto del transmisor.','[R7:20] [G:2-31]');
  for(const s of[1,-1]){const a=s>0?h+5:-h-10;for(const[y1,y2]of[[mid+14,top-26],[mid-14,40]])M.liston('Diagonal de unión','2×4',-h*s,y1,h*s,y2,10,a,a+5,{f:'zy',ext:1,e:[s*80,0,0],k:kx([...pat(3,-h*s,y1,0,5,5),...pat(3,h*s,y2,0,5,5)],s>0?h+10:-h-10,s)})}
  M.paso('Cerrar abajo','Diagonal de abajo de cada marco, clavada al difusor, y medias placas de 30×15 cm que encierran las cuñas: 4 clavos en el difusor y 4 en el transmisor.','[G:2-31] [G:2-11]');dos(4);
  M.paso('Revisión final','Cuñas apretadas, patrones de clavos completos y, si se puede, anclar al cielo y al piso.','[G:2-31]');
}
// ---------- Marcos de vano ----------
function vano(M,W,Hv,o={}){ // ventana y puerta armadas en el sitio. Origen: esquina inferior izquierda del vano
  const P=(a,b,c)=>M.paso(a,b,c),puerta=o.puerta;
  const k5=5;
  P('Receptor',`Receptor de 4×4 de ${W-5} cm arriba del vano. Un par de cuñas de 2×4 en un extremo, golpeadas al mismo tiempo hasta que quede comprimido. Estas cuñas van ahora porque sostienen el receptor.`,'[B4:49]');
  M.caja('Receptor','4×4',5,W,Hv-10,Hv,-5,5,{e:[0,35,0],ci:'[B4:49]'});
  M.cunas('2×4','xz',0,5,-15,15,Hv-10,Hv,[-15,20,-35],[-15,20,35]);
  P('Difusor','Difusor de 4×4 abajo, con las cuñas de 2×4 en el extremo contrario a las del receptor. Nivelar con rellenos.','[B4:50]');
  M.caja('Difusor','4×4',0,W-5,0,10,-5,5,{e:[0,-35,0],ci:'[B4:50]'});
  M.cunas('2×4','xz',W-5,W,-15,15,0,10,[15,-20,-35],[15,-20,35]);
  const LT=Hv-25;
  P('Transmisores',`Dos transmisores de 4×4 de ${LT} cm. El primero va del lado de las cuñas del receptor, para que no se mueva si se aflojan. Dejarlos a plomo.`,'[B4:50] [G:2-51]');
  for(const[x,d]of[[5,-1],[W-15,1]]){M.caja('Transmisor','4×4',x,x+10,15,Hv-10,-5,5,{e:[d*35,0,0],ci:'[B4:50]'})}
  if(puerta){
    P('Cuñas de media altura','A 1 m de altura clavar por su lado recto una cuña de 4×4 en cada transmisor, con la punta hacia abajo.','[B4:51]');
    M.pon({n:'Cuña de apoyo',m:'4×4',L:45,corte:'en diagonal',p:[[15,100],[25,100],[15,55]],a:-5,b:5,g:[0,1],e:[-10,-25,0],k:kx(pat(3,0,90,90,10,4),25,1).map(q=>({...q,p:[22,q.p[1],q.p[2]]}))});
    M.pon({n:'Cuña de apoyo',m:'4×4',L:45,corte:'en diagonal',p:[[W-15,100],[W-25,100],[W-15,55]],a:-5,b:5,g:[0,1],e:[10,-25,0],k:kx(pat(3,0,90,90,10,4),W-22,-1)});
    P('Horizontal central',`Horizontal de 4×4 sobre esas cuñas. Dejar 5 cm para el par de cuñas que lo aprieta. Largo: el del difusor menos el ancho de los dos transmisores y las cuñas.`,'[B4:51] [R7:18]');
    M.caja('Horizontal central','4×4',20,W-15,100,110,-5,5,{e:[0,30,0]});
  }
  P('Apretar las cuñas',puerta?'Un par de cuñas de 2×4 bajo cada transmisor y otro en el horizontal, que comprime los transmisores. Después volver a apretar las del receptor y del difusor. Golpear las dos de cada par al mismo tiempo.':'Un par de cuñas de 2×4 bajo cada transmisor. Después volver a apretar las del receptor y del difusor. Golpear las dos de cada par al mismo tiempo.',puerta?'[G:2-51] [B4:51]':'[G:2-51] [B4:50]');
  for(const[x,d]of[[5,-1],[W-15,1]])M.cunas('2×4','zy',10,15,-15,15,x,x+10,[d*35,-10,-35],[d*35,-10,35],{largoU:1});
  if(puerta)M.cunas('2×4','xz',15,20,-15,15,100,110,[0,30,-35],[0,30,35]);
  P('Placas triangulares','Placas triangulares de terciado de 18 mm donde el receptor y el difusor tocan el transmisor sin cuñas.','[B4:50] [B4:35]');
  const tri=(x,y,dx,dy)=>M.placa('Placa triangular',0,0,0,0,[...pat(8,x+dx*12,y+dy*5,0,18,6),...pat(5,x+dx*5,y+dy*19,90,9,5)],{p:[[x,y],[x+dx*30,y],[x,y+dy*30]],med:'30×30 triangular'});
  tri(W-5,Hv,-1,-1);
  P('Confinar las cuñas','Soportes de 2×4 clavados contra las cuñas en las otras tres esquinas. Clavos de doble cabeza, para poder reajustar.','[B4:50] [B4:51]');
  const yb=puerta?Hv-62:0;
  const dx=Math.min(24,W/2-22);
  for(const[x,sx,y,sy]of[[10,1,Hv,-1],[10,1,0,1],[W-10,-1,0,1]]){const A=[x,y+sy*36],B=[x+sx*dx,y+sy*5],u=(t,n=0)=>[A[0]+(B[0]-A[0])*t+n,A[1]+(B[1]-A[1])*t];M.liston('Soporte','2×4',...A,...B,10,5,10,{ext:4,e:[0,0,50],k:kz([u(0,-sx*2),u(.16),u(.95,-sx*2),u(1.04)],10,1)})}
  const cabeX=puerta||Hv>=100;if(!o.acceso&&!cabeX)M.paso('Tirantes en X','En un vano tan bajo no caben entre los soportes, por eso no se dibujan. Consultar al especialista en estructuras si hacen falta.','[B4:50]');
  if(!o.acceso&&cabeX){
    P(puerta?'Diagonales superiores':'Tirantes en X',puerta?'Diagonales de 2×4 en X en la parte alta. En las esquinas de abajo solo si la puerta no se usa como acceso.':'Tirantes de 2×4 en X, uno por cada cara. Solo si el vano no se usa como acceso.',puerta?'[B4:51]':'[B4:50] [G:2-50]');
    const fr=puerta?[124,Hv-44]:[50,Hv-38],tr=puerta?[Hv-44,124]:[Hv-20,30];
    for(const[[a,b],d]of[[fr,1],[tr,-1]])M.liston('Tirante','2×4',10,a,W-10,b,10,d>0?5:-10,d>0?10:-5,{ext:5,e:[0,0,d*70],k:kz([...pat(3,10,a,0,5,5),...pat(3,W-10,b,0,5,5)],d*10,d)});
  }
  revisa(M);M.cota([0,-22,0],[W,-22,0],`Vano ${W} cm`);M.cota([-22,0,0],[-22,Hv,0],`Vano ${Hv} cm`);
  M.muro(-60,0,puerta?0:-60,Hv+60,-25,0);M.muro(W,W+60,puerta?0:-60,Hv+60,-25,0);M.muro(0,W,Hv,Hv+60,-25,0);if(!puerta)M.muro(0,W,-60,0,-25,0);
}

// ---------- Piso inclinado ----------
function pisoInclinado(M,ang,h1,S,tipo,sepP){
  const a=rad(ang),c=Math.cos(a),s=Math.sin(a),zs=[sepP/2,-sepP/2],conn=tipo===2;
  // losa: y = y0 + x*tan(a) cara inferior. Transmisor corto en x=0, largo en x=S
  const T=Math.tan(a),yL=x=>h1+x*T; // cara inferior del receptor sobre el eje del transmisor
  const P=(t,x,ci)=>M.paso(t,x,ci),cR=conn?'[R7:25]':'[R7:29]';
  const xi=-30,xf=S+(conn?30:76);
  const pie=x=>conn?x+ (yL(x)-10)*T/(1+T*T)*(1+T*T)*0 + (yL(x)-10)*Math.sin(a)*Math.cos(a)*0:x;
  // tipo 2: transmisor perpendicular a la losa; parte del punto (x,yL) y baja según (sin a,-cos a)
  const pbase=x=>conn?x+(yL(x)-10)*Math.tan(a):x;
  const x1=pbase(0),x2=pbase(S),dif0=Math.min(x1,0)-30,dif1=x2+(conn?76:30)+5;
  P('Medir y cortar',conn?`Losa conectada: los transmisores van perpendiculares a la losa. Receptor con salientes de 30 cm. El difusor sigue 76 cm más allá del transmisor largo: 46 cm del freno más 30 cm para el anclaje.`:`Losa suelta que puede deslizar: los transmisores van a plomo. El receptor sigue 76 cm más allá del transmisor largo: 46 cm del freno más 30 cm para el anclaje. El difusor sobresale 30 cm.`,conn?'[R7:25] [R7:26]':'[R7:29]');
  for(const z of zs){
    M.caja('Difusor','4×4',dif0,dif1,0,10,z-5,z+5,{e:[0,-40,0]});
    M.pon({n:'Receptor',m:'4×4',L:Math.round((xf-xi)/c),p:barra(xi-5*s,yL(xi)+5*c,xf-5*s,yL(xf)+5*c,10),a:z-5,b:z+5,g:[c,s],e:[-25,45,0]});
  }
  P('Apoyo en tierra','Solo sobre tierra: bajo cada transmisor, cuatro maderos de 2×4 de 46 cm formando un pie de 40×46 cm.',conn?'[R7:25]':'[R7:29]');
  for(const z of zs)for(const x of[x1,x2])for(let i=0;i<4;i++)M.caja('Pie de apoyo','2×4',x-20+i*10.2,x-10.3+i*10.2,-5,0,z-23,z+23,{e:[0,-60,0]});
  P('Transmisores',conn?'Cortes en ángulo y de retorno, como en los inclinados. Clavar en oblicuo al receptor, apretar abajo y clavar. Sin cuñas: estorban a los refuerzos.':'Cortar en ángulo arriba, clavar en oblicuo al receptor y dejar a plomo. Las cuñas son opcionales.',conn?'[R7:25] [R7:26] [G:2-41]':'[R7:29]');
  const medT=[];
  for(const z of zs)[[0,x1],[S,x2]].forEach(([x,b],i)=>{
    const baj=conn?10:20;let p=barra(x-(conn?-0:0),yL(x),b,conn?10:20,10,40);
    p=corta(p,0,-1,-baj);p=corta(p,-s,c,-s*x+c*yL(x));
    const L=Math.hypot(b-x,yL(x)-baj);medT[i]=L;
    M.pon({n:i?'Transmisor largo':'Transmisor corto',m:'4×4',L:Math.round(L),corte:conn?`abajo ${ang}°`:`arriba ${ang}°`,p,a:z-5,b:z+5,g:[b-x||0,10-yL(x)],e:[0,0,Math.sign(z)*25]})});
  P('Frenos',conn?'Un freno de 2×4 × 46 cm con 11 clavos, apretado contra el pie de cada transmisor.':'Un freno de 2×4 × 46 cm con 11 clavos bajo el receptor, contra la cabeza de cada transmisor, del lado alto de la losa.',conn?'[R7:26] [G:2-41]':'[R7:29] [G:2-44]');
  for(const z of zs)for(const x of(conn?[x1,x2]:[0,S])){
    if(conn){const q=x+5/c+.5;M.caja('Freno','2×4',q,q+46,10,15,z-5,z+5,{e:[20,25,0],k:ky(pat(11,q+23,z,0,38,6),15,1)})}
    else{const q=(5+2.5*s)/c+.5,f={o:[x+q*c,yL(x)+q*s,z],u:[c,s,0],v:[0,0,1],w:[s,-c,0]};M.pon({n:'Freno',m:'2×4',L:46,p:rect(0,46,-5,5),a:0,b:5,f,g:[1,0],e:[25,-20,0],k:kf(f,pat(11,23,0,0,38,6),5)})}}
  if(!conn){P('Cuñas (opcionales)','Un par de cuñas de 4×4 bajo cada transmisor, igual que en los verticales.','[R7:29]');
    for(const z of zs)for(const x of[x1,x2])M.cunas('4×4','xy',10,20,x-22.5,x+22.5,z-5,z+5,[-40,-10,0],[40,-10,0],{largoU:1})}
  P('Anclar',conn?'Fijar el difusor con al menos 2 anclajes de ½" o 2 estacas de 1" × 90 cm por difusor.':'Fijar el receptor a la losa con 2 anclajes de 1,3 × 22 cm, o barra de 20 cm que entre al menos 10 cm. Después fijar el difusor.',conn?'[R7:26] [R7:27]':'[R7:29]');
  for(const z of zs)for(const q of[10,22]){const x=conn?dif1-q:xf-q*1;
    if(conn)M.caja('Anclaje','Acero',x-1,x+1,-40,16,z-1,z+1,{e:[0,50,0],mat:'acero',L:null});
    else{const f={o:[x-5*s,yL(x)+5*c,z],u:[c,s,0],v:[0,0,1],w:[-s,c,0]};M.pon({n:'Anclaje',m:'Acero',L:null,p:rect(-1,1,-1,1),a:-7,b:20,f,g:[1,0],e:[20,-50,0],mat:'acero'})}}
  P('Diagonales de cada sección','Una diagonal por dentro y otra por fuera de cada sección, de 2×6 o 2×4, clavada a receptor, transmisores y difusor.',conn?'[R7:26]':'[R7:29]');
  const dg=(z,sg,A,B)=>{const w=sg>0?z+5:z-10;M.liston('Diagonal','2×4',...A,...B,10,w,w+5,{ext:5,e:[0,0,sg*60],k:kz([...pat(3,...A,0,5,5),...pat(3,...B,0,5,4)],sg>0?z+10:z-10,sg)})};
  for(const z of zs){dg(z,1,[0,yL(0)+2],[x2,7]);dg(z,-1,[x1,7],[S,yL(S)+2])}
  P('Medias placas','Media placa de 15×30 cm en el lado opuesto a cada diagonal, arriba y abajo: 4 clavos en cada madero.',conn?'[R7:26]':'[R7:29]');
  for(const z of zs){const pl=(x,y,sg,gi,d,ab)=>{const C=Math.cos(gi),Sn=Math.sin(gi),R=(u,v)=>[x+(u+d)*C-v*Sn,y+(u+d)*Sn+v*C],N=(u,v)=>{const q=R(u-d,v);return ab&&conn&&v>0?[q[0]-(q[1]-10)*T,q[1]]:q};
      M.placa('Media placa',0,0,0,0,[...[[-3,8],[3,8],[3,13],[-3,13]].map(q=>ab?N(...q):R(q[0]-d,q[1])),...[[-3,-6],[3,-6],[3,-12],[-3,-12]].map(q=>ab?N(...q):R(q[0]-d,q[1]+2))],{p:[R(-7.5,-15),R(7.5,-15),R(7.5,15),R(-7.5,15)],lados:[sg],z,med:'15×30'})};
    const gi=conn?a:0;pl(0+5*Math.sin(gi),yL(0)-5,-1,gi,2.5);pl(S+5*Math.sin(gi),yL(S)-5,1,gi,-2.5);
    pl(x1,15,1,0,conn?0:2.5,1);pl(x2,15,-1,0,conn?1.5:-2.5,1)}
  P('Unir las dos secciones',`Amarrar los transmisores cortos y los largos entre secciones. Extremo bajo (90 cm o menos): terciado de 18 mm de 30 a 60 cm de ancho. Extremo alto: horizontales y diagonales.`,conn?'[R7:26] [R7:27]':'[R7:29] [R7:30]');
  const lado=(x,b,yt,ext)=>{ // plano que contiene los dos transmisores
    const bj=conn?10:20,Lp=Math.hypot(b-x,yt-bj),ux=(x-b)/Lp,uy=(yt-bj)/Lp,sg=ext;
    return{f:{o:[b+sg*uy*5,bj-sg*ux*5,0],u:[0,0,1],v:[ux,uy,0],w:[sg*uy,-sg*ux,0]},Lp}};
  const h=sepP/2;
  {const{f,Lp}=lado(0,x1,yL(0),-1);const m=Math.max(Lp/2+4,22);M.pon({n:'Placa de unión',m:'Terciado 18 mm',med:`${sepP+10}×30`,L:null,p:rect(-h-5,h+5,m-15,m+15),a:0,b:1.8,f,g:[1,0],e:[-55,0,0],ck:'placa',k:kf(f,[...pat(5,-h,m,90,20,6),...pat(5,h,m,90,20,6)],1.8)})}
  {const{f,Lp}=lado(S,x2,yL(S),1);const ys=Lp>150?[Lp*.5,Lp-14]:[Lp-14],ini=conn?24:34;
    for(const y of[...ys,ini])M.pon({n:'Horizontal de unión',m:'2×4',L:sepP+10,p:rect(-h-5,h+5,y-5,y+5),a:0,b:5,f,g:[1,0],e:[55,0,0],k:kf(f,[...pat(3,-h,y,0,5,5),...pat(3,h,y,0,5,5)],5)});
    const cor=[ini,...ys];for(let i=0;i+1<cor.length;i++){const u=cor[i]+11.5,w=cor[i+1]-11.5,sg=i%2?-1:1;if(w>u)M.liston('Diagonal de unión','2×4',-h*sg,u,h*sg,w,10,0,5,{f,ext:5,e:[75,0,0],k:kf(f,[...pat(3,-h*sg,u,0,5,5),...pat(3,h*sg,w,0,5,5)],5)})}}
  if(!conn)revisa(M);
  const e=14,lx0=xi-20,lx1=xf+20;
  M.losa={ang:a,x0:lx0,x1:lx1,y0:yL(0)+10/c,esp:e,z0:-sepP/2-45,z1:sepP/2+45};
  M.cota([0,0,zs[0]+24],[0,yL(0),zs[0]+24],`h1 ${Math.round(yL(0)-10)}`);M.cota([S,0,zs[0]+24],[S,yL(S),zs[0]+24],`h2 ${Math.round(yL(S)-10)}`);
  return{medT,x1,x2,yL};
}

// ---------- Registro ----------
const pies=v=>(v/30.48).toFixed(1).replace('.',',');
const kg=v=>Math.round(v).toLocaleString('es-CL');
const ALT=(d,v,min,max,st=5)=>({k:d,min,max,v,st});
const SHORES=[
{id:'inclinado-solido',n:'Inclinado sólido',g:'Inclinados (muros)',sub:'Muro con peligro de caer hacia afuera',clase:'2',carga:'1.135 kg',cc:'[B4:45]',lam:['g112'],
 uso:'Estabiliza muros inclinados o dañados, con espacio libre al pie. Con pernos o fierros al muro, o dos o más conectados, es clase 3.',
 pr:[{k:'H',n:'Altura del punto de apoyo',min:150,max:365,v:240,st:5,u:'cm'},{k:'A',n:'Ángulo con el suelo',op:[45,60],v:60,u:'°'}],
 hacer(M,v){const r=inclinado(M,v.H,v.A);M.muro(-30,0,0,Math.max(v.H+130,330),-110,110);return r},
 medir:(v,r)=>[['Altura del punto de apoyo',`${v.H} cm`,'[B4:43]'],['Menos alto del difusor','− 10 cm','[B4:41]'],[`Por ${v.A===60?'1,15':'1,41'} (ángulo de ${v.A}°)`,`${Math.round((v.H-10)*(v.A===60?1.15:1.41))} cm de punta a punta`,'[B4:41]'],['Receptor: altura + soporte superior',`mínimo ${v.H+r.sop} cm`,'[B4:43]'],['Difusor','igual o más largo que el receptor','[B4:43]'],['Zona segura para armar','1,5 veces la altura de la estructura','[B4:43]']],
 mt:['Medir desde el piso hasta donde el transmisor tomará la carga. [B4:43]','Marcar las medidas en la muralla y llevarlas escritas en una hoja al punto de corte. [B4:43]','Escribir en cada madero su medida y su ubicación. [B4:43]','Receptor, transmisor y difusor deben ser del mismo grosor. [B4:42]','Sobre 3,65 m suelen necesitarse maderas mayores a 4×4. [B4:42]'],
 uniones:['incl-sup','esquina','incl-pie','soporte24','soporte30','x3'],
 ojo:['**Carga.** BRU dice 1.135 kg por sistema [B4:45]. GOA 2022 dice 4.000 lb, unos 1.814 kg, en grupos de 2 o más [G:3-16]. La guía muestra el valor menor. Confirmar cuál usa el grupo.','**Soporte superior a 60°.** La lámina BRU dice 75 cm y 17 clavos [B4:45]; el texto dice 90 cm [B4:43]; GOA dice 30" (76 cm) y 20 clavos [G:3-16]. El modelo usa la lámina.','**Separación.** BRU permite hasta 3 m entre sistemas [B4:43]; GOA, máximo 8 pies (2,44 m) [G:3-7].','**Estacas.** BRU muestra 2 de 1 m [B4:45]; GOA pide 3 en pavimento o 6 en suelo cohesivo, y advierte que en arena no sirven [G:3-16] [G:3-9].','**Ángulo.** El texto BRU se contradice: llama "más eficiente" al de 30° [B4:40] y pide trabajar cerca de 45° [B4:42].']},
{id:'inclinado-aereo',n:'Inclinado aéreo',g:'Inclinados (muros)',sub:'Hay escombros al pie del muro',clase:'Difiere',carga:'Difiere: 454 o 1.135 kg',cc:'[B4:47] [G:3-12]',grave:1,lam:['g108'],
 uso:'Se usa cuando los escombros impiden apoyar el difusor contra el muro. GOA lo trata como apuntalamiento inicial, hasta instalar uno más confiable. [G:3-12]',
 pr:[{k:'H',n:'Altura del punto de apoyo',min:180,max:365,v:260,st:5,u:'cm'},{k:'A',n:'Ángulo con el suelo',op:[45,60],v:60,u:'°'}],
 hacer(M,v){const r=inclinado(M,v.H,v.A,{aereo:1});M.muro(-30,0,0,Math.max(v.H+130,340),-110,110);M.escombro=[10,r.xe-60];return r},
 medir:(v,r)=>[['Altura del punto de apoyo',`${v.H} cm`,'[B4:46]'],['Más irregularidad del terreno','sumar antes de multiplicar','[B4:46]'],[`Por ${v.A===60?'1,15':'1,41'} (ángulo de ${v.A}°)`,`${Math.round(v.H*(v.A===60?1.15:1.41))} cm`,'[B4:46]'],['Largo dibujado, de punta a punta',`${Math.round(r.L)} cm`,'modelo'],['Zona segura para armar','1,5 veces la altura de la estructura','[B4:46]']],
 mt:['Solo el extremo de arriba lleva corte de retorno, de 38 mm. [B4:46]','El hoyo para la base en caja se cava poco profundo, a 35° o 45°. [B4:46]','Largueros inferiores lo más bajo que permita el terreno. [B4:48]'],
 uniones:['incl-sup','soporte30','canal','x3'],
 ojo:['**Clase y carga no coinciden. Es la diferencia más grave.** BRU: clase 3 y 1.135 kg [B4:47]. GOA 2022: clase 1 y 1.000 lb por sistema, unos 454 kg [G:3-12]. Hasta que el grupo lo resuelva, tratarlo como provisorio y con el valor menor.','**Base canal.** La lámina indica laterales de 2×6 y clavos de 4" [B4:37]; otra parte indica 2×4 y clavos de 5½" [B4:38]. El modelo usa 2×6.','**Soporte superior a 60°.** La lámina dice 75 cm con 17 clavos [B4:47]; el texto dice 90 cm [B4:46].']},
{id:'inclinados-unidos',n:'Inclinados conectados',g:'Inclinados (muros)',sub:'Tres sistemas amarrados, clase 3',clase:'3',carga:'Suma de cada sistema',cc:'[B4:48]',lam:['g103'],
 uso:'Todos los inclinados deben quedar conectados entre sí con largueros y diagonales en X o V. Con dos o más conectados es clase 3 y la resistencia es la suma. [B4:48]',
 pr:[{k:'H',n:'Altura del punto de apoyo',min:180,max:365,v:260,st:5,u:'cm'},{k:'A',n:'Ángulo con el suelo',op:[45,60],v:60,u:'°'},{k:'S',n:'Separación entre sistemas',min:150,max:300,v:240,st:10,u:'cm'}],
 hacer(M,v){let r;M.paso('Armar tres inclinados sólidos',`Cada uno como indica su propia ficha, a ${v.S} cm entre ejes, con sus cuñas ya apretadas. Los largueros van después de las cuñas.`,'[B4:48] [B4:43] [G:3-18]');for(const z of[-v.S,0,v.S]){const c=M.cotas.length;r=inclinado(M,v.H,v.A,{z,ras:1,P:()=>{}});if(z!==v.S)M.cotas.length=c}
  const{cA,sA}=r,n=[sA,cA,0],u=[cA,-sA,0],o=[13.8,v.H,0],LL=r.L,f=w=>({o:o.map((q,i)=>q+n[i]*w),u:[0,0,1],v:u,w:n});
  const a=43,b=LL-38,S=v.S;
  M.paso('Largueros horizontales','Uno en la parte alta de los transmisores y otro en la parte baja. Mínimo 2×4. 3 clavos en cada transmisor.','[B4:48] [G:3-7]');
  for(const y of[a,b])M.pon({n:'Larguero de unión',m:'2×4',L:2*S+20,p:rect(-S-10,S+10,y-5,y+5),a:0,b:5,f:f(0),g:[1,0],e:n.map(q=>q*60),k:kf(f(0),[-S,0,S].flatMap(z=>pat(3,z,y,0,5,5)),5)});
  M.paso('Diagonales en X','Desde la parte baja del primer sistema hasta la parte alta del último, clavadas donde cruzan cada sistema. La primera va sobre los transmisores y la segunda sobre los largueros.','[B4:48] [G:3-18]');
  const d1=(b-a)-26,z2=S-16,k1=z=>(a+b)/2+(z/S)*d1/2,dg=(w,x1,y1,x2,y2,pts)=>M.liston('Diagonal en X','2×4',x1,y1,x2,y2,10,w,w+5,{f:f(0),ext:5,e:n.map(q=>q*(80+w*6)),k:kf(f(0),pts.flatMap(([x,y])=>pat(3,x,y,0,5,5)),w+5)});
  dg(0,-S,k1(-S),S,k1(S),[-S,0,S].map(z=>[z,k1(z)]));dg(5,-z2,b,z2,a,[[-z2,b],[0,(a+b)/2],[z2,a]]);
  revisa(M);M.cota([r.xe+30,20,-S],[r.xe+30,20,0],`${S} cm`);M.muro(-30,0,0,Math.max(v.H+130,330),-S-70,S+70);return r},
 medir:(v,r)=>[['Separación entre sistemas',`${v.S} cm`,'[B4:48] [G:3-7]'],['Largo de cada transmisor',`${Math.round((v.H-10)*(v.A===60?1.15:1.41))} cm`,'[B4:41]'],['Largueros',`${2*v.S+20} cm (o empalmar en el centro del transmisor)`,'modelo [G:3-7]']],
 mt:['Si el muro se desmorona, poner terciado de 18 mm detrás del receptor. [B4:48]','Empalme de largueros: al centro del transmisor, cubierto con media placa y 8 clavos. [G:3-7]','Transmisor 4×4 de más de 11 pies (3,35 m): requiere larguero al medio. [G:3-7]','Entre paños con X: máximo 40 pies (12 m) entre centros. [G:3-7]'],
 uniones:['x3','x5','incl-sup'],
 ojo:['**Separación.** BRU: hasta 3 m [B4:48]. GOA: hasta 8 pies, 2,44 m [G:3-7]. RUPEC: hasta 1,80 m entre receptores en gran altura [R7:39].','**Madera de las X.** BRU acepta 2×4 como mínimo [B4:48]; GOA pide 2×6 o dos 2×4 juntos, con 5 clavos por extremo [G:3-7].']},
{id:'solido-gran-altura',n:'Sólido de gran altura',g:'Inclinados (muros)',sub:'Dos transmisores por sistema, mínimo 3 sistemas',clase:'3',carga:'1.800 kg por transmisor',cc:'[R7:34]',lam:[],
 uso:'Para muros altos. Cada sistema lleva dos o más transmisores, uno delante del otro. Siempre al menos tres sistemas en paralelo y conectados. El modelo muestra uno. [R7:33]',
 pr:[{k:'H',n:'Altura del apoyo más bajo',min:170,max:230,v:200,st:5,u:'cm'}],
 hacer(M,v){const A=60,t=Math.tan(rad(A)),H1=v.H,H2=H1+120*t,cA=.5,sA=Math.sin(rad(A)),sop=60;const top=H2+sop+5;
  const P=(a,b,c)=>M.paso(a,b,c);
  P('Receptor largo',`Receptor de 4×4 de ${Math.round(top)} cm. Si no hay madera de ese largo, empalmar con dos 2×4 de 60 cm. Argolla arriba para izar material y asegurar al rescatista.`,'[R7:33] [R7:41]');
  const hu=Math.min(300,top-60);M.caja('Receptor (tramo bajo)','4×4',0,10,0,hu,-5,5,{e:[-35,0,0]});M.caja('Receptor (tramo alto)','4×4',0,10,hu,top,-5,5,{e:[-35,40,0]});
  for(const s of[1,-1]){const a=s>0?5:-10;M.caja('Empalme','2×4',0,10,hu-30,hu+30,a,a+5,{e:[0,0,s*45],k:kz([...pat(8,5,hu-15,90,22,6),...pat(8,5,hu+15,90,22,6)],s>0?10:-10,s)})}
  M.caja('Argolla','Perno con ojo',3,7,top,top+12,-2,2,{mat:'acero',L:null,e:[0,30,0]});
  const xe=[H1,H2].map(H=>13.8+(H-13.8)/t),base=xe[1]+75;
  P('Difusor',`Difusor de 4×4 de ${Math.round(base)} cm. Los pies de los transmisores no quedan a más de 120 cm entre sí.`,'[R7:33] [R7:34]');
  M.caja('Difusor','4×4',10,10+base,0,10,-5,5,{e:[0,-35,0]});M.placa('Placa de la esquina',0,30,0,30,[...pat(8,5,15,90,24,6),...pat(5,20,5,0,12,6)]);
  [H1,H2].forEach((H,i)=>{const cl=x=>H-2.5-t*(x-13.8+5*sA),L=Math.hypot(xe[i]-10,H-10);
   P(i?'Transmisor alto':'Transmisor bajo',`Soporte de 2×4 de mínimo 60 cm, transmisor de ${Math.round(L)} cm a 60°, placas de 30×30 cm arriba y abajo, cuñas de 4×4 y soporte en el pie. Hacer el punto de apoyo de inmediato para que trabaje desde el principio.`,'[R7:33] [R7:34]');
   M.caja('Soporte superior','2×4',10,15,H,H+60,-5,5,{e:[25,20,0],k:kx(pat(14,0,H+30,90,50,6),15,1)});
   let p=barra(13.8-sA*5-900*cA,H-2.5+900*sA,13.8-sA*5+900*cA,H-2.5-900*sA,10);p=corta(p,-1,0,-10);p=corta(p,0,1,H);p=corta(p,0,-1,-10);p=corta(p,1,0,xe[i]);
   M.pon({n:i?'Transmisor alto':'Transmisor bajo',m:'4×4',L:Math.round(L),corte:'30° y 60° con retorno',p,a:-5,b:5,g:[cA,-sA],e:[40,30,0]});
   M.placa('Placa superior',0,30,H-30,H,[...pat(8,5,H-15,90,24,6),...pat(5,17.5,cl(17.5),-60,11,6)]);
   const q=xe[i]-8.5;M.placa('Placa del pie',xe[i]-30,xe[i],0,30,[...pat(8,xe[i]-15,5,0,24,6),...pat(5,q,cl(q),-60,11,6)]);
   M.cunas('4×4','xz',xe[i],xe[i]+10,-22.5,22.5,10,20,[0,20,-45],[0,20,45]);const ls=60;
   M.caja('Soporte inferior','2×4',xe[i]+10,xe[i]+10+ls,10,15,-5,5,{e:[30,25,0],k:ky(pat(14,xe[i]+10+ls/2,0,0,ls-10,6),15,1)})});
  P('Refuerzos contra el pandeo','Diagonales y horizontales de 2×4 por ambos lados, cerca de los empalmes. Sobre 1,20 m sin apoyo hay que poner maderos para evitar el pandeo.','[R7:33] [R7:42]');
  const c2=x=>H2-2.5-t*(x-13.8+5*sA),c1=x=>H1-2.5-t*(x-13.8+5*sA);
  for(const s of[1,-1]){const a=s>0?5:-10,z=s>0?10:-10,inv=(y)=>13.8-5*sA+(H2-2.5-y)/t;
   const y1=H1-60,y2=H1+45,y3=y1+10;
   const h=(x1,ya,x2,yb)=>M.liston('Diagonal','2×4',x1,ya,x2,yb,10,a,a+5,{ext:7,e:[0,0,s*70],k:kz([...pat(3,x1,ya,0,5,5),...pat(3,x2,yb,0,5,5)],z,s)});
   h(5,42,inv(H2*.45),H2*.45);h(5,H1+75>hu-45&&H1+75<hu+45?hu-45:H1+75,inv(H2*.45+30),H2*.45+30)}
  P('Anclaje','Madero de 4×4 y 2 estacas de 1 m detrás del difusor. Dejar 10 cm entre los dos, para las cuñas.','[R7:34]');anclaje(M,10+base,0);
  P('Cuñas del anclaje','Par de cuñas de 4×4 entre el difusor y el madero. Golpear las dos al mismo tiempo. Después volver a apretar las del pie de cada transmisor.','[R7:34] [B4:42]');cunasAncla(M,10+base,0);
  P('Conectar los sistemas','Repetir hasta tener al menos tres en paralelo y unirlos con diagonales y horizontales, con las mismas distancias que los inclinados normales.','[R7:33]');revisa(M);
  M.cota([-12,0,0],[-12,H1,0],`${H1} cm`);M.cota([-30,0,0],[-30,H2,0],`${Math.round(H2)} cm`);M.cota([xe[0],-10,14],[xe[1],-10,14],`${Math.round(xe[1]-xe[0])} cm`);M.muro(-30,0,0,top+40,-110,110);return{H2,xe}},
 medir:(v,r)=>[['Distancia entre pies de transmisores','máximo 120 cm','[R7:34]'],['Distancia entre apoyos en el muro (a 60°)',`${Math.round(r.H2-v.H)} cm en el modelo`,'[R7:33]'],['Apoyo alto',`${Math.round(r.H2)} cm`,'modelo']],
 mt:['Armar a 1,5 veces la altura total. [R7:33]','Empalmar por los dos costados y apoyar el empalme con una diagonal u horizontal. [R7:44]','Si un madero se une a 3,20 m, el vecino se une a 2,70 m: siempre 50 cm de diferencia. [R7:45]','Cuñas de 4×4 como escalones para subir, nunca sobre el empalme. [R7:41]'],
 uniones:['incl-sup','incl-pie','empalme','x3'],
 ojo:['**Distancia entre apoyos en el muro.** RUPEC pide "no mayor a 1,80 m" en el detalle 1 [R7:39] y "no menor a 1,80 m" en el diseño a 60° [R7:42]. Ese mismo texto calcula "alrededor de 1,80 m", pero 120 cm de base a 60° dan 208 cm.','**Carga.** RUPEC: 1.800 kg por transmisor [R7:34], pero 960 kg por transmisor en el exterior de gran altura [R7:40].','**Descomposición de fuerzas.** RUPEC dice que a 45° ambas fuerzas son el 77% de la diagonal [R7:41]. El valor geométrico es 71%.']},
{id:'aereo-gran-altura',n:'Aéreo de gran altura',g:'Inclinados (muros)',sub:'Gran altura con escombros al pie',clase:'3',carga:'1.800 kg por transmisor',cc:'[R7:38]',lam:[],
 uso:'Como el sólido de gran altura, pero cada transmisor llega a su propia base canal. Mínimo tres sistemas en paralelo. El modelo muestra uno. [R7:36]',
 pr:[{k:'H',n:'Altura del apoyo más bajo',min:180,max:230,v:200,st:5,u:'cm'}],
 hacer(M,v){const t=Math.tan(rad(60)),H1=v.H,H2=H1+120*t,sA=Math.sin(rad(60)),cA=.5,y0=60,top=H2+65,P=(a,b,c)=>M.paso(a,b,c);
  P('Receptor','Receptor de 4×4, empalmado si hace falta, con argolla arriba. Abajo lleva dos apoyos laterales de 2×4 hasta el suelo que lo mantienen alineado.','[R7:36] [R7:40]');
  const hu=Math.min(y0+250,top-60);M.caja('Receptor (tramo bajo)','4×4',0,10,y0,hu,-5,5,{e:[-35,0,0]});M.caja('Receptor (tramo alto)','4×4',0,10,hu,top,-5,5,{e:[-35,40,0]});
  for(const s of[1,-1]){const a=s>0?5:-10;M.caja('Empalme','2×4',0,10,hu-30,hu+30,a,a+5,{e:[0,0,s*45],k:kz([...pat(8,5,hu-15,90,22,6),...pat(8,5,hu+15,90,22,6)],s>0?10:-10,s)})}
  for(const s of[1,-1])M.liston('Apoyo lateral','2×4',s*60,s>0?0:-18,s*3,y0+(s>0?34:12),10,10,15,{f:'zy',ext:2,lim:[0,-1,0],e:[40,0,s*40],k:kx(pat(3,s*2,y0+(s>0?33:11),0,4,4),15,1)});
  M.caja('Argolla','Perno con ojo',3,7,top,top+12,-2,2,{mat:'acero',L:null,e:[0,30,0]});
  const xe=[H1,H2].map(H=>13.8+(H-8.8)/t);
  [H1,H2].forEach((H,i)=>{const cl=x=>H-2.5-t*(x-13.8+5*sA),L=Math.hypot(xe[i]-10,H-5);
   P(i?'Transmisor alto':'Transmisor bajo',`Soporte de 2×4 de mínimo 60 cm, transmisor de ${Math.round(L)} cm a 60° y placas de 30×30 cm por ambos lados.`,'[R7:37]');
   M.caja('Soporte superior','2×4',10,15,H,H+60,-5,5,{e:[25,20,0],k:kx(pat(14,0,H+30,90,50,6),15,1)});
   let p=barra(13.8-sA*5-900*cA,H-2.5+900*sA,13.8-sA*5+900*cA,H-2.5-900*sA,10);p=corta(p,-1,0,-10);p=corta(p,0,1,H);p=corta(p,0,-1,-5);p=corta(p,1,0,xe[i]);
   M.pon({n:i?'Transmisor alto':'Transmisor bajo',m:'4×4',L:Math.round(L),corte:'30° y 60° con retorno',p,a:-5,b:5,g:[cA,-sA],e:[40,30,0]});
   M.placa('Placa superior',0,30,H-30,H,[...pat(8,5,H-15,90,24,6),...pat(5,17.5,cl(17.5),-60,11,6)]);
   P(i?'Base canal del alto':'Base canal del bajo','Base canal en el pie. Si los apoyos están más cerca que 1,80 m puede ser más corta que 90 cm.','[R7:36] [R7:43]');baseCanal(M,xe[i],0,cl)});
  P('Refuerzos contra el pandeo','Diagonales de 2×4 por ambos lados entre receptor y transmisores.','[R7:36]');
  const inv=y=>13.8-5*sA+(H2-2.5-y)/t;for(const s of[1,-1]){const a=s>0?5:-10,z=s>0?10:-10;for(const[ya,yb]of[[y0+62,H2*.42],[Math.abs(H1+75-hu)<45?hu-45:H1+75,H2*.42+30]]){const xb=inv(yb);M.liston('Diagonal','2×4',5,ya,xb,yb,10,a,a+5,{ext:7,e:[0,0,s*70],k:kz([...pat(3,5,ya,0,5,5),...pat(3,xb,yb,0,5,5)],z,s)})}}
  P('Anclaje','Madero de 4×4 con 2 estacas de 1 m detrás de la última base. Dejar 10 cm entre los dos, para las cuñas.','[R7:37]');
  const a=xe[0]+45,b=xe[1]-45;if(b-a>4)M.caja('Separador entre bases','4×4',a,b,0,10,-5,5,{e:[0,-30,0]});anclaje(M,xe[1]+45,0);
  P('Cuñas','Par de cuñas de 4×4 entre la última base y el madero. Golpear las dos al mismo tiempo. Una vez tomada la fuerza, estaca detrás de cada base.','[R7:37] [R7:43]');cunasAncla(M,xe[1]+45,0);
  P('Conectar los sistemas','Repetir hasta tres o más en paralelo y unirlos con diagonales y horizontales.','[R7:36]');revisa(M);
  M.cota([-12,0,0],[-12,H1,0],`${H1} cm`);M.cota([-30,0,0],[-30,H2,0],`${Math.round(H2)} cm`);M.cota([xe[0],-10,14],[xe[1],-10,14],`${Math.round(xe[1]-xe[0])} cm`);M.muro(-30,0,0,top+40,-110,110);M.escombro=[10,xe[0]-50];return{H2,xe}},
 medir:(v,r)=>[['Distancia entre bases','máximo 120 cm','[R7:37]'],['Distancia entre receptores en el muro','máximo 180 cm','[R7:39]'],['Ángulo receptor con transmisor','30°','[R7:39]'],['Ángulo transmisor con difusor','60°','[R7:39]']],
 mt:['Calcular la base canal al hacer el diseño. [R7:42]','Armar a 1,5 veces la altura total. [R7:36]'],uniones:['incl-sup','canal','empalme','x3'],
 ojo:['**Carga.** RUPEC da 1.800 kg por transmisor [R7:38]. GOA 2022 solo reconoce 1.000 lb (454 kg) a un inclinado aéreo simple, clase 1 [G:3-12].','**Qué es la medida de 1,80 m.** RUPEC la usa para la distancia en el muro entre receptores [R7:39] y también entre uniones de un mismo receptor [R7:36].']},
{id:'base-canal',n:'Base canal',g:'Inclinados (muros)',sub:'Detalle de la base del inclinado aéreo',clase:'Pieza',carga:'—',cc:'[R7:43]',lam:['g105'],
 uso:'Base para inclinados aéreos. Se empuja hacia el punto que se apuntala y luego se pone una estaca atrás para que no retroceda. [R7:43]',
 pr:[{k:'A',n:'Ángulo del transmisor',op:[45,60],v:60,u:'°'}],
 hacer(M,v){const A=v.A,t=Math.tan(rad(A)),cA=Math.cos(rad(A)),sA=Math.sin(rad(A)),xe=45,cl=x=>8.8-5*cA+5*sA*t*0-(t*(x-xe))-5*(0)-(5/cA-5*cA)*0-5*0;
  const nx=sA*5,ny=cA*5,c0=[xe-nx,8.8-ny];const ln=x=>c0[1]-t*(x-c0[0]);
  M.paso('Fondo y laterales','Fondo de 2×4×90 cm. Dos laterales de 2×6×90 cm con 7 clavos de 4" cada uno.','[R7:43]');
  M.caja('Fondo de base canal','2×4',0,90,0,5,-5,5,{e:[0,-25,0]});
  for(const s of[1,-1]){const w=s>0?5:-10;M.caja('Lateral de base canal','2×6',0,90,0,15,w,w+5,{e:[0,0,s*32],k:kz(pat(7,45,2.5,0,80,2.4),s>0?10:-10,s)})}
  M.paso('Tope','2×4×45 cm al extremo, con 11 clavos de 4".','[R7:43]');
  M.caja('Tope de base canal','2×4',45,90,5,10,-5,5,{e:[20,22,0],k:ky(pat(11,67.5,0,0,37,6),10,1)});
  M.paso('Meter el transmisor','Pie cortado en ángulo y con retorno, apoyado en el fondo y contra el tope.','[R7:43] [G:3-9]');
  let p=barra(c0[0]-90*cA,c0[1]+90*sA,c0[0]+60*cA,c0[1]-60*sA,10);p=corta(p,0,-1,-5);p=corta(p,1,0,xe);
  M.pon({n:'Transmisor',m:'4×4',L:null,corte:`${A}° con retorno de 38 mm`,p,a:-5,b:5,g:[cA,-sA],e:[-20,40,0]});
  M.paso('Fijar el transmisor','5 clavos de 4" por cada lateral. Puede hacerse antes o después de apretar el apuntalamiento.','[R7:43]');
  for(const s of[1,-1])M.caja('Fijación del transmisor','Clavos 4"',xe-16,xe-2,5,14.5,s>0?9.9:-10.05,s>0?10.05:-9.9,{nolista:1,oculto:1,e:[0,0,s*32],k:kz(pat(5,xe-9,10,0,9,5.5),s>0?10:-10,s)});
  M.cota([0,-8,12],[90,-8,12],'90 cm');M.cota([45,24,12],[90,24,12],'45 cm');return{}},
 medir:()=>[['Laterales','2 de 2×6 × 90 cm','[R7:43]'],['Fondo','2×4 × 90 cm','[R7:43]'],['Tope','2×4 × 45 cm','[R7:43]']],
 mt:['Puede ser más corta en gran altura, si no cabe una pieza de 90 cm. [R7:43]','En suelo, poner debajo un pie de 18×18" (46×46 cm). [G:3-9]'],uniones:['canal'],
 ojo:['**Clavos de la base.** BRU y RUPEC: 11 clavos en el tope [B4:37] [R7:43]. GOA: 5 clavos en el tope [G:3-9].','**Laterales.** BRU usa 2×6 en una lámina [B4:37] y 2×4 con clavos de 5½" en otra [B4:38].']},
{id:'vertical-t',n:'Vertical en T',g:'Verticales (pisos y cielos)',sub:'El más rápido, una carga centrada',clase:'1',carga:'1.800 kg',cc:'[B4:53]',lam:['g52'],
 uso:'Apuntalamiento inicial y provisorio. Solo sirve con la carga centrada sobre el transmisor. [G:2-16]',
 pr:[{k:'H',n:'Altura libre piso a cielo',min:200,max:330,v:260,st:5,u:'cm'}],
 hacer(M,v){const H=v.H,t=H-10;
  M.paso('Medir',`Medir en al menos 3 puntos y usar la menor. Transmisor = altura − receptor − difusor − cuñas = ${H-30} cm.`,'[B4:54]');
  M.paso('Receptor y transmisor','Afuera: receptor de 4×4 × 90 cm centrado sobre el transmisor.','[B4:54] [B4:53]');
  M.caja('Receptor','4×4',-45,45,t,H,-5,5,{e:[0,35,0],ci:'[B4:53]'});M.caja('Transmisor','4×4',-5,5,20,t,-5,5,{ci:'[B4:53]'});
  M.paso('Placas superiores','Placas de 30×30 cm × 18 mm por ambos lados: 8 clavos en el receptor y 5 en el transmisor.','[B4:53] [B4:35]');
  M.placa('Placa superior',-15,15,t-20,H,[...pat(8,0,t+5,0,24,6),...pat(5,0,t-10,90,13,6)]);
  M.paso('Difusor','Difusor de 4×4 × 90 cm en el piso, a nivel y justo bajo el receptor.','[B4:54]');M.caja('Difusor','4×4',-45,45,0,10,-5,5,{e:[0,-35,0]});
  M.paso('Cuñas: apretar al final','Entrar la T armada y centrarla bajo la carga. Comprobar que esté a plomo y golpear el par de cuñas al mismo tiempo.','[B4:54] [G:2-17]');M.cunas('4×4','xy',10,20,-22.5,22.5,-5,5,[-45,0,0],[45,0,0],{largoU:1});
  M.paso('Cerrar con placas','Placas de 30×15 cm para encerrar las cuñas: 4 clavos en el difusor y 4 en el transmisor.','[B4:53] [G:2-11]');M.placa('Placa inferior',-7.5,7.5,0,30,[...pat(4,0,5,0,7,6),...pat(4,0,24.5,0,6,7)],{med:'15×30'});
  M.cota([-58,0,0],[-58,H,0],`${H} cm`);M.cota([14,20,8],[14,t,8],`${H-30} cm`);M.muro(-90,90,H,H+14,-70,70,'losa');return{}},
 medir:v=>[['Altura libre (la menor de 3)',`${v.H} cm`,'[B4:54]'],['Menos receptor','− 10 cm','[B4:54]'],['Menos difusor','− 10 cm','[B4:54]'],['Menos cuñas 4×4','− 10 cm','[B4:54]'],['Transmisor',`${v.H-30} cm`,'cálculo']],
 mt:['Con cuñas de 2×4 se descuentan 5 cm en vez de 10.','Entran dos personas: una mide y la otra vigila el entorno. [R7:14]','Medir la sección real de la madera: los descuentos usan la medida nominal (4×4 = 10×10 cm).'],
 uniones:['t-full','media'],
 ojo:['**Solo carga centrada.** GOA advierte que la T es inestable si la carga no está centrada, con altura máxima de 11 pies (3,35 m) y 4.000 lb (1.814 kg) [G:2-16]. Coincide con BRU [B4:53].']},
{id:'doble-t',n:'Doble T',g:'Verticales (pisos y cielos)',sub:'Dos transmisores juntos con placas',clase:'2',carga:v=>v.H<=240?'7.500 kg':'menos de 7.500 kg',cc:'[B4:53]',lam:['g56'],
 uso:'Más estable que la T. Se prearma afuera. [B4:53]',
 pr:[{k:'H',n:'Altura libre piso a cielo',min:180,max:360,v:240,st:5,u:'cm'}],
 hacer(M,v){const H=v.H,t=H-10,q=22.5,mid=(t+15)/2;
  M.paso('Marcar el receptor','Receptor de 90 cm dividido en 4 partes. Un transmisor al final de la primera y otro al final de la tercera.','[B4:54]');
  M.caja('Receptor','4×4',-45,45,t,H,-5,5,{e:[0,35,0],ci:'[B4:53]'});
  M.paso('Transmisores',`Dos transmisores de 4×4 de ${H-25} cm, en escuadra con el receptor.`,'[B4:54]');for(const x of[-q,q])M.caja('Transmisor','4×4',x-5,x+5,15,t,-5,5);
  M.paso('Placa doble superior','Placas de 30×60 cm por ambos lados: 14 clavos en el receptor y 5 en cada transmisor.','[B4:53] [G:2-11]');
  M.placa('Placa doble superior',-30,30,t-20,H,[...pat(14,0,t+5,0,52,6),...pat(5,-q,t-10,90,13,6),...pat(5,q,t-10,90,13,6)],{med:'30×60'});
  M.paso('Placa doble central','Placas de 30×60 cm a media altura: 8 clavos en cada transmisor.','[B4:53] [G:2-11]');
  M.placa('Placa doble central',-30,30,mid-15,mid+15,[...pat(8,-q,mid,90,24,6),...pat(8,q,mid,90,24,6)],{med:'30×60'});
  M.paso('Difusor','Entrar la doble T armada y centrarla bajo la carga. Difusor de 4×4 × 90 cm a nivel.','[B4:53] [G:2-21]');M.caja('Difusor','4×4',-45,45,0,10,-5,5,{e:[0,-35,0]});
  M.paso('Cuñas: apretar al final','Par de cuñas de 2×4 de 30 cm bajo cada transmisor. Van paralelas al difusor. Comprobar que esté a plomo y golpear las dos al mismo tiempo.','[B4:54] [G:2-21]');
  for(const x of[-q,q])M.cunas('2×4','xy',10,15,x-15,x+15,-5,5,[0,-5,-30],[0,-5,30],{largoU:1});
  M.paso('Cerrar con medias placas','Placas de 30×15 cm de frente en cada pie, por ambos lados, para encerrar las cuñas: 4 clavos en el difusor y 4 en el transmisor.','[B4:53] [B4:54] [G:2-11]');
  for(const x of[-q,q])M.placa('Media placa inferior',x-7.5,x+7.5,0,30,[...pat(4,x,5,0,7,6),...pat(4,x,23.5,0,6,9)],{med:'15×30',sep:75});
  M.cota([-58,0,0],[-58,H,0],`${H} cm`);M.cota([-q,-10,8],[q,-10,8],'45 cm');M.cota([40,15,8],[40,t,8],`${H-25} cm`);M.muro(-100,100,H,H+14,-70,70,'losa');return{}},
 medir:v=>[['Altura libre (la menor de 3)',`${v.H} cm`,'[B4:54]'],['Menos receptor y difusor','− 20 cm','[B4:54]'],['Menos cuñas 2×4','− 5 cm','[B4:54]'],['Transmisores',`${v.H-25} cm`,'cálculo'],['Posición en el receptor de 90 cm','22,5 y 67,5 cm','[B4:54]']],
 mt:['Con tres transmisores: dividir el receptor en 6 y ubicarlos en la 1ª, 3ª y 5ª marca. [B4:54]'],uniones:['doble-sup','doble-med','media'],
 tabla:{c:'[G:2-20]',h:['Altura','Carga total'],f:[['8 pies (2,44 m)','16.000 lb (7.257 kg)'],['10 pies (3,05 m)','10.000 lb (4.536 kg)'],['12 pies (3,66 m)','7.000 lb (3.175 kg)']]},
 ojo:['**Tamaño de las cuñas.** Aquí van de 2×4: las de 4×4 miden 45 cm [B4:32] y se topan entre sí, porque los transmisores están a 45 cm. El texto BRU [B4:54] y GOA [G:2-21] usan 2×4; la lámina BRU rotula 4×4 [B4:53].','**Carga.** BRU: 7.500 kg hasta 2,40 m [B4:53]. GOA: 7.257 kg [G:2-20]. La tabla BRU por poste da 2 × 3.200 = 6.400 kg [B4:31].']},
{id:'vertical-2',n:'Vertical de 2 transmisores',g:'Verticales (pisos y cielos)',sub:'Marco con larguero y diagonales',clase:'2',carga:v=>v.H<=240?'7.500 kg':v.H<=300?'4.500 kg':'3.000 kg',cc:'[R7:15]',lam:['g62'],
 uso:'RUPEC lo llama "vertical doble T (clase 2)". Con dos iguales unidos se forma el cubo de poder. [R7:13] [R7:20]',
 pr:[{k:'H',n:'Altura libre piso a cielo',min:180,max:360,v:240,st:5,u:'cm'},{k:'S',n:'Separación entre transmisores',min:90,max:120,v:120,st:5,u:'cm'}],
 hacer(M,v){marco(M,v.H,v.S);revisa(M);M.cota([-v.S/2-48,0,0],[-v.S/2-48,v.H,0],`${v.H} cm`);M.cota([-v.S/2,-10,8],[v.S/2,-10,8],`${v.S} cm`);M.cota([v.S/2,v.H-16,14],[v.S/2+35,v.H-16,14],'30 cm');M.muro(-v.S/2-70,v.S/2+70,v.H,v.H+14,-70,70,'losa');return{}},
 medir:v=>[['Altura libre (la menor de 3)',`${v.H} cm`,'[R7:14]'],['Menos receptor, difusor y cuñas','− 30 cm','[R7:14]'],['Transmisores',`${v.H-30} cm`,'cálculo'],['Receptor y difusor',`${v.S+70} cm`,'[R7:15]'],['Pasillo libre a los muros','80 cm por lado','[R7:15]']],
 mt:['Receptor en contra de las vigas del cielo. [R7:15]','Saliente del receptor: máximo 30 cm. [R7:15]','Separación máxima 1,20 m, para evitar el pandeo. [R7:15]'],uniones:['media','x3'],
 tabla:{c:'[R7:15]',h:['Altura','Carga total'],f:[['2,4 m','7.500 kg'],['3,0 m','4.500 kg'],['3,6 m (máx.)','3.000 kg']]},
 ojo:['**Orden de las cuñas.** RUPEC ajusta las cuñas y después clava el larguero y las diagonales [R7:14]. GOA arma antes el larguero y la diagonal de arriba, y deja para después de las cuñas solo la diagonal de abajo y las placas que las encierran [G:2-27]. El modelo sigue a GOA, que deja las cuñas más cerca del final.','**Nombre.** En BRU "doble T" son dos transmisores juntos con placas de 30×60 [B4:53]; en RUPEC es este marco abierto [R7:15]. GOA lo llama "2-post" [G:2-26]. Aclararlo al pedir materiales.','**Carga por altura.** GOA da 16.000, 10.000 y 7.000 lb (7.257, 4.536 y 3.175 kg) a 8, 10 y 12 pies [G:2-26].']},
{id:'vertical-multi',n:'Vertical de varios transmisores',g:'Verticales (pisos y cielos)',sub:'Tres o más postes en línea',clase:'2',carga:v=>`${kg(v.N*(v.H<=244?3200:v.H<=305?2000:1400))} kg (${v.N} postes)`,cc:'[B4:31]',lam:['g58'],
 uso:'Para losas largas. Normalmente se arma en el sitio, con apuntalamientos puntuales puestos antes. [G:2-22]',
 pr:[{k:'H',n:'Altura libre piso a cielo',min:180,max:365,v:260,st:5,u:'cm'},{k:'N',n:'Transmisores',op:[3,4,5],v:4,u:''},{k:'S',n:'Separación entre ejes',min:60,max:120,v:100,st:5,u:'cm'}],
 hacer(M,v){const{H,N,S}=v,t=H-10,L=(N-1)*S/2,mid=(t+15)/2,xs=[...Array(N)].map((_,i)=>-L+i*S);
  M.paso('Difusor','Tender el difusor a nivel, justo bajo donde irá el receptor. En suelo blando, tres 2×6 × 46 cm bajo cada poste.','[G:2-23]');M.caja('Difusor','4×4',-L-30,L+30,0,10,-5,5,{e:[0,-40,0]});
  M.paso('Medir',`Poner el receptor sobre el difusor y medir desde arriba del receptor hasta la losa, en los extremos y al medio. Descontar las cuñas y usar la menor.`,'[G:2-23]');
  M.paso('Receptor','Subir el receptor, en escuadra y en línea con el difusor. Calzar con rellenos contra la losa.','[G:2-23]');M.caja('Receptor','4×4',-L-30,L+30,t,H,-5,5,{e:[0,40,0]});
  M.paso('Transmisores',`Los dos primeros a 30 cm (12") de los extremos. Máximo 1,22 m (4 pies) entre ejes en 4×4. Largo ${H-25} cm con cuñas de 2×4.`,'[G:2-23]');for(const x of xs)M.caja('Transmisor','4×4',x-5,x+5,15,t,-5,5);
  const g=(x,a,b)=>[...pat(4,x,a,0,7,6),...pat(4,x,b,0,6,9)];
  M.paso('Medias placas de arriba','Por una cara, salvo donde llega la diagonal. 4 clavos en cada madero.','[G:2-23] [G:2-24]');xs.forEach((x,i)=>{if(i&&i!==N-1)M.placa('Media placa superior',x-7.5,x+7.5,t-20,H,g(x,t+5,t-11),{lados:[1],med:'15×30'})});
  M.paso('Cuñas','Un par de cuñas de 2×4 sobre el difusor bajo cada transmisor. Golpear las dos al mismo tiempo. Los refuerzos se clavan después de apretar.','[G:2-23] [G:2-5]');for(const x of xs)M.cunas('2×4','xy',10,15,x-15,x+15,-5,5,[-30,-15,0],[30,-15,0],{largoU:1});
  if(H>244){M.paso('Larguero central','Necesario si los postes 4×4 pasan de 8 pies (2,44 m). 5 clavos por poste. Va antes que las diagonales.','[G:2-24]');M.caja('Larguero','Terciado 15 cm de ancho',-L-7,L+7,mid-7.5,mid+7.5,5,6.8,{med:`${Math.round(2*L+14)}×15`,L:null,e:[0,0,45],ck:'placa',k:kz(xs.flatMap(x=>pat(5,x,mid,90,10,6)),6.8,1)})}
  M.paso('Diagonales en X','Una de 2×6 por cada cara, en sentidos opuestos, de difusor a receptor, clavada a cada poste. 5 clavos en los extremos.','[G:2-23] [G:2-24]');
  const d=(s,w,y1,y2)=>M.liston('Diagonal','2×6',-L-12,y1,L+12,y2,15,w,w+5,{ext:8,e:[0,0,s*75],k:kz(xs.flatMap((x,i)=>{const y=y1+(y2-y1)*(x+L+12)/(2*L+24);return pat(5,x,y,90,8,6)}).concat(pat(5,-L-14,y1,0,6,5),pat(5,L+14,y2,0,6,5)),s>0?w+5:w,s)});
  d(1,H>244?6.8:5,t+5,5);d(-1,-10,5,t+5);
  M.paso('Medias placas de abajo',`Por ambas caras, para encerrar las cuñas, salvo donde llega la diagonal. 4 clavos en cada madero. Total según GOA, con las de arriba: ${({3:5,4:8,5:11})[N]}.`,'[G:2-22] [G:2-24]');
  xs.forEach((x,i)=>{ if(i!==N-1)M.placa('Media placa inferior',x-7.5,x+7.5,0,30,g(x,5,23.5),{lados:[1],med:'15×30'});if(i!==0)M.placa('Media placa inferior',x-7.5,x+7.5,0,30,g(x,5,23.5),{lados:[-1],med:'15×30'})});
  revisa(M);M.cota([-L-44,0,0],[-L-44,H,0],`${H} cm`);M.cota([-L,-12,8],[-L+S,-12,8],`${S} cm`);M.muro(-L-70,L+70,H,H+14,-70,70,'losa');return{}},
 medir:v=>[['Altura libre (la menor de 3)',`${v.H} cm`,'[G:2-23]'],['Menos receptor, difusor y cuñas 2×4','− 25 cm','[G:2-23]'],['Transmisores',`${v.H-25} cm`,'cálculo'],['Receptor y difusor',`${(v.N-1)*v.S+60} cm`,'[G:2-23]']],
 mt:['Con 2 transmisores: receptor en 4 partes. Con 3: en 6 partes, postes en 1ª, 3ª y 5ª. [B4:54]'],uniones:['media','x5','x5-cab'],
 tabla:{c:'[B4:31] [G:2-22]',h:['4×4, altura','Por poste BRU','Por poste GOA'],f:[['2,40 m / 8 pies','3.200 kg','3.629 kg'],['3,40 m / 10 pies','2.000 kg','2.268 kg'],['3,60 m / 12 pies','1.400 kg','1.588 kg']]},
 ojo:['**Alturas de la tabla BRU.** Están impresas en "cm" (2,40 cm, 3,40 cm); se leen como metros [B4:31]. La fila de 3,40 m corresponde a 10 pies en GOA, que son 3,05 m [G:2-22]. La guía aplica 2.000 kg solo hasta 3,05 m.','**Separación.** La tabla BRU permite hasta 1,80 m entre postes 4×4 [B4:31]. GOA y RUPEC fijan máximo 1,20 m [G:2-24] [R7:15].','**Saliente.** La tabla BRU permite 60 a 90 cm de volado [B4:31]; RUPEC, máximo 30 cm [R7:15].','**Conteo de placas.** El modelo sigue la regla de GOA (una cara arriba, dos abajo salvo diagonales) y puede diferir en una o dos placas del total impreso.']},
{id:'cubo-poder',n:'Cubo de poder',g:'Verticales (pisos y cielos)',sub:'Cuatro postes amarrados, clase 3',clase:'3',carga:'14.500 kg',cc:'[R7:20]',lam:['g69'],
 uso:'Estabiliza cielos dañados y reemplaza columnas. El espacio interior puede servir de refugio. Equivale al "laced post" de GOA: 32.000 lb (14.515 kg) en 4×4. [R7:20] [G:2-30]',
 pr:[{k:'H',n:'Altura libre piso a cielo',min:190,max:335,v:280,st:5,u:'cm'},{k:'S',n:'Separación entre transmisores',min:90,max:120,v:120,st:5,u:'cm'}],
 hacer(M,v){cubo(M,v.H,v.S);M.cota([-v.S/2-48,0,v.S/2],[-v.S/2-48,v.H,v.S/2],`${v.H} cm`);M.cota([-v.S/2,-10,v.S/2+14],[v.S/2,-10,v.S/2+14],`${v.S} cm`);M.muro(-v.S/2-70,v.S/2+70,v.H,v.H+14,-v.S/2-50,v.S/2+50,'losa');return{}},
 medir:v=>[['Altura libre',`${v.H} cm`,'[R7:14]'],['Transmisores',`${v.H-30} cm`,'cálculo'],['Receptores y difusores',`${v.S+70} cm`,'[R7:15]'],['Pasillo a los muros','80 cm por lado','[R7:20]']],
 mt:['La misma distancia entre transmisores en los dos sentidos. [R7:20]','Altura máxima con 4×4: 17 pies (5,2 m). [G:2-32]','Cantidad de horizontales y de diagonales: 4 hasta 1,8 m; 8 hasta 3,35 m; 12 hasta 5,2 m. [G:2-30]','Carga sobre 7.200 kg o cielo sobre 4 m: RUPEC recomienda dos o más cubos. [R7:21]'],uniones:['media','x3'],
 ojo:['**¿Uno o dos cubos?** RUPEC da 14.500 kg al cubo [R7:20], pero recomienda dos o más si la losa pasa de 7.200 kg [R7:21].','**Cubo doble.** La lámina del cubo doble también indica 14.500 kg, sin sumar [R7:21].']},
{id:'cubo-placas',n:'Cubo con placas (PLP 4×4)',g:'Verticales (pisos y cielos)',sub:'Versión GOA con terciado, más rápida',clase:'3',carga:'14.515 kg',cc:'[G:2-37]',lam:['g73'],
 uso:'Mismo principio del cubo, pero las uniones son placas de terciado de 60×120 y 20×120 cm. Más liviano y rápido. [G:2-34] [G:2-37]',
 pr:[{k:'H',n:'Altura libre piso a cielo',min:200,max:395,v:270,st:5,u:'cm'}],
 hacer(M,v){const H=v.H,t=H-10,h=56,dos=H>274;const P=(a,b,c)=>M.paso(a,b,c);
  P('Dos marcos',`Receptor de 6 pies (183 cm) y dos postes de ${H-25} cm, a 4 pies (122 cm) por fuera. Comparar diagonales para la escuadra.`,'[G:2-38]');
  for(const z of[h,-h]){M.caja('Receptor','4×4',-91,91,t,H,z-5,z+5,{e:[0,40,0]});for(const x of[-h,h])M.caja('Transmisor','4×4',x-5,x+5,15,t,z-5,z+5)}
  P('Medias placas superiores','Una por fuera en cada poste: 4 clavos en cada madero.','[G:2-39]');for(const z of[h,-h])for(const x of[-h,h])M.placa('Media placa superior',x-7.5,x+7.5,t-20,H,[...pat(4,x,t+5,0,7,6),...pat(4,x,t-11,0,6,9)],{lados:[Math.sign(z)],z,med:'15×30'});
  const ys=dos?[t-60-60,15+60]:[(t+15)/2-30],lar=(n,y,al,k)=>{for(const s of[1,-1]){const q=s>0?h+5:-h-6.8,w=s>0?h+6.8:-h-6.8;M.pon({n,m:'Terciado 18 mm',med:`122×${al}`,L:null,p:rect(-61,61,y,y+al),a:q,b:q+1.8,f:'xy',g:[1,0],e:[0,0,s*50],ck:'placa',k:kz([...pat(k,-h,y+al/2,90,al-8,6),...pat(k,h,y+al/2,90,al-8,6)],w,s)})}},
   lad=(n,y,al,k)=>{for(const s of[1,-1]){const q=s>0?h+5:-h-6.8,w=s>0?h+6.8:-h-6.8;M.pon({n,m:'Terciado 18 mm',med:`122×${al}`,L:null,p:rect(-61,61,y,y+al),a:q,b:q+1.8,f:'zy',g:[1,0],e:[s*55,0,0],ck:'placa',k:kx([...pat(k,-h,y+al/2,90,al-8,6),...pat(k,h,y+al/2,90,al-8,6)],w,s)})}};
  P('Placas centrales de cada marco',`Placas de 61×122 cm, 11 clavos en cada extremo.${dos?' Sobre 9 pies (2,74 m) van dos juegos, a no más de 61 cm de arriba y de abajo.':''}`,'[G:2-38] [G:2-12]');for(const y of ys)lar('Placa central',y,61,11);
  P('Difusores','Difusores de 183 cm, a nivel. Poner los dos marcos encima, a 122 cm por fuera.','[G:2-38]');for(const z of[h,-h])M.caja('Difusor','4×4',-91,91,0,10,z-5,z+5,{e:[0,-40,0]});
  P('Cuñas','Par de cuñas de 2×4 bajo cada poste. Golpear las dos al mismo tiempo. Las placas que unen los marcos se clavan después de apretar.','[G:2-38] [G:2-5]');for(const z of[h,-h]){for(const x of[-h,h])M.cunas('2×4','xy',10,15,x-15,x+15,z-5,z+5,[-35,-10,0],[35,-10,0],{largoU:1})}
  P('Unir los marcos','Placas laterales de 61×122 cm, de abajo hacia arriba.','[G:2-38]');for(const y of[...ys].reverse())lad('Placa lateral',y,61,11);
  P('Placas de borde','Placas de 20×122 cm arriba y abajo, 5 clavos en cada extremo.','[G:2-38] [G:2-12]');lad('Placa de borde',t-22,20,5);lad('Placa de borde',33,20,5);
  P('Medias placas inferiores','A ambos lados de cada poste con el difusor.','[G:2-39]');for(const z of[h,-h])for(const x of[-h,h])M.placa('Media placa inferior',x-7.5,x+7.5,0,30,[...pat(4,x,5,0,7,6),...pat(4,x,23.5,0,6,8)],{z,med:'15×30'});
  revisa(M);M.cota([-104,0,h],[-104,H,h],`${H} cm`);M.cota([-61,-10,h+16],[61,-10,h+16],'122 cm');M.muro(-120,120,H,H+14,-100,100,'losa');return{}},
 medir:v=>[['Transmisores',`${v.H-25} cm`,'cálculo'],['Separación por fuera','122 × 122 cm','[G:2-39]'],['Juegos de placas centrales',v.H>274?'2':'1','[G:2-37]']],
 mt:['Altura máxima 17 pies (5,2 m); sobre 13 pies (3,96 m) lleva tres juegos. [G:2-39]','Existe una versión angosta de 2×4 pies, hasta 13 pies. [G:2-34]','Terciado de 16 o 18 mm; OSB solo en seco. [G:2-39]'],uniones:['plp','media'],ojo:['Este sistema solo aparece en GOA. Las medidas son conversiones desde pies y pulgadas.']},
{id:'cuadriplicado',n:'Vertical cuadriplicado',g:'Verticales (pisos y cielos)',sub:'Cuatro 4×4 juntos bajo una viga',clase:'1',carga:'14.500 kg',cc:'[R7:17]',lam:['g54'],
 uso:'Gran resistencia en poco espacio, pero muy poca estabilidad y mucho peso. Si cabe, el cubo de poder es mejor opción. [R7:16]',
 pr:[{k:'H',n:'Altura libre',min:200,max:330,v:300,st:5,u:'cm'}],
 hacer(M,v){const H=v.H,t=H-10;M.paso('Transmisor cuádruple',`Cuatro 4×4 de ${H-30} cm, hasta 3 m. Unirlos entre sí por los cuatro lados con clavos inclinados.`,'[R7:16]');
  for(const x of[-5,5])for(const z of[-5,5])M.caja('Transmisor','4×4',x-5,x+5,20,t,z-5,z+5,{e:[Math.sign(x)*22,0,Math.sign(z)*22]});
  const y0=52,y1=t-25;M.paso('Placas de amarre','Terciado de 18 mm en los cuatro lados, dejando 5 cm con las otras placas. Patrón de 5 clavos repetido.','[R7:16] [R7:17]');
  const q=y=>[];const rows=[];for(let y=y0+12;y<y1-8;y+=25)rows.push(y);
  for(const s of[1,-1]){M.placa('Placa de amarre',-10,10,y0,y1,rows.flatMap(y=>[...pat(5,-5,y,90,10,5),...pat(5,5,y,90,10,5)]),{lados:[s],h:10,med:`20×${y1-y0}`,sep:65});
   M.pon({n:'Placa de amarre',m:'Terciado 18 mm',med:`20×${y1-y0}`,L:null,p:rect(-10,10,y0,y1),a:s>0?10:-11.8,b:s>0?11.8:-10,f:'zy',g:[0,1],e:[s*65,0,0],ck:'placa',k:kx(rows.flatMap(y=>[...pat(5,-5,y,90,10,5),...pat(5,5,y,90,10,5)]),s>0?11.8:-11.8,s)})}
  M.paso('Receptor doble','Dos 4×4 de hasta 90 cm clavados juntos. Placas de 30×30 cm: 8 clavos en el receptor y 5 en los transmisores.','[R7:16]');
  for(const z of[-5,5])M.caja('Receptor','4×4',-45,45,t,H,z-5,z+5,{e:[0,35,Math.sign(z)*12]});M.placa('Placa superior',-15,15,t-20,H,[...pat(8,0,t+5,0,24,6),...pat(5,0,t-10,90,13,12)],{h:10,sep:65});
  M.paso('Difusor doble','Poner el apuntalamiento bajo la carga, con el receptor perpendicular a la viga y centrado. Deslizar el difusor doble por debajo.','[R7:16]');for(const z of[-5,5])M.caja('Difusor','4×4',-45,45,0,10,z-5,z+5,{e:[0,-35,Math.sign(z)*12]});
  M.paso('Cuñas: apretar al final','Dos pares de cuñas de 4×4. Comprobar que esté a plomo y centrado, y apretar.','[R7:16]');for(const z of[-5,5]){M.cunas('4×4','xy',10,20,-22.5,22.5,z-5,z+5,[-45,0,0],[45,0,0],{largoU:1})}
  M.paso('Cerrar con placas','Placas por ambos lados, para encerrar las cuñas: 8 clavos en el difusor y 5 en los transmisores.','[R7:16] [G:2-19]');M.placa('Placa inferior',-15,15,0,45,[...pat(8,0,5,0,24,6),...pat(5,0,33,90,13,12)],{h:10,sep:65,med:'30×45'});
  M.cota([-58,0,0],[-58,H,0],`${H} cm`);M.muro(-12,12,H,H+40,-110,110,'losa');return{}},
 medir:v=>[['Altura total',`${v.H} cm (máx. 330)`,'[R7:16]'],['Transmisores',`${v.H-30} cm (máx. 300)`,'[R7:16]']],mt:['Para alturas mayores a 3,30 m se usan maderos de 6×6. [R7:16]'],uniones:['t-full'],
 tabla:{c:'[R7:16]',h:['Altura','Resiste'],f:[['4,30 m','15.000 kg'],['4,90 m','12.000 kg'],['5,50 m','9.000 kg'],['6,00 m','7.500 kg']]},
 ojo:['**Tabla y altura máxima.** La tabla parte en 4,30 m, pero el mismo texto limita la altura a 3,30 m con 4×4 [R7:16]. Parece corresponder a 6×6; el manual no lo dice.','**GOA** da 32.000 lb (14.515 kg), entre 10 pies y 12 pies 8 pulgadas (3,05 a 3,86 m), con cuñas de 2×4 [G:2-18].','**Placa inferior.** RUPEC dice 30×30 cm en el texto [R7:16] y 20×20 en la lámina [R7:17]. Con cuñas de 4×4, una de 30 cm solo toma 10 cm de transmisor; el modelo la dibuja de 30×45 para que los clavos entren en el poste. Ese tamaño es del modelo, no del manual.']},
{id:'piso-conectado',n:'Piso inclinado conectado',g:'Pisos inclinados',sub:'La losa aún está unida a la estructura',clase:'3',carga:'10.800 kg',cc:'[R7:26]',lam:['g76'],
 uso:'Losas articuladas que siguen conectadas. Los transmisores quedan perpendiculares a la losa y el freno va abajo. [R7:25]',
 pr:[{k:'G',n:'Inclinación de la losa',min:10,max:40,v:25,st:1,u:'°'},{k:'h',n:'Altura del transmisor corto (h1)',min:70,max:130,v:95,st:5,u:'cm'},{k:'S',n:'Separación entre transmisores',min:80,max:120,v:120,st:5,u:'cm'}],
 hacer(M,v){return pisoInclinado(M,v.G,v.h+10,v.S,2,140)},
 medir:(v,r)=>[['h1: difusor a la losa',`${v.h} cm (más el receptor)`,'[R7:31]'],['Ángulo X = arcsen (h1 / T1)',`${90-v.G}°`,'[R7:31]'],['Largo T = h / sen X, menos 10 cm del receptor','','[R7:31]'],['Transmisor corto',`${Math.round(r.medT[0])} cm`,'cálculo'],['Transmisor largo',`${Math.round(r.medT[1])} cm`,'cálculo']],
 mt:['Ejemplo del manual: h1 = 81 cm y T1 = 95,5 cm dan X = 58°. Con h2 = 134 cm, T2 = 158 cm. Cortar a 85,5 y 148 cm. [R7:31]','Cada transmisor soporta 2.700 kg, 10.800 kg en total. [R7:26]','Secciones separadas entre 1,2 y 2,4 m. [R7:25]','Pendiente máxima 45°. [G:2-40]','Transmisor 4×4 de hasta 8 pies (2,4 m). [G:2-42]'],uniones:['soporte18','media','x3'],
 ojo:['**Perpendicular o a plomo.** Conectada: perpendicular a la losa y freno abajo. Suelta: a plomo y freno arriba [R7:25] [R7:29]. Equivocarse deja el sistema sin freno.','**Diagonales.** RUPEC acepta 2×6 o 2×4 [R7:26]; GOA pide 2×6 [G:2-41].']},
{id:'piso-suelto',n:'Piso inclinado suelto',g:'Pisos inclinados',sub:'La losa puede deslizar',clase:'3',carga:'10.800 kg',cc:'[R7:28]',lam:['g80'],
 uso:'Losa de hormigón que ya no está conectada y se puede deslizar. Transmisores a plomo, freno arriba y receptor anclado a la losa. [R7:27] [R7:29]',
 pr:[{k:'G',n:'Inclinación de la losa',min:10,max:40,v:25,st:1,u:'°'},{k:'h',n:'Altura del transmisor corto (h1)',min:70,max:130,v:95,st:5,u:'cm'},{k:'S',n:'Separación entre transmisores',min:80,max:120,v:120,st:5,u:'cm'}],
 hacer(M,v){return pisoInclinado(M,v.G,v.h+10,v.S,3,140)},
 medir:(v,r)=>[['Transmisor corto',`${Math.round(r.medT[0])} cm`,'cálculo'],['Transmisor largo',`${Math.round(r.medT[1])} cm`,'cálculo'],['Corte superior',`${v.G}°`,'cálculo'],['Receptor: saliente alto','76 cm','[R7:29]'],['Receptor: saliente bajo','30 cm','[R7:29]']],
 mt:['Dejar los frenos clavados desde afuera para reducir golpes en la zona de colapso. [R7:29]','Anclajes de 1,3 × 22 cm, o barra de 20 cm con al menos 10 cm dentro. [R7:29]'],uniones:['soporte18','media','x3'],
 ojo:['**Anclaje a la losa.** RUPEC escribe "1.3 m x 22 cm" en un paso [R7:29] y 1,3 cm en la lista [R7:27]. Es una errata: son 1,3 cm.','**Diagonales.** RUPEC acepta 2×6 o 2×4 [R7:29]; GOA pide 2×6 [G:2-45].']},
{id:'ventana',n:'Ventana',g:'Vanos',sub:'Armada en el sitio',clase:'2',carga:'900 kg',cc:'[B4:50]',lam:['g86'],
 uso:'Estabiliza el vano y soporta dinteles dañados, normalmente para usarlo como acceso. [B4:49]',
 pr:[{k:'W',n:'Ancho del vano',min:80,max:150,v:110,st:5,u:'cm'},{k:'H',n:'Alto del vano',min:90,max:160,v:120,st:5,u:'cm'},{k:'acc',n:'Uso',op:['Sin acceso','Acceso'],v:'Sin acceso',u:''}],
 hacer(M,v){vano(M,v.W,v.H,{acceso:v.acc==='Acceso'});return{}},
 medir:v=>[['Receptor: ancho menos cuñas 2×4',`${v.W} − 5 = ${v.W-5} cm`,'[B4:49]'],['Difusor: ancho menos cuñas 2×4',`${v.W-5} cm`,'[B4:49]'],['Transmisores: alto − receptor − difusor − cuñas',`${v.H-25} cm`,'[G:2-51]']],
 mt:['Medir alto en ambos lados y ancho arriba y abajo. Usar la menor. [B4:49] [G:2-51]','Sobre 1 m de vano suelen necesitarse elementos mayores a 4×4. [B4:49]','Sobre 2 m puede hacer falta un soporte adicional. [B4:50]','Regla GOA: 1" de alto de receptor por cada pie de abertura, mínimo 4×4. Sobre 4 pies (1,2 m), lo diseña el especialista. [G:2-51]'],uniones:['tri-l','vano-conf','x3'],
 ojo:['**Orden.** BRU pone primero el receptor y después el difusor [B4:49] [B4:50]. GOA pone primero el difusor [G:2-51]. El modelo sigue BRU.','**Cuñas bajo los transmisores.** GOA las pide en cada transmisor [G:2-51]. El texto BRU de ventana solo las menciona en receptor y difusor [B4:50]. El modelo las incluye.','**Carga.** BRU: 900 kg [B4:50]. GOA: 2.000 lb, unos 907 kg [G:2-50].']},
{id:'puerta',n:'Puerta',g:'Vanos',sub:'Con horizontal a 1 m de altura',clase:'2',carga:'900 kg',cc:'[B4:51]',lam:['g86'],
 uso:'Como la ventana, pero con un horizontal a media altura que evita el pandeo de los transmisores. [B4:51]',
 pr:[{k:'W',n:'Ancho del vano',min:75,max:120,v:95,st:5,u:'cm'},{k:'H',n:'Alto del vano',min:190,max:240,v:210,st:5,u:'cm'}],
 hacer(M,v){vano(M,v.W,v.H,{puerta:1});return{}},
 medir:v=>[['Receptor y difusor',`${v.W} − 5 = ${v.W-5} cm`,'[B4:49]'],['Transmisores',`${v.H-25} cm`,'[G:2-51]'],['Horizontal central',`${v.W-35} cm`,'[R7:18]'],['Altura de las cuñas de apoyo','100 cm','[B4:51]']],
 mt:['Las diagonales de las esquinas de abajo solo van si la puerta no es acceso. [B4:51]'],uniones:['tri-l','vano-conf','x3'],
 ojo:['**Largo del horizontal.** BRU: largo del difusor menos el ancho de los dos transmisores [B4:51]. RUPEC descuenta además las cuñas [R7:18]. El modelo descuenta las cuñas.']},
{id:'ventana-prefabricada',n:'Ventana o puerta prefabricada',g:'Vanos',sub:'Se arma afuera y se acuña',clase:'2',carga:'900 kg',cc:'[B4:52]',lam:['g89'],
 uso:'Se construye a distancia segura y se puede reutilizar. No sirve en vanos deformados. [B4:52] [G:2-52]',
 pr:[{k:'W',n:'Ancho del vano',min:75,max:150,v:110,st:5,u:'cm'},{k:'H',n:'Alto del vano',min:90,max:220,v:120,st:5,u:'cm'}],
 hacer(M,v){const W=v.W-4,H=v.H-4,o=4; // marco apoyado a la izquierda, cuñas abajo y a la derecha
  M.paso('Medir y cortar',`El marco debe ser al menos 1½" (4 cm) menor que el vano en cada sentido: ${W} × ${H} cm. Revisar si el vano está a escuadra.`,'[G:2-54] [G:2-52]');
  M.caja('Receptor','4×4',0,W,o+H-10,o+H,-5,5,{e:[0,30,0]});M.caja('Difusor','4×4',0,W,o,o+10,-5,5,{e:[0,-30,0]});for(const x of[0,W-10])M.caja('Transmisor','4×4',x,x+10,o+10,o+H-10,-5,5,{e:[x?30:-30,0,0]});
  M.paso('Medias placas','Terciado de 15×30 cm en las cuatro esquinas por ambos lados. 8 clavos cada una: 4 y 4.','[B4:52] [G:2-54]');
  for(const x of[0,W-15])for(const y of[o,o+H-30]){const ab=y===o,c=x?x+10:5;M.placa('Media placa',x,x+15,y,y+30,[...pat(4,x+7.5,ab?y+5:y+25,0,9,6),...pat(4,c,ab?y+20:y+10,0,6,10)],{med:'15×30'})}
  M.paso('Cuñas de abajo','Entrar el marco tocando el lado izquierdo del vano. Dos pares de cuñas abajo.','[B4:52]');
  for(const x of[6,W-16])M.cunas('2×4','zy',0,o,-20,20,x,x+10,[0,-25,-40],[0,-25,40],{largoU:1});
  M.paso('Cuñas del costado','Dos pares al lado derecho, uno contra el receptor y otro contra el difusor.','[B4:52] [G:2-54]');
  for(const y of[o,o+H-10])M.cunas('2×4','xz',W,v.W,-20,20,y,y+10,[30,0,-40],[30,0,40]);
  M.paso('Apretar en orden','Golpear primero las de abajo y hacia la izquierda. Nivelar y rellenar arriba donde falte apoyo.','[B4:52] [G:2-54]');
  M.cota([0,-22,0],[v.W,-22,0],`Vano ${v.W} cm`);M.cota([-22,0,0],[-22,v.H,0],`Vano ${v.H} cm`);const p=v.H>170;M.muro(-50,0,p?0:-50,v.H+50,-25,0);M.muro(v.W,v.W+50,p?0:-50,v.H+50,-25,0);M.muro(0,v.W,v.H,v.H+50,-25,0);if(!p)M.muro(0,v.W,-50,0,-25,0);return{}},
 medir:v=>[['Receptor y difusor',`${v.W} − 4 = ${v.W-4} cm`,'[G:2-54]'],['Transmisores',`${v.H-4-20} cm`,'[G:2-54]']],mt:['Medir alto en ambos lados y el ancho. [B4:52]','Mucho cuidado con dinteles muy dañados al apretar las cuñas. [G:2-52]'],uniones:['media-l'],
 ojo:['**Terciado.** Aquí BRU dice 17 mm [B4:52]; en el resto del manual, 18 mm.']},
{id:'puerta-grande',n:'Puerta grande o ventanal',g:'Vanos',sub:'Con transmisor central',clase:'2',carga:'1.200 kg',cc:'[R7:19]',lam:[],
 uso:'Para accesos anchos. Siempre lleva un transmisor intermedio. [R7:17]',
 pr:[{k:'W',n:'Ancho del vano',min:150,max:240,v:190,st:5,u:'cm'},{k:'H',n:'Alto del vano',min:190,max:240,v:210,st:5,u:'cm'}],
 hacer(M,v){const{W,H}=v,c=W/2,P=(a,b,d)=>M.paso(a,b,d);
  P('Receptor',`Receptor de 4×4 de ${W-5} cm con un par de cuñas de 2×4 en un extremo. Estas cuñas van ahora porque sostienen el receptor.`,'[R7:18]');M.caja('Receptor','4×4',5,W,H-10,H,-5,5,{e:[0,35,0]});M.cunas('2×4','xz',0,5,-15,15,H-10,H,[-15,20,-35],[-15,20,35]);
  P('Difusor','Difusor con sus cuñas en el extremo opuesto.','[R7:18]');M.caja('Difusor','4×4',0,W-5,0,10,-5,5,{e:[0,-35,0]});M.cunas('2×4','xz',W-5,W,-15,15,0,10,[15,-20,-35],[15,-20,35]);
  P('Transmisor central primero','Instalar primero el del centro, para que el receptor no caiga si las cuñas se aflojan. Después los de los lados.','[R7:18]');
  for(const[x,d]of[[c-5,0],[5,-1],[W-15,1]]){M.caja(d?'Transmisor':'Transmisor central','4×4',x,x+10,15,H-10,-5,5,{e:[d*35,0,0]})}
  P('Cuñas a 1 m','Cuña de 4×4 clavada por su lado recto a 1 m de altura. El central lleva una a cada lado.','[R7:18]');
  const cu=(x,s)=>M.pon({n:'Cuña de apoyo',m:'4×4',L:45,corte:'en diagonal',p:[[x,100],[x+s*10,100],[x,55]],a:-5,b:5,g:[0,1],e:[0,-25,0],k:kx(pat(3,0,88,90,10,4),x+s*7.5,s)});cu(15,1);cu(c-5,-1);cu(c+5,1);cu(W-15,-1);
  P('Horizontales','Horizontal de 4×4 sobre las cuñas de cada paño. Dejar 5 cm para el par de cuñas que lo aprieta.','[R7:18]');
  for(const[a,b]of[[15,c-5],[c+5,W-15]]){M.caja('Horizontal central','4×4',a+5,b,100,110,-5,5,{e:[0,30,0]})}
  P('Apretar las cuñas','Un par de cuñas de 2×4 bajo cada transmisor y otro en cada horizontal. Después volver a apretar las del receptor y del difusor. Golpear las dos de cada par al mismo tiempo.','[R7:18] [G:2-51]');
  for(const[x,d]of[[c-5,0],[5,-1],[W-15,1]])M.cunas('2×4','zy',10,15,-15,15,x,x+10,[d*35,-10,-35],[d*35,-10,35],{largoU:1});
  for(const a of[15,c+5])M.cunas('2×4','xz',a,a+5,-15,15,100,110,[0,30,-35],[0,30,35]);
  P('Placas','Placas triangulares de 18 mm en la esquina sin cuñas y de 15×30 cm en el centro.','[R7:18] [R7:19]');
  M.placa('Placa triangular',0,0,0,0,[...pat(8,W-17,H-5,0,18,6),...pat(5,W-10,H-19,90,9,5)],{p:[[W-5,H],[W-35,H],[W-5,H-30]],med:'30×30 triangular'});M.placa('Media placa',c-7.5,c+7.5,H-30,H,[...pat(4,c,H-5,0,7,6),...pat(4,c,H-20,0,6,10)],{med:'15×30'});
  P('Confinar las cuñas','Bisagras de 2×4 de 60 a 90 cm en las esquinas con cuñas, con clavos de doble cabeza.','[R7:18] [R7:19]');
  for(const[x1,y1,x2,y2,d]of[[10,H-38,38,H-5,1],[10,48,42,5,1],[c,48,c-36,5,-1],[c,48,c+36,5,1],[W-10,48,W-42,5,-1]])M.liston('Bisagra','2×4',x1,y1,x2,y2,10,d<0?-10:5,d<0?-5:10,{ext:6,e:[0,0,d*50],k:kz([[x1,y1+1],[x1+(x2-x1)*.12,y1+(y2-y1)*.2],[x2-(x2-x1)*.14,y2+(y1-y2)*.08],[x2,y2+1]],d*10,d)});
  P('Diagonales superiores','Tirantes de 2×4 en X en la parte alta de cada paño.','[R7:18]');
  for(const[a,b]of[[10,c],[c,W-10]]){const y1=124,y2=H-44,f=a===10?0:0;M.liston('Tirante','2×4',a,y1,b,y2,10,5,10,{ext:3,e:[0,0,70],k:kz([...pat(3,a,y1,0,4,5),...pat(3,b,y2,0,4,5)],10,1)});M.liston('Tirante','2×4',a,y2,b,y1,10,-10,-5,{ext:3,e:[0,0,-70],k:kz([...pat(3,a,y2,0,4,5),...pat(3,b,y1,0,4,5)],-10,-1)})}
  revisa(M);M.cota([0,-22,0],[W,-22,0],`Vano ${W} cm`);M.cota([-22,0,0],[-22,H,0],`Vano ${H} cm`);M.muro(-60,0,0,H+60,-25,0);M.muro(W,W+60,0,H+60,-25,0);M.muro(0,W,H,H+60,-25,0);return{}},
 medir:v=>[['Receptor y difusor',`${v.W-5} cm`,'[R7:18]'],['Transmisores (3)',`${v.H-25} cm`,'[R7:18]'],['Horizontales (2)',`${Math.round(v.W/2-25)} cm`,'[R7:18]']],mt:['Limpiar el área después de colocar un apuntalamiento temporal mecánico o neumático. [R7:18]'],uniones:['tri-l','media','vano-conf'],
 ojo:['**Difusor.** La lámina rotula "Difusor de 2×4 de 60 a 90 cm" [R7:19], pero el principio del mismo dibujo exige receptor, transmisores y difusor de igual sección. El modelo usa 4×4.']},
{id:'horizontal',n:'Horizontal de pasillo',g:'Horizontales',sub:'Entre dos muros paralelos',clase:'3',carga:'Según el muro más sólido',cc:'[B4:56]',lam:['g122'],
 uso:'Estabiliza murallas dañadas en pasillos. La resistencia depende del estado de la pared más sólida. [B4:55] [B4:56]',
 pr:[{k:'W',n:'Distancia entre muros',min:110,max:305,v:160,st:5,u:'cm'},{k:'H',n:'Alto del receptor',min:180,max:260,v:220,st:5,u:'cm'}],
 hacer(M,v){const{W,H}=v,ys=[36,H/2,H-36],P=(a,b,c)=>M.paso(a,b,c),xr=W-10;
  P('Medir y cortar',`Medir la distancia entre muros arriba, al centro y abajo. Transmisor = distancia − receptor − difusor − cuñas = ${W-25} cm.`,'[B4:55]');
  P('Receptor','Receptor de 4×4 contra el muro firme. Bajo cada transmisor, un soporte de 2×4 × 36 cm con 5 clavos.','[B4:56]');
  M.caja('Receptor','4×4',xr,W,0,H,-5,5,{e:[35,0,0]});for(const y of ys)if(y>40||1)M.caja('Soporte de 36 cm','2×4',xr-5,xr,Math.max(0,y-36),y,-5,5,{e:[10,-15,0],L:36,k:kx(pat(5,0,(Math.max(0,y-36)+y)/2,90,Math.min(22,y-6),6),xr-5,-1)});
  P('Difusor con cuñas de apoyo','Difusor de 4×4 contra el muro agrietado, con una cuña de 4×4 clavada bajo cada transmisor.','[B4:55] [B4:56]');
  M.caja('Difusor','4×4',0,10,0,H,-5,5,{e:[-35,0,0]});for(const y of ys){const l=Math.min(45,y);M.pon({n:'Cuña de apoyo',m:'4×4',L:45,corte:'en diagonal',p:[[10,y],[20,y],[10,y-l]],a:-5,b:5,g:[0,1],e:[-15,-20,0],k:kx(pat(3,0,y-9,90,8,4),17,1)})}
  P('Transmisores','Apoyarlos sobre los soportes y las cuñas, a nivel.','[B4:55]');for(const y of ys)M.caja('Transmisor','4×4',15,xr,y,y+10,-5,5);
  P('Placas del receptor','Placa de 30×15 cm × 18 mm en cada unión de transmisor y receptor: 4 clavos en cada madero.','[B4:56] [G:2-11]');for(const y of ys)M.placa('Media placa',W-30,W,y-2.5,y+12.5,[...pat(4,W-5,y+5,0,6,7),...pat(4,W-20,y+5,0,10,6)],{lados:[1],med:'30×15'});
  P('Cuñas: apretar al final','Par de cuñas de 2×4 entre el difusor y cada transmisor. Golpear las dos al mismo tiempo, hasta que los transmisores queden firmes.','[B4:55]');for(const y of ys)M.cunas('2×4','xz',10,15,-15,15,y,y+10,[-10,15,-35],[-10,15,35]);
  P('Soportes angulares','Soporte o bisagra de 2×4 × 46 cm en el lado de las cuñas, para que no se suelten.','[B4:56]');
  ys.forEach((y,i)=>{const d=i?1:-1,o=y+5;M.liston('Soporte angular','2×4',5,o+d*30,33,o,10,5,10,{L:46,ext:2.5,e:[0,0,45],k:kz([[5,o+d*30],[8,o+d*25],[24,o+d*2],[32,o]],10,1)})});
  P('Diagonales','Diagonales de 2×4 en X, una por cada cara. No van si se debe circular por el pasillo.','[B4:56] [G:3-26]');
  const a=ys[0]+20,b=ys[2]-13;for(const[y1,y2,d]of[[a,b,1],[b,a,-1]])M.liston('Diagonal','2×4',5,y1,xr+5,y2,10,d>0?5:-10,d>0?10:-5,{ext:5,e:[0,0,d*90],k:kz([...pat(3,5,y1,0,5,5),...pat(3,xr+5,y2,0,5,5)],d*10,d)});
  revisa(M);M.cota([0,H+10,0],[W,H+10,0],`${W} cm`);M.cota([15,ys[1]+18,12],[xr,ys[1]+18,12],`${W-25} cm`);M.muro(-25,0,0,H+50,-80,80);M.muro(W,W+25,0,H+50,-80,80);return{}},
 medir:v=>[['Distancia entre muros',`${v.W} cm`,'[B4:55]'],['Menos receptor','− 10 cm','[B4:55]'],['Menos difusor','− 10 cm','[B4:55]'],['Menos cuñas 2×4','− 5 cm','[B4:55]'],['Transmisor',`${v.W-25} cm`,'cálculo']],
 mt:['Largo máximo: 10 pies (3,05 m) en 4×4 y 16 pies (4,9 m) en 6×6. [G:3-28]','Separación entre transmisores: máximo 4 pies (1,2 m). [G:3-28]','Si hay que pasar, usar dos transmisores en vez de tres. [G:3-26]'],uniones:['media','x3'],
 ojo:['**Cuñas de los transmisores.** Van atravesadas al difusor y no paralelas, porque justo debajo está la cuña de apoyo clavada, como en la lámina [B4:56] [G:3-27].']},
{id:'caja',n:'Caja de maderos (entarimado)',g:'Cajas',sub:'Apoyo vertical o de carga levantada',clase:'3',carga:v=>v.C==='2×2'?'10.800 kg':'24.500 kg',cc:'[R6:18] [G:2-48]',lam:['g82'],
 uso:'Para poco espacio o para asegurar cargas mientras se levantan. Se ajusta en alto y ancho. [R6:18] [G:2-46]',
 pr:[{k:'N',n:'Niveles',min:4,max:12,v:8,st:1,u:''},{k:'L',n:'Largo de los maderos',min:45,max:100,v:60,st:5,u:'cm'},{k:'C',n:'Maderos por nivel',op:['2×2','3×3'],v:'2×2',u:''},{k:'B',n:'Base',op:['Sólida','Abierta'],v:'Sólida',u:''}],
 hacer(M,v){const{N,L}=v,n=v.C==='2×2'?2:3,h=L/2,q=h-15; // traslape de 10 cm
  const nivel=(i,sol)=>{const y=i*10,zx=i%2;const k=sol?Math.floor(L/10.2):n;for(let j=0;j<k;j++){const c=sol?-h+5+j*(L-10)/(k-1):-q+2*q*j/(n-1);const e=[zx?0:0,i*9,0];
     if(zx)M.caja('Madero','4×4',c-5,c+5,y,y+10,-h,h,{e});else M.caja('Madero','4×4',-h,h,y,y+10,c-5,c+5,{e})}};
  M.paso('Base',v.B==='Sólida'?'Primer nivel sólido, madero junto a madero. Obligatorio en tierra, asfalto o superficies más blandas que una losa.':'Base abierta: solo sobre hormigón firme y sin subterráneo debajo.','[G:2-47] [R6:19]');nivel(0,v.B==='Sólida');
  for(let i=1;i<N;i++){if(i===1)M.paso('Levantar por niveles','Deslizar los maderos con cuidado, alineados y en escuadra, cruzando cada nivel. Dejar al menos 10 cm (4") de traslape en las esquinas.','[G:2-47] [G:2-48]');if(i===Math.ceil(N/2))M.paso('Segunda mitad','Revisar alineación. La altura no debe pasar de 3 veces el lado menor.','[G:2-48]');nivel(i,false)}
  M.paso('Cuñas arriba','Pares de cuñas sobre los cruces, a lo largo del madero de arriba, sin que un par tope con el otro. Apretar o rellenar hasta que todos los cruces toquen la carga.','[G:2-47] [R6:19]');const u=(N-1)%2,cu=c=>L<=50?0:L<75?c+Math.sign(c)*10:c;
  const top=N*10,cs=[...Array(n)].map((_,j)=>-q+2*q*j/(n-1));for(const c of cs)for(const d of(L<=50?[0]:n===2?cs:[cs[0],cs[2]])){if(u)M.cunas('2×4','zy',top,top+4,cu(d)-15,cu(d)+15,c-5,c+5,[0,N*9+20,-15],[0,N*9+20,15],{largoU:1});else M.cunas('2×4','xy',top,top+4,cu(d)-15,cu(d)+15,c-5,c+5,[-15,N*9+20,0],[15,N*9+20,0],{largoU:1})}
  const g0=-q+5,ws=n===2?[[g0,-g0]]:[[g0,-5],[5,-g0]],an=ws[0][1]-ws[0][0]-1,cabe=an>=12;
  M.paso('Amarre contra réplicas',cabe?`Placas de terciado de 20 cm de alto en los cuatro lados y en todos los niveles. Entran entre las puntas que sobresalen, por eso aquí miden ${Math.round(an)} cm de largo. Se clavan en el borde de arriba y en el de abajo, cada 5 cm, a maderos de dos niveles distintos.`:'Terciado en los cuatro lados, clavado a maderos de dos niveles distintos. Con maderos tan cortos no cabe entre las puntas, por eso no se dibuja: usar maderos más largos.','[G:2-47] [R6:20]');
  if(cabe)for(let i=v.B==='Sólida'?1:0;i+2<N;i++){const y=i*10+5,F=h-10;for(const[a,b]of ws){const x0=a+.5,x1=b-.5,m=Math.min(7,Math.floor((x1-x0-4)/5)+1),pts=[y+2.5,y+17.5].flatMap(Y=>[...Array(m)].map((_,k)=>[(x0+x1)/2+(k-(m-1)/2)*5,Y]));
    if(i%2===0)M.placa('Placa de amarre',x0,x1,y,y+20,pts,{h:F,sep:50});
    else for(const s of[1,-1])M.pon({n:'Placa de amarre',m:'Terciado 18 mm',med:`${Math.round(x1-x0)}×20`,L:null,p:rect(x0,x1,y,y+20),a:s>0?F:-F-1.8,b:s>0?F+1.8:-F,f:'zy',g:[0,1],e:[s*50,0,0],ck:'placa',k:kx(pts,s>0?F+1.8:-F-1.8,s)})}}
  revisa(M);
  M.cota([-h-12,0,h],[-h-12,top,h],`${top} cm`);M.cota([-h,-8,h+10],[h,-8,h+10],`${L} cm`);return{}},
 medir:v=>[['Alto dibujado',`${v.N*10} cm`,'cálculo'],['Alto máximo: 3 × lado',`${v.L*3} cm`,'[G:2-48]'],['Alto recomendado en 4×4','120 cm (4 pies)','[G:2-48]'],['Relación actual',`${(v.N*10/v.L).toFixed(1).replace('.',',')} veces el lado${v.N*10>v.L*3?'. NO CUMPLE':v.N*10>120?'. Sobre lo recomendado':''}`,'cálculo']],
 mt:['Maderos de 40 cm como mínimo. [R6:18]','Con más de 1 m de alto, poner listones guía de 1×4 en las cuatro caras, 3 clavos de 2,5" por unión. [R6:18] [R6:19]','Carga = área de contacto × número de apoyos × resistencia de la madera (500 psi en Douglas Fir). [G:2-48]','6×6: 60.000 lb (27.200 kg) con 2×2 y 135.000 lb (61.200 kg) con 3×3. [G:2-48]','Otras maderas: 85% o 75% de la carga. [G:2-48]'],uniones:['caja'],
 tabla:{c:'[G:2-48]',h:['4×4','GOA','BRU'],f:[['2×2','24.000 lb (10.886 kg)','10.800 kg'],['3×3','54.000 lb (24.494 kg)','24 t']]},
 ojo:['**Altura máxima.** GOA recomienda 4 pies (1,2 m) en 4×4 [G:2-48]. RUPEC dice 1,50 m o 3 veces el largo [R6:18] y 1,35 [R6:17], este último impreso en "cm".','**Caja inclinada: error de unidades peligroso.** RUPEC permite hasta 30 **grados** [R6:21]. GOA permite 30 **por ciento**, unos 15 a 17 grados [G:2-49]. Usar el límite de GOA hasta aclararlo.','**Carga.** BRU da 10.800 kg y también "12 t" para la caja de 2×2 [B5:9] [B5:10].','**Placa de amarre.** RUPEC dibuja terciado de 20 cm de alto [R6:20]. GOA pide 1,5 veces el alto del madero, unos 15 cm en 4×4 [G:2-47]. El modelo usa 20 cm, para que los clavos queden lejos del borde.']},
{id:'empalme',n:'Unión de maderos',g:'Piezas',sub:'Para alargar un 4×4',clase:'Pieza',carga:'—',cc:'[R7:44]',lam:[],
 uso:'Para gran altura o cuando falta largo. Siempre por los dos costados y con la unión apoyada por diagonales u horizontales. [R7:44]',
 pr:[{k:'L',n:'Largo del 2×4',min:60,max:90,v:60,st:10,u:'cm'}],
 hacer(M,v){const h=v.L/2;M.paso('Enfrentar los maderos','Dos 4×4 con cortes a escuadra, en contacto total.','[R7:44]');M.caja('Madero inferior','4×4',-5,5,-90,0,-5,5,{e:[0,-20,0]});M.caja('Madero superior','4×4',-5,5,0,90,-5,5,{e:[0,20,0]});
  M.paso('Clavar los 2×4','Un 2×4 de al menos 60 cm por cada lado. 16 clavos por lado: 8 en cada madero, a 5" entre columnas.','[R7:44]');for(const s of[1,-1]){const a=s>0?5:-10;M.caja('Abrazadera','2×4',-5,5,-h,h,a,a+5,{e:[0,0,s*30],k:kz([...pat(8,0,-h/2,90,h-7,6),...pat(8,0,h/2,90,h-7,6)],s>0?10:-10,s)})}
  M.cota([-14,-h,8],[-14,h,8],`${v.L} cm`);return{}},
 medir:()=>[['Abrazaderas','2×4 de mínimo 60 cm, una por lado','[R7:44]'],['Desfase entre maderos vecinos','50 cm','[R7:45]']],mt:['Ejemplo: uno se une a 3,20 m y el de al lado a 2,70 m. [R7:45]','No poner cuñas-escalón en la zona de la unión. [R7:41]'],uniones:['empalme'],ojo:['GOA empalma con terciado de 36" (91 cm) en vez de 2×4 [G:3-24].']}
];
