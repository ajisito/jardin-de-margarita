// Ilustraciones del álbum. Los mismos dibujos sirven como fichas de juego.
const silueta = "M50 86 C39 77 8 58 9 33 C10 11 39 8 50 29 C63 6 92 14 91 35 Q91 57 50 86Z";
function corazon(x, y, escala, color = "#fc8598", giro = 0) {
  return `<path transform="translate(${x} ${y}) rotate(${giro}) scale(${escala}) translate(-50 -50)" fill="${color}" d="${silueta}"/>`;
}
function flor(x, y, escala, color = "#fffdf2") {
  const petalos = Array.from({length: 6}, (_, i) =>
    `<ellipse rx="12" ry="18" cy="-17" transform="rotate(${60*i})"/>`).join("");
  return `<g transform="translate(${x} ${y}) scale(${escala})" fill="${color}">${petalos}<circle r="12" fill="#ffcf64"/></g>`;
}
const estrella = '<path fill="#ffda74" d="M41 15Q49 1 58 15L68 32L88 36Q101 39 91 52L77 66L79 84Q79 98 65 91L49 83L30 91Q16 97 20 79L22 64L8 49Q-1 35 15 34L34 31Z"/>';
const cara = '<path d="M37 51v4m25-4v4M45 57q5 7 10 0"/><path stroke="#fb958a" stroke-width="6" d="M29 60h5m31 0h5"/>';
const dibujos = {
  carta: `<rect x="6" y="21" width="88" height="62" rx="8" fill="#fff9ee"/><path d="M10 79l34-30h13l33 30" fill="#ffdad8"/><path d="M9 25l36 31q5 4 10 0l36-31" fill="#fff1de"/>${corazon(50,54,.45)}`,
  cerezas: `<path d="M24 65Q49 43 51 12Q53 47 75 64" stroke="#54785e" stroke-width="5"/><path fill="#9cc790" d="M51 15Q74 0 91 26Q68 34 51 15Z"/><g fill="#fd7a89"><circle cx="27" cy="68" r="22"/><circle cx="73" cy="70" r="21"/></g><path d="M15 65q1-6 7-8m39 9q2-5 6-6" stroke="white" stroke-width="5"/>`,
  musica: '<path fill="#b19ade" d="M31 64V22L88 9V70C89 89 53 95 53 76Q53 60 78 60V31L41 40V76C40 96 6 99 6 81Q6 64 31 64Z"/>'+corazon(15,33,.27,"#ff92ac",-15),
  camara: `<rect fill="#ec9b76" x="17" y="19" width="15" height="12" rx="3"/><path fill="#ffedcb" d="M7 36Q7 27 16 27H35L42 16H64L72 27H85Q94 27 94 36V76Q94 85 85 85H16Q7 85 7 76Z"/><path fill="#ffab92" d="M7 43H94V72H7Z"/><circle fill="white" cx="50" cy="56" r="24"/><circle fill="#7e758c" cx="50" cy="56" r="17"/><circle fill="white" stroke="none" cx="44" cy="50" r="5"/><path d="M77 35h7"/>`,
  estrella: estrella+cara,
  llave: '<path fill="#ffda74" d="M43 55L79 91L93 78L83 68L77 73L69 65L75 59L57 41A27 27 0 1 0 43 55Z"/>'+corazon(31,31,.3,"white"),
  flor: '<path fill="#96c39b" d="M50 50V94Q21 98 14 69Q42 67 50 91Q53 70 82 66Q80 90 50 94"/>'+flor(50,36,.94,"#ffabbc"),
  taza: '<path fill="#fff4dd" d="M70 40Q110 31 90 65L68 72Z"/><path fill="#ffa6a7" d="M10 32H76Q80 88 53 88H33Q9 88 10 32Z"/><path d="M29 22q-9-7 0-15m24 15q-9-7 0-15"/>'+corazon(44,59,.37,"#fff7e5"),
  casa: '<path fill="#ffe6ab" d="M17 42H83V89H17Z"/><path fill="#fe907d" d="M5 43L50 6L95 43Z"/><path fill="#fffaf2" d="M37 89V67a13 13 0 0 1 26 0V89Z"/>',
  disco: '<circle fill="#766780" cx="50" cy="50" r="43"/><circle fill="#ffdde7" cx="50" cy="50" r="23"/>'+corazon(50,50,.32),
  cine: '<path fill="#ff9cb0" d="M10 33H90V88H10Z"/><path fill="#ffedcf" d="M7 23L87 6L90 21L10 38Z"/><path d="M19 34l10-15m12 11l10-15m12 10l10-15"/>'+corazon(50,63,.42,"#fff6ec"),
  sol: '<circle fill="#ffd36a" cx="50" cy="50" r="33"/>'+cara+'<path d="M50 2v8m0 80v8M2 50h8m80 0h8M16 16l6 6m56 56l6 6M16 84l6-6m56-56l6-6"/>',
  mapa: '<path fill="#b3dfc6" d="M5 35L33 22L65 36L95 22V78L65 92L33 78L5 92Z"/><path d="M33 24v54m32-42v56"/>'+corazon(52,35,.65),
  luna: '<path fill="#ffdb81" d="M54 7A43 43 0 1 0 94 62Q39 77 54 7Z"/><g transform="translate(56 9) scale(.4)">'+estrella+'</g>',
  album: '<rect x="15" y="10" width="73" height="80" rx="7" fill="#ffabb7"/><path d="M8 28h15M8 50h15M8 72h15"/>'+corazon(56,50,.53,"white"),
  avion: '<path fill="#fffaf6" d="M4 41L95 9L69 90L43 64L27 81L28 53Z"/><path d="M28 53L95 9L43 64L28 81Z" fill="#b4d3ed"/>',
  candado: '<rect x="26" y="8" width="48" height="61" rx="24" stroke-width="9"/><rect fill="#ffda89" x="13" y="38" width="74" height="54" rx="9"/>'+corazon(50,65,.39),
  corazon: corazon(50,50,1.06)+cara
};
function dibujo(tipo) {
  return `<svg viewBox="-5 -5 110 110" aria-hidden="true" fill="none" stroke="#603c3d" stroke-linecap="round" stroke-linejoin="round" stroke-width="3.6">${dibujos[tipo]}</svg>`;
}

function osito(color, sombra, lazo) {
  return `<g fill="${color}">
    <ellipse cy="61" rx="56" ry="53"/>
    <ellipse cy="75" rx="35" ry="29" stroke="none" fill="#fff6e5"/>
    <ellipse cx="-42" cy="91" rx="22" ry="24"/><ellipse cx="42" cy="91" rx="22" ry="24"/>
    <g fill="${sombra}" stroke="none"><ellipse cx="-42" cy="95" rx="12" ry="12"/><ellipse cx="42" cy="95" rx="12" ry="12"/></g>
    <circle cx="-48" cy="-46" r="23"/><circle cx="48" cy="-46" r="23"/>
    <g fill="${sombra}" stroke="none"><circle cx="-48" cy="-46" r="13"/><circle cx="48" cy="-46" r="13"/></g>
    <path d="M-68 -1C-65 -42 -37 -59 0 -59S65 -42 68 -1C79 36 41 49 0 49S-79 36 -68 -1Z"/>
    <g stroke="none">
      <ellipse cy="13" rx="21" ry="16" fill="#fff5e6"/>
      <g fill="#573434"><ellipse cx="-26" cy="0" rx="4.7" ry="6"/><ellipse cx="26" cy="0" rx="4.7" ry="6"/><ellipse cy="8" rx="6" ry="4"/></g>
      <g fill="#ffa4a1"><ellipse cx="-41" cy="13" rx="12" ry="7"/><ellipse cx="41" cy="13" rx="12" ry="7"/></g>
    </g>
    <path fill="none" stroke-width="2.6" d="M0 10v5q-6 8-10 1m10-1q6 8 10 1"/>
    ${lazo ? '<g transform="translate(40 -48) rotate(24)" fill="#ff899f"><path d="M0 0Q-30 -31 -28 0T0 4Q30 30 28 0T0 0"/><circle r="8"/></g>' : ""}
  </g>`;
}
function portada() {
  return `<svg viewBox="0 0 450 250" fill="none" stroke="#593637" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <ellipse fill="#eca2a6" opacity=".45" stroke="none" cx="225" cy="224" rx="167" ry="13"/>
    ${corazon(223,37,.58,"#ff7793",8)}${corazon(56,97,.32,"#ff91a7",-20)}${corazon(399,75,.38,"#ff91a7",17)}
    <path d="M70 45v24M58 57h24M374 112v23M362 123h24M284 13v15M277 21h14" stroke="#cd8844"/>
    <g transform="translate(156 109) rotate(7)">${osito("#dfaa7e","#be7f5e",false)}</g>
    <g transform="translate(291 111) rotate(-7)">${osito("#fff9e9","#ffcdc0",true)}</g>
    ${corazon(224,176,1.24,"#ff829b")}
    <path stroke="#ffd6db" stroke-width="6" d="M191 157q5-10 15-8"/>
    <path fill="#dfaa7e" d="M161 164q34-20 40 3t-32 24"/><path fill="#fff9e9" d="M288 164q-34-20-40 3t32 24"/>
    ${flor(72,201,.59)}${flor(43,222,.4,"#ff9cb2")}${flor(373,212,.63)}${flor(400,190,.42,"#ff9cb2")}
  </svg>`;
}
