// Dibujos propios que acompañan las fichas. En cont/*.md: "% id | pie con cita". Lienzo de 340 de ancho.
const DIB=(()=>{
const R=(x,y,w,h,c='k',r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" class="${c}"${r?` rx="${r}"`:''}/>`;
const L=(a,b,c,d,k='l')=>`<path d="M${a} ${b}L${c} ${d}" class="${k}"/>`;
const P=(d,c='k')=>`<path d="${d}" class="${c}"/>`;
const C=(x,y,r,c='k')=>`<circle cx="${x}" cy="${y}" r="${r}" class="${c}"/>`;
const T=(x,y,t,c='',a='middle')=>`<text x="${x}" y="${y}" class="t ${c}" text-anchor="${a}">${t}</text>`;
const TI=(x,y,t,c='')=>T(x,y,t,c,'start'),TD=(x,y,t,c='')=>T(x,y,t,c,'end');
const G=(x,y,g,s)=>`<g transform="translate(${x} ${y})${g?` rotate(${g})`:''}">${s}</g>`;
const F=(a,b,c,d,k='o')=>{const n=Math.atan2(d-b,c-a),l=Math.hypot(c-a,d-b),e=l-9;return`<path d="M${a} ${b}L${(a+e*Math.cos(n)).toFixed(1)} ${(b+e*Math.sin(n)).toFixed(1)}" class="f${k}"/>`+G(c,d,(n*180/Math.PI).toFixed(1),P('M0 0L-13 -7L-13 7Z','p'+k))};
const N=(x,y,n,c='num')=>C(x,y,12,c)+`<text x="${x}" y="${y+5.5}" class="t nn" text-anchor="middle">${n}</text>`;
const SI=(x,y)=>C(x,y,11,'si')+P(`M${x-5} ${y}l4 5l7 -9`,'pal'),NO=(x,y)=>C(x,y,11,'no')+P(`M${x-4.5} ${y-4.5}l9 9m0 -9l-9 9`,'pal');
const S=(y,x=0,w=340,h=16)=>R(x,y,w,h,'s'); // suelo
// persona de pie, pies en (x,y)
const H=(x,y,e=1,esp=1)=>`<g transform="translate(${x} ${y}) scale(${e*esp} ${e})">${P('M-5 0L-3 -22L0 -24L4 -22L7 0','ro')}${P('M0 -24L0 -44','ro g')}${P('M0 -41L13 -30','ro')}${C(0,-53,7,'ca')}${P('M-9 -54A9 9 0 0 1 9 -54L12 -53L-9 -53Z','co')}</g>`;
// persona vista desde arriba, mirando a g grados (0 = derecha)
const U=(x,y,g=0)=>G(x,y,g,'<ellipse rx="7" ry="14" class="rp"/>'+C(0,0,7.5,'co')+P('M6 -4L12 0L6 4Z','co'));
// víctima tendida, cabeza a la izquierda
const V=(x,y,g=0,e=1)=>`<g transform="translate(${x} ${y}) rotate(${g}) scale(${e})">${P('M8 0L30 0M30 0L54 -3M30 0L54 4M12 0L24 8','vi')}${C(0,0,7,'vc')}</g>`;
const Z=(x1,y1,x2,y2,t,o=-6)=>{const v=x1===x2;return L(x1,y1,x2,y2,'z')+(v?L(x1-4,y1,x1+4,y1,'z')+L(x1-4,y2,x1+4,y2,'z')+T(x1+o,(y1+y2)/2+5,t,'az').replace('"middle"',o<0?'"end"':'"start"'):L(x1,y1-4,x1,y1+4,'z')+L(x2,y2-4,x2,y2+4,'z')+T((x1+x2)/2,y1+o,t,'az'))};
const esc0=[[60,62,22],[98,50,26],[140,64,30],[184,48,26],[222,66,28],[258,56,20],[78,96,28],[122,104,24],[166,98,34],[212,108,26],[250,98,24],[100,132,22],[146,138,26],[192,140,24],[232,136,18]];
const esco=(dx=0,dy=0)=>esc0.map(([x,y,r],i)=>P(`M${x+dx-r*.8} ${y+dy+r*.3}L${x+dx-r*.4} ${y+dy-r*.6}L${x+dx+r*.5} ${y+dy-r*.7}L${x+dx+r*.9} ${y+dy+r*.1}L${x+dx+r*.2} ${y+dy+r*.7}Z`,i%3?'k':'k2')).join('');
const cerco=P('M28 40L160 10L306 40L316 140L176 184L24 146Z','cin');
const gente=[[22,58,20],[160,14,90],[308,58,160],[306,146,205],[160,182,-90],[28,142,-25]];
const edif=(x,y,w,n,h,c='k')=>{let o='';for(let i=0;i<n;i++)o+=R(x,y-(i+1)*h,w,6,c)+R(x+4,y-(i+1)*h+6,8,h-6,c)+R(x+w-12,y-(i+1)*h+6,8,h-6,c);return o};
const ond=(x,y,g,n=3)=>G(x,y,g,[...Array(n)].map((_,i)=>P(`M${10+i*8} ${-7-i*4}A${16+i*8} ${16+i*8} 0 0 1 ${10+i*8} ${7+i*4}`,'on')).join(''));
const tri=(x,y,l,c='cor')=>P(`M${x} ${y}L${x+l/2} ${y+l*.866}L${x-l/2} ${y+l*.866}Z`,c);
const D={};const d=(id,h,alt,s)=>D[id]={h,alt,s};

// ——— Apuntalar
d('clases',190,'Tres apuntalamientos. Clase 1 recibe solo carga vertical. Clase 2, vertical y movimiento en la línea de los postes. Clase 3, movimiento en todas las direcciones.',
 R(8,30,92,10,'m')+R(49,40,10,90,'m')+R(8,130,92,10,'m')+F(54,2,54,28)+T(54,165,'Clase 1','b')+T(54,182,'Solo vertical','ch')
 +R(122,30,96,10,'m')+R(132,40,10,90,'m')+R(198,40,10,90,'m')+R(122,130,96,10,'m')+L(138,126,202,44,'mt')+F(170,2,170,28)+F(150,85,120,85,'z')+F(190,85,220,85,'z')+T(170,165,'Clase 2','b')+T(170,182,'Y hacia los lados','ch')
 +P('M244 42L300 42L328 26L272 26Z','m')+[[246,42],[292,42],[320,28],[272,28]].map(([x,y])=>R(x,y,7,90,'m')).join('')+L(250,128,295,50,'mt')+L(298,128,322,40,'mt')+P('M244 134L300 134L328 118L272 118Z','m')+F(286,2,286,24)+F(262,88,236,88,'z')+F(308,88,338,88,'z')+F(300,80,316,62,'z')+F(278,98,262,114,'z')+T(286,165,'Clase 3','b')+T(286,182,'Y en todo sentido','ch'));
d('lugar-armado',190,'Edificio dañado y, a una distancia de una vez y media su altura, el lugar donde se arma.',
 S(150)+edif(14,150,70,3,36)+L(30,60,60,100,'gr')+L(60,100,48,130,'gr')+Z(100,42,100,150,'Alto',6)+Z(84,172,246,172,'1,5 veces el alto',-5)+R(252,138,70,12,'m')+R(262,126,50,12,'m')+H(296,126,.9,-1)+T(288,44,'Lugar','b')+T(288,61,'de armado','b'));
d('pisos-sanos',206,'Un piso de hormigón dañado necesita dos pisos sanos debajo, apuntalados uno bajo otro.',
 [[20,'k'],[74,'k'],[128,'k'],[182,'k']].map(([y,c])=>R(20,y,170,10,c)).join('')+P('M90 20l8 5l-8 5M110 20l-8 5l8 5','gr')+[30,84,138].map(y=>[50,98,146].map(x=>R(x,y,8,44,'m')).join('')).join('')+R(20,30,8,152,'k')+R(182,30,8,152,'k')
 +TI(204,32,'Piso dañado','ro')+TI(204,86,'Sano 1','vd')+TI(204,140,'Sano 2','vd')+TI(204,194,'Base')+[[30],[84],[138]].map(([y])=>F(102,y+6,102,y+40)).join(''));
d('embudo',236,'El receptor recoge la carga arriba, el transmisor la baja y el difusor la reparte en el suelo.',
 R(20,14,190,16,'k')+P('M30 34L200 34L122 92L108 92Z','emb')+P('M108 144L122 144L200 204L30 204Z','emb')+R(30,34,170,14,'m')+R(107,48,16,136,'m')+R(30,190,170,14,'m')+P('M92 184L138 184L138 190L92 190Z','cu')+S(204,10,198,14)+F(60,2,60,32)+F(115,2,115,32)+F(170,2,170,32)+F(60,206,60,230)+F(115,206,115,230)+F(170,206,170,230)
 +TI(222,40,'Receptor','b')+TI(222,57,'junta la carga','ch')+TI(222,112,'Transmisor','b')+TI(222,129,'la lleva','ch')+TI(222,194,'Difusor','b')+TI(222,211,'la reparte','ch'));
d('medir3',190,'Altura medida en tres puntos: 242, 238 y 240 centímetros. Se usa la menor, 238.',
 P('M10 14L330 14L330 30L230 28L160 36L90 30L10 26Z')+S(150)+Z(60,29,60,150,'242',8)+Z(160,36,160,150,'',8)+Z(260,29,260,150,'240',8)+R(164,80,44,24,'res',5)+T(187,98,'238','b')+T(170,184,'Se usa la menor: 238 cm','b'));
d('largo-clavo',150,'Dos maderos de 5 centímetros juntos. El clavo mide media pulgada menos que la suma de los dos.',
 R(60,30,160,34,'m')+R(60,64,160,34,'m')+P('M134 22h14v4h-14zM136 27h10v4h-10z','ac')+R(139,30,4,58,'ac')+Z(40,30,40,98,'4"',-8)+Z(240,30,240,88,'3½"',8)+TI(240,112,'clavo','az')+T(140,122,'Dos maderos de 2"','ch')+T(170,144,'Clavo = suma menos ½ pulgada','b'));
const cuna=(x,dz,n,ok,t1,t2)=>G(x,0,0,R(-12,10,24,60,'m')+P(`M${-40-dz} 84L${40-dz} 70L${40-dz} 84Z`,'cu')+P(`M${-40+dz} 70L${40+dz} 70L${-40+dz} 84Z`.replace('70L'+(40+dz)+' 70','70L'+(40+dz)+' 70'),'cu'))+R(x-50,84,100,14,'m')+(ok?SI(x,116):NO(x,116))+T(x,144,t1,'b')+T(x,161,t2,'ch');
d('encaje-cunas',168,'Tres encajes de cuñas: completo, el mejor; alineado, con una pulgada a cada lado, bueno; desalineado, débil, hay que cambiarlas.',
 cuna(56,0,1,1,'Completo','el mejor')+cuna(170,7,2,1,'Alineado','sobra 1" por lado')+G(284,0,0,R(-12,10,24,58,'m')+P('M-44 84L34 78L34 84Z','cu')+G(6,0,9,P('M-40 70L44 62L-36 76Z','cu'))+R(-50,84,100,14,'m'))+NO(284,116)+T(284,144,'Desalineado','b')+T(284,161,'débil: cambiar','ch'));
d('equipo-ap',150,'El medidor toma la medida, el trazador marca, el cortador corta y los apuntaladores arman.',
 ['Mide','Traza','Corta','Arma'].map((t,i)=>H(42+i*85,96,1.25)+T(42+i*85,122,t,'b')+T(42+i*85,140,['medidor','trazador','cortador','apuntaladores'][i],'ch')+(i<3?F(66+i*85,60,98+i*85,60):'')).join(''));

// ——— Mando
const son=(y,a,t,c)=>a.reduce((o,[w])=>[o[0]+R(o[1],y,w,24,c,5),o[1]+w+10],['',12])[0]+TI(12,y+44,t,'b');
d('pitazos',190,'Tres cortas de un segundo repetidas: evacuar. Una larga de tres segundos: alto y silencio. Una larga y una corta: reanudar.',
 son(4,[[34],[34],[34]],'3 cortas, repetidas: EVACUAR','rj')+TI(160,22,'y se repite','ch')+son(68,[[102]],'1 larga: ALTO y silencio','nj')+TI(130,86,'3 segundos','ch')+son(132,[[102],[34]],'1 larga y 1 corta: reanudar','ve')+TI(176,150,'3 s y 1 s','ch'));
d('riesgos4',224,'Mirar arriba, en la superficie, bajo tierra y en los shafts.',
 S(126,0,340,98)+R(90,22,130,104,'kf')+R(90,22,130,10)+R(84,70,142,8)+R(196,32,18,160,'hu')+P('M110 32v20M118 32v14l6 6M130 32v24','ac2')+P('M108 50l14 -2l4 12l-14 6z')+H(146,126,.9)+P('M20 126l8 -12l6 12zM36 126l4 -9l8 9z','vz')+P('M0 168H196','tub')+T(50,162,'gas','ch')+C(205,150,4,'pz')+C(205,166,4,'pz')
 +N(74,44,1)+TD(58,49,'Arriba','b')+N(20,98,2)+TI(36,96,'Piso','b')+N(20,198,3)+TI(38,204,'Bajo tierra','b')+N(238,112,4)+TI(256,110,'Shafts','b'));
d('org',214,'El comandante arriba. A su lado seguridad, información pública y enlace. Abajo planificación, operaciones, logística y administración y finanzas.',
 R(100,4,140,30,'nj',6)+T(170,25,'Comandante','b bl')+L(170,34,170,150)+[['Seguridad',58],['Información pública',88],['Enlace',118]].map(([t,y])=>L(170,y,186,y)+R(186,y-12,150,24,'ca2',5)+TI(194,y+5,t)).join('')+L(42,150,298,150)+[['Planificación',42],['Operaciones',127],['Logística',212],['Adm. y finanzas',297]].map(([t,x])=>L(x,150,x,164)+R(x-41,164,82,40,'ca2',5)+(t.length>13?T(x,181,'Adm. y','ch')+T(x,196,'finanzas','ch'):T(x,189,t,'ch'))).join(''));
// ——— Evaluar
d('indicios',240,'Edificio con cinco señales de colapso: muro fuera de plomo, grieta grande, viga separada del muro, humo o agua entre los ladrillos y piso inundado.',
 S(216)+P('M96 30L236 30L236 216L112 216Z','kf')+P('M96 30L112 30L126 216L112 216Z')+R(224,30,12,186)+R(100,30,136,10)+P('M118 92L214 98L214 108L119 102Z')+R(120,160,104,8)+P('M122 150H224V160H121Z','ag')+L(96,20,96,216,'z')+P('M228 44l-4 20l8 16l-8 22','gr')+P('M236 130q14 -6 10 -18q12 2 14 -12M236 140q18 -2 16 -14','hm')
 +N(74,60,1)+TD(58,58,'Fuera','ch')+TD(58,74,'de plomo','ch')+N(256,54,2)+TI(272,59,'Grieta','ch')+N(200,82,3)+T(150,84,'Viga suelta','ch')+N(272,122,4)+TI(288,120,'Humo','ch')+TI(288,136,'o agua','ch')+N(140,138,5)+TI(156,142,'Inundado','ch'));
const marco=(x,y,s)=>G(x,y,0,R(0,96,150,8,'s')+s);
d('espacios6',430,'Seis formas de colapso. La zona naranja muestra dónde pueden quedar espacios con vida.',
 marco(10,0,R(4,16,10,80)+P('M14 88L14 40L110 94L14 94Z','vida')+P('M14 30L124 90L120 98L12 40Z'))+T(85,122,'Inclinado','b')
 +marco(180,0,R(4,16,10,80)+P('M14 94L14 44L104 50L60 94Z','vida')+P('M14 34L112 44L111 53L14 44Z')+P('M60 96L92 78L118 84L140 96Z','k2'))+T(255,122,'Voladizo','b')
 +marco(10,140,R(4,16,10,80)+R(136,16,10,80)+P('M14 40L70 94L14 94ZM136 40L80 94L136 94Z','vida')+P('M14 30L75 88L136 30L136 41L75 99L14 41Z'))+T(85,262,'En V','b')
 +marco(180,140,[30,54,78].map(y=>R(10,y,130,9)).join('')+R(30,39,26,15,'vida')+R(90,63,26,15,'vida')+R(50,87,26,9,'vida'))+T(255,262,'Apilado','b')
 +marco(10,280,G(14,94,0,R(0,-62,128,62,'kf')+[0,32,64,96,120].map(x=>R(x,-62,8,62)).join('')+R(0,-40,128,14,'vida')+R(0,-40,128,14,'lv')))+T(85,402,'Volcadura','b')+T(85,419,'el shaft es un pasillo','ch')
 +marco(180,280,P('M20 44L74 58L136 50L136 60L74 68L19 54Z')+R(56,68,34,28,'ac')+P('M30 58L54 66L54 94L30 94ZM92 68L124 62L124 94L92 94Z','vida'))+T(255,402,'Individual','b')+T(255,419,'un mueble sostiene','ch'));
d('puntos-hormigon',190,'En hormigón armado se revisan la unión de pilar y losa, las grietas diagonales en vigas y las columnas que perdieron hormigón.',
 S(170)+R(40,20,260,14)+R(40,34,260,16)+R(56,50,22,120)+R(262,50,22,120)+R(160,50,22,52)+R(160,134,22,36)+P('M163 102v32M168 102v32M174 102v32M179 102v32M160 110h22M160 120h22','ac2')+P('M58 64l8 -6l6 8l6 -6M58 154l8 6l6 -8l6 6','gr')+P('M100 50l18 -16M112 50l18 -16M222 34l18 16','gr')
 +N(98,74,1)+TI(90,102,'Arriba','ch')+TI(90,117,'y abajo','ch')+T(150,14,'')+N(216,70,2)+TI(202,94,'Diagonal','ch')+TI(202,109,'en vigas','ch')+N(200,126,3)+TI(194,152,'Sin','ch')+TI(194,166,'hormigón','ch'));
d('lados',206,'Edificio visto desde arriba. El lado 1 da a la calle y se sigue en el sentido del reloj. Al costado, los pisos desde S-2 hasta 3.',
 R(46,44,110,80)+R(0,164,202,34,'ca2')+T(101,186,'Calle')+N(101,142,1)+N(26,84,2)+N(101,26,3)+N(176,84,4)+P('M72 104A36 30 0 1 1 130 104','fo')+G(130,104,110,P('M6 0L-8 -7L-8 7Z','po'))+T(101,90,'Lados','b')
 +S(122,212,128,76)+[['3',26],['2',58],['1',90]].map(([t,y])=>R(236,y,76,30,'kf')+T(274,y+21,t,'b')).join('')+[['S-1',122],['S-2',154]].map(([t,y])=>R(236,y,76,30,'kf')+T(274,y+21,t,'b')).join('')+T(274,16,'Pisos','b')+L(212,121,340,121));
const cua=(x,t,a,b)=>R(x,10,72,72,'mar')+t+T(x+36,106,a,'b')+T(x+36,122,b,'ch');
d('marca3',128,'Cuadro vacío: daño menor. Con una diagonal: daño significativo. Con una equis: no es segura.',
 cua(20,'','Vacío','daño menor')+cua(134,L(134,82,206,10,'pin2'),'Una diagonal','apuntalar zonas')+cua(248,L(248,82,320,10,'pin2')+L(248,10,320,82,'pin2'),'Equis','no es segura'));
const sb=(x,s,t,u)=>G(x,6,0,s)+T(x+30,86,t,'b')+T(x+30,102,u,'ch');
d('simbolos5',216,'Símbolos para el plano: T, V3 con línea, cubo LP, caja C e inclinado, un triángulo con R.',
 sb(20,P('M8 12H52M30 12V60','sim'),'T','un poste')+sb(140,T(30,34,'V3','gr2')+P('M4 46H56','sim'),'V3','vertical de 3')+sb(260,R(4,10,52,44,'sim')+T(30,39,'LP','gr2'),'LP','cubo')
 +G(0,112,0,sb(70,P('M4 14H56M4 50H56M12 4V60M48 4V60','sim')+T(30,39,'C','gr2'),'C','caja')+sb(206,P('M8 4V58H58Z','sim')+T(23,50,'R','gr2'),'R','inclinado')+L(208,8,208,68,'mur')));
// ——— Buscar
d('donde-buscar',200,'Corte de una casa con los lugares donde buscar primero: bajo la escalera, en el baño, en el clóset, bajo el escritorio y en el sótano.',
 S(140,0,340,60)+P('M20 30L170 6L320 30Z','k2')+R(20,30,300,110,'kf')+R(20,82,300,5)+R(20,30,6,110)+R(314,30,6,110)+R(120,146,110,46,'hu')+P('M90 140V128H104V116H118V104H132V92H146V87','l2')+P('M92 138L146 138L146 92Z','vida')+R(36,48,46,34,'vida')+T(59,70,'Baño','ch')+R(250,42,48,40,'vida')+T(274,67,'Clóset','ch')+P('M230 112H296M236 112V140M290 112V140','l2')+R(238,114,50,26,'vida')+T(263,131,'Mesa','ch')+R(126,152,98,36,'vida')+T(175,175,'Sótano','ch')+T(192,106,'Escalera','ch')+F(172,112,142,122));
d('silencio1',200,'Vista desde arriba. Los rescatistas rodean los escombros, detrás de un cerco.',cerco+esco()+gente.map(g=>U(...g)).join(''));
d('silencio2',214,'Un rescatista llama y los demás escuchan en silencio.',cerco+esco()+gente.map(g=>U(...g)).join('')+ond(36,62,22,4)+R(44,2,74,24,'glo',8)+P('M50 26L60 26L40 44Z','glo')+T(81,19,'¿Aló?','b')+T(170,210,'Uno llama. Los demás escuchan.','b'));
d('silencio3',222,'Cada rescatista apunta hacia donde oyó la respuesta. Donde se cruzan las líneas está la víctima.',
 cerco+esco()+[[22,58],[308,58],[160,182]].map(([x,y])=>F(x+(196-x)*.12,y+(100-y)*.12,x+(196-x)*.9,y+(100-y)*.9)).join('')+gente.map(([x,y,g],i)=>U(x,y,[0,2,4].includes(i)?Math.atan2(100-y,196-x)*180/Math.PI:g)).join('')+C(196,100,20,'obj')+C(196,100,6,'pr')+T(170,216,'Donde se cruzan está la víctima','b'));
d('olor',176,'El olor de la víctima rodea una losa grande y sale lejos de ella. El perro marca donde sale el olor.',
 S(150)+P('M40 150L70 96L150 84L250 90L340 92L340 150Z','k2')+R(84,104,150,12)+V(110,138)+P('M140 130Q190 124 238 128Q262 120 254 96Q250 76 262 56','olo')+G(262,54,-75,P('M8 0L-6 -6L-6 6Z','po'))+G(284,70,0,P('M0 20L0 6L24 6L28 -4L38 0L36 6L32 10L32 20M2 8L-8 -2','per'))+T(80,80,'')+TI(40,76,'Víctima aquí abajo','ch')+F(110,80,112,126,'z')+T(262,32,'El olor sale acá','b'));
const sen=(x,y,n)=>R(x-11,y-10,22,20,'nj',4)+T(x,y+6,n,'b bl');
d('sensores2',290,'Con un sensor fuerte y otro débil, buscar hacia el fuerte. Con igual volumen, la víctima está en cualquier punto de la línea del medio.',
 T(170,18,'Uno fuerte, otro débil','b')+[14,26,38].map(r=>C(112,68,r,'ond')).join('')+C(112,68,7,'pr')+sen(66,68,1)+sen(282,68,2)+T(66,106,'Fuerte','vd')+T(282,106,'Débil','ro')+F(250,68,176,68)+T(212,58,'buscar','ch')
 +L(20,130,320,130,'z')+T(170,156,'Los dos igual','b')+L(170,168,170,270,'guo')+sen(66,220,1)+sen(274,220,2)+[184,220,256].map(y=>L(78,220,170,y,'z')+L(262,220,170,y,'z')+C(170,y,6,'pr')).join('')+T(170,287,'Está en algún punto de esta línea','ch'));
d('ruidos',150,'Distancia a la que se oye: rasguños 5 metros, dedos 8, puño 15, roca 30.',
 [['Rasguños',5],['Dedos',8],['Puño',15],['Roca',30]].map(([t,m],i)=>TD(78,24+i*34,t,'b')+R(88,8+i*34,m*6.6,22,'nj',3)+TI(94+m*6.6,24+i*34,m+' m')).join(''));
d('camara0',196,'La cámara entra recta por el orificio y solo adentro se gira el lente.',
 [0,1].map(i=>G(i*170,0,0,R(8,66,64,16)+R(92,66,64,16)+(i?R(78,10,8,106,'ac')+G(82,118,-50,R(-5,-4,12,26,'ac')+P('M1 24L-24 70L28 70Z','luz')):R(78,10,8,86,'ac')+R(76,96,12,20,'ac')+F(104,16,104,54))+N(20,24,i+1)+T(82,190,i?'Adentro, girar':'Entrar recta','b'))).join(''));
d('radar-c',190,'El radar apoyado sobre los escombros cubre un cono hacia abajo. Inclinado, deja un lado sin revisar.',
 [0,1].map(i=>G(i*170,0,0,P(i?'M88 60L34 150L150 150Z':'M84 52L24 150L144 150Z','luz')+P(i?'M10 78L70 60L150 40L160 150L10 150Z':'M10 60L160 60L160 150L10 150Z','kt')+G(i?90:84,i?50:52,i?-14:0,R(-18,-10,36,16,'nj',3))+(i?P('M112 58L158 46L158 146L150 146Z','falta'):'')+T(84,172,i?'Inclinado':'Plano','b')+T(84,187,i?'repetir en lo rojo':'cubre parejo','ch'))).join(''));
d('laser',150,'El láser apunta al muro que puede caer. Un operador en el láser y otro en la consola, detrás del rayo.',
 S(126)+P('M270 10L292 8L304 126L282 126Z')+P('M104 126L118 82L132 126M118 54V126','ac2')+R(106,66,28,16,'nj',3)+L(134,74,276,62,'las')+H(82,126,.95)+R(44,108,26,18,'ac',3)+H(26,126,.95)+T(206,54,'hasta 30 m','ch')+T(206,100,'No cruzar','ro'));

// ——— Mover
d('puestos-chuzo',214,'Losa vista desde arriba. Tres chuzos del mismo lado con dos personas cada uno. Cajeros con las manos arriba. Nadie bajo la carga.',
 R(46,60,210,92)+T(151,112,'Losa','b')+[80,151,222].map((x,i)=>L(x,146,x,196,'ch2')+U(x-15,182,-90)+U(x-42,182,-90)).join('')+U(22,106,0)+U(280,106,180)+U(290,182,180)+U(290,40,140)+P('M100 166v18M116 166v18M186 166v18M170 166v18','none')+TI(4,82,'Caja')+TI(272,84,'Caja')+T(151,212,'Chuceros, todos al mismo lado','ch')+TI(262,206,'Jefe','ch')+T(266,24,'Oficial de seguridad','ch')+P('M36 50H266V162H36Z','pel')+T(151,44,'Nadie en lo rojo','ro'));
const pal=(y,t,s,q)=>G(0,y,0,s+T(170,76,t,'b')+T(170,91,q,'ch'));
const car=(x,y)=>P(`M${x-16} ${y}L${x-12} ${y-22}L${x+10} ${y-24}L${x+17} ${y}Z`),ap=(x,y)=>P(`M${x} ${y}L${x+11} ${y+18}L${x-11} ${y+18}Z`,'cu');
d('palancas3',294,'Primera clase: apoyo al medio. Segunda clase: carga al medio. Tercera clase: fuerza al medio.',
 pal(0,'Primera clase','<g>'+R(40,32,260,7,'ac')+car(276,32)+ap(226,39)+F(58,2,58,30)+'</g>','apoyo al medio: levantar')+pal(98,'Segunda clase',R(40,32,260,7,'ac')+car(230,32)+ap(288,39)+F(58,56,58,42),'carga al medio: mover y frenar')+pal(196,'Tercera clase',R(40,32,260,7,'ac')+car(62,32)+ap(288,39)+F(170,56,170,42),'fuerza al medio: como una pala'));
d('angulo-chuzo',196,'A 60 grados el chuzo levanta. A 75 grados empuja y el apoyo puede salir disparado.',
 [0,1].map(i=>G(i*170,0,0,S(140,0,166)+R(6,106,76,30)+(i?G(84,138,-75,R(-6,-3,140,6,'ac'))+R(94,128,14,12,'cu'):G(84,138,-60,R(-6,-3,140,6,'ac'))+R(97,126,22,14,'cu'))+(i?F(112,134,150,134,'r'):F(40,102,40,70))+T(i?138:146,i?60:80,i?'75°':'60°','b')+(i?NO(20,30):SI(20,30))+T(83,176,i?'Empuja':'Levanta','b')+T(83,191,i?'el apoyo sale disparado':'chuzo a 60°','ch'))).join(''));
d('volumen',190,'Muro con sus tres medidas: largo 3 metros, alto 2 metros, espesor 20 centímetros.',
 P('M50 50L230 50L258 30L78 30Z','k2')+R(50,50,180,100)+P('M230 50L258 30L258 130L230 150Z','k2')+Z(50,168,230,168,'3 m',16)+Z(34,50,34,150,'2 m',-7)+L(236,156,264,136,'z')+TI(256,164,'0,20 m','az')+T(140,98,'3 × 2 × 0,20','b')+T(140,118,'= 1,2 m³','b'));
d('caja-carga',206,'La carga baja en línea recta por los cruces de la caja. Fuera de los cruces, el madero se dobla.',
 [0,1].map(i=>G(i*170,0,0,S(168,0,166)+R(i?50:22,i?30:34,i?66:122,i?20:16)+[0,1,2,3].map(n=>{const y=50+n*30;return R(18,y+15-0,130,14,'m')+R(34,y,15,15,'m')+R(117,y,15,15,'m')}).join('')+(i?F(83,54,83,100,'r')+P('M30 66Q83 78 136 66','falt2'):F(41,40,41,164)+F(125,40,125,164))+(i?NO(83,16):SI(83,16))+T(83,201,i?'Dobla el madero':'Por los cruces','b'))).join(''));
d('caja-orient',196,'Vista desde arriba. El primer piso de la caja va perpendicular al largo de la carga.',
 [0,1].map(i=>G(i*170,0,0,R(54,6,58,140,'kt')+(i?R(62,54,12,70,'m')+R(92,54,12,70,'m'):R(34,64,98,12,'m')+R(34,98,98,12,'m'))+P('M54 6H112V146H54Z','lv')+(i?NO(140,24):SI(140,24))+T(83,166,i?'Paralelo':'Perpendicular','b')+T(83,182,i?'obliga a meter la mano':'se saca desde afuera','ch'))).join(''));
d('losa-sube',210,'La losa sube de a un lado: primero 20 centímetros, luego se cambia de lado, 30 y hasta 40.',
 [0,1,2].map(i=>G(0,i*66,0,S(56,20,210,8)+[0,1].map(j=>{const n=[[2,0],[2,3],[4,4]][i][j],x=j?176:44;return[...Array(n)].map((_,k)=>R(x,46-k*10,30,10,'m')).join('')}).join('')+P(['M34 24L216 44L216 56L34 36Z','M34 26L216 16L216 26L34 36Z','M34 4L216 4L216 16L34 16Z'][i])+TI(244,34,['20 cm','30 cm','40 cm'][i],'b')+TI(244,50,['un lado','otro lado','parejo'][i],'ch')+N(12,34,i+1))).join(''));
d('rodillos',176,'Losa sobre tubos y rieles. Dos chuceros empujan atrás y un tercero frena. Cuñas sobre los rieles a ambos lados.',
 S(128)+R(20,114,300,14,'m')+[86,130,174,218,262].map(x=>C(x,105,9,'ac')).join('')+R(84,66,168,30)+T(168,87,'Losa','b')+P('M52 114L76 114L76 98Z','cu')+P('M300 114L276 114L276 98Z','cu')+G(80,112,-125,R(0,-3,110,6,'ac'))+F(120,48,214,48)+T(168,38,'Avanza','b')+TI(6,166,'Empujan con chuzos','ch')+TD(330,166,'Cuñas y freno listos','ch')+T(294,90,'Cuña','ch'));
d('voltear',180,'El cubo sube de un lado, llega al equilibrio con la arista de arriba a plomo sobre la de abajo y se recibe con cajas al otro lado.',
 S(140)+[[90,18],[170,45],[262,72]].map(([x,g])=>G(x,140,g,R(-60,-60,60,60))).join('')+[0,1].map(k=>R(20,131-k*9,24,9,'m')+R(308,131-k*9,24,9,'m')).join('')+L(170,40,170,140,'guo')+F(98,44,130,36)+F(212,38,244,50)+T(60,174,'Sube','b')+T(170,174,'Equilibrio','b')+T(286,174,'Recibir','b'));
d('placas-tierra',276,'Arriba, de costado: la placa a 60 grados contra la ladera, 2 metros sobre la víctima. Abajo, desde arriba: la primera placa al centro y las otras dos 1 metro más abajo, abiertas 10 grados.',
 P('M0 36L250 112L340 124L340 140L0 140Z','s')+V(262,106,10,.8)+G(106,70,-120,R(0,-4,56,8,'m'))+R(108,24,6,86,'ac')+F(8,24,62,40,'r')+TI(122,30,'60°','b')+L(118,64,258,98,'z')+T(206,76,'2 m','az')
 +T(170,166,'Visto desde arriba','ch')+G(0,36,0,F(170,136,170,148,'r')+R(118,150,104,10,'m')+G(118,190,-10,R(-100,-5,100,10,'m'))+G(222,190,10,R(0,-5,100,10,'m'))+C(134,166,4,'ac')+C(206,166,4,'ac')+Z(170,162,170,188,'1 m',8)+N(104,154,1)+N(62,178,2)+N(278,178,3)+V(150,222,0,.8)));
d('cojines2',206,'Dos cojines apilados: el mayor va abajo. Dos cojines lado a lado: las fuerzas se suman.',
 [0,1].map(i=>G(i*170,0,0,S(150,0,166)+(i?R(8,70,150,24)+[44,122].map(x=>`<ellipse cx="${x}" cy="105" rx="32" ry="11" class="coj"/>`+[0,1,2].map(k=>R(x-30,116+k*12,60,11,'m')).join('')).join(''):R(28,50,110,24)+`<ellipse cx="83" cy="84" rx="30" ry="10" class="coj"/><ellipse cx="83" cy="106" rx="44" ry="12" class="coj"/>`+[0,1].map(k=>R(33,118+k*16,100,15,'m')).join(''))+T(83,186,i?'Lado a lado':'Apilados','b')+T(83,202,i?'las fuerzas se suman':'el mayor abajo','ch')+(i?F(44,62,44,30)+F(122,62,122,30):F(83,46,83,16)))).join(''));
d('cojin-sale',130,'Nadie de frente a un cojín inflado: puede salir disparado.',S(104)+G(190,0,0,R(-60,24,120,24)+'<ellipse cx="0" cy="62" rx="44" ry="14" class="coj"/>'+R(-50,76,100,28,'m'))+F(140,62,78,62,'r')+H(44,104,1.1)+NO(44,24)+T(292,96,''));
d('puntal45',190,'Puntal contra un muro exterior a 45 grados. El máximo es 60 grados.',
 S(160)+R(40,10,20,150)+P('M60 52l-8 6l8 8l-10 8','gr')+G(64,58,46,R(0,-5,140,10,'ac')+R(0,-7,50,14,'nj',3))+G(64,58,61,L(0,0,116,0,'guo'))+R(58,44,8,30,'m')+R(150,150,40,10,'m')+T(206,148,'45°','b')+TI(128,90,'60° máximo','ch')+TI(74,40,'En la grieta','ch')+T(250,184,'')+T(260,40,'Sostiene,','b')+T(260,58,'no levanta','b'));

// ——— Romper
d('trazado',206,'En el muro, un triángulo de un metro con la punta arriba. En la losa, un cuadrado de un metro. Al centro, el orificio de búsqueda.',
 [0,1].map(i=>G(i*170,0,0,R(6,8,156,146)+(i?R(40,36,88,88,'cor'):tri(84,36,96))+C(84,i?80:92,7,'hoy')+Z(i?40:36,i?136:132,i?128:132,i?136:132,'1 m',15)+T(84,176,i?'Losa: cuadrado':'Muro: triángulo','b')+(i?'':T(84,193,'punta arriba','ch')))).join('')+L(92,90,120,60,'z')+T(122,54,'orificio','az'));
d('canal',230,'Perforaciones cada 10 a 12 centímetros por los lados, empezando arriba y alternando. Después se unen con el demoledor.',
 R(40,6,260,190)+tri(170,24,170)+[[170,24],[158,44],[182,44],[146,65],[194,65],[134,86],[206,86],[122,107],[218,107]].map(([x,y],i)=>C(x,y,10,'num')+`<text x="${x}" y="${y+5}" class="t nn" text-anchor="middle">${i+1}</text>`).join('')+C(170,124,7,'hoy')+Z(120,188,144,188,'',-4)+TI(150,192,'10 a 12 cm','az')+T(170,220,'Alternar lados desde la punta','b'));
d('canal-corte',164,'Corte de la pared: el demoledor inclinado une las perforaciones, de tres centímetros de profundidad. La enfierradura se corta al final.',
 R(20,70,300,60)+[90,130,170,210,250].map(x=>R(x,70,8,22,'hoy')).join('')+L(20,112,320,112,'fie')+G(176,72,-24,R(0,-5,70,8,'ac')+R(64,-12,46,22,'nj',4))+Z(74,70,74,92,'3 cm',-6)+T(150,152,'El fierro se corta al final','b')+T(110,40,'Unir inclinado','ch'));
d('cuadrado5',216,'Cuadrado de un metro: perforaciones a ambos lados de cada línea. Con rompe concreto, dejar un margen de cinco centímetros.',
 [0,1].map(i=>G(i*170,0,0,R(4,4,160,160)+R(34,34,100,100,'cor')+(i?R(44,44,80,80,'hu2')+Z(124,142,134,142,'5 cm',15):[40,56,72,88,104,120].map(t=>[[t,28],[t,40],[t,128],[t,140],[28,t],[40,t],[128,t],[140,t]].map(([x,y])=>C(x,y,2.6,'hoy')).join('')).join(''))+(i?'':C(84,84,7,'hoy'))+T(84,188,i?'Rompe concreto':'Rotomartillo','b')+T(84,204,i?'dejar margen':'a ambos lados','ch'))).join(''));
d('esquinas5',216,'Triángulo cortado con espada: las tres esquinas quedan sin cortar 5 centímetros hasta el final.',
 R(50,4,240,176)+L(162,38,98,148,'cor')+L(178,38,242,148,'cor')+L(110,162,230,162,'cor')+[[170,24],[90,162],[250,162]].map(([x,y])=>C(x,y,13,'obj')).join('')+C(170,116,7,'hoy')+N(112,92,1)+N(228,92,2)+N(170,162,3)+N(204,24,4)+TI(222,30,'5 cm','az')+T(170,204,'Las esquinas, al final','b'));
d('tripode',246,'Losa colgada de un trípode con tres pernos dentro del corte. El último lado se corta a 15 grados.',
 P('M10 200L70 140L330 140L270 200Z')+P('M104 186L134 152L236 152L206 186Z','cor')+P('M170 14L64 176M170 14L282 158M170 14L196 196','tri')+L(170,16,170,120,'cu2')+[[146,176],[170,160],[200,172]].map(([x,y])=>L(170,120,x,y,'cu2')+C(x,y,4,'pr')).join('')+C(170,62,7,'nj')+C(170,96,7,'nj')+TD(122,44,'Ventaja','ch')+TD(122,60,'mecánica','ch')+T(170,232,'La pieza queda colgada','b'));
d('ult15',140,'Corte de costado. Tres lados rectos y el último inclinado 15 grados, para que la pieza no caiga.',
 R(10,50,92,44)+P('M238 50H330V94H226Z')+P('M108 50H232L220 94H108Z','k2')+L(105,40,105,104,'cor')+L(237,40,221,104,'cor')+T(105,30,'Recto','b')+T(240,30,'15°','b')+F(170,48,170,14)+T(170,128,'La pieza se apoya y sale hacia arriba','ch'));
d('doble-cuadro',190,'Dos cuadrados, uno de un metro y otro de 70 centímetros adentro. Se rompe la franja entre los dos.',
 R(80,4,180,160)+P('M100 14H240V154H100ZM121 35V133H219V35Z','fra')+R(100,14,140,140,'cor')+R(121,35,98,98,'cor')+[[170,58],[142,110],[198,110]].map(([x,y])=>C(x,y,5,'pr')).join('')+Z(64,14,64,154,'1 m',-7)+Z(121,122,219,122,'',-4)+T(170,90,'70 cm','az')+TI(268,80,'Franja','b')+TI(268,96,'a romper','ch')+F(262,76,234,76)+T(170,184,'Tres pernos en el cuadrado chico','ch'));
d('tres-cuerdas',226,'Rescatista colgado frente al muro. Tres cuerdas a tres anclajes separados: rescatista, seguridad y herramienta.',
 R(190,40,60,186)+R(60,26,190,14,'k2')+[['Rescatista',80,'cv1'],['Seguridad',118,'cv2'],['Herramienta',156,'cv3']].map(([t,x,c],i)=>C(x,20,6,'pr')+L(x,24,[150,158,176][i],[126,126,150][i],c)+N(x,i%2?20:20,i+1)).join('')+G(152,178,0,H(0,0,1))+R(168,144,26,12,'nj',3)+TI(4,70,'1 Rescatista','ch')+TI(4,88,'2 Seguridad','ch')+TI(4,106,'3 Herramienta','ch')+H(60,226,.9)+TI(4,146,'Otro mira')+TI(4,162,'desde abajo'));
d('llama',164,'Boquilla a 90 grados y a 6 milímetros del metal. Avanza en zigzag corto.',
 R(20,104,300,18,'ac')+P('M88 20H112V70L106 84H94L88 70Z','co')+P('M96 84L104 84L100 103Z','lla')+Z(134,84,134,104,'6 mm',8)+P('M72 104H100V100','l')+T(64,92,'90°','b')+P('M186 92l10 -12l10 12l10 -12l10 12l10 -12l10 12','fo')+G(250,92,45,P('M4 0L-8 -6L-8 6Z','po'))+T(218,66,'Zigzag corto','b')+T(170,148,'Máximo 25 mm de distancia','ch'));
d('herr-dir',190,'Rotomartillo en cualquier dirección, demoledor hacia el muro, rompe concreto hacia abajo.',
 [['Rotomartillo','cualquier lado'],['Demoledor','hacia el muro'],['Rompe concreto','hacia abajo']].map(([a,b],i)=>G(4+i*112,0,0,(i===1?R(84,10,18,120):i===2?R(4,112,98,18):R(84,10,18,120)+R(4,112,80,18))+(i===2?R(40,20,26,46,'nj',4)+R(49,66,8,44,'ac')+R(28,24,50,7,'ac'):G(i?6:30,i?60:52,0,R(0,-12,i?40:22,24,'nj',4)+R(i?40:22,-4,34,8,'ac')))+(i===0?F(44,70,44,108)+F(40,36,40,8):'')+(i===1?F(20,94,76,94):'')+(i===2?F(88,40,88,102):'')+T(i===2?50:53,156,a,'b')+T(i===2?50:53,173,b,'ch'))).join(''));

// ——— Cuerdas
const pol=(x,y)=>C(x,y,12,'pol')+C(x,y,3.5,'ac'),anc=(x,y)=>R(x-10,y-20,22,40,'k',6);
d('z31',190,'Tracción en Z. La cuerda va de la carga a una polea fija en el anclaje, vuelve a una polea unida con prusik a la misma cuerda y sale hacia quien tira.',
 R(4,128,40,36,'ac')+anc(318,70)+anc(318,140)+P('M44 142L268 104','cv1')+P('M268 80L132 62','cv1')+P('M128 40L246 12','cv1')+F(222,18,256,9)+pol(266,92)+pol(128,51)+L(278,90,308,74,'cin2')+L(124,62,98,132,'cv3')+C(98,133,5,'pr')+L(222,112,308,138,'cv3')+C(222,112,5,'pr')+T(24,182,'Carga')+TI(106,156,'Prusik')+TI(60,48,'Polea')+T(236,140,'Prusik de')+T(236,156,'bloqueo')+TI(258,20,'Tirar','b')+T(296,118,'')+T(304,36,'Anclajes'));
d('c41',220,'A caballo. Un cordín aparte tira de la cuerda tensa con prusik. Dos poleas, una sobre otra, dan cuatro a uno.',
 R(4,166,40,36,'ac')+anc(320,44)+anc(320,138)+P('M44 182L282 142','cv1')+C(290,140,9,'ocho')+P('M282 146L236 172','cv1')+F(250,164,228,176,'z')+L(299,139,310,138,'cin2')+C(108,171,5,'pr')+L(108,171,142,104,'cv3')+P('M152 86L292 64','cv2')+P('M140 84L186 48','cv2')+P('M192 24L292 58','cv2')+P('M182 26L252 6','cv2')+F(238,10,264,3)+pol(146,94)+pol(188,36)+L(292,62,310,48,'cin2')+TI(118,190,'Prusik en la cuerda tensa','ch')+TD(128,92,'Polea')+TD(170,34,'Polea')+TI(268,15,'Tirar','b')+T(24,218,'Carga')+TD(304,112,'Ocho de rescate','ch'));
d('pluma',216,'Escala usada como pluma. Ángulo de trabajo entre 45 y 70 grados. Vientos a sus propios anclajes y base fija con estacas.',
 S(190)+G(206,190,-60,R(0,-6,186,4,'ac')+R(0,4,186,4,'ac')+[...Array(11)].map((_,i)=>R(8+i*17,-4,3,10,'ac')).join(''))+L(298,30,40,190,'cv3')+L(298,30,92,190,'cv2')+L(298,30,300,112,'cu2')+R(286,112,30,24,'ac')+[40,92,206].map(x=>L(x-5,180,x+4,206,'est')).join('')+P('M246 190A40 40 0 0 0 226 155','z')+TI(246,178,'45° a 70°','az')+T(54,172,'')+T(66,34,'Vientos','b')+T(66,51,'cada uno a','ch')+T(66,66,'su anclaje','ch')+T(280,152,'Carga','ch'));
d('cintas5',150,'Largo de las cintas según color: verde 1,5 metros, amarillo 3,5, azul 4,5, rojo 6 y negro 7,5.',
 [['Verde','#1f8a3b',1.5],['Amarillo','#f2c200',3.5],['Azul','#1559c7',4.5],['Rojo','#d01f2e',6],['Negro','#1a1a1a',7.5]].map(([t,c,m],i)=>TD(74,20+i*28,t,'b')+`<rect x="84" y="${6+i*28}" width="${m*26}" height="18" rx="3" fill="${c}" class="bo"/>`+TI(90+m*26,20+i*28,String(m).replace('.',',')+' m')).join(''));
const cami=`<rect x="10" y="20" width="320" height="100" rx="44" class="cam"/><path d="M84 52H178M84 88H178M178 58L290 54M178 82L290 88" class="cue"/><path d="M78 46H180V94H78Z" class="tor"/><path d="M180 48L296 48L296 64L180 68ZM180 72L296 78L296 94L180 92Z" class="tor"/><circle cx="52" cy="70" r="19" class="vc"/>`;
d('camilla1',156,'Camilla vista desde arriba con los dos arneses. El de pecho evita que suba. El de cintura evita que baje.',
 cami+P('M96 20L96 46Q112 70 96 94L96 120M96 52L146 92M96 88L146 48','cv2')+P('M200 20L178 62L214 70L178 78L200 120','cv3')+F(66,8,36,8,'z')+T(128,12,'Pecho: no sube','ch')+T(236,12,'Cintura: no baja','ch')+T(24,148,'Cabeza','ch').replace('"middle"','"start"')+T(300,148,'Pies','ch'));
d('camilla2',150,'Amarre en zigzag de lado a lado sobre la víctima, desde el pecho hasta los pies.',
 cami+P('M84 22L124 118L164 22L204 118L244 22L284 116M84 118L124 22L164 118L204 22L244 118L284 24','cv1')+T(170,144,'Cruces cada 30 cm para izar en vertical','ch'));
d('relevo',176,'Camilla con cuatro rescatistas. Los que quedan libres pasan adelante. Un vigía mira la estructura.',
 R(104,64,112,38,'cam',16)+V(198,83,180)+U(122,50,0)+U(198,50,0)+U(122,116,0)+U(198,116,0)+U(268,50,180)+U(268,116,180)+P('M116 30Q190 2 256 32','fo')+G(260,34,35,P('M4 0L-9 -7L-9 7Z','po'))+T(180,10,'')+F(286,83,326,83)+T(302,72,'Avanza','ch')+T(60,40,'Libres','b')+T(60,56,'pasan adelante','ch')+T(190,146,'Cabeza hacia donde se avanza','b')+U(30,140,-60)+T(30,170,'Vigía','ch')+F(40,126,52,104,'z'));
const esl=(x,g,t)=>{const a=g*Math.PI/180,l=78,dx=Math.min(50,l*Math.cos(a)),dy=dx?dx*Math.tan(a):l;const Y=g===90?20:104-dy;return G(x,0,0,g===90?L(-20,24,-20,104,'cu2')+L(20,24,20,104,'cu2')+C(-20,22,4,'ac')+C(20,22,4,'ac'):L(0,Y,-dx,104,'cu2')+L(0,Y,dx,104,'cu2')+C(0,Y-2,5,'ac'))+R(x-(g===90?28:38)-2,104,(g===90?28:38)*2+4,24)+T(x,146,g+'°','b')+T(x,163,t,g<45?'ro':'vd')};
d('eslinga-ang',170,'A 90 grados la eslinga de dos ramales carga 200 por ciento, a 60 grados 170, a 45 grados 141 y a 30 grados 100.',
 esl(40,90,'200%')+G(0,0,0,[[126,60,'170%'],[212,45,'141%'],[298,30,'100%']].map(([x,g,t])=>{const dx=34,dy=dx*Math.tan(g*Math.PI/180);return L(x,104-dy,x-dx,104,'cu2')+L(x,104-dy,x+dx,104,'cu2')+C(x,102-dy,5,'ac')+R(x-38,104,76,24)+T(x,146,g+'°','b')+T(x,163,t,g<45?'ro':'vd')}).join('')));
// ——— Víctima
d('suero-antes',168,'Primero el equipo médico pone suero. Recién después se levanta la carga.',
 S(122)+V(64,108)+P('M84 84L150 76L156 100L92 104Z')+P('M40 20V122M28 22H52','ac2')+R(44,26,16,26,'ag',4)+P('M52 52Q56 90 78 108','cv2')+N(18,20,1)+T(84,160,'Médico y suero','b')+F(164,70,196,70)+V(232,108)+P('M252 56L318 48L324 72L260 76Z')+F(288,104,288,80)+N(212,20,2)+T(266,160,'Después, levantar','b'));
d('abc',236,'Orden de la evaluación: X hemorragia, A vía aérea, B ventilación, C circulación, D estado neurológico, E exponer y abrigar.',
 [['X','Hemorragia que mata'],['A','Vía aérea y cuello'],['B','Ventilación'],['C','Circulación'],['D','Estado neurológico'],['E','Exponer y abrigar']].map(([l,t],i)=>R(150,4+i*38,32,32,i?'nj':'rj',5)+T(166,27+i*38,l,i?'b bl':'b wh')+TI(190,26+i*38,t)).join('')+C(66,32,18,'vc')+P('M40 58H92L100 128H86L82 84V224H68V140H64V224H50V84L46 128H32Z','tor')+N(66,20,'D')+N(66,46,'A')+N(66,86,'B')+N(38,118,'C')+N(58,186,'X'));
d('start',180,'Tarjetas de triage. Rojo: crítico. Amarillo: severa sin riesgo inmediato. Verde: camina. Negro: sin respiración ni circulación después de abrir la vía aérea.',
 [['#d01f2e','#fff','ROJO','Crítico'],['#f2c200','#111','AMARILLO','Severa, sin riesgo inmediato'],['#1f8a3b','#fff','VERDE','Leve, camina'],['#1a1a1a','#fff','NEGRO','Sin ABC tras abrir vía aérea']].map(([c,k,t,u],i)=>`<rect x="8" y="${4+i*44}" width="112" height="36" rx="5" fill="${c}" class="bo"/><text x="64" y="${28+i*44}" class="t b" style="fill:${k}" text-anchor="middle">${t}</text>`+TI(130,28+i*44,u)).join(''));
d('bloque',150,'Víctima con collar cervical sobre la tabla, movida por tres rescatistas al mismo tiempo, con el cuerpo alineado.',
 R(40,58,260,44,'m',6)+G(70,80,0,P('M28 0L110 0M110 -7L200 -7M110 7L200 7M40 -14H100M40 14H100','vi')+R(13,-10,12,20,'nj',3)+C(0,0,14,'vc'))+U(70,34,90)+U(150,34,90)+U(230,34,90)+L(36,80,310,80,'guo')+T(170,126,'Cabeza, cuello y cuerpo en línea','b')+T(170,143,'todos a la vez','ch'));
// ——— Cierre
d('inverso',190,'Se retira en el orden contrario al armado. Lo último que se puso sale primero.',
 [0,1].map(i=>G(i*170,0,0,S(140,4,160)+R(20,14,126,12,'m')+R(77,26,12,92,'m')+R(20,128,126,12,'m')+R(60,118,46,10,'cu')+(i?N(32,44,4)+N(112,76,3)+N(30,112,2)+N(122,112,1):N(32,44,1)+N(112,76,2)+N(30,112,3)+N(122,112,4))+T(83,176,i?'Desarmar':'Armar','b'))).join('')+F(160,76,180,76));
d('maderas',176,'Tamaño nominal de los maderos: 2 por 4, 5 por 10 centímetros; 2 por 6, 5 por 15; 4 por 4, 10 por 10; 6 por 6, 15 por 15.',
 [['2×4',5,10,40],['2×6',5,15,112],['4×4',10,10,196],['6×6',15,15,286]].map(([t,a,b,x])=>{const e=6,w=a*e,h=b*e;return R(x-w/2,120-h,w,h,'m')+C(x,120-h/2,Math.min(w,h)*.3,'vet')+C(x,120-h/2,Math.min(w,h)*.14,'vet')+T(x,144,t,'b')+T(x,162,`${a} × ${b}`,'ch')}).join(''));
return D})();
const dibujo=id=>{if(id.startsWith('mk-')){const k=MK.find(k=>k.id===id.slice(3)),v=k.vb;return`<div class="dmk" style="aspect-ratio:${v[2]}/${v[3]}">${lienzoMk(k,{...k.ini(),...(k.ej||{}),...(k.id==='fema'?{sis:'B'}:{})},1)}</div>`}const d=DIB[id];return`<svg class="dib" viewBox="0 0 340 ${d.h}" role="img" aria-label="${esc(d.alt)}">${d.s}</svg>`};
