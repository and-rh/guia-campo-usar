// Aviso de derechos. Para cambiar a nombre de quién va, edita solo TITULAR y vuelve a generar la página.
// De aquí salen la página "Derechos y fuentes", la línea al pie de la guía y el archivo LICENSE.md.
const TITULAR='Andre Hernan Vargas Peña (@andrh10)',ANIO='2026';
const DERECHOS=[
['Lo que es propio','© '+ANIO+' '+TITULAR+'. Todos los derechos reservados sobre lo creado para esta guía, en la medida en que la ley lo protege:',[
 'La redacción propia de las fichas y los pasos, su selección y su orden.',
 'Los modelos 3D, los dibujos propios y los simuladores de marcaje.',
 'El código de la guía y de sus calculadoras.',
 'El diseño de las pantallas.']],
['Lo que puedes hacer','Sin pedir permiso puedes:',[
 'Abrir la guía, guardarla en tu teléfono y consultarla.',
 'Compartir el enlace oficial.']],
['Lo que necesita permiso escrito','Salvo lo que la ley o las condiciones de GitHub ya permiten, necesitas autorización escrita del titular para:',[
 'Copiar, modificar o volver a publicar la guía, entera o en parte.',
 'Usar sus textos, dibujos o código en otra página, aplicación o curso.',
 'Venderla o cobrar por usarla.',
 'Presentarla como propia o quitar este aviso.']],
['Lo que no es propio','Este aviso no reclama derechos sobre el material de otros. Cada fuente sigue siendo de sus autores y conserva sus propias condiciones:',[
 'Manual del curso Búsqueda y Rescate Urbano (BRU), de la Academia Nacional de Bomberos de Chile.',
 'Manual del curso Rescate Urbano Pesado en Estructuras Colapsadas (RUPEC), © 2022 Academia Nacional de Bomberos de Chile.',
 'US&R Shoring Operations Guide (GOA 2022), del Cuerpo de Ingenieros del Ejército de EE.UU. y FEMA. Las láminas en inglés vienen de este documento.',
 'Los datos, tablas, medidas, procedimientos y sistemas de marcaje, incluidos los de INSARAG y FEMA.']],
['Programas y letras de terceros','Conservan su propia licencia, que este aviso no cambia:',[
 'three.js, © 2010-2023 three.js authors, licencia MIT.',
 'Tipografía Barlow, © 2017 The Barlow Project Authors, licencia SIL Open Font License 1.1.',
 'Los textos completos están en la carpeta fuente/vendor del repositorio.']],
['Sin respaldo oficial','Esta guía no es una publicación oficial de las instituciones citadas ni cuenta con su respaldo.',[]]];
const PIE_DER='© '+ANIO+' '+TITULAR+'. Todos los derechos reservados sobre el contenido propio. <a href="#derechos">Derechos y fuentes</a>';
const derechosHtml=()=>'<h1>Derechos y fuentes</h1>'+DERECHOS.map(([t,p,l])=>'<h2>'+t+'</h2><p>'+p+'</p>'+(l.length?'<ul>'+l.map(x=>'<li>'+x+'</li>').join('')+'</ul>':'')).join('');
const derechosMd=()=>'# Derechos de la guía\n\nEste repositorio **no** tiene licencia abierta.\n\n'+DERECHOS.map(([t,p,l])=>'## '+t+'\n\n'+p+'\n'+(l.length?'\n'+l.map(x=>'- '+x).join('\n')+'\n':'')).join('\n')+'\n<!-- Se genera desde fuente/derechos.js. No lo edites a mano. -->\n';
