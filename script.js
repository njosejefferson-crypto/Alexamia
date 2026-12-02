// ✏️ Edita aquí los textos de cada página (uno por foto, en orden)
const recuerdos = [
  { img: "images/foto1.jpg",  texto: "Así empezó todo: tú y yo, uno al lado del otro. Sin saberlo, ese día mi vida cambió para bien." },
  { img: "images/foto2.jpg",  texto: "Hasta en la oscuridad, a tu lado todo brilla. Contigo cualquier lugar se vuelve nuestro." },
  { img: "images/foto3.jpg",  texto: "Corazones por todos lados, porque contigo todo se siente así: lleno de cariño." },
  { img: "images/foto4.jpg",  texto: "Cada partida, cada risa, cada momento juntos vale más que cualquier victoria." },
  { img: "images/foto5.jpg",  texto: "Tú, yo y todo lo que hemos construido. Mi lugar favorito eres tú." },
  { img: "images/foto6.jpg",  texto: "No importa dónde estemos, si estoy contigo ya estoy en casa." },
  { img: "images/foto7.jpg",  texto: "Contigo hasta los días más simples se vuelven los mejores recuerdos." },
  { img: "images/foto8.jpg",  texto: "Brillando juntos, como siempre. Eres mi mejor compañía." },
  { img: "images/foto9.jpg",  texto: "Una más para la colección de los momentos que no quiero olvidar nunca." },
  { img: "images/foto10.jpg", texto: "Así nos imagino: abrazados, felices y sin soltarnos jamás." },
  { img: "images/foto11.jpg", texto: "Y así, juntitos de verdad. Te elijo hoy, mañana y siempre." }
];
const mensajeFinal = "Gracias por cada momento, mi amor.<br>Te amo hasta la muerte. ♥";
const titulo = "Los buenos momentos contigo <span>mi amor</span>";

const leavesEl = document.getElementById("leaves");
const bookEl = document.getElementById("book");
const counter = document.getElementById("counter");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");

/* Hojas:
   hoja 0: frente = portada, reverso = foto 1
   hoja k: frente = texto k, reverso = foto k+1
   última: frente = texto N, reverso = mensaje final */
const leaves = [];
const total = recuerdos.length + 1;

for (let k = 0; k < total; k++) {
  const leaf = document.createElement("div");
  leaf.className = "leaf";

  const front = document.createElement("div");
  front.className = "face front";
  const back = document.createElement("div");
  back.className = "face back";

  if (k === 0) {
    front.classList.add("cover");
    front.innerHTML = `<div class="cover-inner"><div class="heart">♥</div><h1>${titulo}</h1><p class="hint">Toca para abrir</p></div>`;
  } else {
    front.innerHTML = `<div class="page-text"><p>${recuerdos[k - 1].texto}</p><small>${k}</small></div>`;
  }

  if (k < recuerdos.length) {
    back.innerHTML = `<div class="page-photo"><img src="${recuerdos[k].img}" alt="Recuerdo ${k + 1}" loading="lazy"></div>`;
  } else {
    back.innerHTML = `<div class="page-text final"><p>${mensajeFinal}</p></div>`;
  }

  leaf.append(front, back);
  leavesEl.appendChild(leaf);
  leaves.push(leaf);
}

let current = 0; // cantidad de hojas volteadas

function render() {
  leaves.forEach((leaf, i) => {
    const flipped = i < current;
    leaf.classList.toggle("flipped", flipped);
    leaf.style.zIndex = flipped ? i : total - i;
  });
  bookEl.classList.toggle("closed", current === 0);
  bookEl.classList.toggle("finished", current === total);
  prevBtn.disabled = current === 0;
  nextBtn.disabled = current === total;
  counter.textContent = current === 0 ? "Portada" : current === total ? "Fin" : `${current} / ${total - 1}`;
}

function next() {
  if (current < total) { current++; render(); if (current === 1) startMusic(); }
}
function prev() { if (current > 0) { current--; render(); } }

nextBtn.addEventListener("click", next);
prevBtn.addEventListener("click", prev);
leaves.forEach((leaf, i) => leaf.addEventListener("click", () => {
  (i < current) ? prev() : next();
}));
document.addEventListener("keydown", e => {
  if (e.key === "ArrowRight") next();
  if (e.key === "ArrowLeft") prev();
});
let sx = null;
document.addEventListener("touchstart", e => sx = e.touches[0].clientX, { passive: true });
document.addEventListener("touchend", e => {
  if (sx === null) return;
  const dx = e.changedTouches[0].clientX - sx;
  if (Math.abs(dx) > 50) dx < 0 ? next() : prev();
  sx = null;
});

/* ---- Música ----
   Si pones tu archivo en music/cancion.mp3 suena completo al abrir el libro.
   Si no existe, se usa el widget de Deezer (el navegador exige que le des play). */
const audio = document.getElementById("audio");
const playerLocal = document.getElementById("playerLocal");
const deezer = document.getElementById("deezer");
const playBtn = document.getElementById("playBtn");
let localOk = false;

audio.addEventListener("canplay", () => {
  localOk = true;
  playerLocal.hidden = false;
  deezer.style.display = "none";
});
function startMusic() {
  if (localOk) audio.play().catch(() => {});
}
playBtn.addEventListener("click", () => {
  if (audio.paused) audio.play(); else audio.pause();
});
audio.addEventListener("play", () => { playBtn.textContent = "❚❚"; document.getElementById("player").classList.add("on"); });
audio.addEventListener("pause", () => { playBtn.textContent = "▶"; document.getElementById("player").classList.remove("on"); });

render();
