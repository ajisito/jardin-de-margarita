"use strict";
// Cada tramo tiene suelo [inicio, fin, altura], recuerdos [x, altura, tipo] y un punto de guardado.
const etapas = [
  {nombre:"Así empezó todo", fecha:"2026-12-17", cielo:["#51518d","#b688cd","#ffc4ac"],
    suelo:[[0,234,212],[268,466,194],[502,709,216],[744,956,196],[998,1220,214]],
    cosas:[[142,193,5],[830,177,3]],meta:1140,consejo:"Recoge la cámara y el control. ¿Te acuerdas de nuestro primer face reveal?"},
  {nombre:"Un jardín para ti", fecha:"2026-12-21", cielo:["#8d88d3","#ffac9a","#ffe2a5"],suelo:[[0,260,220],[298,472,200],[514,705,220],[755,938,192],[978,1220,218]],
    cosas:[[148,201,0],[400,181,1]], meta:1140, consejo:"Ve a la derecha y recoge el girasol. ¡Te espero en Lima!"},
  {nombre:"Nuestra Navidad", fecha:"2026-12-24", cielo:["#20355e","#7165a8","#f89ea5"],
    suelo:[[0,221,218],[266,423,196],[468,617,220],[665,821,188],[865,1000,211],[1042,1220,196]],
    cosas:[[164,199,6],[338,177,6],[746,169,2]],meta:1140,consejo:"Dos regalitos y un sobre secreto te esperan entre las luces."},
  {nombre:"Un año contigo", fecha:"2026-12-31", cielo:["#241a4e","#624188","#f78790"],suelo:[[0,212,218],[258,402,184],[453,606,210],[658,771,178],[816,982,204],[1030,1220,185]],
    cosas:[[338,165,7],[725,159,7],[929,185,7]], meta:1140, consejo:"Atrapa tres estrellas y pide un deseo para el año que viene."},
  {nombre:"Por fin juntos", fecha:"2027-01-04", cielo:["#b86aa0","#ff966e","#ffe392"],suelo:[[0,236,216],[277,452,190],[493,642,212],[685,861,184],[913,1220,214]],
    cosas:[[775,165,4]], meta:1110, consejo:"Ya se escucha el mar. Busca el corazón y ven a darme un abrazo."}
];
const recuerdos=["El girasol","Tu peluche de septiembre","La carta de Navidad","Nuestras partidas","Nuestro 4 de agosto","La cámara de Discord","Un regalo","Una estrella"];
const puerta={nombre:"La última puerta",fecha:"2027-01-05"};
const despedidas=[
  "Esa primera vez prendimos las cámaras y nos dio tanta vergüenza que nos pusimos a reír. Todavía se me pega tu risa, amor.",
  "Un girasol y un peluche llegaron a tus brazos antes que yo. Al peluche todavía le tengo un poquito de envidia. ♡",
  "Mi deseo de Navidad es que un día, a las doce, pueda darte un besito sin tener que mandártelo por la pantalla. Feliz Navidad, mi amor.",
  "De este año me llevo tu risa en mis audífonos. Para el que viene la quiero aquí cerquita, al oído. ♡"
];
const vale="Vale por ese abrazo que te guardo desde el 24 de octubre. El 5 de enero, cuando me veas, ven corriendo hacia mí. Esta vez me toca a mí atraparte. ♡";
const $=s=>document.querySelector(s), lienzo=$("canvas"), ctx=lienzo.getContext("2d");
const prueba = false;
const menu=$("dialog"), clave="margarita-aventura-2026"+(prueba?"-prueba":""), teclas=new Set();
const paradas=[...etapas,puerta];
const progreso=etapas.map(()=>({hecho:false,guardado:0,ganados:[]}));
let enMapa=true,finalizado=false,abierta=false;
$("#volver").href="index.html";
window.onhashchange=()=>location.reload();
let nivel=0, tramo, jugador, camara, tiempo=0, guardado=0, ganados=new Set(), abrazo=-1, salto=0, gracia=0, particulas=[];
let pausa=false, mensajeHasta=0;
try {
  const memoria=JSON.parse(localStorage.getItem(clave));
  memoria?.niveles.forEach((p,i)=>{
    if(progreso[i] && [0,2].includes(p.guardado)&&Array.isArray(p.ganados))progreso[i]=p;
  });
  abierta=!!memoria?.abierta;
} catch {}
function guardar(){
  try{localStorage.setItem(clave,JSON.stringify({niveles:progreso,abierta}))}catch{}
}
function guardarTramo(){
  progreso[nivel]={hecho:finalizado||progreso[nivel].hecho,guardado,ganados:[...ganados]};
  guardar();
}
function iniciar(i,reiniciar=false){
  if(!disponible(i))return;
  if(i===etapas.length){abrirPuerta();return}
  nivel=i;enMapa=false;finalizado=false;soltar();
  document.body.classList.remove("enMapa");
  ajustarPantalla();
  const p=progreso[i];
  guardado=reiniciar||p.hecho?0:p.guardado;
  ganados=new Set(reiniciar||p.hecho?[]:p.ganados);
  entrar();
  if(reiniciar)guardarTramo();
  ultima=performance.now();
  window.scrollTo(0,0);
}
function aviso(texto,duracion=3){
  $("#hint").textContent=texto; mensajeHasta=tiempo+duracion;
}
function entrar(){
  tramo=etapas[nivel];
  const [a,,y]=tramo.suelo[guardado];
  jugador={x:a+60,y,vx:0,vy:0,direccion:1,piso:true};
  enfocar();salto=0;gracia=0;particulas=[];abrazo=-1;
  $("#place").textContent=(nivel+1)+" / 5 · "+tramo.nombre;
  $("#count").textContent="♥  "+ganados.size+" / "+tramo.cosas.length;
  aviso(guardado?"De vuelta junto a la bandera. ¡Vamos, amor!":tramo.consejo,6);
}
// En vertical acercamos la cámara sin cambiar las distancias de los saltos.
const vertical=matchMedia("(max-width:650px) and (orientation:portrait) and (min-height:560px)");
function enfocar(){
  camara=Math.min(1220-lienzo.width,Math.max(0,jugador.x-lienzo.width*.32));
}
function ajustarPantalla(){
  lienzo.width=vertical.matches?352:480;
  lienzo.height=270;
}
vertical.onchange=()=>{
  if(enMapa)return;
  soltar();ajustarPantalla();enfocar();dibujar();
};
const dedos=new Map();
function soltar(){
  dedos.clear();
  teclas.clear();salto=0;
  document.querySelectorAll(".down").forEach(b=>b.classList.remove("down"));
}
function pulsar(id,activo){
  if(enMapa||pausa||finalizado)return;
  if(activo){if(id==="jump"&&!teclas.has(id))salto=.16;teclas.add(id)}
  else teclas.delete(id);
  $("#"+id).classList.toggle("down",activo);
}
for(const id of ["left","right","jump"]){
  const b=$("#"+id);
  b.onpointerdown=e=>{
    e.preventDefault();
    if(enMapa||pausa||finalizado)return;
    b.setPointerCapture(e.pointerId);
    dedos.set(e.pointerId,id);
    pulsar(id,true);
  };
  b.onpointerup=b.onpointercancel=b.onlostpointercapture=e=>{
    if(!dedos.delete(e.pointerId))return;
    if(![...dedos.values()].includes(id))pulsar(id,false);
  };
  b.oncontextmenu=e=>e.preventDefault();
}
const mapa={ArrowLeft:"left",KeyA:"left",ArrowRight:"right",KeyD:"right",ArrowUp:"jump",KeyW:"jump",Space:"jump"};
window.onkeydown=e=>{
  if(enMapa||pausa)return;
  if(e.code==="Escape"||e.code==="KeyP"){e.preventDefault();mostrarMenu();return}
  if(mapa[e.code]){e.preventDefault();if(!e.repeat)pulsar(mapa[e.code],true)}
};
window.onkeyup=e=>{if(mapa[e.code])pulsar(mapa[e.code],false)};
window.onblur=soltar;
document.onvisibilitychange=()=>{if(document.hidden&&!enMapa&&!pausa&&!finalizado)mostrarMenu()};
function mostrarMenu(){
  if(pausa||enMapa)return;
  soltar();pausa=true;
  $("dialog h2").textContent=finalizado?["¡Primera llamada!","Para mi Margarita","Tu carta secreta","¡Feliz Año Nuevo!","Por fin en tus brazos"][nivel]:"Una pausa en el camino";
  $("dialog p").textContent=finalizado?(despedidas[nivel]||vale):"Recoge los recuerdos y avanza a la derecha. Si caes, vuelves a la última bandera. Puedes intentarlo todas las veces que quieras.";
  $("#resume").textContent=finalizado?"Ver el mapa":"Continuar";
  $("#restart").hidden=false;
  $("#irMapa").hidden=finalizado;
  $("#restart").textContent=finalizado?"Volver a jugar":"Reiniciar nivel";
  $("#espera").textContent=finalizado?cuenta():"";
  menu.showModal();
}
menu.onclose=()=>{pausa=false;ultima=performance.now()};
$("#pause").onclick=()=>mostrarMenu();
function regresar(){menu.close();mostrarMapa()}
menu.oncancel=e=>{if(finalizado||enMapa){e.preventDefault();regresar()}};
$("#irMapa").onclick=regresar;
$("#resume").onclick=()=>finalizado||enMapa?regresar():menu.close();
$("#restart").onclick=()=>{menu.close();iniciar(nivel,true)};
let audio, musica=false, paso=0, siguiente=0;
function nota(n,d=.2,vol=.04){
  if(!musica||!audio)return;
  const o=audio.createOscillator(),g=audio.createGain(),t=audio.currentTime;
  o.type="triangle";o.frequency.value=440*2**((n-69)/12);
  g.gain.setValueAtTime(.001,t);g.gain.exponentialRampToValueAtTime(vol,t+.015);
  g.gain.exponentialRampToValueAtTime(.0001,t+d);
  o.connect(g).connect(audio.destination);o.start();o.stop(t+d);
}
$("#music").onclick=()=>{
  audio??=new AudioContext();audio.resume();musica=!musica;
  $("#music").setAttribute("aria-pressed",String(musica));siguiente=0;
};
function corazones(x,y,n){
  for(let i=0;i<n;i++)particulas.push({x,y,vx:Math.random()*96-48,vy:-30-Math.random()*65,vida:1.4});
}
function actualizar(dt){
  tiempo+=dt;
  if(musica&&tiempo>=siguiente){
    siguiente=tiempo+.31;
    if(paso%4===0)nota([48,45,41,43][paso/4],1.35,.06);
    nota([64,67,72,71,69,64,60,64,65,69,72,76,74,71,67,62][paso],.58);
    paso=(paso+1)%16;
  }
  for(const p of particulas){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vida-=dt}
  particulas=particulas.filter(p=>p.vida>0);
  const j=jugador;
  if(abrazo>=0){
    const antes=abrazo;abrazo+=dt;
    j.x=Math.min(tramo.meta-11,j.x+50*dt);
    if(Math.floor(abrazo*4)!==Math.floor(antes*4))corazones(j.x,j.y-32,1);
    if(antes<3.5&&abrazo>=3.5)mostrarMenu();
    return;
  }
  if(tiempo>mensajeHasta){
    const pendientes=tramo.cosas.filter((c,i)=>!ganados.has(i));
    aviso(pendientes.length?(pendientes[0][0]<j.x?"← Te quedó un recuerdo atrás.":"Recoge "+recuerdos[pendientes[0][2]].toLowerCase()+" →"):(nivel===4?"Ven, amor. Ya estoy aquí. ♥":"Sigue a la derecha hasta la flecha →"),1);
  }
  const dir=Number(teclas.has("right"))-Number(teclas.has("left"));
  if(dir)j.direccion=dir;
  j.vx=dir*145;
  if(j.piso)gracia=.115;
  if(salto>0&&gracia>0){j.vy=-318;salto=gracia=0;j.piso=false;nota(76)}
  salto-=dt;gracia-=dt;
  j.x=Math.max(12,Math.min(tramo.meta,j.x+j.vx*dt));
  const previo=j.y;
  j.vy+=760*dt;j.y+=j.vy*dt;j.piso=false;
  for(const [a,b,y] of tramo.suelo){
    if(j.x>=a-5&&j.x<=b+5&&previo<=y&&j.y>=y){j.y=y;j.vy=0;j.piso=true;break}
  }
  enfocar();
  if(j.y>315){entrar();aviso("Otra vez, amor. Salta un poquito antes del borde.");return}
  for(const [i,[x,y,id]] of tramo.cosas.entries()){
    if(!ganados.has(i)&&Math.abs(x-j.x)<20&&Math.abs(y-j.y+16)<30){
      ganados.add(i);guardarTramo();nota(84,.45);corazones(x,y,7);
      $("#count").textContent="♥  "+ganados.size+" / "+tramo.cosas.length;aviso("♥ "+recuerdos[id]);
    }
  }
  if(!guardado&&j.piso&&j.x>=tramo.suelo[2][0]+22){
    guardado=2;guardarTramo();aviso("Llegaste a la bandera. ¡Vamos, amor!");
  }
  if(j.x>=tramo.meta-36&&j.piso){
    const falta=tramo.cosas.find((c,i)=>!ganados.has(i));
    if(falta){aviso("← Vuelve por "+recuerdos[falta[2]].toLowerCase());return}
    finalizado=true;guardarTramo();
    if(nivel<4){nota(79,.55);mostrarMenu()}
    else{
      soltar();abrazo=0;j.direccion=1;corazones(j.x,j.y-30,18);nota(84,.75);
      aviso("Después de tantos kilómetros, volvería a elegirte una y mil veces. ♡");
    }
  }
}
// Paisajes y personajes dibujados en una cuadrícula de 480 × 270.
const tinta="#43253f",crema="#fff2ca",rosa="#fb5475",oro="#ffca48";
function r(x,y,w,h,c){
  ctx.fillStyle=c;ctx.fillRect(Math.round(x),Math.round(y),Math.ceil(w),Math.ceil(h));
}
function disco(x,y,rad,c){
  for(let i=-rad;i<=rad;i++){const w=Math.round(Math.sqrt(rad*rad-i*i));r(x-w,y+i,w*2+1,1,c)}
}
function azar(n){return Math.abs(Math.sin(n*47.637)*787)%1}
function corazon(x,y,c=rosa,s=2){
  [ [1,2,4,2],[0,7],[0,7],[1,5],[2,3],[3,1] ].forEach((linea,k)=>{
    for(let i=0;i<linea.length;i+=2)r(x+(linea[i]-3)*s,y+k*s,linea[i+1]*s,s,c);
  });
  r(x-2*s,y+s,s,s,"#fff2df");
}
function nube(x,y,s){
  for(const [a,b,w,h] of [[0,0,56,3],[8,-4,42,6],[14,-8,17,6],[18,-11,9,4],[30,-6,12,6],[-7,5,26,1]])
    r(x+a*s,y+b*s,w*s,h*s,"#ffe1cf");
  r(x+5*s,y+2*s,47*s,2*s,"#f8b5ad");
}
function casas(x,y,i){
  const c=["#ffe3bd","#ffbb9c","#fff0ce","#ffceae"][i%4],sombra="#b56c83";
  r(x,y,39,85,sombra);r(x,y,32,85,c);r(x-2,y-2,42,4,"#a65971");
  r(x-1,y-4,40,3,crema);
  for(let k=0;k<3;k++)for(let j=0;j<2;j++){
    const a=x+4+k*9,b=y+7+j*20;
    r(a,b,6,10,sombra);r(a+1,b+1,4,7,nivel!==1?oro:"#674a74");r(a-1,b+10,8,2,"#e59487");
  }
}
function arcos(x,y){
  for(let j=0;j<4;j++){
    const a=x+j*53;
    for(let k=0;k<53;k++){
      const alto=36-Math.sqrt(Math.max(0,441-(k-26)**2));
      r(a+k,y,1,alto+4,"#a15f76");r(a+k,y,1,alto,"#ffdeb6");
    }
    r(a-6,y+35,12,57,"#edac92");r(a-5,y+35,8,57,"#ffe1bc");
    r(a-9,y+34,18,5,"#f6b594");r(a-9,y+32,18,3,crema);
    r(a-1,y-3,55,5,"#cf847f");r(a,y-6,54,4,crema);
    for(let k=0;k<4;k++)r(a+k*13,y+4,1,5,"#efb493");
    r(a+23,y+8,7,10,"#ecb195");
  }
}
function paisaje(){
  const fondo=ctx.createLinearGradient(0,0,0,180);
  etapas[nivel].cielo.forEach((c,i)=>fondo.addColorStop(i/2,c));
  ctx.fillStyle=fondo;ctx.fillRect(0,0,480,270);
  const sol=lienzo.width*.8-camara*.1;
  for(let i=0;i<70;i++){
    const x=azar(i)*480,y=azar(i+5)*95;
    r(x,y,1,1,crema);
    if(i%8===0&&Math.sin(tiempo*2+i)>0){r(x-2,y,5,1,crema);r(x,y-2,1,5,crema)}
  }
  const sy=[51,58,48,51,117][nivel];
  disco(sol,sy,39,"#fff4b532");disco(sol,sy,31,"#fff2a650");disco(sol,sy,25,crema);
  if(nivel!==1&&nivel!==4)disco(sol+10,sy-6,22,tramo.cielo[0]);
  for(let i=0;i<6;i++)nube(((i*123+780-camara*.19-tiempo*3)%738)-110,28+azar(i+1)*61,i%2+1);
  if(nivel!==4){
    const pico=204-camara*.16;
    for(let x=0;x<480;x+=2){
      const d=Math.abs(x-pico), y=55+Math.pow(Math.max(0,d-11),.82)*1.45+azar(x)*3;
      if(y<185){
        r(x,y,2,195-y,x<pico?"#a27da7":"#806894");
        if(d<63)r(x,y,2,(1-d/64)*(10+azar(x+1)*16),x<pico?crema:"#ddcee1");
      }
    }
    for(let k=0;k<2;k++)for(let x=0;x<480;x+=2){
      const xx=x+camara*(.24+.12*k);
      const y=141+19*k+12*Math.sin(xx/42+k)+6*Math.sin(xx/18)+azar(x)*3;
      r(x,y,2,270-y,["#a36b92","#73517e"][k]);
    }
    for(let i=0;i<24;i++)casas(i*38-Math.floor(camara*.45),153+Math.floor(azar(i+3)*28),i);
    if(nivel===1)arcos(288-Math.floor(camara*.63),135);
    else{
      r(0,0,480,270,"#491b634d");
      for(let i=0;i<38;i++){
        let x=(i*47-camara*.48+480)%480,y=125+azar(i)*60+Math.sin(i+tiempo)*3;
        disco(x,y,3,"#ffcb522b");r(x,y,1,2,crema);
      }
    }
  }else{
    r(0,144,480,126,"#757bb1");
    for(let i=0;i<215;i++){
      const x=azar(i)*480+Math.sin(tiempo+i)*4,y=145+azar(i+7)*118;
      r(x,y,3+azar(i+3)*17,1,Math.abs(x-sol)<(y-120)*.7?"#ffcb94":"#a7a2cd");
    }
    for(let x=0;x<144;x++)r(x,96+x*.36+Math.sin(x/14)*4,1,63-x*.34,"#694571");
    for(let i=0;i<3;i++)casas(i*34-10,82+i*15,i);
    for(let i=0;i<5;i++){
      const x=(i*73+42-tiempo*6+480)%480,y=70+Math.sin(i*8)*18;
      r(x,y,4,1,tinta);r(x+4,y+1,2,1,tinta);r(x+6,y,4,1,tinta);
    }
  }
}
function flor(x,y,grande=false){
  r(x,y,2,grande?16:8,"#47765b");r(x-3,y+4,4,2,"#9cca65");r(x+2,y+2,3,2,"#7eaf51");
  disco(x,y,grande?6:3,grande?oro:crema);disco(x,y,grande?3:1,grande?"#943d43":"#ed8a43");
}
function suelo(a,b,y){
  const w=b-a;
  r(a,y,w,270-y,tinta);r(a+2,y+5,w-4,270-y,"#a35b69");
  for(let k=0;k<6;k++)for(let x=a+3+(k%2)*10;x<b-3;x+=21){
    r(x,y+9+k*11,Math.min(19,b-x-2),9,k%2?"#be706f":"#d57d70");
    r(x+1,y+10+k*11,Math.min(10,b-x-3),1,"#f49b79");
  }
  r(a+1,y+1,w-2,7,"#468267");r(a+1,y,w-2,4,"#bad561");
  for(let x=a+5;x<b-6;x+=7){
    r(x,y+3,4,azar(x)*6,"#71a455");
    if(azar(x)>.77)flor(x,y-8);else r(x,y-3,2,4,"#8fb857");
  }
}
function cartel(x,y){
  r(x-2,y-34,5,34,"#753e4a");r(x-1,y-30,2,30,"#f49e62");
  r(x-16,y-41,33,21,tinta);r(x-14,y-39,29,17,"#c56155");
  r(x-9,y-32,17,3,crema);for(let i=0;i<6;i++)r(x+8-i,y-31-i,3,2*i+2,crema);
}
function objeto(x,y,t){
  disco(x,y,15,"#fff6c140");disco(x,y,12,"#fff0c28a");
  if(t===0)flor(x,y-4,true);
  if(t===1){
    for(const d of [-1,1])disco(x+6*d,y-7,4,"#a95939");
    disco(x,y,9,"#d88b48");disco(x,y+3,4,crema);
    for(const d of [-1,1])r(x+4*d,y-3,2,3,tinta);r(x-1,y+1,3,2,tinta);
  }
  if(t===2){
    r(x-11,y-8,23,17,tinta);r(x-10,y-7,21,15,crema);
    for(let i=0;i<10;i++)r(x-i,y-i*.7,2*i+1,1,"#fba6a2");
    corazon(x,y-2,rosa,1);
  }
  if(t===3){
    r(x-11,y-6,23,13,tinta);r(x-9,y-5,19,10,"#aa92dd");
    r(x-8,y-1,7,2,tinta);r(x-6,y-3,2,6,tinta);r(x+4,y,2,2,crema);r(x+7,y-3,2,2,rosa);
  }
  if(t===4)corazon(x,y-8,rosa,3);
  if(t===5){
    r(x-11,y-7,17,14,tinta);r(x-9,y-5,13,10,"#9c96ed");
    for(let k=0;k<6;k++)r(x+6+k,y-2-k,1,5+2*k,tinta);
    r(x-7,y-3,4,2,crema);
  }
  if(t===6){
    r(x-9,y-4,19,14,"#bf284d");r(x-11,y-7,23,5,rosa);
    r(x-2,y-7,5,17,oro);disco(x-4,y-9,3,oro);disco(x+4,y-9,3,oro);
  }
  if(t===7){
    [1,2,3,10,8,6,6,7,7,3].forEach((w,k)=>r(x-w,y-10+k*2,2*w+1,2,oro));
    r(x-2,y-4,4,6,crema);
  }
  r(x+11,y-12,5,1,crema);r(x+13,y-14,1,5,crema);
}
function persona(x,y,ella,dir,anda,vuela,juntos){
  ctx.save();ctx.translate(Math.round(x),Math.round(y));ctx.scale(dir,1);
  const paso=vuela?3:anda?Math.round(Math.sin(tiempo*16)*4):0;
  const piel="#f4ad83",pelo=ella?"#512c39":"#2c1f32",ropa=ella?"#f75489":"#895066";
  for(const lado of [-1,1]){
    const px=lado*(4+paso);
    r(px-3,-13,7,12,tinta);r(px-2,-12,5,10,ella?"#6278a4":"#354461");
    r(px-3,-4,9,4,tinta);r(px-2,-4,7,3,crema);
  }
  ctx.translate(0,anda?Math.round(Math.abs(paso)/3):Math.round(Math.sin(tiempo*3)*.65));
  if(ella){r(-12,-33,21,20,tinta);r(-13,-27,5,14,pelo)}
  r(-8,-23,17,14,tinta);r(-7,-22,15,11,ropa);r(-6,-13,13,2,"#fff4d9");
  const ay=juntos?-21:vuela?-26:-18+paso;
  r(-9,ay-2,5,8,ropa);r(-8,ay+4,4,4,piel);
  r(6,ay,7,5,ropa);r(11,ay,5,4,piel);
  disco(0,-32,12,tinta);disco(0,-32,11,pelo);
  r(-6,-36,16,13,piel);r(-4,-24,12,3,piel);
  r(-9,-40,16,6,pelo);r(-9,-36,7,4,pelo);r(6,-36,5,3,pelo);
  r(-6,-40,8,2,ella?"#81434b":"#49334b");
  if(!ella){r(-5,-45,10,4,pelo);r(4,-43,7,6,pelo)}
  for(const xx of [-1,6]){
    if(!ella){r(xx-2,-32,7,6,tinta);r(xx-1,-31,5,4,"#e5c6b0")}
    r(xx,-30,2,juntos?1:3,tinta);r(xx-1,-26,3,1,"#e27270");
  }
  r(3,-25,2,1,"#a04452");
  if(ella){r(-10,-37,5,5,crema);r(-12,-36,9,2,crema);r(-8,-36,2,2,oro)}
  if(juntos){r(-1,-19,16,5,ropa);r(13,-19,5,5,piel)}
  ctx.restore();
}
function dibujar(){
  paisaje();ctx.save();ctx.translate(-Math.round(camara),0);
  if(nivel===3)fuegos();
  for(const [a,b,y] of tramo.suelo){
    if(nivel===2)arbol(b-30,y);
    if(nivel===1)for(let x=a+16;x<b-12;x+=34)flor(x,y-16,true);
    suelo(a,b,y);
  }
  const [fx,,fy]=tramo.suelo[2];
  r(fx+22,fy-49,3,49,tinta);r(fx+25,fy-47,23,15,guardado?"#258977":"#cb3c68");corazon(fx+36,fy-43,crema,1);
  cartel(206,tramo.suelo[0][2]);
  if(nivel<4)cartel(tramo.meta,tramo.suelo.at(-1)[2]);
  for(const [i,[x,y,id]] of tramo.cosas.entries())if(!ganados.has(i))objeto(x,y+Math.sin(tiempo*3)*3,id);
  const juntos=abrazo>.47;
  if(nivel===4){
    persona(tramo.meta,214,false,-1,false,false,juntos);
    if(!juntos){flor(tramo.meta-14,182,true);flor(tramo.meta-21,185,true)}
    corazon(tramo.meta-6,150+Math.sin(tiempo*3)*2);
  }
  persona(jugador.x,jugador.y,true,jugador.direccion,jugador.vx!==0&&abrazo<0,!jugador.piso,juntos);
  for(const p of particulas)corazon(p.x,p.y,p.vida>.7?rosa:crema,1);
  ctx.restore();
}
let ultima=performance.now();
function cuadro(ahora){
  let delta=Math.min(.06,(ahora-ultima)/1000);ultima=ahora;
  if(!pausa&&!enMapa){
    while(delta>0&&!pausa){const dt=Math.min(delta,1/120);actualizar(dt);delta-=dt}
    dibujar();
  }
  requestAnimationFrame(cuadro);
}
function arbol(x,y){
  r(x-4,y-20,9,20,"#7e414b");
  for(let k=0;k<3;k++){
    for(let fila=0;fila<10;fila++){
      const ancho=fila*2+7-k*2;
      r(x-ancho,y-42-14*k+3*fila,ancho*2+1,3,["#245555","#348278","#5ca780"][k]);
    }
    for(let i=-1;i<=1;i++)disco(x+i*11,y-20-k*14-i*3,2,[oro,rosa,crema][i+1]);
  }
  objeto(x,y-75,7);
}
function fuegos(){
  for(let i=0;i<10;i++){
    const t=(tiempo*.62+i*.37)%1;
    const x=70+i*128,y=42+azar(i)*60;
    for(let k=0;k<24;k++){
      const a=k*Math.PI/12,d=(1-(1-t)**3)*(k%2?26:42);
      r(x+Math.cos(a)*d,y+Math.sin(a)*d+t*t*18,t<.55?3:1,2,[oro,crema,"#ff8da5"][i%3]);
    }
  }
}

// Las fechas del mapa se interpretan a medianoche en Lima.
function apertura(i){return Date.parse(paradas[i].fecha+"T00:00:00-05:00")}
function disponible(i){
  return prueba || (Date.now()>=apertura(i) && (i<etapas.length || progreso.every(p=>p.hecho)));
}
function fechaBreve(i){
  const [,mes,dia]=paradas[i].fecha.split("-");
  return Number(dia)+(mes==="12"?" dic":" ene");
}
function cuenta(){
  if(prueba)return "Modo de prueba · Todas las paradas disponibles";
  const i=paradas.findIndex((_,k)=>Date.now()<apertura(k));
  if(i<0)return disponible(5)?"La última puerta está abierta. ♡":"Completa los cinco niveles para abrir la última puerta.";
  const t=Math.ceil((apertura(i)-Date.now())/1000),d=Math.floor(t/86400);
  const cifras=[Math.floor(t/3600)%24,Math.floor(t/60)%60,t%60];
  return paradas[i].nombre+" en "+(d?d+(d===1?" día · ":" días · "):"")+cifras.map(n=>String(n).padStart(2,"0")).join(":");
}
function abrirPuerta(){
  if(!disponible(5))return;
  abierta=true;guardar();mostrarMapa();
  $("dialog h2").textContent="Se acabó la espera, mi amor";
  $("dialog p").textContent="5 de enero ♡\n\nDesde el 24 de octubre he perdido la cuenta de las veces que quise atravesar la pantalla para abrazarte. Gracias por recorrer todo este camino conmigo, Margarita.\n\nHoy ya puedes soltar las flechitas, amor. Hoy nos toca abrazarnos de verdad.";
  $("#resume").textContent="Volver al mapa";
  $("#restart").hidden=$("#irMapa").hidden=true;
  $("#espera").textContent="";
  menu.showModal();
}

// El camino cambia de forma en el celular para dejar espacio a los botones.
const estrecho=matchMedia("(max-width:650px)");
function puntosMapa(){
  return estrecho.matches?[[124,94],[356,94],[356,257],[124,257],[124,421],[356,421]]:
    [[80,92],[240,92],[400,92],[400,228],[240,228],[80,228]];
}
function ilustrarMapa(puntos){
  const h=lienzo.height;
  const cielo=ctx.createLinearGradient(0,0,0,h);
  ["#7761ad","#ffb499","#ffe6a8","#ed94a7"].forEach((c,i)=>cielo.addColorStop(i/3,c));
  ctx.fillStyle=cielo;ctx.fillRect(0,0,480,h);
  disco(424,36,23,"#fff3b938");disco(424,36,18,crema);
  for(let i=0;i<66;i++)r(azar(i)*480,azar(i+13)*108,2,1,crema);
  nube(20,28,1);nube(300,44,1);nube(124,36,1);
  for(let x=0;x<480;x+=2){
    const y=40+Math.abs(x-182)*.54+azar(x)*3;
    r(x,y,2,h,x<182?"#c285a0":"#9b76a2");
    if(y<65)r(x,y,2,(65-y)*azar(x),crema);
    const l=113+19*Math.sin(x/37)+azar(x)*6;
    r(x,l,2,h,"#846597");
    r(x,l+33,2,h,"#6e578c");
  }
  r(0,h*.53,480,h,"#927cb3");
  for(let i=0;i<220;i++)r(azar(i)*480,h*(.53+azar(i+3)*.47),3+azar(i+4)*16,1,i%4?"#b29bcc":"#f9bdad");
  const actual=progreso.findIndex(p=>!p.hecho);
  // Sendero de luces entre las islas.
  puntos.forEach(([x,y],i)=>{
    if(!i)return;
    const [px,py]=puntos[i-1];
    for(let k=0;k<=20;k++){
      const t=k/20,curva=Math.sin(t*Math.PI);
      const a=px+(x-px)*t+(px===x?(x>240?48:-48)*curva:0);
      const b=py+(y-py)*t-17-(py===y?13:0)*curva;
      disco(Math.round(a),Math.round(b),3,"#624366");
      disco(Math.round(a),Math.round(b),2,progreso[i-1].hecho?oro:"#f3dfde");
    }
  });
  puntos.forEach(([x,y],i)=>{
    const hecho=progreso[i]?.hecho??abierta;
    for(let k=0;k<7;k++){
      const ancho=49-k*5;
      r(x-ancho,y-13+k*4,ancho*2,4,k<2?"#6c995f":k%2?"#85415a":"#a4515b");
    }
    r(x-46,y-16,92,5,"#d8e780");
    flor(x-36,y-24);flor(x+36,y-24);
    if(i===0){casita(x,y-16);objeto(x,y-36,5)}
    if(i===1){flor(x-17,y-32,true);flor(x+18,y-32,true);objeto(x,y-39,1)}
    if(i===2){ctx.save();ctx.translate(x,y-16);ctx.scale(.7,.7);arbol(0,0);ctx.restore();objeto(x+18,y-27,6)}
    if(i===3){for(let k=-1;k<=1;k++)objeto(x+21*k,y-48+Math.abs(k)*14,7)}
    if(i===4){persona(x+9,y-16,false,-1,false,false,false);corazon(x-12,y-52)}
    if(i===5){
      disco(x,y-50,17,tinta);r(x-17,y-50,35,34,tinta);
      disco(x,y-50,14,oro);r(x-14,y-50,29,33,oro);
      r(x-11,y-51,23,34,hecho?"#fff5cd":"#ab4956");corazon(x,y-47);
      disco(x+7,y-28,2,crema);
    }
    if(i===(actual<0?5:actual))persona(x-30,y-16,true,1,false,false,false);
    if(hecho)corazon(x+32,y-62,rosa,2);
  });
}
function casita(x,y){
  r(x-21,y-31,42,31,"#fff2cb");
  for(let i=0;i<9;i++)r(x-10-2*i,y-49+i*2,20+i*4,2,i%2?"#c24b68":"#de6575");
  r(x-16,y-24,32,22,"#674273");
}
let estadoMapa="";
function mostrarMapa(){
  soltar();enMapa=true;finalizado=false;
  document.body.classList.add("enMapa");
  const puntos=puntosMapa();
  lienzo.width=480;
  lienzo.height=estrecho.matches?518:280;
  ilustrarMapa(puntos);
  $("#place").textContent=prueba?"Mapa · Prueba":"Nuestra aventura";
  $("#count").textContent=progreso.filter(p=>p.hecho).length+" / 5 niveles";
  $("#ruta").replaceChildren();
  puntos.forEach(([x,y],i)=>{
    const b=document.createElement("button"),p=progreso[i],hecho=p?.hecho??abierta;
    b.className="parada"+(hecho?" hecha":disponible(i)?" pink":"");
    b.disabled=!disponible(i);
    b.style.left=(x/4.8-(estrecho.matches?21.5:14.5))+"%";
    b.style.top=(y/lienzo.height*100)+"%";
    b.textContent=paradas[i].nombre;
    const accion=b.disabled?"🔒":hecho?"✓ Repetir":!p?"Abrir":p.guardado||p.ganados.length?"Seguir":"Jugar";
    const detalle=document.createElement("span");
    detalle.textContent=accion+" · "+fechaBreve(i);
    b.append(detalle);b.onclick=()=>iniciar(i);$("#ruta").append(b);
  });
  $("#guia").textContent=prueba?"Puedes probar cualquier nivel sin cambiar el progreso real.":"Cada nivel se abre a medianoche en Perú. Completa los cinco para abrir la puerta el 5 de enero.";
  estadoMapa=paradas.map((_,i)=>disponible(i)).join();
  $("#reloj").textContent=cuenta();
}
estrecho.onchange=()=>{if(enMapa)mostrarMapa()};
setInterval(()=>{
  if(enMapa){
    if(estadoMapa!==paradas.map((_,i)=>disponible(i)).join())mostrarMapa();
    $("#reloj").textContent=cuenta();
  }else if(finalizado&&menu.open)$("#espera").textContent=cuenta();
},1000);
mostrarMapa();requestAnimationFrame(cuadro);
