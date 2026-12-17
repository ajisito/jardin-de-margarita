(() => {
  const carta = document.querySelector("#bienvenida");
  const datos = bienvenidaJardin;
  const claveEntrada = clave + "-bienvenida";
  const dentro = selector => carta.querySelector(selector);
  dentro("img").src = "fotos/" + datos.foto;
  dentro("#saludo span").textContent = datos.saludo;
  dentro("#saludo i").textContent = datos.nombre;
  dentro(".frase").textContent = datos.frase;
  dentro(".firmaEntrada").textContent = datos.firma;
  datos.parrafos.forEach(texto => {
    const p = document.createElement("p");
    p.textContent = texto;
    dentro("#palabras").append(p);
  });

  for (let i = 0; i < 32; i++) {
    const hoja = document.createElementNS("http://www.w3.org/2000/svg","path");
    hoja.setAttribute("d","M0 -18 Q-26 -44 0 -74 Q23 -46 0 -18");
    hoja.setAttribute("fill",["#e7861a","#f29d19","#ffc52a","#ffda4d"][Math.floor(i/8)]);
    hoja.setAttribute("transform","rotate(" + (i*45 + Math.floor(i/8)*11.25) + ")");
    dentro("#corola").append(hoja);
  }
  for (let i = 0; i < 20; i++) {
    const petalo = document.createElement("span");
    petalo.style.left = (i * 5 + 1) + "%";
    petalo.style.animationDuration = (10 + i % 7) + "s";
    petalo.style.animationDelay = -(i * 3.7) + "s";
    dentro(".petalos").append(petalo);
  }

  const abrir = () => {
    carta.showModal();
    carta.scrollTop = 0;
  };
  document.querySelector("#releer").onclick = abrir;
  dentro("#entrar").onclick = () => {
    if (!musica && window.AudioContext) buscar("#sonido").click();
    carta.classList.add("saliendo");
    setTimeout(() => carta.close(), matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 350);
  };
  carta.onclose = () => {
    carta.classList.remove("saliendo");
    try { localStorage.setItem(claveEntrada,"vista"); } catch {}
  };
  let vista = false;
  try { vista = localStorage.getItem(claveEntrada) === "vista"; } catch {}
  if (!vista || location.hash === "#bienvenida") abrir();
})();
