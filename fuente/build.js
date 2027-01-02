const fs=require('fs'),R=f=>fs.readFileSync(__dirname+'/'+f,'utf8'),b64=f=>fs.readFileSync(f).toString('base64');
const MODS=[],FICHAS=[];let m,f;
for(const a of fs.readdirSync(__dirname+'/cont').sort())for(const[i,l0]of R('cont/'+a).split('\n').entries()){const l=l0.trim();if(!l)continue;let q;
  if(q=l.match(/^# (.+)/)){const[id,t,d]=q[1].split('|');m={id,t,d};MODS.push(m)}
  else if(q=l.match(/^## (.+)/)){const[id,t,g]=q[1].split('|');if(FICHAS.some(x=>x.id===id))throw a+': id repetido '+id;f={m:m.id,id,t,g,r:'',b:[]};FICHAS.push(f)}
  else if(l.startsWith('> '))f.r=l.slice(2);
  else if(q=l.match(/^(-|\d+\.|!|~|=|\*|@|\+|%) (.+)/))f.b.push([/\d/.test(q[1])?'1':q[1],q[2]]);else f.b.push(['p',l])}
// toda viñeta, paso, aviso o tabla debe llevar cita propia o heredarla del título de sección o del resumen
let sin=0;for(const x of FICHAS){let h=/\[[BRG]/.test(x.r);for(const[k,t]of x.b){if(k==='+')h=/\[[BRG]/.test(t)||/\[[BRG]/.test(x.r);else if(k!=='@'&&!h&&!/\[[BRG]/.test(t)){sin++;console.log('SIN CITA',x.id,t.slice(0,60))}}}
const src=R('shores.js'),us=new Set([...src.matchAll(/'(g\d+)'/g)].map(x=>x[1]));for(const x of FICHAS)for(const[k,t]of x.b)if(k==='*')us.add(t.split('|')[0].trim());
const LAM={};for(const k of us){const p=`${__dirname}/lam/${k}.jpg`;if(fs.existsSync(p))LAM[k]='data:image/jpeg;base64,'+b64(p);else console.log('FALTA lámina',k)}
const MINI=Object.fromEntries(fs.readdirSync(__dirname+'/mini').map(a=>[a.replace('.jpg',''),'data:image/jpeg;base64,'+b64(__dirname+'/mini/'+a)]));
const fo=[['Barlow','barlow',400],['Barlow','barlow',600],['Barlow Condensed','barlow-condensed',600],['Barlow Condensed','barlow-condensed',700]].map(([n,p,w])=>`@font-face{font-family:'${n}';font-weight:${w};font-display:swap;src:url(data:font/woff2;base64,${b64(`${__dirname}/vendor/${p}-latin-${w}-normal.woff2`)})}`).join('\n');
const ids=new Set(FICHAS.map(x=>x.id));for(const q of(R('app.js')+src).matchAll(/#f-([a-z-]+)"/g))if(!ids.has(q[1]))console.log('ENLACE ROTO',q[1]);
const js=(s)=>JSON.stringify(s).replace(/</g,'\\u003c'),cod=[R('geo.js'),R('shores.js'),R('uniones.js'),`const MODS=${js(MODS)};\nconst FICHAS=[\n${FICHAS.map(js).join(',\n')}\n];\nconst LAM=${js(LAM)};\nconst MINI=${js(MINI)};`,R('motor.js'),R('marcas.js'),R('peso.js'),R('dib.js'),R('nudos-datos.js'),R('nudos3d.js'),R('derechos.js'),R('app.js')].join('\n');
const rep={FUENTES:fo,CSS:R('app.css').replace(/(font-size:|font:(?:\d+ )?)([\d.]+)px/g,'$1calc($2px*var(--z,1))').replace(/font-size:clamp\(([^)]+)\)/g,'font-size:calc(clamp($1)*var(--z,1))'),THREE:R('vendor/three.min.js'),CODIGO:cod};
let h=R('plantilla.html');for(const k in rep)h=h.replace(`/*${k}*/`,()=>rep[k]);fs.writeFileSync(__dirname+'/index.html',h);
console.log(MODS.length,'módulos',FICHAS.length,'fichas',FICHAS.reduce((a,x)=>a+x.b.length,0),'líneas; sin cita',sin,';',(h.length/1e6).toFixed(2),'MB');

// versión web: se instala en el teléfono y abre sin señal
if(process.argv[2]==='web')fs.writeFileSync(__dirname+'/../LICENSE.md',new Function(R('derechos.js')+';return derechosMd()')());
if(process.argv[2]==='web')for(const W of[__dirname+'/..',__dirname+'/../docs']){const v=require('crypto').createHash('sha256').update(h).digest('hex').slice(0,10);fs.mkdirSync(W,{recursive:true});
  const w=h.replace(/<meta name="claude:search"[^>]*>\n?/,'').replace('<style>','<link rel="manifest" href="manifest.webmanifest"><link rel="icon" href="icono-192.png"><link rel="apple-touch-icon" href="icono-180.png"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-title" content="Guía USAR"><meta name="description" content="Guía de campo interactiva de búsqueda y rescate urbano.">\n<script>window.WEB=1</script>\n<style>').replace('<script>/*','<script>/*').replace('</body>',"<script>if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{})</script></body>");
  fs.writeFileSync(W+'/index.html',w);fs.writeFileSync(W+'/sw.js',R('web/sw.js').replace('VERSION',v));for(const a of fs.readdirSync(__dirname+'/web'))if(a!=='sw.js')fs.copyFileSync(__dirname+'/web/'+a,W+'/'+a);fs.writeFileSync(W+'/.nojekyll','');console.log('web',v)}
