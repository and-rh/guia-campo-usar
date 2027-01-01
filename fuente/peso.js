// Calculadora: peso de una estructura, sumando sus partes. Densidades en kg/m³ y pesos en kg/m² con la página del manual.
const DEN=[['Hormigón armado',2500],['Hormigón sin armar',2400],['Albañilería de ladrillo',1800],['Piedra',2080],['Acero',7850],['Aluminio',2600],['Madera, no sé cuál',750,'[B5:8]'],['Madera mojada',960,'[G:1-32]'],['Pino oregón',515],['Roble',778],['Eucalipto',800],['Alerce',542],['Tierra',2000],['Arena seca',1700],['Arena húmeda',1800]];
const SUP=[['Piso de hormigón',732,'entre 391 y 732','[G:1-32] [RM:28]'],['Piso de acero con hormigón encima',342,'entre 244 y 342','[G:1-32] [RM:28]'],['Piso de madera',122,'entre 49 y 122','[G:1-32] [RM:28]'],['Construcción liviana de madera',50,'entre 30 y 50','[B5:8]'],['Tabiques interiores de un piso',73,'entre 49 y 73','[G:1-32] [RM:28]'],['Muebles de casa u oficina',49,'49 o más, y más aún en bodegas','[G:1-32] [RM:28]']];
const ESC=1922;                                    // 10 libras por pie² por cada pulgada de espesor, GOA 1-32
// medidas: [clave, nombre, unidad, factor a metros]; caja: proporción del dibujo
const LG=['l','Largo','m',1],PAR={
 losa:{n:'Losa',caja:[40,26,5],r:['Largo','Ancho','Espesor'],m:[LG,['a','Ancho','m',1],['e','Espesor','cm',.01]],mat:0,h:1},
 muro:{n:'Muro',caja:[40,6,24],r:['Largo','Espesor','Alto'],m:[LG,['a','Alto','m',1],['e','Espesor','cm',.01]],mat:2,h:1},
 viga:{n:'Viga',caja:[46,9,11],r:['Largo','Ancho','Alto'],m:[LG,['a','Ancho','cm',.01],['e','Alto','cm',.01]],mat:0},
 columna:{n:'Columna',caja:[10,10,32],r:['Un lado','Otro lado','Alto'],m:[['l','Alto','m',1],['a','Un lado','cm',.01],['e','Otro lado','cm',.01]],mat:0},
 redonda:{n:'Redonda o irregular',re:1,m:[['l','Largo','m',1],['a','Parte más ancha','cm',.01],['e','Parte más alta','cm',.01]],mat:0,ay:'Mide siempre por la parte más grande. Se calcula como si fuera rectangular, así que pesa un poco menos de lo que dice. [R7:5]'},
 doblet:{n:'Viga de acero doble T',dt:1,m:[LG],k:27,ay:'Solo para la viga de 20 cm de alto: 27 kg por metro. El manual no trae otros tamaños. [B5:8]'},
 piso:{n:'Piso, si no puedes medir el espesor',caja:[40,30,3],r:['Largo','Ancho',''],m:[LG,['a','Ancho','m',1]],sup:0},
 escombro:{n:'Escombros encima',mo:1,m:[LG,['a','Ancho','m',1],['e','Alto promedio','cm',.01]],k:ESC,ay:'De hormigón o ladrillo: unos 19 kg por m² por cada centímetro de alto. [G:1-32]'},
 otro:{n:'Algo que ya sabes cuánto pesa',kg:1,m:[['l','Peso de cada uno','kg',1]],ay:'Por ejemplo una máquina, o las personas y herramientas que van encima.'}};
const dibP=(p,rot)=>{const c=.87,s=.5,F='#e9e4da';let g='',w=60,h=46;
  if(p.caja){const[a,b,z]=p.caja,P=(x,y,k)=>`${((x-y)*c).toFixed(1)},${((x+y)*s-k).toFixed(1)}`,q=(f,...v)=>`<polygon points="${v.join(' ')}" fill="${f}"/>`;
    g=q('#fff',P(0,0,z),P(a,0,z),P(a,b,z),P(0,b,z))+q(F,P(0,b,z),P(a,b,z),P(a,b,0),P(0,b,0))+q('#cfc8ba',P(a,0,z),P(a,b,z),P(a,b,0),P(a,0,0));
    const x0=-b*c,x1=a*c,y0=-z,y1=(a+b)*s;let m=rot?[30,8,30,12]:[3,3,3,3];
    if(rot){const t=(x,y,an,v)=>v?`<text x="${x}" y="${y}" font-size="9" text-anchor="${an}">${v}</text>`:'';g+=t(((a/2-b)*c)-3,(a/2+b)*s+8,'end',p.r[0])+t((a-b/2)*c+4,(a+b/2)*s+7,'start',p.r[1])+t(a*c+3,a*s-z/2+1,'start',p.r[2])}
    return`<svg viewBox="${x0-m[0]} ${y0-m[1]} ${x1-x0+m[0]+m[2]} ${y1-y0+m[1]+m[3]}" aria-hidden="true">${g}</svg>`}
  if(p.re)g=`<path d="M14 8H46A7 15 0 0 1 46 38H14A7 15 0 0 1 14 8Z" fill="${F}"/><ellipse cx="14" cy="23" rx="7" ry="15" fill="#fff"/>`;
  else if(p.dt)g=`<path d="M12 6H48V13H34V33H48V40H12V33H26V13H12Z" fill="${F}"/>`;
  else if(p.mo)g=`<path d="M4 40L14 26L22 30L30 12L40 22L46 18L56 40Z" fill="${F}"/><path d="M14 26L20 40M30 12L26 40M40 22L38 40" fill="none"/>`;
  else g=`<path d="M12 40L18 16H42L48 40Z" fill="${F}"/><circle cx="30" cy="11" r="5" fill="none"/><text x="30" y="34" text-anchor="middle" font-size="13">kg</text>`;
  return`<svg viewBox="0 0 ${w} ${h}" aria-hidden="true">${g}</svg>`};
const nP=v=>parseFloat(String(v??'').replace(',','.')),dosD=v=>v.toLocaleString('es-CL',{maximumFractionDigits:2});
// devuelve {w: kg totales de la parte, u: kg de una, falta, avisos}
function pesaP(q){const p=PAR[q.t],a=[],v=p.m.map(([k,,,f])=>nP(q[k])*f),n=+q.n||1;if(v.some(x=>!(x>0)))return{falta:1,a};
  let u=v.reduce((x,y)=>x*y,1)*(p.kg?1:p.k||(p.sup!=null?SUP[q.m][1]:DEN[q.m][1])),des=0;
  if(p.h&&q.h){const c=nP(q.hl)*nP(q.ha),pc=c/(v[0]*v[1]);if(!(c>0))return{falta:1,hueco:1,a};if(pc>=1)return{falta:1,a:['El pedazo que falta no puede ser más grande que la parte completa. Revisa las medidas.']};
    if(pc>.2){des=u*pc;u-=des;a.push(`Falta el ${Math.round(pc*100)} %. Se descontaron ${kg(des)} kg. [R7:6]`)}else a.push(`Falta el ${Math.max(1,Math.round(pc*100))} %. No se descuenta, porque no pasa del 20 %. [R7:5]`)}
  p.m.forEach(([k,t,un],i)=>{if(un==='cm'&&!p.mo&&v[i]<.03&&!/Acero|Aluminio|Madera|Pino|Roble|Eucalipto|Alerce/.test(DEN[q.m]?.[0]))a.push(`${t}: pusiste ${dosD(nP(q[k]))} centímetros. ¿Está bien?`);if(un==='cm'&&v[i]>2||un==='m'&&v[i]>30)a.push(`${t}: pusiste ${dosD(nP(q[k]))} ${un==='m'?'metros':'centímetros'}. ¿Está bien?`)});
  return{u,w:u*n,a}}
function parteP(q,i){const p=PAR[q.t],c=(k,t,u)=>`<div><label for="pz-${i}-${k}">${t} <span>en ${{m:'metros',cm:'centímetros',kg:'kilos'}[u]}</span></label><input id="pz-${i}-${k}" data-i="${i}" data-c="${k}" type="text" inputmode="decimal" autocomplete="off" value="${esc(String(q[k]??''))}"></div>`;
  return`<fieldset><legend>${i+1}. ${p.n}</legend>${p.caja?`<div class="dp">${dibP(p,1)}</div>`:''}${p.ay?`<p class="ay">${cita(p.ay)}</p>`:''}<div class="md">${p.m.map(([k,t,u])=>c(k,t,u)).join('')}</div>
  ${p.mat!=null?`<div><label for="pz-${i}-m">Material</label><select id="pz-${i}-m" data-i="${i}" data-c="m">${DEN.map(([n],j)=>`<option value="${j}" ${+q.m===j?'selected':''}>${n}</option>`).join('')}</select><p class="ay" data-ma="${i}"></p></div>`:''}${p.sup!=null?`<div><label for="pz-${i}-m">Qué es</label><select id="pz-${i}-m" data-i="${i}" data-c="m">${SUP.map(([n],j)=>`<option value="${j}" ${+q.m===j?'selected':''}>${n}</option>`).join('')}</select><p class="ay" data-ma="${i}"></p></div>`:''}
  ${p.h?`<button class="hu" data-h="${i}" aria-pressed="${!!q.h}">Le falta un pedazo grande</button>${q.h?`<p class="ay">Mide el pedazo que falta. Solo se descuenta si es más del 20 % de la parte. ${cita('[R7:5]')}</p><div class="md">${c('hl','Largo del pedazo','m')}${c('ha',q.t==='muro'?'Alto del pedazo':'Ancho del pedazo','m')}</div>`:''}`:''}
  <div class="cu"><span>¿Cuántas iguales?</span><span class="stp"><button data-n="-1" data-i="${i}" aria-label="Menos">−</button><output id="pz-${i}-n">${q.n}</output><button data-n="1" data-i="${i}" aria-label="Más">+</button></span></div>
  <div class="pe" data-pe="${i}"></div><button class="qi" data-q="${i}">Quitar esta parte</button></fieldset>`}
function peso(){return`<div class="an fi" id="pz"><h1>Peso de lo que vas a levantar</h1><p class="idea">Agrega cada parte que se va a mover junta. La guía las suma.</p><div id="pzl"></div><div id="pzr" aria-live="polite"></div>
  <h2 id="pzt"></h2><div class="ag">${Object.entries(PAR).map(([k,p])=>`<button data-a="${k}">${dibP(p)}<span>${p.n}</span></button>`).join('')}</div>
  <p class="acc" id="pza"></p>
  <h2>Antes de confiar en este número</h2><ul><li>Es una estimación. Que otra persona revise las medidas.</li><li>Es el peso de todo junto, aunque levantes solo un extremo.</li><li>No suma lo que no agregaste: escombros, muebles, agua, tierra pegada, personas y herramientas.</li><li>Si la pieza está trabada, enterrada o unida por fierros, costará más moverla. Los manuales no dicen cuánto.</li><li>${cita('En vigas y columnas con mucho fierro, GOA usa entre 2.560 y 2.880 kg por m³. [G:7-4] Aquí se usan 2.500. [R7:3]')}</li></ul>
  <div class="ojo"><b>Los manuales no coinciden.</b> ${cita('**Escombros:** el material de RUPEC dice 49 kg por m², sin decir de qué alto [RM:28]. GOA dice lo mismo, pero por cada pulgada de alto, 2,5 cm [G:1-32]. Aquí se usa GOA, que da más peso.')}</div>
  <div class="ojo"><b>Los manuales no coinciden.</b> ${cita('**Hormigón armado:** BRU 2.200 a 2.400 kg por m³ [B5:8], RUPEC 2.500 [R7:3]. **Ladrillo:** RUPEC 1.800 [R7:3], GOA unos 2.000 [G:1-32]. **Tierra:** BRU 1.470 [B5:8], RUPEC 2.000 [R7:3]. Aquí se usa la tabla de RUPEC.')}</div>
  <h2>Para seguir</h2><ul class="ind"><li><a href="#f-cajas"><b>Cajas de soporte</b><span>Cuánto aguanta cada una</span></a></li><li><a href="#f-palancas"><b>Palancas</b><span>Cuánta fuerza hace falta</span></a></li><li><a href="#f-cojines"><b>Cojines de aire</b><span>Pierden fuerza a medida que suben</span></a></li><li><a href="#f-levantar-antes"><b>Antes de levantar</b><span>Qué revisar primero</span></a></li></ul></div>`}
function montaPeso(){const L=E.pz||=[],W=$('#pz'),num=b=>{const r=L.map(pesaP);
    L.forEach((q,i)=>{const x=r[i],p=PAR[q.t];W.querySelector(`[data-pe="${i}"]`).innerHTML=(x.falta?`<p>${x.a.length?'':'Faltan medidas.'}</p>`:`<p>${+q.n>1?`Cada una pesa ${kg(x.u)} kg. Las ${q.n} pesan`:'Pesa'} <b>${kg(x.w)} kg</b></p>`)+x.a.map(t=>`<p class="${/\?$|Revisa/.test(t)?'fal':''}">${cita(t)}</p>`).join('');
      const m=W.querySelector(`[data-ma="${i}"]`);if(m)m.innerHTML=cita(p.sup!=null?`El manual dice ${SUP[q.m][2]} kg por m². Se usa el valor más alto. ${SUP[q.m][3]}`:`${kg(DEN[q.m][1])} kg por m³. ${DEN[q.m][2]||'[R7:3]'}`)});
    const f=r.map((x,i)=>x.falta?i+1:0).filter(Boolean),t=r.reduce((a,x)=>a+(x.w||0),0),T=v=>v>=1000?`${(v/1000).toLocaleString('es-CL',{maximumFractionDigits:1})} toneladas`:'';
    $('#pzt').textContent=L.length?'¿Hay algo más?':'¿Qué hay que levantar?';
    $('#pzr').innerHTML=!L.length?'':f.length?`<p class="fal">${f.length>1?'Faltan medidas en las partes '+f.slice(0,-1).join(', ')+' y '+f.at(-1):'Faltan medidas en la parte '+f[0]}. Complétalas para ver el peso total.</p>`:`<div class="tot"><p>Peso calculado</p><b>${kg(t)} kg</b><span>${T(t)}</span></div><div class="tot mar"><p>Con margen de seguridad, el doble</p><b>${kg(t*2)} kg</b><span>${T(t*2)}</span></div><p>${cita('Usa el número del cuadro oscuro para elegir apoyos y equipo. RUPEC pide multiplicar por 2 para el apuntalamiento. [R7:6] Aquí se aplica también al levantar, por precaución.')}</p>`;
    $('#pza').innerHTML=L.length?'<button data-bo>Borrar todo y empezar de nuevo</button>':'<button data-ej>Ver un ejemplo</button>'},
  pin=()=>{$('#pzl').innerHTML=L.map(parteP).join('');num()};
  W.oninput=e=>{const d=e.target.dataset;if(d.c){L[d.i][d.c]=e.target.value;num()}};
  W.onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
    if(d.a){L.push({t:d.a,n:1,m:PAR[d.a].mat??0});pin();const c=$('#pzl').lastElementChild;c.scrollIntoView({block:'start'});c.querySelector('input').focus({preventScroll:true})}
    else if(d.n){const q=L[d.i];q.n=Math.max(1,Math.min(99,q.n+ +d.n));$(`#pz-${d.i}-n`).textContent=q.n;num()}
    else if(d.h){L[d.h].h=!L[d.h].h;pin();W.querySelector(`[data-h="${d.h}"]`).focus({preventScroll:true})}
    else if(d.q){L.splice(d.q,1);pin();$('#pzt').scrollIntoView({block:'center'})}
    else if('bo'in d){L.length=0;pin();scrollTo(0,0)}
    else if('ej'in d){L.push({t:'losa',l:'4',a:'3',e:'15',m:0,n:1},{t:'viga',l:'4',a:'20',e:'40',m:0,n:2});pin();scrollTo(0,0)}};
  pin()}
