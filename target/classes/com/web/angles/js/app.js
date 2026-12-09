/* Arranque, navegación entre vistas y vista Learn */

function initApp() {
  document.title = APP_CONTENT.appTitle;
  document.getElementById("nav-app-title").textContent = APP_CONTENT.appTitle;
  document.getElementById("footer-title").textContent = APP_CONTENT.appTitle;

  renderLearnView();
  initSession(modeFilter);
  updateHeaderAndGameStats();
  navigateTo("home");
}

function navigateTo(viewName) {
  const sameView = viewName === currentView;
  currentView = viewName;
  document.querySelectorAll(".view-section").forEach(sec => sec.classList.add("hidden"));
  document.getElementById(`view-${viewName}`).classList.remove("hidden");
  document.querySelectorAll(".nav-btn").forEach(btn => btn.removeAttribute("aria-current"));
  document.getElementById(`nav-btn-${viewName}`).setAttribute("aria-current", "page");

  if (viewName === "home") updateHomeStats();
  if (viewName === "minigames") { updateModeButtonsUI(); renderGameStage(); }
  if (viewName === "progress") renderProgressView();
  window.scrollTo({ top: 0, behavior: sameView ? "auto" : "instant" });
}

function startGameFromHome(modeKey) {
  modeFilter = modeKey;
  initSession(modeKey);
  navigateTo("minigames");
}

function updateHeaderAndGameStats() {
  const acc = progressState.totalAttempts > 0
    ? Math.round((progressState.totalCorrect / progressState.totalAttempts) * 100)
    : 0;

  document.getElementById("game-live-score").textContent = sessionState.score;
  document.getElementById("game-live-answered").textContent = sessionState.answeredCount;

  const badge = document.getElementById("nav-mistake-badge");
  const count = progressState.mistakes.length;
  if (count > 0) {
    badge.textContent = count;
    badge.classList.remove("hidden");
  } else {
    badge.classList.add("hidden");
  }
}

function updateHomeStats() {
  document.getElementById("home-stat-correct").textContent = progressState.totalCorrect;
  document.getElementById("home-stat-attempts").textContent = progressState.totalAttempts;
  document.getElementById("home-stat-mastered").textContent = progressState.completedItemIds.length;
  document.getElementById("home-stat-mistakes").textContent = progressState.mistakes.length;
}

/* =======================================================================
   5. LEARN VIEW
   ======================================================================= */
function renderLearnView() {
  const title = s => s.slotLabel.replace(/^\d+\.\s*/, "");
  document.getElementById("learn-index").innerHTML = APP_CONTENT.learnSections.map((s, i) =>
    `<li><button type="button" onclick="document.getElementById('lesson-${i}').scrollIntoView()">${title(s)}</button></li>`).join("")
    + `<li><button type="button" onclick="document.getElementById('quiz-title').scrollIntoView()">Check the theory</button></li>`;
  document.getElementById("learn-sections-container").innerHTML = APP_CONTENT.learnSections.map((s, i) =>
    `<article class="lesson" id="lesson-${i}"><h2>${title(s)}</h2><div>${s.text}</div><h3>Examples</h3><ul class="examples">${s.examples.map(([a, p]) => `<li><span>Active: ${a}${sayButton("data-say", a)}</span><strong>Passive: ${p}${sayButton("data-say", p)}</strong></li>`).join("")}</ul></article>`).join("");
}
