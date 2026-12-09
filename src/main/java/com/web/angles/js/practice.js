/* Practice: montar frases, pistas, racha y teclado */

// Active to Passive: montar la frase pasiva ordenando palabras
const words = item => getDetectiveSentence(item).replace(/[.?]$/, "").split(" ");

function renderBuildControls(item) {
  if (sessionState.buildFor !== item.id) {
    sessionState.buildFor = item.id;
    sessionState.bank = shuffleArray(words(item).map((_, i) => i));
    sessionState.picked = [];
  }
  const all = words(item), done = sessionState.answeredCurrent;
  const tile = i => `<button type="button" class="tile" data-i="${i}" onclick="moveTile(${i})" ${done ? "disabled" : ""}>${all[i]}</button>`;
  return `
    <p class="sentence">${item.activeSentence}</p>
    <p><strong>Build the passive sentence.</strong> Tap the words in order.</p>
    <div class="slot" aria-label="Your sentence">${sessionState.picked.map(tile).join("")}</div>
    <div class="bank" aria-label="Words to use">${sessionState.bank.filter(i => !sessionState.picked.includes(i)).map(tile).join("")}</div>
    ${done ? "" : `<div class="actions end"><button type="button" class="btn" onclick="submitBuild()" ${sessionState.picked.length === all.length ? "" : "disabled"}>Check answer</button></div>`}`;
}

function moveTile(i) {
  if (sessionState.answeredCurrent) return;
  const find = () => document.querySelector(`.tile[data-i="${i}"]`);
  const from = find().getBoundingClientRect();
  const p = sessionState.picked;
  p.includes(i) ? p.splice(p.indexOf(i), 1) : p.push(i);
  renderGameStage();
  const el = find(), to = el.getBoundingClientRect();
  move(el, [{ transform: `translate(${from.x - to.x}px, ${from.y - to.y}px)` }, { transform: "none" }], { duration: 260 });
  el.focus({ preventScroll: true });
}

function submitBuild() {
  const item = sessionState.items[sessionState.index];
  if (sessionState.answeredCurrent || sessionState.picked.length !== words(item).length) return;
  const text = sessionState.picked.map(i => words(item)[i]).join(" ");
  const ok = [getDetectiveSentence(item), ...(item.alternatives || [])].some(t => normalizeForComparison(t) === normalizeForComparison(text));
  Object.assign(sessionState, { answeredCurrent: true, isCorrect: ok, userAnswer: text });
  recordItemResult(item, ok, text);
  renderGameStage();
}

// Pistas en dos pasos
function cluesFor(item) {
  const be = item.tense === "present" ? "am, is or are" : "was or were";
  const start = item.category === "transformation"
    ? `The sentence starts with “${words(item).slice(0, 2).join(" ")}”.`
    : `The answer starts with “${item.correctVerbForm.slice(0, 4).trim()}”.`;
  return [`This is the ${item.tense} passive: ${be} + past participle. Is the subject singular or plural?`, start];
}
function showClue() {
  sessionState.clues = (sessionState.clues || 0) + 1;
  renderGameStage();
  rise(document.querySelector(".clue:last-of-type"));
}

// Envoltorios: añaden pistas, racha y movimiento sin tocar el motor de ejercicios
const baseRecord = recordItemResult;
recordItemResult = (item, ok, text) => {
  sessionState.streak = ok ? (sessionState.streak || 0) + 1 : 0;
  baseRecord(item, ok, text);
};

const baseRender = renderGameStage;
let shown = {};
renderGameStage = () => {
  baseRender();
  const stage = document.getElementById("game-stage");
  const item = sessionState.items[sessionState.index];
  const streak = document.getElementById("game-streak");
  streak.textContent = `${sessionState.streak || 0} in a row`;
  streak.classList.toggle("hidden", (sessionState.streak || 0) < 2);
  const newItem = shown.session !== sessionState.items || shown.index !== sessionState.index || shown.done !== sessionState.finished;
  if (newItem) sessionState.clues = 0;
  const justAnswered = !newItem && sessionState.answeredCurrent && !shown.answered;
  shown = { session: sessionState.items, index: sessionState.index, done: sessionState.finished, answered: sessionState.answeredCurrent };

  if (item && !sessionState.finished && !sessionState.answeredCurrent && modeFilter !== "detective") {
    const n = sessionState.clues || 0;
    stage.insertAdjacentHTML("beforeend", `<div class="clues" aria-live="polite">
      ${cluesFor(item).slice(0, n).map(c => `<p class="clue">${c}</p>`).join("")}
      ${n < 2 ? `<button type="button" class="link" onclick="showClue()">${n ? "Another clue" : "Give me a clue"}</button>` : ""}</div>`);
  }
  if (newItem) {
    [...stage.children].forEach((el, i) => rise(el, i * 30));
    if (sessionState.finished && sessionState.score > 0) burst();
  }
  if (justAnswered) {
    rise(stage.querySelector(".feedback"));
    if (sessionState.isCorrect) {
      move(stage.querySelector(".choice.right, .slot, .sentence"), [{ transform: "scale(1)" }, { transform: "scale(1.04)" }, { transform: "scale(1)" }]);
      burst();
    } else {
      move(stage.querySelector(".choice.wrong, .slot, .answer, .two"), [0, -9, 8, -5, 3, 0].map(x => ({ transform: `translateX(${x}px)` })), { easing: "linear" });
    }
    setTimeout(() => stage.querySelector(".feedback .btn")?.focus({ preventScroll: true }), 0);
  }
};

// Teclado: 1, 2, 3 eligen opción
document.addEventListener("keydown", e => {
  if (currentView !== "minigames" || e.target.tagName === "INPUT" || e.ctrlKey || e.metaKey || e.altKey) return;
  document.querySelectorAll("#game-stage .options button")[Number(e.key) - 1]?.click();
});
