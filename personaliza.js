// EL JARDÍN DE MARGARITA · Guarda con Ctrl + S y recarga probar.html.
// Las fotos son copias de Escritorio/fotos margarita. Están junto al código, en fotos/.
// Para cambiar una, copia otro archivo a fotos/ y cambia su nombre aquí, incluida la extensión.
// Ejemplo: foto: "mi-foto.jpg",   Usa comillas invertidas para cartas de varias líneas.
// Pantalla de entrada. Cada frase de "parrafos" se muestra por separado.
const bienvenidaJardin = {
  foto: "arequipa (2).jpeg",
  saludo: "Bienvenida a tu jardín,",
  nombre: "Margarita",
  frase: "19 días, dos jóvenes y una historia que volvería a vivir contigo.",
  parrafos: [
    "Amor he preparado un calendario para ti, para que cada día que nos queda por esperar puedas recordar un poquito de todo lo que hemos vivido juntos.",
    "Cada día encontrarás una sorpresa diferente, un recuerdo nuestro y un pequeño motivo más para sonreír.",
    "Espero que disfrutes cada detallito tanto como yo disfruté preparándolo para ti."
  ],
  firma: "Con mucho amor, Ajicito. ♡"
};

const regalo = {
  desde: "2026-08-04", // Día en que le pediste que fuera tu enamorada.
  despedida: "2026-10-24",
  reencuentro: "2027-01-05",
  titulo: "19 días",
  dedicatoria: "Para Margarita",
  bienvenida: "Desde que volví de Arequipa el 24 de octubre, tengo un abrazo guardado para ti. Te hice este calendario para acompañarte hasta el 5 de enero.",
  firma: "Con todo mi amor",
  inicio: "2026-12-17",
  zona: "America/Lima",
  portada: "WhatsApp Image 2026-12-15 at 09.29.28 (1).jpeg",
  segundaFoto: "WhatsApp Image 2026-12-15 at 09.35.00 (1).jpeg",
  pelicula: [
    "WhatsApp Image 2026-12-15 at 09.29.08.jpeg",
    "WhatsApp Video 2026-12-15 at 09.35.01.mp4"
  ]
};

// Los videos aparecen en los vales del 19, 25 y 29, en Nuestros viajes y en la película.
// Cambia "archivo" por el nombre exacto de otro video de la carpeta fotos.
const videosArequipa = [
  { archivo: "nostros en arequipa dandonos cariño (1).mp4", boton: "▶ 21 de octubre · Un ratito juntitos", pie: "21 de octubre · Después de tantas noches quedándonos en llamada que bonito tenerte así, cerquita de mí y hacerte sonreír. ♡" },
  // En el Escritorio este video se llama «nostros en arequipa dandonos cariño antes de irme».
  { archivo: "WhatsApp Video 2026-12-15 at 09.29.23 (1).mp4", pie: "24 de octubre · Antes de volver a Lima, un ratito más entre tus brazos." }
];
const videosBarranco = [
  { archivo: "playa barranco4 de agosto.mp4", pie: "4 de agosto · El mar de Barranco, el día que te pedí que fueras mi enamorada (aparte de calatos pe)." },
  { archivo: "plyara barranco4deasgosto.mp4", pie: "Barranco · Cada vez que hablamos de piedras en el mar, vuelvo a ese día contigo.(ese dia nos enfermamos juntos)" }
];

// 27 de diciembre · El paseo por Arequipa.
const paseoEnCarro = [
  { foto: "WhatsApp Image 2026-12-15 at 09.32.44 (2).jpeg", texto: "Íbamos en el carro a pasear por Arequipa y yo ya estaba donde quería estar." },
  { foto: "cerveza-arequipena.jpeg", texto: "Hasta le tomamos la cerveza Arequipeña. Eso que tomamos mas." },
  { foto: "nuestros-chullos.jpeg", giro: -90, texto: "Nuestros chullos. Antes hacíamos match en los jueguitos y mira amor ahora hasta en los chullos. ♡" }
];

const infancia = [
  { foto: "margarita de chiquita (1).jpeg", texto: "Mucho antes de que yo te conociera, ya existía esa carita que hoy me alegra el día." },
  { foto: "margarita de chiquita (2).jpeg", texto: "Me hubiera encantado saber qué te hacía reír de chiquita. ¿Me lo cuentas en nuestra próxima llamada?" }
];

// Las cuatro capturas de Discord conservan el número del archivo del Escritorio.
const primeraLlamada = {
  titulo: "Toca aquí para recordar cómo empezó todo amor",
  destino: "Discord",
  postales: [
    { foto: "primera-llamada-2.jpeg", texto: "Aca fue el momento que nos reimos por mucha verguenza que teniamos." },
    { foto: "primera-llamada-1.jpeg", texto: "Si pe tenias los labios rojos te amo muto" },
    { foto: "primera-llamada-3.jpeg", texto: "Estas fotos yo la tome cuando nos vimos, recuerdo que estaba muy nervioso." },
    { foto: "primera-llamada-4.jpeg", texto: "Tú te arreglaste y yo solo me lave la cara xdd. " }
  ]
};

// El reencuentro y los detalles del 20 de octubre en Arequipa.
const encuentro = [
  { foto: "aca nos vimos en arequipa el 20 de octubre (1).jpeg", texto: "20 de octubre, Arequipa. Por fin podía mirarte sin una pantalla de por medio." },
  { foto: "aca nos vimos en arequipa el 20 de octubre (2).jpeg", texto: "Me encantan estas fotos porque fue algo que espera mucho volver a verte." },
  { foto: "WhatsApp Image 2026-12-15 at 09.32.53.jpeg", texto: "En estas fotos te estabas mechando con tus compañeras." },
  { foto: "perfume-20-octubre.jpeg", texto: "Aqui esta el perfume que me reglaste huele muy rico ♡" }
];

// En el orden de los archivos renombrados «todo loq ue pasamos para volver a vernos…».
// Los nombres de las copias locales son distintos. Cada línea corresponde a una captura.
const espera = {
  titulo: "Del 5 de agosto al 20 de octubre",
  destino: "A distancia",
  postales: [
    { foto: "todo lo que vivimos cuando se acercaba el dia de vernos (9).jpeg", texto: "El 5 de agosto volviste a Arequipa. Cuando quería verte, a veces bastaba con preguntarte «¿jugamos?»." }, // 1
    { foto: "todo lo que vivimos cuando se acercaba el dia de vernos (1).jpeg", texto: "Una tarde en un muelle, con los dos vestidos de donofrio. Nuestra manera de ver juntos el atardecer dentro del juego." }, // 2
    { foto: "todo lo que vivimos cuando se acercaba el dia de vernos (2).jpeg", texto: "Hasta para jugar haciamos match." }, // 3
    { foto: "todo lo que vivimos cuando se acercaba el dia de vernos (3).jpeg", texto: "Cuando jugamos valito con nuestros amigos nos palteamos y solo grafiteabamos la pared para demuestrar nuestro amor" }, // 4
    { foto: "todo lo que vivimos cuando se acercaba el dia de vernos (4).jpeg", texto: "Aca taba enfemito, tome foto poque me viste con una carita muy bonita." }, // 5
    { video: "peluche-3-septiembre.mp4", texto: "El 3 de septiembre tu amiga te entregó el peluche que te compré. Amor ¿sabes cuántas veces he vuelto a ver tu carita de emoción? ♡" }, // 6
    { foto: "peluche-3-septiembre.jpeg", texto: "Mira lo feliz que estabas con tu peluche. Y yo queriendo ser ese peluche." }, // 7
    { foto: "todo lo que vivimos cuando se acercaba el dia de vernos (5).jpeg", texto: "Nuestros peluches hablandose." }, // 8
    { foto: "todo lo que vivimos cuando se acercaba el dia de vernos (6).jpeg", texto: "Seguia efemito :C." }, // 9
    { foto: "todo lo que vivimos cuando se acercaba el dia de vernos (7).jpeg", texto: "Me encanta que guardáramos hasta las cosas más chiquitas de nuestras partidas." }, // 10
    { foto: "todo lo que vivimos cuando se acercaba el dia de vernos (8).jpeg", texto: "Dos corazones con alas. Esperaba con ansias para vernos" } // 11
  ]
};

// Estas fotos son del tour en familia. El paseo en carro fue otro día.
const tour = {
  titulo: "Nuestro tour en Arequipa",
  destino: "el tour familiar",
  postales: [
    { foto: "WhatsApp Image 2026-12-15 at 09.29.32 (1).jpeg", texto: "En pleno tour con mi familia nos quedó un corazón entre las manos." },
    { foto: "WhatsApp Image 2026-12-15 at 09.29.34 (2).jpeg", texto: "Aca tomamos mil fotos xdxd." },
    { foto: "WhatsApp Image 2026-12-15 at 09.32.06 (1).jpeg", texto: "Nuestra fotito juntos delante de mi familia." },
    { foto: "arequipa (13).jpeg", texto: "Esta fue muy tierna" },
    // Foto 6 de «paseo con margarita en un tour con ella y mi familia».
    { foto: "arequipa (33).jpeg", texto: "Amor que bonito fue tenerte a mi lado ese día paseando por Arequipa con mi familia. ♡" },
    { video: "tour-arequipa-1.mp4", texto: "Un ratito de nuestro tour en Arequipa ahi ta mi vicuña oe JHSAKLFJ." },
    { video: "tour-arequipa-2.mp4", texto: "muy bonito el pichu pichu" },
    { video: "tour-arequipa-3.mp4", texto: "Yo volvería a pasar un día así contigo y con mi familia. ♡" }
  ]
};

const familia = {
  titulo: "Contigo y con mi familia",
  destino: "Arequipa",
  postales: [
    { foto: "arequipa (33).jpeg", texto: "Después de tantas llamadas, qué bonito verte en una foto con mi familia." },
    { foto: "arequipa (30).jpeg", texto: "De estos días me quedo como hablabas con mi hermana como si fueran amigas." },
    { foto: "arequipa (35).jpeg", texto: "Me gusta mirar esta foto y pensar que por unos días tuve a las personas que mas quiero en el mismo lugar." }
  ]
};

// NUESTROS VIAJES · Cada línea es una foto con su frase. Puedes reordenarlas.
// giro indica cuántos grados se gira la foto al verla en la postal.
const viajes = [
  {
    destino: "Lima",
    titulo: "Lima · Hasta el 5 de agosto",
    videos: videosBarranco,
    postales: [
      { foto: "lima (8).jpeg", texto: "Barranco, 4 de agosto. Ese día fuimos a ver el mar y te pedí que fueras mi enamorada. Mira esa sonrisita tuya. ♡" },
      { foto: "lima (1).jpeg", texto: "Si me preguntas qué hice en Lima ese día, mi respuesta favorita es esta. Te agarré la mano." },
      { foto: "lima (18).jpeg", texto: "Qué bonito que una vereda de siempre ahora me haga pensar en ti." },
      { foto: "lima (3).jpeg", texto: "Dos pares de zapatillas y todas las ganas de seguir caminando." },
      { foto: "lima (11).jpeg", texto: "¿Te acuerdas de lo que íbamos hablando aquí?" },
      { foto: "lima (2).jpeg", texto: "Hasta este caminito me da ganas de volver a ese día." },
      { foto: "lima (10).jpeg", texto: "Aqui fue muy especial porque fuimos a parque de las aguas y nos morimos de amor." },
      { foto: "lima (19).jpeg", texto: "Que bonito recuerdo." },
      { foto: "lima (12).jpeg", texto: "La mirada con la que intentamos aguantarnos la risa." },
      { foto: "lima (14).jpeg", texto: "aquitabamos felishes.", giro: 90 },
      { foto: "lima (13).jpeg", texto: "Con esa mirada, ¿cómo iba a soltarte?", giro: 90 },
      { foto: "lima (16).jpeg", texto: "Nosotros intentando entrar en la misma foto." },
      { foto: "lima (15).jpeg", texto: "Y la misma idea desde otro ángulo.", giro: 90 },
      { foto: "lima (21).jpeg", texto: "Esa carita merecía una foto propia." },
      { foto: "lima (20).jpeg", texto: "Y otra más, por si acaso." },
      { foto: "lima (17).jpeg", texto: "De todos los sitios donde podía apoyar la cabeza…" },
      { foto: "lima (6).jpeg", texto: "…me quedo con tu hombro." },
      { foto: "lima (4).jpeg", texto: "Un ratito más así antes de llegar." },
      { foto: "lima (7).jpeg", texto: "Me gusta esta foto porque sé de quién es la mano sin ver la cara." },
      { foto: "lima.jpeg", texto: "Así sonaba Lima ese día. Un poquito de olas y otro poquito de nosotros." },
      { foto: "lima (5).jpeg", texto: "Los dos acompañantes más chiquitos de nuestro paseo." },
      { foto: "lima (9).jpeg", texto: "Aquí falta algo. Vuelve a la segunda foto y fíjate en nuestras manos." }
    ]
  },
  espera,
  {
    destino: "Arequipa",
    titulo: "Arequipa · Del 20 al 24 de octubre",
    videos: videosArequipa,
    postales: [
      { foto: "viaje a arequipa.jpeg", texto: "Desde la ventanilla veía las nubes y pensaba en la primera cosa que iba a hacer al llegar. Abrazarte." },
      ...encuentro,
      { foto: "WhatsApp Image 2026-12-15 at 09.29.21 (1).jpeg", texto: "Después de tantas llamadas, qué bonito poder mirar el cielo así, abrazados." },
      { foto: "WhatsApp Image 2026-12-15 at 09.29.11 (2).jpeg", texto: "Tú ibas a enseñarme Arequipa y yo ya sabía a quién iba a estar mirando todo el camino." },
      { foto: "WhatsApp Image 2026-12-15 at 09.29.28 (1).jpeg", texto: "Me gusta esta foto porque así recuerdo ese viaje. Tú por delante, yo de tu mano." },
      { foto: "WhatsApp Image 2026-12-15 at 09.29.28 (2).jpeg", texto: "Mirador de Yanahuara. Quiero volver a este arco y tomarnos la misma foto con unos cuantos años más de historias juntos." },
      ...tour.postales.filter(item => !item.foto || !familia.postales.some(f => f.foto === item.foto)),
      { foto: "arequipa (25).jpeg", texto: "te estaba llevando a lima oe." },
      { foto: "arequipa (39).jpeg", texto: "Entre tantos detalles dorados, me gusta buscarnos ahí, chiquititos en el centro." },
      ...familia.postales,
      ...paseoEnCarro
    ]
  }
];

// Fotos adicionales para la película final, en orden de aparición.
const momentos = [
  { foto: "WhatsApp Image 2026-12-15 at 09.29.21 (3).jpeg", texto: "Qué lindo guardar tantos rinconcitos de Arequipa contigo." },
  { foto: "WhatsApp Image 2026-12-15 at 09.29.25 (3).jpeg", texto: "Me encanta el ángulo que elegimos para esta foto." },
  { foto: "WhatsApp Image 2026-12-15 at 09.29.31.jpeg", texto: "Te miro y vuelvo a sonreír." },
  { foto: "WhatsApp Image 2026-12-15 at 09.29.11.jpeg", texto: "Qué bonito ir descubriendo Arequipa contigo aqui me cambaiste mi polera oe." },
  { foto: "WhatsApp Image 2026-12-15 at 09.29.14 (1).jpeg", texto: "Esa mirada tuya que ya conocía de tantas llamadas." },
  { foto: "WhatsApp Image 2026-12-15 at 09.29.22 (3).jpeg", texto: "Una foto en el espejo, ahora sí los dos en el mismo lado de la pantalla." },
  { foto: "WhatsApp Image 2026-12-15 at 09.29.20 (1).jpeg", texto: "Por fin, un abrazo que pudimos guardar en una foto." },
  { foto: "WhatsApp Image 2026-12-15 at 09.32.11.jpeg", texto: "Si me dejas elegir, aquí me quedo un ratito más." },
  { foto: "WhatsApp Image 2026-12-15 at 09.32.50.jpeg", texto: "Otra de esas fotos que me gusta volver a mirar." },
  { foto: "WhatsApp Image 2026-12-15 at 09.32.43 (1).jpeg", texto: "Me encanta cuando un viaje se convierte en un ratito de calma." },
  { foto: "WhatsApp Image 2026-12-15 at 09.29.13.jpeg", texto: "Y si el trayecto termina así, lo haría otra vez." }
];

const cartas = [
  { titulo: "Quieras volver a los juegos", foto: "losjuegos.jpeg", texto: "Si pudiéramos volver un ratito a ese día ¿que hariamos primero? porque yo solo quiero volver a verte reír." },
  { titulo: "Me extrañes", foto: "WhatsApp Image 2026-12-15 at 09.29.13.jpeg", texto: "Cierra los ojos un segundo. Imagina que en algun momento nuestro amor a distacnia tiene un fin  y que cuando seamos mas grande todo los dias voy a darte todos los abrazamos y besos que no puede darte como esa ves que estuvimos en la casa de allison." },
  { titulo: "Tengas un día difícil", foto: "WhatsApp Image 2026-12-16 at 17.01.56.jpeg", texto: "Como quisiera que en estos momentos Lima y Arequipa estuvieran a cinco minutitos de distancia para poder ir a buscarte llevarte algo rico y abrazarte hasta que te sientas mejor. Por ahora te mando todos los abracitos que tengo guardados para ti." },
  { titulo: "Necesites reírte", video: "riendonos-en-chat.mp4", texto: "Amor ¿te acuerdas de cuando éramos «solo amigos» y me contaste que cada vez que te enamoras y tiene pareja compras skins en Valorant? Y yo contigo diciendoi hay que ser flacos porfavor hay que enamorarnos ya ay mi amorcito encima tu risa de bruja xdxddxd te amo mmucho mi amor.\n\nYa casi cumplimos cinco meses de enamorados. Este chiste ya está durando bastante no? ♡" }
];

// "id" conserva los vales de la versión anterior aunque cambies el orden.
// "motivo" aparece al tocar la flor ganada. "mensaje" es la carta del vale.
// "fichas" contiene los archivos de cada juego con varias imágenes.
// Los rompecabezas usan lado 3, 4 o 5. El número de piezas es lado por lado.
// En cada pregunta de "trivia", escribe la respuesta correcta en "respuesta".
// Las otras dos opciones van en "alternativas". El juego mezcla las tres.
const dias = [
  { // 17 de diciembre
    id: 5,
    nombre: "La primera llamada",
    fotosJuego: infancia,
    album: primeraLlamada,
    dibujo: "carta",
    juego: "orden",
    foto: primeraLlamada.postales[0].foto,
    respuesta: "Lima",
    premio: "El misterio del labial",
    mensaje: `Amor, Hace unos semanas me confesaste que te habías maquillado un poquito para nuestra primera videollamada (nuestra face reveal). Volví a mirar las fotos y si tenías razón, ahí se te ven los labios bien rojitos. Tú te pusiste labial para verme y yo tuve que esperar a que me lo dijieras para darme cuenta, ta que sino me decias no te me daba cuenta, tienes un novio muy atento. En mi defensa nosotros nos conociamos por fotos, cabe recalcar que es nuestra la primera vez que nos reiamos juntos viendonos en videllamada. Me encanta descubrir muchas cosas bonitas que haces por mi, me haces amarte cada vez mas ♡

Vale por un audio en el que te contaré lo primero que pensé cuando prendiste tu cámara y te vi por primera vez en Discord. Para canjearlo, mándame un mensaje.`,
    motivo: "La retocada que no percate por tu hermosa sonrisa."
  },
  { // 18 de diciembre
    id: 17,
    nombre: "Viniste a Lima",
    fotosPelicula: [{ foto: "lima (18).jpeg", texto: "Una vereda de Lima que siempre me va a recordar a ti." }],
    vuelo: ["Arequipa","Lima"],
    dibujo: "candado",
    juego: "palabra",
    foto: "lima (1).jpeg",
    pista: "Amor, ¿te acuerdas a qué lugar íbamos cuando nos tomamos esta foto?",
    respuesta: "Parque de las Aguas",
    premio: "Una confesión en voz baja",
    mensaje: `Cuando viniste a Lima me dieron ganas de enseñarte hasta las calles por las que paso todos los días fuimos al parque de las guas fuimos tambien cerca de mi universidad y recuerdo muy buen cunado fuimos al telurico oe mas palteados los dos(me diste tu calzon oe) tambien recuerdo cuadno nos dimos nuestro primer besito la primera emocion fuerte que tuve contigo, me hiciste derretir mucho lo sabes ¿no? Sobre todo, Despues de tanto tiempo mi sueño de solo voltear la mirada y verte se me hizo realidad, Hoy te lo cuento para que sepas que es lo que senti cuando llegaste y nos vimos(hasta en el taxi estabamos palteadodxdxxd)

Vale por una confesión en voz baja. Te contaré en qué momento me hiciste derretir de amor. Me mandas un mensaje para canjearlo.`,
    motivo: "Me ilusiona pensar en la próxima vez que me tomes la mano."
  },
  { // 19 de diciembre
    id: 9,
    nombre: "El 4 de agosto",
    preguntaEspecial: "Si volviéramos a ese 4 de agosto en Barranco, ¿volverías a ser mi enamorada?",
    dibujo: "disco",
    juego: "trivia",
    tema: "¿Qué tanto conoces a tu enamorado?",
    preguntas: [
      { pregunta: "Amor, ¿qué dos youtubers marcaron mi infancia?", respuesta: "Willyrex y Vegetta", alternativas: ["Rubius y Mangel", "Fernanfloo y JuegaGerman"], icono: "cine" },
      { pregunta: "Si me das el control de la Play, ¿cuál es mi juego favorito?", respuesta: "God of War", alternativas: ["Gran Turismo", "Uncharted"], icono: "estrella" },
      { pregunta: "Si me hicieras una pulserita con mis tres colores favoritos, ¿cuáles usarías?", respuesta: "Azul, celeste y negro", alternativas: ["Azul, blanco y negro", "Celeste, gris y verde"], icono: "corazon" }
    ],
    foto: "lima (8).jpeg",
    videos: videosBarranco,
    premio: "El 4 de agosto en Barranco",
    mensaje: `Mi amor, en esta foto es una de mis favoritas. Si alguien más la viera pensaría que fue un día normal pero tu y yo sabemos que ese dia fue muy especial para nostros, fue el dia que me dijiste que si querias ser mi enamorada(depues de tus indirectas se que no somos enamorados pero igual te digo amor asjhlfkas te amo te amo), fue el dia que me hiciste sentir muy feliz y muy emocionado, fue el dia que me hiciste sentir que todo lo que habia pasado antes valio la pena. Viniste a Lima, fuimos a ver el mar por Barranco y ese mismo día te pedí que fueras mi enamorada. Al día siguiente, el 5 de agosto, te tocó volver a Arequipa. Recién oficialmente nos llamarnos enamorados y yo ya estaba contando los días para volver a abrazarte.

Te debo tres canciones para cuando volvamos a vernos. Una para cantar contigo, otra para bailar contigo(intentar pe) y la última la eliges tú. Pero antes quiero  veas los dos videos que recordamos mucho ambos.`,
    motivo: "Desde ese 4 de agosto, cada vez que me hablan de Barranco me acuerdo del día que te pedí que fueras mi enamorada."
  },
  { // 20 de diciembre
    id: 7,
    nombre: "76 días a distancia",
    album: espera,
    dibujo: "taza",
    juego: "elige",
    foto: espera.postales[0].foto,
    opciones: ["Jugar una partida","Ver una película","Ver un capítulo de nuestra serie","Quedarnos hablando en llamada"],
    premio: "La noche es tuya",
    mensaje: `El 5 de agosto volviste a Arequipa y yo me quedé en Lima. Pasaron 76 días hasta que pude volver a abrazarte y volver a verte. Si me preguntas qué hicimos en ese tiempo, me acuerdo de nuestras partidas, de las videollamadas, veimos pelicas, nos reiamos juntos y cuando nos engreiamos. A veces lo que más me gustaba era cuando ya nos ibamos a acostar nos engreimos mucho amo mucho eso.

Hoy te toca elegir decidir que hacer.`,
    motivo: "5 de agosto · Tú en Arequipa y yo en Lima. Pero siempre juntos en nuestro jueguitos."
  },
  { // 21 de diciembre
    id: 6,
    nombre: "Las flores amarillas",
    dibujo: "flor",
    juego: "raspa",
    foto: "WhatsApp Image 2026-12-15 at 09.35.00 (1).jpeg",
    premio: "Cinco detalles tuyos",
    mensaje: `Mi amor, ¿te acuerdas de los primeros girasoles que te mandé a Arequipa por el Día de las Flores Amarillas? Fueron las primeras flores que te di, tambien recuedo mucho la perdido a tus dos abuelitos y sé cuánto te dolía extrañarlos. Ese día, lo que más quería era poder sentarme a tu lado y abrazarte un buen rato. ¿Te acuerdas de lo que te escribí con esas flores? «Mereces recibir cosas bonitas incluso en los días en los que no te sientes bien». Hoy te lo quiero volver a decir te amo con todo mi corazon y se que fue un mes muy doloroso te amo mi vida y eres la mejor novecita del mundo siempre siempre cuando estes delicada tratare de cuidarte te amo. ♡`,
    motivo: "Me gusta que ahora hasta las flores me traigan recuerdos nuestros."
  },
  { // 22 de diciembre
    id: 0,
    nombre: "Rumbo a Arequipa",
    vuelo: ["Lima","Arequipa"],
    dibujo: "avion",
    juego: "palabra",
    foto: "viaje a arequipa.jpeg",
    pista: "¿En qué viajé para verte? La foto te da una pista.",
    respuesta: "avión",
    premio: "Un abrazo sin reloj",
    mensaje: `Por fin llegó el 20 de octubre. Después de tantas veces que te vi en la pantalla, miré por la ventana del avión y pensé que en un ratito ya te iba a tener enfrente.`,
    motivo: "20 de octubre · Esta vez me tocaba a mí viajar de Lima a Arequipa."
  },
  { // 23 de diciembre
    id: 4,
    nombre: "El 20 de octubre",
    album: { titulo: "Toca aquí para revivir ese día", destino: "el 20 de octubre", postales: encuentro },
    dibujo: "estrella",
    juego: "oso",
    foto: encuentro[0].foto,
    premio: "Por fin volvimos a estar juntitos.",
    mensaje: `El 20 de octubre nos vimos en Arequipa. Después de tantas llamadas por fin pude tenerte cerca a mi y abrazarte.

Hoy quiero que busquemos en nuestra galería una foto o captura del otro que nunca nos hayamos enseñado y nos contemos por qué decidimos guardarla.`,
    motivo: "El 20 de octubre por fin pudimos salir de nuevo como la primera vez."
  },
  { // 24 de diciembre
    id: 3,
    nombre: "A dos manos",
    album: tour,
    dibujo: "camara",
    juego: "puzzle",
    foto: tour.postales[0].foto,
    lado: 3,
    premio: "La historia de esta foto",
    // Sobre de Nochebuena. La medianoche del 25 en Perú corresponde a las 05:00 UTC.
    navidad: {
      apertura: "2026-12-25T00:00:00-05:00",
      titulo: "¡Feliz Navidad, mi niña hermosa!",
      carta: `Amor, ¿te acuerdas de ese corazón que hicimos con las manos en Arequipa? Hoy a las doce me hubiera encantado tener tu mano en la mía para darte un besito y decirte al oído feliz Navidad. Es nuestra primera Navidad como enamorados y aunque esta vez nos toca pasarla lejos para mi siempre vas a estar presente. Gracias por las llamadas por las risas y por esas cartitas que me diste en octubre. Esta noche me tocaba a mí dejarte un sobre. ♡

Si pudiera pedir un deseo sería que algún día, cuando den las doce, solo tenga que voltear para encontrarte a mi lado. Por ahora, guárdame un abrazo para el 5 de enero, que yo te estoy guardando uno desde el 24 de octubre. Te amo muchísimo.`
    },
    mensaje: `Amor, ¿te acuerdas de cuando nos fuimos de tour por Arequipa con mi familia? De todas las fotos de ese día me gusta mucho esta sabes por que, porque me hiciste sentirme muy enamorado de ti.

Después de tantos días jugando, viendonos en un pantalla, por fin pudimos hacer uno con nuestras propias manos.

Hoy te mando un audio con mi recuerdo favorito de ese tour. ♡`,
    motivo: "De todas las fotos de aquel día, esta es mi favorita porque me recuerda lo mucho que me hiciste sentir sin siquiera decirme nada."
  },
  { // 25 de diciembre
    id: 8,
    nombre: "Bajo ese arco",
    dibujo: "casa",
    juego: "lugar",
    foto: "WhatsApp Image 2026-12-15 at 09.29.28 (2).jpeg",
    pregunta: "¿Cómo se llama el mirador de Arequipa donde nos tomamos esta foto?",
    opciones: ["Mirador de Carmen Alto","Mirador de Yanahuara"],
    respuesta: "Mirador de Yanahuara",
    premio: "Un recuerdo que volvería a vivir",
    mensaje: `Amor de todos los lugares bonitos que conocimos en Arequipa uno de mis momentos favoritos fue simplemente estar acostadito contigo, abrazándonos y haciéndonos cariñitos. Después de tanto tiempo deseando tenerte cerquita por fin podía hacerlo. Si pudiera volver a vivir algún momento de esos días definitivamente elegiría este. ♡

Vale por una tarde de abracitos y cariñitos como aquella vez. Canjeable a partir del 5 de enero, sin límite de tiempo. ♡`,
    album: {
      titulo: "Toca aquí para revivir ese bonito momento",
      destino: "el 21 de octubre",
      postales: [
        { foto: "abracitos-21-octubre-1.jpeg", texto: "21 de octubre. Un día antes de la foto en Yanahuara, aquí estábamos, juntitos." },
        { foto: "abracitos-21-octubre-2.jpeg", texto: "¿Cuántas veces te dije en llamada que quería abrazarte así?" },
        { foto: "WhatsApp Image 2026-12-15 at 09.29.13.jpeg", texto: "Si pudiera meterme en esta foto me quedaría ahí contigo un ratito más. ♡" },
        { video: videosArequipa[0].archivo, texto: videosArequipa[0].pie }
      ]
    },
    motivo: "Quién diría que después de tanto esperar para verte, lo que más iba a extrañar sería estar acostadito contigo."
  },
  { // 26 de diciembre
    id: 1,
    nombre: "Con mi familia",
    album: familia,
    dibujo: "cerezas",
    juego: "memoria",
    foto: familia.postales[0].foto,
    fichas: [
      familia.postales[1].foto,
      tour.postales[0].foto,
      tour.postales[2].foto,
      "WhatsApp Image 2026-12-15 at 09.32.14.jpeg",
      familia.postales[2].foto,
      tour.postales[3].foto
    ],
    premio: "¿Cómo fue ese día para ti?",
    mensaje: `Margarita, durante semanas te veía en una pantalla. Y de pronto ahí estabas a mi lado en Arequipa, compartiendo el paseo con mi familia. Me encanta vernos juntos en esta foto.\n\nHoy quiero que me cuentes qué sentiste cuando saliste conmigo y con mi familia. ¿Estabas nerviosa, palteada o ya te sentías en confianza?`,
    motivo: "Arequipa · Me hizo muy feliz compartir estos días contigo y con mi familia."
  },
  { // 27 de diciembre
    id: 12,
    nombre: "Un paseo los dos",
    album: { titulo: "Nuestro paseo por Arequipa", destino: "Arequipa", postales: paseoEnCarro },
    dibujo: "mapa",
    juego: "trivia",
    tema: "Una cita a mi gusto",
    preguntas: [
      { pregunta: "Pasamos por una tienda antes de salir a pasear. ¿De qué sabor me comprarías el yogur?", respuesta: "Lúcuma", alternativas: ["Fresa", "Durazno"], icono: "taza" },
      { pregunta: "Ahora toca elegir el juguito. ¿Qué fruta me encanta aunque a veces me caiga mal?", respuesta: "Maracuyá", alternativas: ["Mango", "Sandía"], icono: "sol" },
      { pregunta: "Y si pudiéramos irnos de viaje ahora mismo, ¿qué ciudad sueño con visitar?", respuesta: "Venecia", alternativas: ["París", "Roma"], icono: "avion" }
    ],
    foto: paseoEnCarro[0].foto,
    premio: "Una tarde para los dos",
    mensaje: `Ese día salimos tú y yo a pasear por Arequipa. Me gusta saber que con solo una fotito se vienen mil recuerdos todo pegadito a ti en el carro en tu pechito mira las fotitos que nos tomamos desde la cerveza Arequipeña hasta nosotros dos con nuestros chullos. ¿Te acuerdas de cuando haciamos match para vestirnos igual en los juegos? Qué bonito que esta vez para tomarnos la foto solo tuve que juntar mi cabecita con la tuya. ♡

Vale por una tarde exclusivamente para nosotros dos, sin apuros, sin mirar la hora y sin preocuparnos por nada más que disfrutar de nuestra compañía.`,
    motivo: "Ese día salimos los dos y hasta el ratito que pasamos juntos en el carro se volvió un recuerdo favorito."
  },
  { // 28 de diciembre
    id: 2,
    nombre: "Nuestra canción",
    dibujo: "musica",
    juego: "melodia",
    foto: "lucesconsu prima.jpeg",
    premio: "Volvamos a ser niños juntos",
    mensaje: `Amor aqui mostramos nuestros piesitos brillantes y que con solo mirar ya pueda escucharnos a todos riéndonos especialmente tus gritos y me acuerdo cuando fuimos los dos juntos recuerdo que fue muy especial el hecho que volver hacer cosas que no habiamos hecho como pareja.

Qué bonito la pasamos los cinco en los juegos, tú y yo, tu prima, su enamorada y mi hermana. Me encantó compartir ese día contigo y con gente que queremos tanto.

Vale por una revancha en los juegos cuando volvamos a vernos. Esta vez no vas a ganar amor`,
    motivo: "De todas las cosas que hicimos aquel día, mi favorita fue verte disfrutar como una niña."
  },
  { // 29 de diciembre
    id: 13,
    nombre: "El 24 de octubre",
    videos: [videosArequipa[1]],
    dibujo: "luna",
    juego: "cartas",
    foto: "WhatsApp Image 2026-12-15 at 09.29.14.jpeg",
    premio: "Un cuento antes de dormir",
    mensaje: `Este video es de ese ratito que pasamos dándonos cariño antes de que me fuera. El 24 de octubre me tocó regresar a Lima y desde entonces no he podido volver a abrazarte.

Hay días en que me gustaría decirte "sal un ratito, estoy afuera". Como todavía estamos separados, te dejo estos sobres y te debo un cuento para esta noche.`,
    motivo: "Al volver a Lima el 24 de octubre, me traje este pedacito de nosotros."
  },
  { // 30 de diciembre
    id: 15,
    nombre: "Entre dos ciudades",
    // La foto del paseo ya aparece en la película durante tu visita a Lima.
    dibujo: "avion",
    juego: "ruta",
    foto: "lima (18).jpeg",
    premio: "Nuestra próxima aventura",
    mensaje: `A veces me dan ganas de salir a caminar contigo aunque sea hasta la esquina y para hacer algo tan sencillo tenemos que mirar el calendario buscar tiempo y organizar un viaje.

Por eso guardo hasta las fotos de las veredas. Cuando nos veamos el 5 de enero, salgamos a caminar sin apuro. Tú eliges la primera parada y yo la segunda.`,
    motivo: "Me encanta que los dos hayamos hecho las maletas para vernos."
  },
  { // 31 de diciembre
    id: 10,
    nombre: "Nuestro año",
    dibujo: "cine",
    juego: "cine",
    foto: "WhatsApp Image 2026-12-15 at 09.32.08.jpeg",
    premio: "Una función para dos",
    mensaje: `Si nuestros viajes fueran una película, mi escena favorita sería esa en la que por fin te veo y ya puedo soltarte el celular para darte un abrazo. Hoy elegimos juntos el título.`,
    motivo: "Me encanta cómo cambia tu sonrisa justo antes de un beso como de satifaccion."
  },
  { // 1 de enero
    id: 14,
    nombre: "Un año por delante",
    dibujo: "album",
    juego: "cabina",
    foto: "WhatsApp Image 2026-12-15 at 09.32.53.jpeg",
    fichas: [
      "WhatsApp Image 2026-12-15 at 09.29.13 (3).jpeg",
      "lima (19).jpeg",
      "lima (5).jpeg",
      "WhatsApp Image 2026-12-15 at 09.29.22 (1).jpeg",
      "WhatsApp Image 2026-12-15 at 09.29.23.jpeg",
      "WhatsApp Image 2026-12-15 at 09.32.14.jpeg",
      "WhatsApp Image 2026-12-15 at 09.32.53.jpeg",
      "WhatsApp Image 2026-12-15 at 09.32.08.jpeg",
      "WhatsApp Image 2026-12-15 at 09.32.47 (1).jpeg"
    ],
    premio: "Una tira de recuerdos",
    mensaje: `Escoge una de estas tres fotos y cuéntame qué momento te gustaría repetir este año yo elijo otra y pienso en un plan nuevo para los dos.`,
    motivo: "Contigo quiero guardar hasta las tomas que salieron movidas."
  },
  { // 2 de enero
    id: 16,
    nombre: "Mi jardín para ti",
    dibujo: "flor",
    juego: "memoria",
    foto: "WhatsApp Image 2026-12-15 at 09.35.02 (1).jpeg",
    fichas: [
      "WhatsApp Image 2026-12-15 at 09.29.19 (1).jpeg",
      "WhatsApp Image 2026-12-15 at 09.29.21 (2).jpeg",
      "WhatsApp Image 2026-12-15 at 09.32.22.jpeg",
      "WhatsApp Image 2026-12-15 at 09.32.35 (2).jpeg",
      "WhatsApp Image 2026-12-15 at 09.32.42 (1).jpeg",
      "WhatsApp Image 2026-12-15 at 09.35.00 (1).jpeg"
    ],
    premio: "Dos cartas para el 5 de enero",
    mensaje: `Amor, faltan solamente tres días para volver a verte. Después de tantos meses imaginando este momento, por fin estamos cerquita de hacerlo realidad. Todavía recuerdo cuando te mandé esos girasoles porque no podía estar ahí para entregártelos personalmente. Esta vez ya no tendré que mandarte un pedacito de mí, porque voy a estar ahí completito para ti.

Hoy quiero que ambos escribamos una pequeña carta contando cómo nos sentimos a tres días de volver a vernos. Tenemos prohibido enseñárnosla hasta el 5 de enero, cuando podamos leerla estando abrazaditos.`,
    motivo: "Cuando quiero hacerte sonreír, se me ocurren cosas que nunca había intentado."
  },
  { // 3 de enero
    id: 11,
    nombre: "Faltan dos días",
    dibujo: "sol",
    juego: "caras",
    foto: "apuesta.jpeg",
    fichas: [
      "WhatsApp Image 2026-12-15 at 09.35.05.jpeg",
      "WhatsApp Image 2026-12-15 at 09.35.07.jpeg",
      "WhatsApp Image 2026-12-15 at 09.35.07 (1).jpeg",
      "WhatsApp Image 2026-12-15 at 09.35.05 (2).jpeg"
    ],
    premio: "Una pequeña apuesta",
    mensaje: `Amor desde el 24 de octubre que no tengo la oportunidad de abrazarte y tengo una teoría. Estoy seguro de que cuando nos volvamos a ver ninguno de los dos va a querer soltarse.

Apostemos quién será el primero en soltar al otro durante nuestro primer abrazo. El que pierda deberá engreír al ganador durante todo el día.`,
    motivo: "Tienes un talento especial para hacerme reír cuando intento estar serio."
  },
  { // 4 de enero
    id: 18,
    nombre: "Nuestros cinco meses",
    aniversario: "4 de enero de 2027",
    fotoVale: "arequipa (2).jpeg",
    dibujo: "corazon",
    juego: "puzzle",
    foto: "WhatsApp Image 2026-12-15 at 09.32.24.jpeg",
    lado: 5,
    premio: "¡Felices cinco meses, Margarita!",
    mensaje: `Mi amor,

Hoy cumplimos cinco meses y yo sigo volviendo a esa foto de Barranco. Tú con los ojos cerrados, yo dándote un beso y el mar detrás. Ese 4 de agosto te pedí que fueras mi enamorada. Al día siguiente te tocó volver a Arequipa y yo apenas me estaba acostumbrando a lo bonito que sonaba decir «mi enamorada».

Entre el 5 de agosto y el 20 de octubre pasaron 76 días. Cuando pienso en ellos en todos los momentos que vivimos en ese plazo de tiempo. Veo haciendo match en roblox, en valorant para jugar. Y me acuerdo de todas esas películas y series que vimos juntos.

El 20 de octubre por fin pude abrazarte en Arequipa. Me hizo tan feliz tenerte a mi lado y compartir esos días con mi familia y cuando me tocó regresar a Lima el 24 me quedé con ganas de algo que parece tan fácil como decirte «ya llegué, sal un ratito».

Por eso te hice este calendario. Cada vez que abrías una sorpresa, quería que sintieras que había llegado a pasar un ratito contigo.

Y mira qué bonito nos toca celebrar. Hoy 4 de enero cumplimos cinco meses mañana 5 de enero por fin te voy a poder decir «ya llego el dia».

Cuando me veas, abrázame un ratito largo. La foto la tomamos después.

Te amo, avenita. Felices cinco meses. ♡`,
    motivo: "Hoy cumplimos cinco meses y mañana por fin te abrazo. ♡"
  }
];
