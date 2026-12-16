// Fotos, jardín y actividades de los dos viajes. Los textos se editan en personaliza.js.
function fotoEn(padre, archivo, descripcion, clase = "") {
  const foto = crear("img","",clase,padre);
  foto.alt = descripcion;
  foto.onerror = () => {
    foto.remove();
    crear("span","♡","sinFoto",padre);
  };
  foto.src = "fotos/" + archivo;
  return foto;
}

function celebrar() {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  for (let n=0; n<15; n++) {
    const petalo = crear("span",n%3 ? "♥" : "✿","petalo");
    petalo.style.left = Math.random()*93 + "%";
    petalo.style.animationDelay = Math.random()*.8 + "s";
    petalo.onanimationend = ()=>petalo.remove();
  }
}

function jardin() {
  mostrar("El jardín de Margarita","Una flor por cada recuerdo");
  const cantidad = dias.filter((d,i)=>progreso[i]).length;
  crear("p",cantidad ? "Toca una flor para leer por qué me encantas." : "Con cada juego que completes, aquí crecerá una flor con una foto y un motivo por el que te quiero.");
  const campo = crear("div","","campo");
  dias.forEach((dia,i)=>{
    const planta = boton("",()=>{
      mostrar(dia.motivo,"Flor del " + fechaCorta(fechas[i]));
      fotoEn(contenido,dia.foto,dia.nombre,"foto");
      boton("Leer el vale",()=>verVale(i));
      boton("Volver al jardín",jardin,"opcion");
    },"",campo);
    planta.disabled = !progreso[i];
    planta.setAttribute("aria-label",fechaCorta(fechas[i]) + (planta.disabled ? " · Semilla" : " · Ver flor"));
    const tono = ["#ffabbc","#fffdf2","#ffc66a","#cfb3ed","#ff998c"][i%5];
    planta.innerHTML = dibujo("flor").replace("#ffabbc",tono);
    crear("small",fechaCorta(fechas[i]),"",planta);
  });
  if (cantidad === dias.length) boton("Ver nuestra historia completa",()=>pelicula(true));
  boton("Volver al calendario",()=>ventana.close(),"opcion");
}

function videosDelViaje(videos, padre) {
  if (!videos?.length) return;
  const grupo = crear("details","","videosViaje",padre);
  const titulo = videos.length===1 ? (videos[0].boton || "▶ Ver este recuerdo") : "▶ Ver videos del viaje (" + videos.length + ")";
  crear("summary",titulo,"",grupo);
  const reproductor = crear("video","","",grupo);
  reproductor.playsInline = true;
  reproductor.controls = true;
  reproductor.preload = "metadata";
  const pie = crear("p","","",grupo);
  const controles = crear("div","","",grupo);
  controles.hidden = videos.length===1;
  const botones = videos.map((clip,n)=>boton("Video " + (n+1),()=>elegir(n),"opcion",controles));
  function elegir(n) {
    reproductor.pause();
    reproductor.src = "fotos/" + videos[n].archivo;
    pie.textContent = videos[n].pie;
    botones.forEach((b,k)=>b.setAttribute("aria-pressed",String(n===k)));
  }
  grupo.ontoggle = ()=>{
    if (!grupo.open) reproductor.pause();
    else if (!reproductor.hasAttribute("src")) elegir(0);
  };
  reproductor.onerror = ()=>pie.textContent = "No se pudo abrir este video. Prueba con el siguiente.";
  limpiarEscena = ()=>reproductor.pause();
}

// La miniatura sale del propio clip, sin reproducirlo ni pedir una foto aparte.
function miniaturaVideo(control, archivo, etiqueta) {
  control.classList.add("miniVideo");
  control.setAttribute("aria-label",etiqueta);
  const clip = document.createElement("video");
  clip.muted = true;
  clip.playsInline = true;
  clip.preload = "metadata";
  function liberar() {
    clip.onloadedmetadata = clip.onseeked = clip.onerror = null;
    clip.removeAttribute("src");
    clip.load();
  }
  clip.onerror = liberar;
  clip.onloadedmetadata = ()=>{
    if (!control.isConnected || !clip.videoWidth) return liberar();
    clip.currentTime = Math.min(0.5,clip.duration / 2);
  };
  clip.onseeked = ()=>{
    try {
      if (!control.isConnected) return;
      const lienzo = document.createElement("canvas");
      lienzo.width = lienzo.height = 150;
      const w = clip.videoWidth, h = clip.videoHeight, lado = Math.min(w,h);
      lienzo.getContext("2d").drawImage(clip,(w-lado)/2,(h-lado)/2,lado,lado,0,0,150,150);
      control.append(lienzo);
    } finally {
      liberar();
    }
  };
  clip.src = "fotos/" + archivo;
}

function abrirPostales(viaje, postal) {
  pararEscena();
  postal.replaceChildren();
  if (!postal.closest("details")) crear("h3",viaje.titulo,"",postal);
  const marco = crear("div","","marcoViaje",postal);
  const controles = crear("div","","pasarFotos",postal);
  const anterior = boton("‹",()=>pasar(-1),"",controles);
  anterior.setAttribute("aria-label","Recuerdo anterior");
  const cuenta = crear("span","","",controles);
  const siguiente = boton("›",()=>pasar(1),"",controles);
  siguiente.setAttribute("aria-label","Recuerdo siguiente");
  const frase = crear("p","","",postal);
  frase.setAttribute("aria-live","polite");
  const miniaturas = crear("div","","miniaturas",postal);
  let indice = 0;
  const botones = viaje.postales.map((item,n)=>{
    const control = boton("",()=>ver(n),"",miniaturas);
    const etiqueta = (item.video ? "Video " : "Foto ") + (n+1) + " de " + viaje.destino;
    if (item.video) miniaturaVideo(control,item.video,etiqueta);
    else {
      const imagen = fotoEn(control,item.foto,etiqueta);
      imagen.style.transform = "rotate(" + (item.giro || 0) + "deg)";
    }
    return control;
  });
  function ver(n) {
    indice = n;
    const item = viaje.postales[n];
    marco.querySelector("video")?.pause();
    marco.replaceChildren();
    if (item.video) {
      const video = crear("video","","",marco);
      video.controls = true;
      video.playsInline = true;
      video.preload = "metadata";
      video.setAttribute("aria-label",item.texto);
      video.src = "fotos/" + item.video;
    } else {
      const imagen = fotoEn(marco,item.foto,item.texto);
      imagen.style.transform = "rotate(" + (item.giro || 0) + "deg)";
    }
    cuenta.textContent = (n+1) + " / " + botones.length;
    frase.textContent = item.texto;
    botones.forEach((control,k)=>control.setAttribute("aria-pressed",String(n===k)));
    miniaturas.scrollLeft = botones[n].offsetLeft - (miniaturas.clientWidth - botones[n].clientWidth)/2;
  }
  function pasar(salto) {
    ver((indice+salto+botones.length)%botones.length);
  }
  let inicio;
  marco.ontouchstart = evento=>inicio = evento.touches[0].clientX;
  marco.ontouchend = evento=>{
    if (viaje.postales[indice].video) return;
    const distancia = evento.changedTouches[0].clientX - inicio;
    if (Math.abs(distancia)>45) pasar(distancia<0 ? 1 : -1);
  };
  ver(0);
  videosDelViaje(viaje.videos,postal);
  if (viaje.postales.some(item=>item.video)) {
    const limpiarVideos = limpiarEscena;
    limpiarEscena = ()=>{
      marco.querySelector("video")?.pause();
      limpiarVideos?.();
    };
  }
}

function ruta(finalizar) {
  mostrar("Dos ciudades, un abrazo","Nuestra historia");
  crear("p",finalizar ? "Visita las tres etapas para abrir tu vale." : "Recorre nuestros recuerdos de agosto a octubre.");
  const mapa = crear("div","","ruta");
  const postal = crear("div","","postalViaje");
  const vistas = new Set();
  const seguir = boton(finalizar ? "Abrir mi vale" : "Volver al calendario",()=>finalizar ? finalizar() : ventana.close());
  seguir.hidden = Boolean(finalizar);
  viajes.forEach(viaje=>{
    const parada = boton(viaje.destino,()=>{
      vistas.add(viaje);
      parada.classList.add("visitada");
      mapa.querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",String(b===parada)));
      abrirPostales(viaje,postal);
      if (vistas.size === viajes.length) seguir.hidden = false;
    },"",mapa);
  });
}

function lugar(dia,finalizar) {
  crear("p",dia.pregunta);
  const imagen = fotoEn(contenido,dia.foto,dia.nombre,"mini borrosa");
  const pista = crear("p","");
  dia.opciones.forEach(ciudad=>boton(ciudad,()=>{
    if (ciudad === dia.respuesta) finalizar();
    else {
      imagen.classList.remove("borrosa");
      pista.textContent = "Mira la foto más de cerca y prueba otra vez.";
    }
  },"opcion"));
}

function caras(dia,finalizar) {
  crear("p","Encuentra la misma expresión en las cuatro fotos.");
  const objetivo = fotoEn(contenido,dia.fichas[0],"Busca esta expresión","mini");
  const mesa = crear("div","","caras");
  const aviso = crear("p","1 de 3");
  const turnos = mezclar(dia.fichas).slice(0,3);
  let turno = 0;
  function ronda() {
    objetivo.src = "fotos/" + turnos[turno];
    mesa.replaceChildren();
    mezclar(dia.fichas).forEach((archivo,n)=>{
      const opcion = boton("",()=>{
        if (archivo !== turnos[turno]) {
          aviso.textContent = "Casi… fíjate en la mirada.";
          return;
        }
        turno++;
        if (turno === turnos.length) return finalizar();
        aviso.textContent = turno+1 + " de 3";
        ronda();
      },"",mesa);
      fotoEn(opcion,archivo,"Opción " + (n+1));
    });
  }
  ronda();
}

function ositoOculto(dia,finalizar) {
  crear("p","Hay un osito escondido en esta vista. Tócalo para encontrar tu sorpresa.");
  const fondo = crear("div","","escondite");
  fotoEn(fondo,dia.foto,dia.nombre);
  const oso = boton("",()=>finalizar(),"oso",fondo);
  oso.innerHTML = portada();
  oso.setAttribute("aria-label","Osito escondido");
  boton("Dame una pista",()=>oso.classList.add("pista"),"opcion");
}

function cultivar(dia,finalizar) {
  const huerto = crear("div","","huerto");
  const planta = crear("div","","planta",huerto);
  planta.innerHTML = dibujo("flor").replace("#ffabbc","#ffcf44").replace("#ffcf64","#88512c");
  crear("div","♡","maceta",huerto);
  const aviso = crear("p","Riega la maceta tres veces para que florezca tu regalo.");
  aviso.setAttribute("aria-live","polite");
  let gotas = 0;
  const regar = boton("Regar la maceta",()=>{
    gotas++;
    planta.style.transform = "scale(" + gotas/3 + ")";
    aviso.textContent = ["","¡Ya asoma el primer brote!","Una gotita más…","Un girasol para mi Margarita."][gotas];
    if (gotas === 3) {
      regar.textContent = "Abrir mi regalo";
      regar.onclick = ()=>{
        huerto.remove();
        aviso.remove();
        regar.remove();
        raspar(dia,finalizar);
      };
    }
  });
}

function sobreNavidad(navidad) {
  const caja = crear("section","","navidad");
  crear("div","✦  Nuestra primera Navidad  ✦","etiqueta",caja);
  const sobre = boton("",abrirCarta,"sobreNavidad",caja);
  crear("span","","",sobre).innerHTML = dibujo("carta");
  const estado = crear("strong","Un sobre para ti, Margarita","",sobre);
  estado.setAttribute("aria-live","polite");
  const aviso = crear("small","Se abre el 25 de diciembre a las 00:00, hora de Perú.","",caja);
  const reloj = crear("div","","relojNavidad",caja);
  reloj.setAttribute("role","timer");
  const apertura = Date.parse(navidad.apertura);
  let simulacion;
  let temporizador;
  const probar = prueba ? boton("Probar la medianoche",()=>{
    simulacion = Date.now()+5000;
    probar.remove();
    clearTimeout(temporizador);
    actualizar();
  },"opcion",caja) : null;

  function actualizar() {
    if (!ventana.open || !caja.isConnected) return;
    const falta = (simulacion ?? apertura) - Date.now();
    sobre.disabled = falta > 0;
    if (!sobre.disabled) {
      aviso.remove();
      reloj.remove();
      probar?.remove();
      estado.textContent = "Toca aquí para abrir tu carta ♡";
      return;
    }
    const segundos = Math.ceil(falta/1000);
    const dias = Math.floor(segundos/86400);
    const cifras = [Math.floor(segundos/3600)%24, Math.floor(segundos/60)%60, segundos%60];
    reloj.textContent = (dias ? dias + (dias===1 ? " día · " : " días · ") : "") +
      cifras.map(n=>String(n).padStart(2,"0")).join(":");
    temporizador = setTimeout(actualizar, falta%1000 || 1000);
  }
  function abrirCarta() {
    if (Date.now() < (simulacion ?? apertura)) return;
    sobre.remove();
    const titulo = crear("h3",navidad.titulo,"",caja);
    crear("p",navidad.carta,"mensajeVale",caja);
    titulo.tabIndex = -1;
    titulo.focus({preventScroll:true});
    caja.scrollIntoView({block:"start"});
    celebrar();
  }
  actualizar();
}

function preguntaBarranco(i) {
  const caja = crear("div","","preguntaMar");
  const titulo = crear("h3",dias[i].preguntaEspecial,"",caja);
  titulo.setAttribute("aria-live","polite");
  function mostrarRespuesta(respuesta) {
    caja.replaceChildren(titulo);
    crear("p",respuesta,"",caja);
    const diasJuntos = Math.round((Date.parse(hoy())-Date.parse(regalo.desde))/86400000);
    if (diasJuntos >= 0) crear("strong",diasJuntos + " días desde aquel 4 de agosto ♡","",caja);
    if (prueba) boton("Probar otra respuesta",mostrarOpciones,"opcion",caja);
  }
  function mostrarOpciones() {
    caja.replaceChildren(titulo);
    titulo.textContent = dias[i].preguntaEspecial;
    for (const opcion of ["Sí, mil veces","En esta y en todas mis vidas"]) {
      boton(opcion,()=>{
        guardar(i,{...progreso[i],respuesta:opcion});
        mostrarRespuesta(opcion);
        caja.scrollIntoView({block:"center"});
        celebrar();
      },"opcion",caja);
    }
    boton("No, ahí nomás, no gracias",()=>{
      caja.replaceChildren(titulo);
      titulo.textContent = "¿Cómo que no, conchatumare?";
      boton("Elegir otra respuesta",()=>{
        mostrarOpciones();
        caja.querySelector("button").focus();
      },"opcion",caja).focus();
    },"opcion",caja);
  }
  if (progreso[i].respuesta) mostrarRespuesta(progreso[i].respuesta);
  else mostrarOpciones();
}

function raspar(dia,finalizar) {
  crear("p","Desliza el dedo o el ratón sobre la tarjeta para descubrir la foto.");
  const tarjeta = crear("div","","raspa");
  fotoEn(tarjeta,dia.foto,dia.nombre);
  const capa = crear("canvas","","",tarjeta);
  capa.width = 300;
  capa.height = 340;
  const pincel = capa.getContext("2d");
  pincel.fillStyle = "#f4abb9";
  pincel.fillRect(0,0,300,340);
  pincel.fillStyle = "#fff2dc";
  pincel.font = "26px serif";
  for (let x=10;x<300;x+=45) {
    for (let y=30;y<340;y+=46) pincel.fillText("✿",x,y);
  }
  pincel.globalCompositeOperation = "destination-out";
  const zonas = new Set();
  function borrar(evento) {
    if (!capa.hasPointerCapture(evento.pointerId)) return;
    const caja = capa.getBoundingClientRect();
    const x = (evento.clientX-caja.left)*300/caja.width;
    const y = (evento.clientY-caja.top)*340/caja.height;
    if (x<0 || x>=300 || y<0 || y>=340) return;
    pincel.beginPath();
    pincel.arc(x,y,36,0,2*Math.PI);
    pincel.fill();
    zonas.add(Math.floor(x/50) + 6*Math.floor(y/50));
    if (zonas.size >= 16) revelar();
  }
  capa.onpointerdown = evento=>{
    capa.setPointerCapture(evento.pointerId);
    borrar(evento);
  };
  capa.onpointermove = borrar;
  function revelar() {
    capa.remove();
    control.textContent = "Leer mi sorpresa";
    control.onclick = ()=>finalizar();
  }
  const control = boton("Descubrir sin raspar",revelar,"opcion");
}

function sobres(finalizar) {
  mostrar("Abre cuando…","Cartas para ti");
  const hoja = crear("div","");
  const lista = crear("div","");
  const seguir = boton("Abrir el vale",()=>finalizar());
  seguir.hidden = true;
  cartas.forEach(carta=>boton(carta.titulo,()=>{
    pararEscena();
    hoja.replaceChildren();
    if (carta.video) {
      const video = crear("video","","videoCarta",hoja);
      video.controls = true;
      video.playsInline = true;
      video.preload = "metadata";
      video.setAttribute("aria-label","Nuestro chat de Valorant");
      video.src = "fotos/" + carta.video + "#t=0.1";
      limpiarEscena = ()=>video.pause();
    } else fotoEn(hoja,carta.foto,carta.titulo,"mini");
    crear("p",carta.texto,"",hoja);
    seguir.hidden = false;
  },"opcion",lista));
}

function cabina(dia,finalizar) {
  crear("p","Elige tres fotos para tu tira de fin de año.");
  const mesa = crear("div","","cabina");
  const elegidas = [];
  const imprimir = boton("Ver mi tira",()=>{
    mostrar("Nuestro año","Tres instantes contigo");
    const tira = crear("div","","tira");
    elegidas.forEach(archivo=>fotoEn(tira,archivo,"Recuerdo elegido"));
    crear("em","Lima ♥ Arequipa","",tira);
    boton("Guardar en mi vale",()=>finalizar(elegidas.slice()));
    boton("Elegir otras fotos",()=>jugar(dias.indexOf(dia)),"opcion");
  });
  imprimir.disabled = true;
  dia.fichas.forEach((archivo,n)=>{
    const ficha = boton("",()=>{
      const posicion = elegidas.indexOf(archivo);
      if (posicion >= 0) elegidas.splice(posicion,1);
      else if (elegidas.length<3) elegidas.push(archivo);
      ficha.setAttribute("aria-pressed",String(elegidas.includes(archivo)));
      imprimir.disabled = elegidas.length !== 3;
    },"",mesa);
    fotoEn(ficha,archivo,"Foto " + (n+1));
  });
}

// Proyección de fotos y clips locales. Cambiar de pantalla detiene la reproducción.
function pelicula(completa,finalizar) {
  mostrar(completa ? "El jardín floreció" : "Nuestra película","Lima ♥ Arequipa");
  const escenas = infancia.map(item=>({archivo:item.foto,pie:item.texto}));
  const corte = dias.findIndex(dia=>dia.juego==="cine");
  for (const dia of (completa ? dias : dias.slice(0,corte))) {
    if (!escenas.some(escena=>escena.archivo===dia.foto)) {
      escenas.push({archivo:dia.foto,pie:dia.motivo});
    }
    for (const postal of dia.fotosPelicula || []) {
      escenas.push({archivo:postal.foto,pie:postal.texto});
    }
    if (dia.juego==="raspa") {
      escenas.push({archivo:regalo.pelicula[1],pie:"Un ramo para mi Margarita."});
    }
    if (dia.album) {
      for (const postal of dia.album.postales) {
        const archivo = postal.video || postal.foto;
        if (!escenas.some(escena=>escena.archivo===archivo)) escenas.push({archivo,pie:postal.texto,giro:postal.giro});
      }
    }
    if (dia.album?.postales.some(p=>p.video===videosArequipa[0].archivo)) {
      if (completa) {
        for (const foto of momentos) {
          if (!escenas.some(escena=>escena.archivo===foto.foto)) escenas.push({archivo:foto.foto,pie:foto.texto});
        }
      }
      escenas.push({archivo:regalo.pelicula[0],pie:"Un segundo que volvería a vivir."});
    }
    if (dia.videos) escenas.push(...dia.videos);
  }
  let actual = 0;
  const pantalla = crear("div","","pantalla");
  const pie = crear("p","");
  const controles = crear("div","","controles");
  const anterior = boton("‹",()=>cambiar(-1),"opcion",controles);
  anterior.setAttribute("aria-label","Anterior");
  const play = boton("Reproducir",alternar,"opcion",controles);
  const siguiente = boton("›",()=>cambiar(1),"opcion",controles);
  siguiente.setAttribute("aria-label","Siguiente");
  const contador = crear("small","");
  let reproduciendo = false;
  let musicaPropia = false;
  let reloj;
  function pausar() {
    clearTimeout(reloj);
    const video = pantalla.querySelector("video");
    if (video) {
      video.pause();
      video.controls = true;
    }
    reproduciendo = false;
    play.textContent = "Reproducir";
    if (musicaPropia && musica) buscar("#sonido").click();
    musicaPropia = false;
  }
  limpiarEscena = pausar;
  function alternar() {
    if (reproduciendo) return pausar();
    if (play.textContent === "Volver a ver") actual = 0;
    reproduciendo = true;
    play.textContent = "Pausa";
    if (!musica && window.AudioContext) {
      buscar("#sonido").click();
      musicaPropia = true;
    }
    const video = pantalla.querySelector("video");
    if (video) reproducirVideo(video);
    else proyectar();
  }
  function cambiar(paso) {
    if (!reproduciendo) play.textContent = "Reproducir";
    actual = (actual + paso + escenas.length) % escenas.length;
    proyectar();
  }
  function avanzar() {
    if (!reproduciendo) return;
    if (actual === escenas.length-1) {
      pausar();
      play.textContent = "Volver a ver";
    } else cambiar(1);
  }
  function reproducirVideo(video) {
    video.controls = false;
    video.play().catch(()=>{
      if (video.isConnected && reproduciendo) pausar();
    });
  }
  function proyectar() {
    clearTimeout(reloj);
    pantalla.querySelector("video")?.pause();
    pantalla.replaceChildren();
    const escena = escenas[actual];
    pie.textContent = escena.pie;
    contador.textContent = (actual+1) + " / " + escenas.length;
    if (escena.archivo.endsWith(".mp4")) {
      const video = crear("video","","",pantalla);
      video.playsInline = true;
      video.muted = true;
      video.controls = !reproduciendo;
      video.src = "fotos/" + escena.archivo;
      video.onended = ()=>{if (video.isConnected) avanzar()};
      if (reproduciendo) reproducirVideo(video);
    } else {
      const imagen = fotoEn(pantalla,escena.archivo,escena.pie);
      if (escena.giro) {
        imagen.style.transform = "rotate(" + escena.giro + "deg)";
        imagen.style.maxWidth = "36dvh";
        imagen.style.margin = "auto";
      }
      if (reproduciendo) reloj = setTimeout(avanzar,3500);
    }
  }
  proyectar();
  if (completa) {
    crear("p",dias.at(-1).mensaje,"cartaFinal");
    crear("em",regalo.firma + " ♡");
    boton("Volver a mis flores",jardin);
    celebrar();
  } else boton("Abrir mi vale",()=>finalizar());
}
