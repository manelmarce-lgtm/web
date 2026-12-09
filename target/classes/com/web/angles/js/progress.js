/* Vista Progress, repaso de errores y ventana de reinicio */

function renderProgressView() {
  const totalItems = APP_CONTENT.items.length;
  const completedCount = progressState.completedItemIds.length;
  const pct = Math.round((completedCount / totalItems) * 100);
  const acc = progressState.totalAttempts > 0
    ? Math.round((progressState.totalCorrect / progressState.totalAttempts) * 100)
    : 0;

  document.getElementById("prog-completed-count").textContent = completedCount;
  document.getElementById("prog-correct").textContent = progressState.totalCorrect;
  document.getElementById("prog-attempts").textContent = progressState.totalAttempts;
  document.getElementById("prog-accuracy").textContent = `${acc}%`;
  document.getElementById("prog-overall-bar").style.width = `${pct}%`;

  const rows = (keys, field, meta) => keys.map(k => {
    const list = APP_CONTENT.items.filter(i => i[field] === k);
    const done = list.filter(i => progressState.completedItemIds.includes(i.id)).length;
    return `<div class="row"><span>${meta[k].label}</span><span>${done} of ${list.length}</span>
      <div class="bar"><i style="width:${Math.round(done / list.length * 100)}%"></i></div></div>`;
  }).join("");
  document.getElementById("prog-tense-grid").innerHTML = rows(["present", "past"], "tense", TENSE_META);
  document.getElementById("prog-category-grid").innerHTML = rows(["transformation", "form"], "category", CATEGORY_META);

  const mistakes = progressState.mistakes;
  document.getElementById("prog-missed-count").textContent = mistakes.length;
  document.getElementById("btn-review").classList.toggle("hidden", mistakes.length === 0);
  const clearBtn = document.getElementById("btn-clear-mistakes");
  if (mistakes.length > 0) clearBtn.classList.remove("hidden");
  else clearBtn.classList.add("hidden");

  const listEl = document.getElementById("mistakes-list-container");
  if (mistakes.length === 0) {
    listEl.innerHTML = `<p class="empty">Nothing to review yet. Sentences you get wrong will be listed here.</p>`;
    return;
  }

  listEl.innerHTML = mistakes.map(m => {
    const panelId = `mistake-rule-panel-${m.uid}`;
    return `
      <article class="mistake">
        <p class="prompt">${m.prompt}</p>
        <dl>
          <dt>Your answer</dt><dd class="bad">${escapeHTML(m.userAnswer)}</dd>
          <dt>Correct verb form</dt><dd class="good">${m.correctVerbForm}</dd>
          <dt>Verb form</dt><dd>${m.verbFormFeedbackSlot}</dd>
          <dt>Why the passive works here</dt><dd>${m.suitabilityFeedbackSlot}</dd>
        </dl>
        <div class="actions between">
          <button type="button" class="link" onclick="toggleRulePanel('${panelId}')">Check the rule</button>
          <button type="button" class="link" onclick="dismissMistake('${m.uid}')">Dismiss</button>
        </div>
        ${getRuleCheckHTML(m, panelId)}
      </article>`;
  }).join("");
}

function dismissMistake(uid) {
  progressState.mistakes = progressState.mistakes.filter(m => m.uid !== uid);
  saveState();
  renderProgressView();
}

function clearAllMistakes() {
  progressState.mistakes = [];
  saveState();
  renderProgressView();
}

/* =======================================================================
   8. RESET CONFIRMATION MODAL
   ======================================================================= */
function openResetModal() {
  const modal = document.getElementById("reset-modal");
  modal.showModal();
}

function closeResetModal() {
  const modal = document.getElementById("reset-modal");
  modal.close();
}

function confirmResetProgress() {
  progressState = JSON.parse(JSON.stringify(DEFAULT_STATE));
  saveState();
  closeResetModal();
  initSession(modeFilter);

  if (currentView === "home") updateHomeStats();
  if (currentView === "minigames") renderGameStage();
  if (currentView === "progress") renderProgressView();
}
