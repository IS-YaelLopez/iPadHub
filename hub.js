(function () {
'use strict';
var sites = [
 ['YouTube','https://www.youtube.com/','yt','files'],
 ['Spotify','https://open.spotify.com/','spotify','music'],
 ['SoundCloud','https://soundcloud.com/','cloud','music'],
 ['Google','https://www.google.com/','google','books'],
 ['Bing','https://www.bing.com/','bing','books'],
 ['Wikipedia','https://es.wikipedia.org/','wiki','books'],
 ['Internet Archive','https://archive.org/','archive','files'],
 ['Gutenberg','https://www.gutenberg.org/','guten','books'],
 ['Radio Garden','https://radio.garden/','garden','music'],
 ['Fides','https://is-yaellopez.github.io/Fides/','fides','books'],
 ['Google Drive','https://drive.google.com/','drive','files'],
 ['Google Maps','https://maps.google.com/','maps','photos']
];
var dock = {music:'Música',books:'Libros',pdf:'PDF',photos:'Fotos',files:'Archivos',fav:'Favoritos'};
var scenes = [['lago','Lago azul'],['aurora','Aurora'],['ocaso','Ocaso']];
var texts = [
 ['La última lancha','Desde la terraza se veía una sola luz al otro lado del lago. Cada noche, a las ocho, la luz se desprendía de la orilla y venía hacia nosotros.','El abuelo decía que el barquero traía las noticias del pueblo. Siempre llegaba con una bolsa de pan y un periódico doblado en cuatro. Aquella noche, en cambio, desembarcó con una caja de cartón que se movía.','Dentro, entre dos toallas, dormitaba un cachorro. El abuelo se agachó para dejarlo salir. En el periódico de la mañana siguiente aparecimos los tres, de espaldas a la cámara, esperando la lancha de las ocho.'],
 ['Un mapa del cielo','Si miras el cielo al anochecer, elige dos estrellas y una referencia en el horizonte. Dibuja sus posiciones en una hoja y anota la hora.','Una hora después, vuelve al mismo lugar. Dibuja los dos puntos otra vez sin mover la referencia. La distancia entre las estrellas apenas cambia, pero ambas parecen haberse desplazado.','Al repetir el ejercicio durante la noche verás cómo los trazos forman arcos. Tu hoja se habrá convertido en un registro del giro de la Tierra.'],
 ['Guía del escritorio','Toca + para guardar una web. En la segunda pantalla puedes ordenar tus enlaces. Desliza el dedo sobre los iconos o usa los puntos sobre el dock.','El botón redondo te devuelve al inicio. Abre Música e inicia Olas para escuchar mientras lees. Los sitios externos, el diagnóstico y los documentos abiertos aparte pueden detener el sonido.','En Ajustes puedes cambiar el fondo y abrir el diagnóstico. Tus enlaces y favoritos se guardan en este navegador cuando permite almacenamiento local.']
];
var $ = function(id){return document.getElementById(id);};
var view=$('view'), audio=$('audio'), page=0, saved=true, links=[], favorites=[], bg=0;
var urls=window.URL || window.webkitURL, objects={}, timer, last, start, gallery=0, font=21;
function el(parent,tag,label,cls){
 var item=document.createElement(tag);
 if(label!==null){item.textContent=label;}
 if(cls){item.className=cls;}
 parent.appendChild(item);
 return item;
}
function btn(parent,label,action,cls){
 var b=el(parent,'button',label,cls);
 b.type='button'; b.onclick=action;
 return b;
}
function link(parent,name,url,cls){
 var a=el(parent,'a',name,cls);
 a.href=url; a.rel='noreferrer noopener'; return a;
}
function note(s){
 clearTimeout(timer); $('notice').textContent=s; $('notice').hidden=false;
 timer=setTimeout(function(){$('notice').hidden=true;},4200);
}
function address(value){
 var s=value.trim(), a=document.createElement('a');
 if(!s || /[\\\s\x00-\x1f]/.test(s)){return '';}
 if(!/^https?:\/\//i.test(s)){s='https://'+s;}
 if(!/^https?:\/\/[^/?#]+/i.test(s) || /[@%]/.test(s.split('/')[2])){return '';}
 a.href=s;
 if(!a.hostname || !/^https?:$/.test(a.protocol) || a.username || a.password || a.hostname.indexOf('.')<1 && a.hostname!=='localhost' && a.hostname.charAt(0)!=='['){return '';}
 return a.href;
}
function valid(item){
 return item && typeof item[0]==='string' && typeof item[1]==='string' && !!address(item[1]);
}
function save(){
 try{
  localStorage.setItem('ipadHub.v1',JSON.stringify({links:links,fav:favorites,bg:bg}));
  saved=true;
 }catch(e){saved=false;note('Sin almacenamiento disponible. Los cambios durarán solo esta sesión.');}
}
function background(index){
 bg=index;
 $('wall').style.backgroundImage='url("media/'+scenes[index][0]+'.jpg")';
}
try{
 var data=JSON.parse(localStorage.getItem('ipadHub.v1')||'{}');
 links=(data.links||[]).filter(valid);
 favorites=(data.fav||[]).filter(valid);
 if([0,1,2].indexOf(data.bg)>=0){background(data.bg);}
}catch(e){saved=false;}
function clock(){
 var d=new Date(),days='Domingo Lunes Martes Miércoles Jueves Viernes Sábado'.split(' ');
 var months='enero febrero marzo abril mayo junio julio agosto septiembre octubre noviembre diciembre'.split(' ');
 $('time').textContent=('0'+d.getHours()).slice(-2)+':'+('0'+d.getMinutes()).slice(-2);
 $('date').textContent=days[d.getDay()]+', '+d.getDate()+' de '+months[d.getMonth()];
 setTimeout(clock,60500-d.getSeconds()*1000);
}
function open(title,player){
 if($('overlay').hidden){last=document.activeElement;}
 $('desktop').setAttribute('aria-hidden','true');
 $('desktop').style.display='none';
 $('overlay').hidden=false; $('title').textContent=title;
 $('player').hidden=!player; $('now').hidden=true;
 view.textContent=''; $('inside').scrollTop=0; $('title').focus();
}
function updateAudio(){
 $('now').hidden=audio.paused || !$('overlay').hidden;
}
function close(){
 $('desktop').style.display=''; $('desktop').removeAttribute('aria-hidden');
 $('overlay').hidden=true; view.textContent=''; updateAudio();
 if(last && document.body.contains(last)){last.focus();}
 last=null;
}
function icon(parent,name,key,fn,letter){
 var b=btn(parent,null,fn,'app'), im;
 if(key){im=el(b,'img',null); im.alt=''; im.src='icons/'+key+'.png';}
 else{el(b,'b',letter,letter==='+'?'tile add':'tile');}
 el(b,'span',name); b.title=name;return b;
}
function pages(n){
 var count=1+Math.ceil((links.length+1)/12), i;
 page=Math.max(0,Math.min(count-1,n));
 $('apps').textContent=''; $('pages').textContent='';
 if(!page){
  sites.forEach(function(s){icon($('apps'),s[0],s[2],function(){external(s);});});
 }else{
  links.slice((page-1)*12,page*12).forEach(function(l){
   icon($('apps'),l[0],null,function(){external(l);},l[0].charAt(0).toUpperCase());
  });
  if(page===count-1){icon($('apps'),'Agregar',null,function(){manage(false);},'+');}
 }
 function point(num){
  var b=btn($('pages'),null,function(){pages(num);},num===page?'current':'');
  b.setAttribute('aria-label',num?'Mis enlaces '+num:'Sitios oficiales');
  b.setAttribute('aria-pressed',num===page?'true':'false');el(b,'i',null);
 }
 for(i=0;i<count;i++){point(i);}
}
function external(s){
 var dest=address(s[1]), alt=s[3]||'files', a=document.createElement('a');
 if(!dest){note('Dirección no válida.');return;}
 a.href=dest;
 open(s[0]); el(view,'h2',a.hostname);
 el(view,'p','La web se abrirá directamente. Usa Atrás para volver. Al salir, la música puede detenerse.');
 el(view,'p','Si iOS 9 no puede cargar el sitio, iniciar sesión o reproducir contenido, prueba la alternativa local. Ante un aviso de certificado, vuelve atrás.');
 link(view,'Abrir '+s[0],dest,'primary');
 btn(view,'Ir a '+dock[alt],function(){apps[alt]();});
 var ix=-1;
 favorites.forEach(function(f,i){if(f[1]===dest){ix=i;}});
 btn(view,ix<0?'☆ Guardar en Favoritos':'★ Quitar de Favoritos',function(){
  if(ix<0){favorites.push([s[0],dest]);}else{favorites.splice(ix,1);}
  save();external(s);
 });
}
function input(form,name,type){
 var label=el(form,'label',name), field=el(label,'input',null);
 field.type=type||'text';field.required=true;field.setAttribute('autocapitalize','off');field.autocomplete='off';return field;
}
function submit(form,name){
 var b=el(form,'button',name,'primary');b.type='submit';
}
function manage(fav){
 var list=fav?favorites:links;
 open(fav?'Favoritos':'Mis enlaces');
 var form=el(view,'form',null), name=input(form,'Nombre'), url=input(form,'Dirección web');
 name.maxLength=44;url.placeholder='ejemplo.org';url.maxLength=2048;
 submit(form,fav?'Guardar favorito':'Agregar al escritorio');
 if(!fav){btn(form,'Ver mis enlaces',function(){close();pages(1);});}
 form.onsubmit=function(e){
  e.preventDefault(); var target=address(url.value), title=name.value.trim();
  if(!title||!target){note('Escribe un nombre y una dirección HTTP o HTTPS válida.');return;}
  if(list.some(function(l){return l[1]===target;})){note('Esta dirección ya está en tu lista.');return;}
  list.push([title,target]);save();
  if(fav){manage(true);}else{close();pages(Math.ceil(list.length/12));}
 };
 if(!saved){el(view,'p','El navegador no permite guardar los cambios de forma permanente.');}
 if(list.length){el(view,'h2','Enlaces guardados');}
 else{el(view,'p',fav?'También puedes marcar la estrella al abrir un sitio.':'Tus enlaces aparecerán en la segunda pantalla.');}
 list.forEach(function(item,i){
  var box=el(view,'div',null), b=btn(box,item[0],function(){external(item);},'row');
  el(b,'small',item[1]);
  function change(step){
   var y=$('inside').scrollTop;
   list.splice(i,1);if(step){list.splice(i+step,0,item);}
   save();pages(page);manage(fav);$('inside').scrollTop=y;
  }
  if(i){btn(box,'↑ Subir',function(){change(-1);});}
  if(i<list.length-1){btn(box,'↓ Bajar',function(){change(1);});}
  btn(box,'Eliminar',function(){
   if(window.confirm('¿Eliminar «'+item[0]+'»?')){change(0);}
  },'danger');
 });
}
function normalizePDF(file){
 return {name:file.name,data:file.slice(0,file.size,'application/pdf')};
}
function choose(kind,accept,max,fn){
 var label=el(view,'label','Elegir del dispositivo'), f=el(label,'input',null);
 f.type='file'; f.accept=accept;
 f.onchange=function(){
  var file=f.files && f.files[0];
  if(!file){return;}
  if(!urls || !urls.createObjectURL){note('Este navegador no permite abrir archivos locales.');return;}
  if(file.size>max*1048576 || !new RegExp('\\.('+kind+')$','i').test(file.name)){
   note('Selecciona un archivo '+kind+' de hasta '+max+' MB.');return;
  }
  try{
   if(kind==='pdf'){file=normalizePDF(file);}
   var next=urls.createObjectURL(file.data || file);
   if(objects[kind]){urls.revokeObjectURL(objects[kind]);}
   objects[kind]=next;fn(next,file.name);
  }catch(e){note('No se pudo abrir el archivo local.');}
 };
}
function play(src,name){
 $('track').textContent=name;$('audioError').textContent='';
 notice.hidden=true;audio.src=src;
 var request=audio.play();
 if(request && request.catch){request.catch(function(){note('Toca Reproducir o prueba con otro MP3.');});}
}
function music(){
 open('Música',true);
 btn(view,'Reproducir Olas',function(){play('media/olas.mp3','Olas · 30 s');},'primary');
 btn(view,audio.loop?'Desactivar repetición':'Repetir pista',function(){audio.loop=!audio.loop;music();});
 el(view,'p','Inicia el audio y toca Inicio para seguir escuchando. El selector de archivos depende del sistema.');
 choose('mp3','audio/mpeg,.mp3',64,play);
 var form=el(view,'form',null), path=input(form,'Enlace directo a un MP3 por HTTPS');
 submit(form,'Reproducir enlace');
 form.onsubmit=function(e){
  e.preventDefault();var dest=address(path.value);
  if(!/^https:\/\//.test(dest)){note('Usa una dirección HTTPS para el audio.');return;}
  play(dest,'Audio web');
 };
}
function books(){
 open('Libros');el(view,'h2','Biblioteca HTML');
 texts.forEach(function(t){
  var b=btn(view,t[0],function(){
   open('Lectura');btn(view,'‹ Biblioteca',books);
   btn(view,'A−',function(){font=Math.max(16,font-2);article.style.fontSize=font+'px';});
   btn(view,'A+',function(){font=Math.min(34,font+2);article.style.fontSize=font+'px';});
   var article=el(view,'article',null);article.style.fontSize=font+'px';
   el(article,'h2',t[0]);t.slice(1).forEach(function(p){el(article,'p',p);});
  },'row');el(b,'small','Lectura breve');
 });
}
function pdf(src,name){
 open('Lector PDF');
 src=src||'media/guia.pdf';name=name||'Guía rápida';
 el(view,'h2',name);
 el(view,'p','Si el visor queda en blanco o solo muestra una página, abre el PDF aparte. Usa Atrás para regresar.');
 link(view,'Abrir PDF aparte',src,'primary');
 if(src==='media/guia.pdf'){
  btn(view,'Ver guía como imagen',function(){
   open('Guía rápida');btn(view,'‹ PDF',function(){pdf();});
   var guide=el(view,'img',null);guide.src='media/guia.jpg';guide.alt='Guía rápida del escritorio';guide.style.width='100%';
  });
 }
 btn(view,'Guía en HTML',books);
 choose('pdf','application/pdf,.pdf',12,pdf);
 var frame=el(view,'iframe',null,'pdf');frame.title=name;frame.src=src;
}
function sceneButtons(action){
 scenes.forEach(function(s,i){
  var b=btn(view,null,function(){action(i);},'thumb'), im=el(b,'img',null);
  im.alt='';im.src='media/'+s[0]+'.jpg';el(b,'span',s[1]);
 });
}
function setScene(i){
 background(i);close();note('Fondo actualizado');save();
}
function photos(){
 open('Fotos');
 function show(src,label,index){
  gallery=index;box.textContent='';
  var img=el(box,'img',null,'photo');img.alt=label;
  img.onerror=function(){note('Imagen incompatible. Prueba con una imagen JPEG pequeña.');};img.src=src;
  el(box,'h2',label);
  if(index>=0){btn(box,'Usar como fondo',function(){setScene(index);},'primary');}
  else{btn(box,'Fondo temporal',function(){$('wall').style.backgroundImage='url("'+src+'")';close();});}
 }
 function pick(i){show('media/'+scenes[i][0]+'.jpg',scenes[i][1],i);}
 var box=el(view,'div',null);box.id='gallery';pick(gallery<0?0:gallery);
 sceneButtons(pick);
 choose('jpg|jpeg|png','image/jpeg,image/png',4,function(src,name){show(src,name,-1);});
}
function files(){
 open('Archivos');
 el(view,'p','Contenido incluido en iPad Hub. Para abrir un archivo privado, entra en Música, PDF o Fotos.');
 [['Olas.mp3',music],['Guía rápida.pdf',function(){pdf();}],['Textos HTML',books],['Imágenes JPG',photos]].forEach(function(r){btn(view,r[0],r[1],'row');});
 btn(view,'Prueba de video.mp4',function(){
  open('Video');var v=el(view,'video',null);v.controls=true;v.preload='none';v.src='media/prueba.mp4';
  v.onplay=function(){audio.pause();};v.onerror=function(){note('No se pudo reproducir el video.');};
  el(view,'p','Video de prueba de 6 segundos. Al iniciarlo se pausa la música.');
  btn(view,'‹ Archivos',files);
 },'row');
 link(view,'Código QR.png','QR.png','row');
}
function settings(){
 open('Ajustes');el(view,'h2','Fondo de pantalla');sceneButtons(setScene);
 btn(view,'Elegir una foto temporal',photos);
 el(view,'h2','Escritorio');btn(view,'Organizar mis enlaces',function(){manage(false);},'row');
 btn(view,'Administrar favoritos',function(){manage(true);},'row');
 link(view,'Diagnóstico de compatibilidad','diagnostico.html','row');
 el(view,'p','iPad Hub 1.0 · El diagnóstico se abre en otra página y puede detener el audio. Los datos se guardan solo en este navegador si lo permite.');
}
var apps={music:music,books:books,pdf:function(){pdf();},photos:photos,files:files,fav:function(){manage(true);}};
Object.keys(dock).forEach(function(k){icon($('dock'),dock[k],k,apps[k]);});
$('address').onsubmit=function(e){
 e.preventDefault();var s=$('url').value.trim(),dest=address(s);
 if(!s){return;}
 if(!dest && /^[a-z][a-z0-9+.-]*:/i.test(s)){note('Solo se permiten enlaces HTTP y HTTPS.');return;}
 window.location.href=dest || 'https://www.google.com/search?q='+encodeURIComponent(s);
};
$('home').onclick=function(){close();pages(0);window.scrollTo(0,0);};
$('settings').onclick=settings;$('plus').onclick=function(){manage(false);};
$('close').onclick=close;$('now').onclick=music;
$('overlay').onclick=function(e){if(e.target===this){close();}};
audio.onplay=audio.onpause=audio.onended=updateAudio;
audio.onerror=function(){$('audioError').textContent='No se pudo abrir el audio. Si el selector local falla, usa Olas o un enlace HTTPS directo a un MP3.';updateAudio();};
document.onkeydown=function(e){
 if(e.keyCode===27){close();}
 if(!$('overlay').hidden || e.target.tagName==='INPUT'){return;}
 if(e.keyCode===37 || e.keyCode===39){pages(page+(e.keyCode===37?-1:1));}
};
$('desktop').addEventListener('touchstart',function(e){start=e.touches.length===1?e.touches[0]:null;},false);
$('desktop').addEventListener('touchend',function(e){
 if(!start){return;}
 var t=e.changedTouches[0],dx=t.clientX-start.clientX,dy=t.clientY-start.clientY;
 if(Math.abs(dx)>60 && Math.abs(dx)>Math.abs(dy)*2){pages(page+(dx<0?1:-1));}
 start=null;
},false);
clock();pages(0);
}());
