(function(){
'use strict';
function get(id){return document.getElementById(id);}
function show(id,s){get(id).textContent=s;}
var key='ipadHub.diag.v1',sound=get('sound'),start=null;
show('js','JavaScript activo. '+(window.JSON && Object.keys && Array.prototype.filter?'Funciones ES5 disponibles.':'Faltan funciones ES5.'));
try{
 var previous=localStorage.getItem(key);
 localStorage.setItem(key,'ok');
 show('storage',localStorage.getItem(key)==='ok'?'Lectura y escritura correctas. '+(previous==='ok'?'Se recuperó la marca anterior.':'Recarga para verificar la marca.'):'No se recuperó la marca.');
}catch(e){show('storage','Almacenamiento local bloqueado o sin espacio.');}
get('forget').onclick=function(){
 try{localStorage.removeItem(key);show('storage','Marca eliminada.');}
 catch(e){show('storage','Almacenamiento no disponible.');}
};
show('protocol','Página actual en '+location.protocol.slice(0,-1).toUpperCase()+' · '+location.hostname);
get('check').onclick=function(){
 var req=new XMLHttpRequest();
 function fail(){show('network','Sin respuesta válida. Verifica la conexión y los avisos del navegador.');}
 show('network','Comprobando…');
 try{
  req.open('GET','prueba.txt?t='+new Date().getTime(),true);
  req.timeout=12000;req.onerror=req.ontimeout=fail;
  req.onload=function(){
   if(req.status===200 && req.responseText.trim()==='ipadHub-ok'){
    show('network','Respuesta esperada por '+location.protocol.slice(0,-1).toUpperCase()+' (200).');
   }else{fail();}
  };
  req.send(null);
 }catch(e){fail();}
};
function test(id,type){
 var media=get(id),out=id+'Status';
 show(out,media.canPlayType && media.canPlayType(type)?'Formato reconocido. Toca Reproducir.':'Formato sin confirmar. Prueba los controles.');
 media.onplaying=function(){show(out,'Reproducción iniciada.');};
 media.onended=function(){show(out,'Reproducción terminada.');};
 media.onerror=function(){show(out,'No se pudo cargar o decodificar el archivo.');};
}
test('sound','audio/mpeg');test('movie','video/mp4; codecs="avc1.42E01E, mp4a.40.2"');
get('switch').onclick=function(){
 start=sound.paused?null:sound.currentTime;
 if(start===null){show('result','Inicia primero el MP3.');return;}
 get('reading').hidden=false;this.hidden=true;sound.hidden=true;
 show('result','');get('back').focus();
};
get('back').onclick=function(){
 var advanced=sound.currentTime-start;
 show('result',advanced>0.3 && !sound.paused?'El audio siguió activo. Avanzó '+advanced.toFixed(1)+' s.':'Continuidad sin confirmar. Repite durante tres segundos antes del final del MP3.');
 get('reading').hidden=true;get('switch').hidden=false;sound.hidden=false;
};
}());
