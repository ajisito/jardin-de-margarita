const nombres = {
  trivia:"Preguntas para ti",
  palabra:"Adivinanza", memoria:"Memoria", melodia:"Eco musical",
  puzzle:"Rompecabezas", oso:"Busca al osito", orden:"Letras revueltas",
  caras:"Elige la expresión", lugar:"Adivina el lugar", raspa:"Cultiva tu girasol",
  cabina:"Fotomatón", cartas:"Cartas para ti", ruta:"Mapa de viaje", cine:"Cine para dos", elige:"Elige tu plan"
};
function mezclar(lista) {
  const copia = [...lista];
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i+1));
    [copia[i],copia[j]] = [copia[j],copia[i]];
  }
  return copia;
}
function normalizar(texto) {
  return texto.trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");
}
function jugar(i) {
  const dia = dias[i];
  mostrar(dia.nombre,fechaCorta(fechas[i]) + " · " + nombres[dia.juego]);
  const partida = sesion;
  // Ignora los temporizadores de un juego si la persona ya lo cerró.
  function despues(ms, accion) {
    setTimeout(()=>{
      if (ventana.open && sesion === partida) accion();
    },ms);
  }
  function tablero(clase = "") {
    return crear("div","","tablero " + clase);
  }
  function estado(texto) {
    const aviso = crear("p",texto);
    aviso.id = "estado";
    aviso.setAttribute("aria-live","polite");
    return aviso;
  }
  function finalizar(eleccion) {
    if (progreso[i]) {
      if (eleccion) guardar(i,{...progreso[i], eleccion});
      verVale(i);
    } else ganar(i,eleccion);
  }

  function trivia() {
    let turno = 0;
    const total = dia.preguntas.length;
    const panel = crear("div","","trivia");
    crear("strong",dia.tema,"",panel);
    const dibujoPregunta = crear("div","","triviaDibujo",panel);
    const cuenta = crear("small","","",panel);
    const avance = crear("div","","triviaAvance",panel);
    avance.setAttribute("aria-hidden","true");
    const marcas = dia.preguntas.map(()=>crear("span","","",avance));
    const pregunta = crear("h3","","",panel);
    pregunta.tabIndex = -1;
    const opciones = crear("div","","",panel);
    const aviso = estado("");
    const seguir = boton("",()=>{
      if (turno === total) return finalizar();
      presentar();
      pregunta.focus();
    });
    function presentar() {
      const actual = dia.preguntas[turno];
      dibujoPregunta.innerHTML = dibujo(actual.icono);
      cuenta.textContent = "Pregunta " + (turno+1) + " de " + total;
      pregunta.textContent = actual.pregunta;
      opciones.replaceChildren();
      seguir.hidden = true;
      aviso.textContent = "";
      for (const texto of mezclar([actual.respuesta,...actual.alternativas])) {
        const opcion = boton(texto,()=>{
          if (texto !== actual.respuesta) {
            opcion.disabled = true;
            aviso.textContent = "Esa no, amor. Prueba otra vez ♡";
            return;
          }
          for (const b of opciones.children) b.disabled = true;
          opcion.classList.add("acierto");
          opcion.textContent = "✓ " + texto;
          marcas[turno].classList.add("acierto");
          turno++;
          aviso.textContent = turno===total ? "¡Me conoces bien, amor! Tu vale está listo. ♡" : "¡Esa sí, amor! ♡";
          seguir.textContent = turno===total ? "Abrir mi vale" : "Siguiente pregunta";
          seguir.hidden = false;
          seguir.focus();
        },"opcion",opciones);
      }
    }
    presentar();
  }
  function palabra() {
    if (dia.vuelo) {
      const vuelo = crear("div","","vuelo");
      crear("span",dia.vuelo[0],"",vuelo);
      crear("span","✈","avion",vuelo);
      crear("span",dia.vuelo[1],"",vuelo);
    }
    fotoEn(contenido,dia.foto,dia.nombre,"mini");
    crear("p",dia.pista);
    const formulario = crear("form","");
    const entrada = crear("input","","",formulario);
    const palabras = dia.respuesta.split(/\s+/);
    entrada.placeholder = palabras.length > 1 ? palabras.length + " palabras" : dia.respuesta.length + " letras";
    entrada.setAttribute("aria-label","Tu respuesta");
    entrada.autocomplete = "off";
    crear("button","Comprobar","accion",formulario);
    const aviso = estado("");
    let pistas = 0;
    formulario.onsubmit = evento => {
      evento.preventDefault();
      if (normalizar(entrada.value).replace(/\s+/g, " ") === normalizar(dia.respuesta)) return finalizar();
      while (dia.respuesta[pistas] === " ") pistas++;
      pistas = Math.min(pistas+1,dia.respuesta.length);
      const faltan = dia.respuesta.slice(pistas).replace(/ /g, "\u00a0\u00a0").replace(/\S/g, " _");
      aviso.textContent = "Otra oportunidad ♡  " + dia.respuesta.slice(0,pistas).toUpperCase() + faltan;
      entrada.select();
    };
    entrada.focus();
  }
  function memoria() {
    crear("p","Voltea dos cartas por turno y encuentra las seis parejas.");
    const mesa = tablero();
    const fichas = dia.fichas;
    let primera = null;
    let esperando = false;
    let parejas = 0;
    mezclar([...fichas,...fichas]).forEach((tipo,n)=>{
      const ficha = boton("?",()=>{
        if (esperando || primera === ficha) return;
        ficha.textContent = "";
        fotoEn(ficha,tipo,"Pareja " + (fichas.indexOf(tipo)+1));
        ficha.setAttribute("aria-label","Pareja " + (fichas.indexOf(tipo)+1));
        if (!primera) {
          primera = ficha;
          return;
        }
        if (primera.getAttribute("aria-label") === ficha.getAttribute("aria-label")) {
          for (const pieza of [primera,ficha]) {
            pieza.disabled = true;
            pieza.className = "hecha";
          }
          primera = null;
          parejas++;
          aviso.textContent = parejas + " de 6 parejas";
          if (parejas === 6) despues(450,finalizar);
        } else {
          esperando = true;
          despues(800,()=>{
            for (const pieza of [primera,ficha]) {
              pieza.textContent = "?";
              pieza.setAttribute("aria-label",pieza.title);
            }
            primera = null;
            esperando = false;
          });
        }
      },"",mesa);
      ficha.title = "Carta " + (n+1);
      ficha.setAttribute("aria-label",ficha.title);
    });
    const aviso = estado("0 de 6 parejas");
  }
  function puzzle() {
    const lado = dia.lado;
    crear("p","Toca dos piezas para intercambiarlas. Ordena la imagen del 1 al " + lado*lado + ".");
    const mesa = tablero("puzzle");
    mesa.style.setProperty("--lado", lado);
    const orden = Array.from({length:lado*lado},(_,n)=>n);
    let piezas = mezclar(orden);
    if (piezas.every((valor,n)=>valor===n)) piezas.reverse();
    let seleccion = null;
    let conFoto = false;
    let completo = false;
    function pintarPiezas() {
      mesa.replaceChildren();
      piezas.forEach((valor,n)=>{
        const pieza = boton("",()=>{
          if (completo) return;
          if (seleccion === null) {
            seleccion = n;
            pieza.className = "activa";
            return;
          }
          [piezas[n],piezas[seleccion]] = [piezas[seleccion],piezas[n]];
          seleccion = null;
          completo = piezas.every((v,k)=>v===k);
          pintarPiezas();
          if (completo) despues(700,finalizar);
        }, seleccion === n ? "activa" : "",mesa);
        pieza.setAttribute("aria-label","Pieza " + (valor+1));
        if (conFoto) {
          crear("img","","",pieza).src = "fotos/" + dia.foto;
        } else pieza.innerHTML = portada().replace("<svg ", '<svg preserveAspectRatio="xMidYMid slice" ');
        const imagen = pieza.firstElementChild;
        imagen.style.left = -(valor%lado)*100 + "%";
        imagen.style.top = -Math.floor(valor/lado)*100 + "%";
        if (!completo) crear("span",valor+1,"numero",pieza);
      });
    }
    pintarPiezas();
    if (dia.foto) {
      const foto = new Image();
      foto.onload = ()=>{
        conFoto = true;
        mesa.style.setProperty("--proporcion",foto.naturalWidth / foto.naturalHeight);
        pintarPiezas();
      };
      foto.src = "fotos/" + dia.foto;
    }
  }
  function melodia() {
    fotoEn(contenido,dia.foto,dia.nombre,"mini");
    crear("p","Mira qué botones se iluminan y repite la secuencia. Puedes jugar sin sonido.");
    const mesa = tablero();
    const tonos = [262,330,392,523];
    const secuencia = mezclar([0,1,2,3]);
    let turno = 0;
    let mostrando = false;
    function iluminar(n) {
      teclas[n].classList.add("activa");
      despues(340,()=>teclas[n].classList.remove("activa"));
      if (window.AudioContext) nota(tonos[n]);
    }
    const teclas = tonos.map((tono,n)=>boton(n+1,()=>{
      if (mostrando) return;
      iluminar(n);
      if (n !== secuencia[turno]) {
        turno = 0;
        aviso.textContent = "Casi… prueba de nuevo desde el inicio.";
      } else {
        turno++;
        aviso.textContent = turno + " de 4 notas";
        if (turno===4) {
          mostrando = true;
          repetir.disabled = true;
          despues(450,finalizar);
        }
      }
    },"",mesa));
    const aviso = estado("Pulsa para escuchar las cuatro notas.");
    const repetir = boton("Tocar melodía",()=>{
      mostrando = true;
      turno = 0;
      repetir.disabled = true;
      aviso.textContent = "Mira la secuencia…";
      secuencia.forEach((n,k)=>despues(k*650,()=>iluminar(n)));
      despues(2600,()=>{
        mostrando = false;
        repetir.disabled = false;
        repetir.textContent = "Repetir melodía";
        aviso.textContent = "¡Tu turno!";
      });
    });
  }
  function orden() {
    if (dia.fotosJuego) {
      const fotos = crear("div","","infancia");
      dia.fotosJuego.forEach(item=>fotoEn(fotos,item.foto,item.texto));
    } else fotoEn(contenido,dia.foto,dia.nombre,"mini");
    crear("p","Antes de continuar, mira a mi enamorada de chiquita. ♡");
    crear("p","¿A donde viniste después de vernos por Discord? Ordena las letras.");
    const aviso = estado("");
    const mesa = tablero("letras");
    const seleccion = [];
    const solucion = dia.respuesta.toUpperCase();
    const letras = mezclar(solucion);
    if (letras.join("")===solucion) letras.push(letras.shift());
    function actualizar() {
      const valor = seleccion.map(tecla=>tecla.textContent).join("");
      aviso.textContent = valor.padEnd(solucion.length,"_").split("").join(" ");
      if (valor === solucion) finalizar();
      else if (valor.length === solucion.length) aviso.textContent += " · Intenta otro orden";
    }
    letras.forEach(letra=>{
      const tecla = boton(letra,()=>{
        tecla.disabled = true;
        tecla.className = "hecha";
        seleccion.push(tecla);
        actualizar();
      },"",mesa);
    });
    boton("Borrar una letra",()=>{
      const ultima = seleccion.pop();
      if (!ultima) return;
      ultima.disabled = false;
      ultima.className = "";
      actualizar();
    },"opcion");
    boton("Dame una pista",()=> {
      aviso.textContent = "Empieza con " + solucion.slice(0,3);
    },"opcion");
    actualizar();
  }
  function elige() {
    if (dia.album) abrirPostales(dia.album,crear("div","","postalViaje"));
    else fotoEn(contenido,dia.foto,dia.nombre,"mini");
    crear("p","¿Qué plan te gustaría compartir conmigo? El que elijas quedará escrito en tu vale.");
    dia.opciones.forEach(plan=>boton(plan,()=>finalizar(plan),"opcion"));
  }
  const juegos = {trivia,palabra,memoria,puzzle,melodia,orden,elige,
    oso:()=>ositoOculto(dia,finalizar), raspa:()=>cultivar(dia,finalizar),
    lugar:()=>lugar(dia,finalizar), caras:()=>caras(dia,finalizar),
    cartas:()=>sobres(finalizar), cabina:()=>cabina(dia,finalizar),
    ruta:()=>ruta(finalizar), cine:()=>pelicula(false,finalizar)};
  juegos[dia.juego]();
}
