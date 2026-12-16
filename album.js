const buscar = selector => document.querySelector(selector);
const ventana = buscar("dialog");
const contenido = buscar("#contenido");
const prueba = false;
const clave = "entre-tu-y-yo-" + regalo.inicio + (prueba ? "-prueba" : "");
const calendario = buscar("#calendario");
const meses = ["ene","feb","mar","abr","may","jun","jul","ago","sep","oct","nov","dic"];
const fechas = dias.map((dia, indice) => {
  const fecha = new Date(regalo.inicio + "T00:00:00Z");
  fecha.setUTCDate(fecha.getUTCDate() + indice);
  return fecha.toISOString().slice(0,10);
});
const iconos = {
  cerrado: '<rect x="5" y="10" width="14" height="11" rx="3"/><path d="M8 10V7a4 4 0 0 1 8 0v3M12 15v2"/>',
  abierto: '<path d="M9 5l10 7-10 7Z" fill="currentColor"/>',
  hecho: '<path d="M4 12l6 6L20 6"/>',
  fecha: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v5m10-5v5M3 11h18"/>'
};
const icono = nombre => `<svg aria-hidden="true" viewBox="0 0 24 24">${iconos[nombre]}</svg>`;
function hoy() {
  return new Intl.DateTimeFormat("sv-SE", {timeZone: regalo.zona}).format(new Date());
}
function fechaCorta(fecha) {
  const [,mes,dia] = fecha.split("-");
  return Number(dia) + " " + meses[Number(mes)-1];
}
function crear(tipo, texto, clase, padre = contenido) {
  const elemento = document.createElement(tipo);
  elemento.className = clase || "";
  elemento.textContent = texto;
  padre.append(elemento);
  return elemento;
}
function boton(texto, accion, clase = "accion", padre) {
  const control = crear("button", texto, clase, padre);
  control.onclick = accion;
  return control;
}
function ilustrar(tipo, padre = contenido) {
  crear("div", "", "ilustra", padre).innerHTML = dibujo(tipo);
}
let progreso = {};
let almacenamiento = true;
try {
  const guardados = JSON.parse(localStorage.getItem(clave) || "{}");
  progreso = dias.map(dia=>guardados[dia.id]);
} catch {
  almacenamiento = false;
}
function guardar(indice, valor) {
  progreso[indice] = valor;
  try {
    const guardados = Object.fromEntries(dias.map((dia,i)=>[dia.id,progreso[i]]));
    localStorage.setItem(clave, JSON.stringify(guardados));
  } catch {
    almacenamiento = false;
  }
  pintar();
}
function cuentaReencuentro(fecha) {
  const dia = 86400000;
  const faltan = (Date.parse(regalo.reencuentro)-Date.parse(fecha))/dia;
  const espera = (Date.parse(regalo.reencuentro)-Date.parse(regalo.despedida))/dia;
  if (faltan < 0) return "5 de enero · Nuestro reencuentro ♡";
  if (faltan === 0) return "Después de " + espera + " días, hoy te abrazo ♡";
  if (faltan === 1) return "Mañana por fin te abrazo ♡";
  return "Faltan " + faltan + " días para volver a abrazarnos ♡";
}
function pintar() {
  calendario.replaceChildren();
  const fechaActual = hoy();
  buscar("#reencuentro").textContent = cuentaReencuentro(fechaActual);
  const ganados = dias.filter((dia,i) => progreso[i]).length;
  buscar("#cuenta").textContent = ganados + " de " + dias.length + " días";
  buscar("#progreso").max = dias.length;
  buscar("#progreso").value = ganados;
  buscar("#total").textContent = ganados;
  buscar("#final").hidden = ganados !== dias.length;
  buscar("#jardin").innerHTML = dibujo("flor") + "Mi jardín · " + ganados;
  dias.forEach((dia,i) => {
    const libre = prueba || fechaActual >= fechas[i];
    const estado = progreso[i] ? "ganado" : libre ? "lista" : "cerrada";
    const tarjeta = boton("", () => abrir(i), "tarjeta " + estado, calendario);
    const [numero, mes] = fechaCorta(fechas[i]).split(" ");
    crear("span","","fecha",tarjeta).innerHTML = `<b>${numero}</b> ${mes}`;
    const simbolo = progreso[i] ? "hecho" : libre ? "abierto" : "cerrado";
    crear("span","","estado",tarjeta).innerHTML = icono(simbolo);
    const arte = crear("span","","arte",tarjeta);
    if (progreso[i]) fotoEn(arte,dia.foto,dia.nombre);
    else arte.innerHTML = dibujo(dia.dibujo);
    crear("strong",dia.nombre,"",tarjeta);
    crear("small",progreso[i] ? "Ver vale" : libre ? "Jugar" : nombres[dia.juego],"",tarjeta);
    if (!libre) tarjeta.setAttribute("aria-label", tarjeta.innerText + " · Bloqueado");
  });
}
let sesion = 0;
let limpiarEscena;
function pararEscena() {
  limpiarEscena?.();
  limpiarEscena = null;
}
function mostrar(titulo, encima) {
  pararEscena();
  sesion++;
  contenido.replaceChildren();
  crear("div", encima, "etiqueta");
  crear("h2",titulo).id = "encabezado";
  if (!ventana.open) ventana.showModal();
  ventana.scrollTop = 0;
  buscar("#cerrar").focus({preventScroll:true});
}
function abrir(i) {
  const dia = dias[i];
  if (progreso[i]) return verVale(i);
  if (!prueba && hoy() < fechas[i]) {
    mostrar("Un poquito de paciencia…",dia.nombre);
    ilustrar("candado");
    const fecha = new Date(fechas[i]+"T00:00:00Z").toLocaleDateString("es-PE",{
      timeZone:"UTC",day:"numeric",month:"long"
    });
    crear("p", "Esta sorpresa se abre el " + fecha + " a medianoche (" + regalo.zona.split("/").pop() + ").");
    boton("Volver al calendario",()=>ventana.close());
    return;
  }
  jugar(i);
}
function ganar(i, eleccion = "") {
  guardar(i, {usado:false, eleccion});
  verVale(i,true);
  celebrar();
}
function verVale(i, nuevo = false) {
  const dia = dias[i];
  const vale = progreso[i];
  const etiqueta = nuevo ? "♥ ¡Ganaste un vale! ♥" : "Tu vale · " + fechaCorta(fechas[i]);
  mostrar(dia.premio, dia.aniversario || etiqueta);
  const marco = crear("div","");
  if (Array.isArray(vale.eleccion)) {
    marco.className = "tira";
    vale.eleccion.forEach(archivo=>fotoEn(marco,archivo,"Recuerdo elegido"));
  } else if (dia.foto) {
    const imagen = crear("img","","foto",marco);
    if (dia.album === primeraLlamada) imagen.classList.add("fotoDiscord");
    imagen.alt = "Nuestro recuerdo";
    imagen.onerror = () => {
      imagen.remove();
      ilustrar(dia.dibujo,marco);
    };
    imagen.src = "fotos/" + (dia.fotoVale || dia.foto);
  } else ilustrar(dia.dibujo,marco);
  if (vale.eleccion && !Array.isArray(vale.eleccion)) crear("strong","Tu elección · " + vale.eleccion);
  if (dia.aniversario) {
    const sobre = boton("",()=>{
      sobre.remove();
      carta.hidden = false;
      ventana.scrollTop = 0;
      celebrar();
    },"sobreAmor");
    crear("span","","",sobre).innerHTML = dibujo("carta");
    crear("strong","Abrir mi carta","",sobre);
    const carta = crear("p",dia.mensaje,"cartaFinal");
    carta.hidden = true;
    marco.className = "retratoAniversario";
  } else crear("p",dia.mensaje,"mensajeVale");
  if (dia.album) {
    const album = crear("details","","videosViaje");
    crear("summary",dia.album.titulo,"",album);
    const postal = crear("div","","postalViaje",album);
    album.ontoggle = ()=>{
      if (!album.open) postal.querySelector("video")?.pause();
      if (album.open && !postal.children.length) abrirPostales(dia.album,postal);
    };
  }
  if (dia.preguntaEspecial) preguntaBarranco(i);
  videosDelViaje(dia.videos,contenido);
  if (dia.navidad) sobreNavidad(dia.navidad);
  crear("em",regalo.firma + " ♡");
  if (dias.every((dia,n)=>progreso[n])) boton("Ver nuestra historia completa",()=>pelicula(true));
  boton("Ver mi jardín",jardin,"opcion");
  if (!almacenamiento) crear("p","El navegador solo conserva los vales durante esta sesión.");
  boton(vale.usado ? "✓ Canjeado · Deshacer" : "Marcar como canjeado",()=>{
    guardar(i,{...progreso[i], usado:!progreso[i].usado});
    verVale(i);
  });
  boton(dia.juego === "elige" ? "Cambiar de plan" : "Volver a jugar",()=>jugar(i),"opcion");
  boton("Mis vales",verVales,"opcion");
}
function verVales() {
  mostrar("Mis vales","Para disfrutar juntos");
  if (!dias.some((dia,i)=>progreso[i])) {
    ilustrar("carta");
    crear("p","Aquí se guardará cada sorpresa que ganes. Abre una fecha disponible para empezar.");
  }
  dias.forEach((dia,i)=>{
    if (!progreso[i]) return;
    const control = boton("",()=>verVale(i),"vale");
    fotoEn(control,dia.foto,dia.nombre);
    crear("span",dia.premio + (progreso[i].usado ? " · Canjeado" : " · Disponible"),"",control);
  });
  boton("Volver al calendario",()=>ventana.close());
}

// Sonidos creados en el navegador, sin archivos de música externos.
let audio;
function nota(frecuencia, duracion = .38, volumen = .09) {
  audio ||= new AudioContext();
  if (audio.state === "suspended") audio.resume();
  const tono = audio.createOscillator();
  const nivel = audio.createGain();
  const tiempo = audio.currentTime;
  tono.frequency.value = frecuencia;
  nivel.gain.setValueAtTime(0,tiempo);
  nivel.gain.linearRampToValueAtTime(volumen,tiempo+.025);
  nivel.gain.exponentialRampToValueAtTime(.0001,tiempo+duracion);
  tono.connect(nivel).connect(audio.destination);
  tono.start();
  tono.stop(tiempo+duracion);
}
let musica;
buscar("#sonido").onclick = function() {
  if (musica) {
    clearInterval(musica);
    musica = null;
  } else {
    const notas = [262,392,494,587,523,392,330,392,220,330,440,523,494,392,330,294];
    let paso = 0;
    const tocar = () => {
      const video = contenido.querySelector("video");
      if (!video || video.paused || video.muted) nota(notas[paso++ % notas.length],1.4,.035);
    };
    tocar();
    musica = setInterval(tocar,540);
  }
  this.setAttribute("aria-pressed",String(Boolean(musica)));
};
buscar("#cerrar").onclick = () => {
  pararEscena();
  ventana.close();
};
ventana.onclose = () => {
  if (ventana.open) return;
  pararEscena();
  sesion++;
};
buscar("#vales").onclick = verVales;
buscar("#modo").hidden = !prueba;
buscar("#logo").innerHTML = dibujo("carta");
const pareja = buscar("#pareja");
fotoEn(pareja,regalo.portada,"De tu mano","postal primera");
fotoEn(pareja,regalo.segundaFoto,"Margarita con girasoles","postal segunda");
crear("div","","ositos",pareja).innerHTML = portada();
buscar("#jardin").onclick = jardin;
buscar("#viajes").onclick = ()=>ruta();
buscar("#aventura").onclick = ()=>location.href="kilometros.html";
buscar("#final").onclick = ()=>pelicula(true);
buscar("#para").textContent = regalo.dedicatoria;
buscar("#titulo").textContent = regalo.titulo;
buscar("#intro").textContent = regalo.bienvenida;
buscar("#firma").textContent = regalo.firma + " ♡";
buscar("#fechas").innerHTML = icono("fecha") + fechaCorta(fechas[0]) + " — " + fechaCorta(fechas.at(-1));
pintar();
let ultimaFecha = hoy();
setInterval(()=>{
  if (ultimaFecha !== hoy()) {
    ultimaFecha = hoy();
    pintar();
  }
},10000);
window.onhashchange = () => location.reload();
