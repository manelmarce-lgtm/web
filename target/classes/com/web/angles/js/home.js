/* Portada: la frase que cambia de activa a pasiva */

let sample = 0, passiveShown = false;

// Portada: las mismas palabras cambian de sitio (técnica FLIP)
function setVoice(passive) {
  const box = document.getElementById("flip-words");
  const el = k => box.querySelector(`[data-w="${k}"]`);
  const parts = ["s", "v", "o"].map(el);
  const before = parts.map(e => e.getBoundingClientRect());
  box.querySelectorAll(".by").forEach(e => e.remove());
  const [s, v, o] = parts;
  const data = SAMPLES[sample];
  passiveShown = passive;
  v.textContent = data.v[passive ? 1 : 0];
  document.getElementById("flip-why").textContent = passive ? data.why : "Press Passive and watch where each part goes.";
  o.textContent = data.o[passive ? 1 : 0];
  if (passive) {
    const by = Object.assign(document.createElement("span"), { className: "w by", textContent: "by" });
    box.append(o, v, by, s);
  } else box.append(s, v, o);
  document.getElementById("voice-active").setAttribute("aria-pressed", !passive);
  document.getElementById("voice-passive").setAttribute("aria-pressed", passive);
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  parts.forEach((e, i) => {
    const now = e.getBoundingClientRect();
    e.animate([{ transform: `translate(${before[i].x - now.x}px, ${before[i].y - now.y}px)` }, { transform: "none" }],
      { duration: 600, easing: "cubic-bezier(0.77, 0, 0.175, 1)" });
  });
}


function showSample(i) {
  sample = i;
  document.querySelectorAll(".samples button").forEach((b, n) => b.setAttribute("aria-pressed", n === i));
  document.querySelector('#flip-words [data-w="s"]').textContent = SAMPLES[i].s;
  setVoice(false);
  document.querySelectorAll("#flip-words .w").forEach((el, n) => rise(el, n * 60));
}
