(function(){
'use strict';
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};

var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.15});
$$('.reveal').forEach(function(el){io.observe(el)});
$$('[data-n]').forEach(function(el){var to=+el.dataset.n,t0=null;(function st(t){if(!t0)t0=t;var p=Math.min((t-t0)/1200,1);el.textContent=Math.round(to*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(st)})(performance.now())});
var DT=[['hero','Inicio'],['preguntas','Preguntas de Claro'],['idea','La idea'],['premio','El premio'],['digital','Arquitectura digital'],['plan','Plan de 4 meses'],['schedule','Cronograma'],['live','Batallas en vivo'],['claro','Claro'],['numbers','Números'],['measure','Medición'],['close','Presupuesto']];
$('#dots').innerHTML=DT.map(function(d){return '<a href="#'+d[0]+'" data-t="'+d[0]+'"><span>'+d[1]+'</span><i></i></a>'}).join('');
var dts=$$('#dots a'),dsec=DT.map(function(d){return document.getElementById(d[0])});
var links=$$('#top nav a'),secs=links.map(function(a){return $(a.getAttribute('href'))});
function spy(){$('#top').classList.toggle('solid',scrollY>60);var cur=-1;secs.forEach(function(s,i){if(s&&s.getBoundingClientRect().top<=120)cur=i});links.forEach(function(a,i){a.classList.toggle('on',i===cur)});var dc=0;dsec.forEach(function(s,i){if(s&&s.getBoundingClientRect().top<=window.innerHeight*0.4)dc=i});dts.forEach(function(a,i){a.classList.toggle('on',i===dc)})}
addEventListener('scroll',spy,{passive:true});spy();

/* embudo */
var FN=['Postulaciones por la convocatoria digital: videos, canciones, historia y creatividad.','Ronda audiovisual en salas de ensayo: presentaciones grabadas, retos musicales y entrevistas.','La competencia principal: episodios de reality, batallas en vivo, transmisión y REACT.','Las 5 bandas finalistas tocan en el concierto final.','El concierto final cierra la temporada: 70% puntaje de producción y jurado, 30% voto digital.'];
function fn(i){$$('#fun .r').forEach(function(r,k){r.style.opacity=k===i?1:.55});$('#fnote').textContent=FN[i]}
$$('#fun .r').forEach(function(r){r.onclick=r.onmouseenter=function(){fn(+r.dataset.i)}});fn(0);

/* hub */
var HN=[
{id:'yt',n:'YouTube',s:'Canal principal',x:50,y:48,main:1,t:'YouTube — canal principal',d:'Episodios completos de reality, las batallas en vivo, los programas REACT y los mejores momentos. Construye un archivo que sigue sumando vistas después de cada transmisión.'},
{id:'ig',n:'Instagram',s:'Reels · Stories',x:14,y:12,t:'Instagram',d:'Reels semanales, stories diarias, publicaciones de las bandas, encuestas y recordatorios. Cada publicación lleva al canal principal.'},
{id:'tt',n:'TikTok',s:'Descubrimiento',x:86,y:12,t:'TikTok',d:'Descubrimiento de bandas, mejores momentos y retos que circulan solos.'},
{id:'sh',n:'Shorts',s:'YouTube',x:90,y:56,t:'YouTube Shorts',d:'Cortes de batallas y momentos del reality que llevan a los episodios completos.'},
{id:'cl',n:'Canales de Claro',s:'Amplificación',x:12,y:84,t:'Canales de Claro',d:'Reposteos, clips y anuncios de episodios en las plataformas propias de Claro, en ventanas coordinadas.'},
{id:'tv',n:'Claro TV',s:'Posible ventana',x:50,y:92,dash:1,t:'Claro TV — posible ventana',d:'Una posible ventana adicional para Claro. Requiere aprobación expresa de Claro.'}
];
(function(){
  var h=$('#hub'),c=HN[0],ln='';
  HN.slice(1).forEach(function(n){ln+='<line x1="'+c.x+'" y1="'+c.y+'" x2="'+n.x+'" y2="'+n.y+'" stroke="#555" stroke-width="'+(n.dash?.35:.5)+'" '+(n.dash?'stroke-dasharray="2 2"':'')+'/>'});
  h.innerHTML='<svg viewBox="0 0 100 100" preserveAspectRatio="none">'+ln+'</svg>';
  HN.forEach(function(n){var b=document.createElement('button');b.className='node'+(n.main?' main':'')+(n.dash?' dash':'');b.style.left=n.x+'%';b.style.top=n.y+'%';b.dataset.id=n.id;b.innerHTML=n.n+'<small>'+n.s+'</small>';b.onclick=b.onmouseenter=function(){sh(n.id)};h.appendChild(b)});
})();
function sh(id){var n=HN.filter(function(x){return x.id===id})[0];$$('#hub .node').forEach(function(b){b.classList.toggle('on',b.dataset.id===id)});$('#hubd').innerHTML='<h3>'+n.t+'</h3><p>'+n.d+'</p>'}
sh('yt');

/* etapas */
var ST=[
{n:'Descubrimiento',w:'Semanas 1–5',what:'Convocatoria digital para bandas: un video con canción original, una presentación corta y una respuesta creativa.',where:['Canal de YouTube','Instagram y TikTok','Universidades y canales de Claro'],freq:['Reels y TikToks semanales','Stories 4 días por semana','Recordatorios de la convocatoria y QR']},
{n:'Selección',w:'Semanas 6–8',what:'Evaluación de bandas y salas de ensayo. Empiezan las grabaciones del reality y los perfiles.',where:['YouTube: primeros episodios','Clips en Instagram y TikTok','Shorts'],freq:['Reality editado: 1 episodio por semana','Reels y TikToks semanales','Publicaciones de perfil de banda']},
{n:'Competencia',w:'Semanas 9–14',what:'Tres jornadas de batallas en vivo con jurado, voto del público y un programa REACT después de cada jornada.',where:['YouTube en vivo y REACT','Mejores momentos en Instagram y TikTok','Canales de Claro'],freq:['1 REACT por jornada','Reels y TikToks de 3 a 5 por semana','Stories hasta 6 días']},
{n:'Desenlace',w:'Semanas 15–16',what:'Final, ganadora y cierre. Resultados, validación final de parrilla e informe a Claro.',where:['YouTube: final y resumen','Todas las plataformas: contenido de la ganadora','Informe final a Claro'],freq:['Episodio final y resumen','Paquetes de ganadora y finalistas','Informe de cierre']}
];
function stg(i){$('#stg').innerHTML=ST.map(function(s,k){return '<button class="'+(k===i?'on':'')+'" data-i="'+k+'"><i>'+(k+1)+'</i><b>'+s.n+'</b><span>'+s.w+'</span></button>'}).join('');
  var s=ST[i];$('#stgp').innerHTML='<div><h4>Qué se produce</h4><p>'+s.what+'</p></div><div><h4>Dónde se publica</h4><ul>'+s.where.map(function(x){return '<li>'+x+'</li>'}).join('')+'</ul></div><div><h4>Cada cuánto</h4><ul>'+s.freq.map(function(x){return '<li>'+x+'</li>'}).join('')+'</ul></div>';
  $$('#stg button').forEach(function(b){b.onclick=function(){stg(+b.dataset.i)}})}
stg(0);

/* frecuencia */
var FQ=[{k:'Instagram Reels',u:'por semana',a:[[3,3],[4,5]]},{k:'TikTok',u:'por semana',a:[[3,3],[3,5]]},{k:'Stories',u:'días por semana',a:[[4,4],[4,6]]},{k:'YouTube Shorts',u:'por semana',a:[[2,3],[2,3]]}];
function rg(r){return r[0]===r[1]?r[0]:r[0]+'–'+r[1]}
(function(){
  $('#freq').innerHTML=FQ.map(function(f,i){return '<div class="hb"><div class="l">'+f.k+'<small>'+f.u+'</small></div><div class="tr"><div class="f" data-a="'+i+'" style="background:#121212"></div><div class="f" data-b="'+i+'" style="background:#E2231A"></div></div><div class="v" data-v="'+i+'"></div></div>'}).join('');
  function draw(p){FQ.forEach(function(f,i){var r=f.a[p],u=100/6;var a=$('[data-a="'+i+'"]'),b=$('[data-b="'+i+'"]');a.style.left=0;a.style.width=r[0]*u+'%';b.style.left=r[0]*u+'%';b.style.width=(r[1]-r[0])*u+'%';$('[data-v="'+i+'"]').textContent=rg(r)});$$('#seg button').forEach(function(x){x.classList.toggle('on',+x.dataset.p===p)})}
  $$('#seg button').forEach(function(b){b.onclick=function(){draw(+b.dataset.p)}});
  setTimeout(function(){draw(0)},300);
})();

/* gantt */
var GR=[
{n:'Formato, propuesta y aprobación',s:1,e:2,c:'#6b6b70',w:'Contrapunto BTL + Claro',m:'Formato y propuesta aprobados'},
{n:'Presupuesto, contratos y derechos',s:1,e:4,c:'#6b6b70',w:'Contrapunto BTL + legal',m:'Bases y contratos listos'},
{n:'Identidad, landing y plan de comunicación',s:2,e:4,c:'#6b6b70',w:'Creatividad + digital',m:'Kit de lanzamiento aprobado'},
{n:'Convocatoria y reclutamiento de bandas',s:3,e:7,c:'#F2A19B',w:'Digital + producción',m:'Convocatoria cerrada'},
{n:'Evaluación y selección',s:6,e:8,c:'#F2A19B',w:'Dirección artística + jurado',m:'Lista oficial de participantes'},
{n:'Grabaciones del reality y perfiles',s:8,e:13,c:'#E2231A',w:'Producción audiovisual',m:'Episodios listos para publicar'},
{n:'Preparación técnica de batallas',s:9,e:11,c:'#E2231A',w:'Producción + transmisión',m:'Ensayo técnico aprobado'},
{n:'Batallas, votación y REACT',s:12,e:14,c:'#E2231A',w:'Producción + conducción',m:'Final y ganadora definidas'},
{n:'Transmisión y publicación en YouTube',s:1,e:16,c:'#E2231A',w:'Digital + producción',m:'Las 16 semanas, todo transmisible'},
{n:'Edición, clips y distribución',s:7,e:16,c:'#cfcac4',w:'Edición + redes sociales',m:'Entregables de la temporada publicados'},
{n:'Analítica e informe final',s:14,e:16,c:'#cfcac4',w:'Producción ejecutiva',m:'Informe final a Claro'}
];
var GM=[{h:'H1',w:2,n:'Aprobación ejecutiva',c:'Formato, inversión, canal y derechos acordados.'},{h:'H2',w:4,n:'Compuerta financiera',c:'Contratos y financiamiento mínimo avanzados.'},{h:'H3',w:7,n:'Convocatoria cerrada',c:'Suficientes postulaciones para evaluar.'},{h:'H4',w:8,n:'Selección oficial',c:'Bandas elegidas y autorizaciones firmadas.'},{h:'H5',w:11,n:'Prueba técnica',c:'Audio, cámaras, conexión y transmisión probados.'},{h:'H6',w:14,n:'Final',c:'Competencia realizada y voto auditado.'},{h:'H7',w:16,n:'Cierre',c:'Entregables, métricas e informe final.'}];
(function(){
  var SG=[['Descubrimiento',1,5,'#3a3a3d'],['Selección',6,8,'#8A8683'],['Competencia',9,14,'#E2231A'],['Desenlace',15,16,'#F4B63F']];
  var h='<div class="gstg"><div></div>'+SG.map(function(s){return '<div style="grid-column:'+(s[1]+1)+'/'+(s[2]+2)+';background:'+s[3]+(s[0]==='Desenlace'?';color:#121212':'')+'">'+s[0]+'</div>'}).join('')+'</div>';
  h+='<div class="gh"><div></div>'+Array.apply(null,Array(16)).map(function(_,i){return '<div>'+(i+1)+'</div>'}).join('')+'</div>';
  GR.forEach(function(r,i){h+='<div class="gr" data-r="'+i+'"><div class="lab">'+r.n+'</div><div class="cells"><div class="b" style="left:'+((r.s-1)/16*100)+'%;width:'+((r.e-r.s+1)/16*100)+'%;background:'+r.c+'"></div></div></div>'});
  h+='<div class="ms"><div class="lab">Compuertas</div><div class="cells">'+GM.map(function(m,i){var x=(m.w-.5)/16*100;return '<i data-m="'+i+'" style="left:'+x+'%"></i><span style="left:'+x+'%">'+m.h+'</span>'}).join('')+'</div></div>';
  $('#gantt').innerHTML=h;
  function clr(){$$('#gantt .gr').forEach(function(x){x.classList.remove('on')});$$('#gantt i').forEach(function(x){x.classList.remove('on')})}
  function sg(i){clr();$$('#gantt .gr')[i].classList.add('on');var r=GR[i];$('#gd').innerHTML='<div><span class="k">Actividad</span><b>'+r.n+'</b></div><div><span class="k">Responsable</span><b>'+r.w+'</b></div><div><span class="k">Semanas</span><b>'+r.s+'–'+r.e+'</b></div><div><span class="k">Hito</span><b>'+r.m+'</b></div>'}
  function sm(i){clr();$$('#gantt i')[i].classList.add('on');var m=GM[i];$('#gd').innerHTML='<div><span class="k">Compuerta '+m.h+'</span><b>'+m.n+'</b></div><div><span class="k">Semana</span><b>'+m.w+'</b></div><div><span class="k">Para avanzar</span><b>'+m.c+'</b></div>'}
  $$('#gantt .gr').forEach(function(x){x.onclick=function(){sg(+x.dataset.r)}});
  $$('#gantt i').forEach(function(x){x.onclick=function(){sm(+x.dataset.m)}});
  sg(5);
})();

/* jornada en vivo */
var LV=[
{n:'Pre-show',a:'Pre-show digital: presentación de las bandas, conversación con la conductora o conductor y los invitados, y las formas de participar.',b:'En vivo por YouTube. Stories y recordatorios en Instagram y TikTok traen a la gente.'},
{n:'Apertura',a:'Presentación del jurado, reglas del día e inicio de las presentaciones.',b:'La transmisión abre la jornada para todo el público, en la sala y en casa.'},
{n:'Batallas',a:'Las bandas tocan, el jurado evalúa y el público interactúa.',b:'Durante el día se cortan clips y se publican como shorts, reels y TikToks.'},
{n:'REACT',a:'Un conductor y uno o dos invitados rotativos comentan, entrevistan y reaccionan, sin interrumpir las canciones.',b:'Un programa REACT completo por jornada, más clips derivados.'},
{n:'Votación y resultados',a:'Cierra la votación, se consolidan los puntajes y se anuncian las bandas que avanzan.',b:'Los resultados se muestran en vivo y se repiten en todas las plataformas.'},
{n:'Post-show',a:'Reacciones finales, adelanto de la próxima jornada e información de entradas.',b:'Publicaciones de resumen y aviso de la siguiente jornada en vivo.'}
];
(function(){
  $('#steps').innerHTML=LV.map(function(s,i){return '<div class="stp" data-i="'+i+'"><div class="c">'+(i+1)+'</div><b>'+s.n+'</b></div>'}).join('');
  function sl(i){$$('.stp').forEach(function(x,k){x.classList.toggle('on',k===i)});$('#sA').innerHTML='<h4>En la sala</h4>'+LV[i].a;$('#sB').innerHTML='<h4 style="color:#FF5A50">En pantalla</h4>'+LV[i].b}
  $$('.stp').forEach(function(x){x.onclick=x.onmouseenter=function(){sl(+x.dataset.i)}});sl(0);
})();

/* Claro */
var IC={
brand:'<path d="M4 20V8l8-4 8 4v12M9 20v-6h6v6"/>',
conn:'<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
amp:'<path d="M4 10v4l8 4V6zM16 9a4 4 0 010 6M19 7a7 7 0 010 10"/>',
part:'<circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M3 20c0-4 3-6 6-6s6 2 6 6M15 14c3 0 6 1.5 6 5"/>',
cont:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M10 9l5 3-5 3z"/>'};
var PL=[['brand','Marca','"Claro Garage Sessions" en pantalla, escenario, jurado y premios.'],['conn','Experiencia Claro','Un premio de Claro para la banda ganadora y entradas y meet & greet exclusivos para clientes Claro.'],['amp','Amplificación','El contenido también vive en los canales de Claro, en ventanas coordinadas.'],['part','Participación','Activación con QR y encuesta corta: datos reales de lo que espera la audiencia de Claro.'],['cont','Contenido','Derecho a usar las piezas en campañas de Claro. Claro TV como ventana extra, solo si lo aprueba.']];
$('#five').innerHTML=PL.map(function(p){return '<div class="pil"><svg viewBox="0 0 24 24">'+IC[p[0]]+'</svg><h3>'+p[1]+'</h3><p>'+p[2]+'</p></div>'}).join('');

/* números */
var DV=[['Episodios de 30 minutos',16,'Formato: 30 minutos por programa. Uno por semana, se transmite todo durante las 16 semanas.'],['Jornadas de batallas en vivo',3,'Eliminatorias y un concierto final con las 5 bandas.'],['Programas REACT',3,'1 por jornada.'],['Reels de Instagram',36,'Reels semanales, unos 3 por semana.'],['Publicaciones en TikTok',36,'Unas 3 por semana.'],['YouTube Shorts',24,'Unos 2 por semana.'],['Días de Stories',48,'Unos 4 días por semana.']];
$('#deliv').innerHTML=DV.map(function(d,i){return '<div class="hb d" data-i="'+i+'"><div class="l">'+d[0]+'</div><div class="tr"><div class="f" style="background:#E2231A;left:0;width:0" data-w="'+(d[1]/48*100)+'"></div></div><div class="v">'+d[1]+'</div></div>'}).join('');
$$('#deliv .hb').forEach(function(r){r.onmouseenter=r.onclick=function(){var d=DV[+r.dataset.i];$('#ev').innerHTML='<h4>Detalle</h4><b>'+d[1]+' · '+d[0]+'</b><p>'+d[2]+'</p>'}});
var io2=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){$$('#deliv .f').forEach(function(f){f.style.width=f.dataset.w+'%'});io2.disconnect()}})},{threshold:.3});io2.observe($('#deliv'));

/* medición */
var KP=[['Producción','Entregables publicados vs comprometidos'],['Distribución','Vistas y alcance por plataforma'],['Atención','Tiempo de visualización y retención'],['Comunidad','Comentarios, compartidos y participación'],['Convocatoria','Bandas y universidades que postulan'],['Votación','Votos válidos y participación'],['Activación','Escaneos de QR y encuestas completadas'],['Presencial','Inscripciones y asistencia'],['Marca','Integraciones de Claro ejecutadas']];
$('#kp').innerHTML=KP.map(function(k){return '<div style="background:#1d1d1f"><b>'+k[0]+'</b><span>'+k[1]+'</span></div>'}).join('');

/* presupuesto */
var CL=['Preproducción y dirección ejecutiva','Legal, bases, contratos y derechos','Creatividad, diseño y activos digitales','Grabaciones del reality y perfiles de bandas','Edición, post y adaptaciones','Producción de las 3 jornadas en vivo','Conducción, jurado y necesidades artísticas','Promoción pagada','Logística y operaciones','Analítica y reportes','Reserva de contingencia'];
var SC=[{amt:'S/ 285,000',tag:'Temporada completa: 8 semanas de preproducción + 16 semanas de show. Incluye el premio para la banda ganadora.',i:[44,9,16,49,20,48,38,30,17,4,10],tot:'S/ 285,000',pay:[142500,85500,57000]}];
var PY=['A la firma e inicio · 50%','Antes de las jornadas en vivo · 30%','Entrega final y cierre · 20%'];
function f(n){return 'S/ '+n.toLocaleString('en-US')}
function bud(k){var s=SC[k];$('#tg').textContent=s.tag;
  $('#costs').innerHTML=CL.map(function(l,i){return '<div class="cr"><span>'+l+'</span><div class="t"><div class="f" data-w="'+(s.i[i]/49*100)+'"></div></div><b>'+f(s.i[i]*1000)+'</b></div>'}).join('')+'<div class="cr tot"><span>Costo total sin IGV</span><span></span><b>'+s.tot+'</b></div><div class="cr"><span>IGV (18%)</span><span></span><b>S/ 51,300</b></div><div class="cr tot"><span>Total con IGV</span><span></span><b>S/ 336,300</b></div>';
  setTimeout(function(){$$('#costs .f').forEach(function(x){x.style.width=x.dataset.w+'%'})},40);
  $('#pay').innerHTML=s.pay.map(function(p,i){return '<div><b>'+f(p)+'</b>'+PY[i]+'</div>'}).join('');
}

function open(){bud(0);$('#modal').classList.add('open');document.body.style.overflow='hidden'}
function shut(){$('#modal').classList.remove('open');document.body.style.overflow=''}
$('#b2').onclick=open;$('#mx').onclick=shut;

/* PDF */
$('#pdf').onclick=async function(){
  var btn=this,old=btn.textContent;
  try{
    var dl=(typeof claude!=='undefined'&&claude.use)?await claude.use('downloads'):null;
    if(!window.jspdf){btn.textContent='No disponible aquí';setTimeout(function(){btn.textContent=old},2500);return}
    var s=SC[0],d=new window.jspdf.jsPDF({unit:'mm',format:'a4'}),y=22;
    d.setFont('helvetica','bold');d.setFontSize(22);d.text('Garage Sessions - Presupuesto',20,y);y+=8;
    d.setFont('helvetica','normal');d.setFontSize(11);d.setTextColor(90);d.text(s.tag,20,y);y+=14;
    d.setTextColor(20);d.setFontSize(12);
    CL.forEach(function(l,i){d.text(l,20,y);d.text(f(s.i[i]*1000),190,y,{align:'right'});y+=8});
    d.setDrawColor(150);d.line(20,y-4,190,y-4);y+=3;
    d.setFont('helvetica','bold');d.text('Costo total sin IGV',20,y);d.text(s.tot,190,y,{align:'right'});y+=8;
    d.setFont('helvetica','normal');d.text('IGV (18%)',20,y);d.text('S/ 51,300',190,y,{align:'right'});y+=8;
    d.setFont('helvetica','bold');d.text('Total con IGV',20,y);d.text('S/ 336,300',190,y,{align:'right'});y+=16;
    d.setFontSize(14);d.text('Calendario de pagos',20,y);y+=9;d.setFontSize(12);d.setFont('helvetica','normal');
    s.pay.forEach(function(p,i){d.text(PY[i],20,y);d.text(f(p),190,y,{align:'right'});y+=8});
    if(dl){await dl.save({filename:'Garage-Sessions-Presupuesto.pdf',data:d.output('blob')})}else{d.save('Garage-Sessions-Presupuesto.pdf')}
  }catch(e){}
};
addEventListener('keydown',function(e){if(e.key==='Escape')shut()});
})();

(function(){var t=document.getElementById('top'),b=document.getElementById('burger');if(!b)return;
b.onclick=function(){t.classList.toggle('open')};
Array.prototype.forEach.call(t.querySelectorAll('nav a'),function(a){a.addEventListener('click',function(){t.classList.remove('open')})})})();
