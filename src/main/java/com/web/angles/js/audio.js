/* Audio: lee las frases en inglés con la voz del navegador (sin archivos ni librerías) */

const SPEAKER = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M3 9v6h4l5 4V5L7 9H3zm13.5 3a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z"/></svg>';
const sayButton = (attr, text, label = "Listen") =>
  `<button type="button" class="say" ${attr}="${escapeHTML(text)}" aria-label="${label}" title="${label}">${SPEAKER}</button>`;

function speak(text, btn) {
  const tts = window.speechSynthesis;
  if (!tts || !text) return;
  tts.cancel();
  document.querySelectorAll(".say.on").forEach(b => b.classList.remove("on"));
  const u = new SpeechSynthesisUtterance(text);
  const voices = tts.getVoices().filter(v => /^en/i.test(v.lang));
  u.voice = voices.find(v => /en-(US|GB)/i.test(v.lang) && v.localService) || voices[0] || null;
  u.lang = u.voice ? u.voice.lang : "en-US";
  u.rate = 0.9;
  if (btn) { btn.classList.add("on"); u.onend = u.onerror = () => btn.classList.remove("on"); }
  tts.speak(u);
}

if (!window.speechSynthesis) document.documentElement.classList.add("no-tts");

document.addEventListener("click", e => {
  const b = e.target.closest(".say");
  if (!b) return;
  const src = b.dataset.sayFrom && document.querySelector(b.dataset.sayFrom);
  // las palabras de la portada son <span> pegados: se unen con espacios
  const text = src ? [...src.children].map(c => c.textContent).join(" ") : b.dataset.say;
  speak(text, b);
});
