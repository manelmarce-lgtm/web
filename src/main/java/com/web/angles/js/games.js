/* Vista Practice: modos, corrección y feedback */

function setModeFilter(mode) {
  modeFilter = mode;
  initSession(mode);
  updateModeButtonsUI();
  renderGameStage();
}

function restartCurrentSession() {
  initSession(modeFilter);
  renderGameStage();
}

function initSession(mode) {
  const items = getItemsForMode(mode);
  sessionState = {
    items,
    index: 0,
    score: 0,
    answeredCount: 0,
    answeredCurrent: false,
    isCorrect: false,
    userAnswer: "",
    selectedOptionIdx: null,
    typedTransformation: "",
    revealedTarget: false,
    detectiveSelectedTense: null,
    detectiveSelectedPattern: null,
    detectivePatternOptions: [],
    detectiveCorrectPattern: "",
    finished: false
  };
  prepareDetectiveItemState(items[0]);
  updateHeaderAndGameStats();
}

function updateModeButtonsUI() {
  document.querySelectorAll(".mode-btn").forEach(btn =>
    btn.setAttribute("aria-pressed", btn.id === `mode-btn-${modeFilter}`));
}

function renderGameStage() {
  const stage = document.getElementById("game-stage");
  const total = sessionState.items.length;

  if (total === 0) {
    stage.innerHTML = `<p class="empty">No mistakes to practise. Choose another exercise above.</p>`;
    return;
  }

  if (sessionState.finished) {
    stage.innerHTML = `
      <div class="done">
        <p class="big">${sessionState.score} / ${total}</p>
        <h2>Session complete</h2>
        <div class="actions">
          <button class="btn" onclick="restartCurrentSession()">Restart session</button>
          <button class="btn ghost" onclick="navigateTo('progress')">See progress</button>
        </div>
      </div>`;
    return;
  }

  const item = sessionState.items[sessionState.index];
  const pct = Math.round((sessionState.index / total) * 100);

  stage.innerHTML = `
    <div class="meta">
      <span>Sentence ${sessionState.index + 1} of ${total}</span>
      <span class="tags">${modeFilter === "detective" ? "" : getTenseBadgeHTML(item.tense) + getCategoryBadgeHTML(item.category)}</span>
    </div>
    <div class="bar"><i style="width:${pct}%"></i></div>
    ${modeFilter === "detective"
        ? renderDetectiveControls(item)
        : (item.category === "transformation" ? renderBuildControls(item) : renderChoiceControls(item))}
    ${sessionState.answeredCurrent ? renderFeedbackPanel(item) : ""}`;
}

function getDetectiveSentence(item) {
  if (item.category === "transformation") {
    return item.targetPassive;
  }
  if (item.promptSentence.includes("_____")) {
    return item.promptSentence.replace(/_+\s*\([^)]+\)/, item.correctVerbForm);
  }
  return item.promptSentence;
}

function getDetectivePatternOptions(sentence) {
  const s = sentence.toLowerCase();
  const isQuestion = s.trim().endsWith("?");
  const main = s.split(" because ")[0];
  const isNegative = /\b(not|never)\b|n't\b|^no\b/.test(main);
  const hasAgent = /\bby\s+[a-z]+\b/.test(s);

  let correctLabel = "Affirmative passive (agent omitted)";
  if (isQuestion) {
    correctLabel = isNegative
      ? "Negative passive question (auxiliary before subject)"
      : "Passive question (auxiliary before subject)";
  } else if (isNegative) {
    correctLabel = "Negative passive statement";
  } else if (hasAgent) {
    correctLabel = "Affirmative passive with explicit 'by' agent";
  }

  const pool = [
    "Affirmative passive with explicit 'by' agent",
    "Affirmative passive (agent omitted)",
    "Negative passive statement",
    "Passive question (auxiliary before subject)",
    "Negative passive question (auxiliary before subject)"
  ].filter(opt => opt !== correctLabel);

  const distractors = shuffleArray(pool).slice(0, 2);
  const options = shuffleArray([correctLabel, ...distractors]);

  return {
    options,
    correctLabel
  };
}

function choiceClass(isRight, isPicked) {
  if (!sessionState.answeredCurrent) return isPicked ? "choice picked" : "choice";
  return isRight ? "choice right" : isPicked ? "choice wrong" : "choice dim";
}

function renderDetectiveControls(item) {
  const done = sessionState.answeredCurrent;
  const ready = sessionState.detectiveSelectedTense && sessionState.detectiveSelectedPattern;
  return `
    <p class="sentence">${getDetectiveSentence(item)}</p>
    <div class="two">
      <fieldset><legend>Which passive tense is used?</legend>
        ${["present", "past"].map(t => `
          <button type="button" onclick="pickDetectiveTense('${t}')" ${done ? "disabled" : ""}
            aria-pressed="${sessionState.detectiveSelectedTense === t}"
            class="${choiceClass(t === item.tense, sessionState.detectiveSelectedTense === t)}">${TENSE_META[t].label}</button>`).join("")}
      </fieldset>
      <fieldset><legend>Which structure fits best?</legend>
        ${sessionState.detectivePatternOptions.map(opt => `
          <button type="button" onclick="pickDetectivePattern('${opt.replace(/'/g, "\\'")}')" ${done ? "disabled" : ""}
            aria-pressed="${sessionState.detectiveSelectedPattern === opt}"
            class="${choiceClass(opt === sessionState.detectiveCorrectPattern, sessionState.detectiveSelectedPattern === opt)}">${opt}</button>`).join("")}
      </fieldset>
    </div>
    ${done ? "" : `<div class="actions end"><button class="btn" onclick="submitDetectiveAnswer()" ${ready ? "" : "disabled"}>Check answer</button></div>`}`;
}

function pickDetectiveTense(t) {
  if (sessionState.answeredCurrent) return;
  sessionState.detectiveSelectedTense = t;
  renderGameStage();
}

function pickDetectivePattern(opt) {
  if (sessionState.answeredCurrent) return;
  sessionState.detectiveSelectedPattern = opt;
  renderGameStage();
}

function submitDetectiveAnswer() {
  if (sessionState.answeredCurrent) return;
  if (!sessionState.detectiveSelectedTense || !sessionState.detectiveSelectedPattern) return;

  const item = sessionState.items[sessionState.index];
  const isCorrect =
    sessionState.detectiveSelectedTense === item.tense &&
    sessionState.detectiveSelectedPattern === sessionState.detectiveCorrectPattern;

  const summary = `${TENSE_META[sessionState.detectiveSelectedTense].label} · ${sessionState.detectiveSelectedPattern}`;
  sessionState.answeredCurrent = true;
  sessionState.isCorrect = isCorrect;
  sessionState.userAnswer = summary;

  recordItemResult(item, isCorrect, summary);
  renderGameStage();
}

function renderChoiceControls(item) {
  // Opciones barajadas: la correcta ya no aparece siempre la primera
  if (!sessionState.order || sessionState.orderFor !== item.id) {
    sessionState.order = shuffleArray(item.options.map((_, i) => i));
    sessionState.orderFor = item.id;
  }
  return `
    <p class="sentence">${item.promptSentence.replace(/_+/, '<span class="gap"></span>')}</p>
    <div class="options">
      ${sessionState.order.map(idx => `
        <button type="button" onclick="selectChoiceOption(${idx})" ${sessionState.answeredCurrent ? "disabled" : ""}
          class="${choiceClass(idx === item.correctOptionIndex, idx === sessionState.selectedOptionIdx)}">${item.options[idx]}</button>`).join("")}
    </div>`;
}

function renderFeedbackPanel(item) {
  const panelId = `game-rule-panel-${item.id}`;
  const isLast = sessionState.index + 1 >= sessionState.items.length;
  return `
    <div class="feedback ${sessionState.isCorrect ? "ok" : "no"}" role="status">
      <h3>${sessionState.isCorrect ? "Correct" : "Not quite"}</h3>
      ${!sessionState.isCorrect && item.category === "transformation" && modeFilter !== "detective" ? `<p>Your answer: ${escapeHTML(sessionState.userAnswer)}</p>` : ""}
      <dl>
        ${modeFilter === "detective" ? `<dt>Answer</dt><dd>${TENSE_META[item.tense].label}: ${sessionState.detectiveCorrectPattern}</dd>` : ""}
        ${item.category === "transformation" && modeFilter !== "detective" ? `<dt>Model answer</dt><dd>${getDetectiveSentence(item)}</dd>` : ""}
        <dt>Verb form: ${item.correctVerbForm}</dt><dd>${item.verbFormFeedbackSlot}</dd>
        <dt>Why the passive works here</dt><dd>${item.suitabilityFeedbackSlot}</dd>
      </dl>
      <div class="actions between">
        <span class="actions" style="margin:0">${sayButton("data-say", getDetectiveSentence(item), "Listen to the sentence")}<button type="button" class="link" onclick="toggleRulePanel('${panelId}')">Check the rule</button></span>
        <button type="button" class="btn" onclick="nextSessionItem()">${isLast ? "Finish session" : "Next sentence"}</button>
      </div>
      ${getRuleCheckHTML(item, panelId)}
    </div>`;
}

function normalizeForComparison(str) {
  return str
    .toLowerCase()
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/\b(are|is|was|were|had|does|did)n't\b/g, "$1 not")
    .replace(/[.,!?;]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function selectChoiceOption(idx) {
  if (sessionState.answeredCurrent) return;
  const item = sessionState.items[sessionState.index];
  const isCorrect = idx === item.correctOptionIndex;

  sessionState.answeredCurrent = true;
  sessionState.selectedOptionIdx = idx;
  sessionState.isCorrect = isCorrect;
  sessionState.userAnswer = item.options[idx];

  recordItemResult(item, isCorrect, item.options[idx]);
  renderGameStage();
}

function nextSessionItem() {
  if (sessionState.index + 1 < sessionState.items.length) {
    sessionState.index++;
    sessionState.order = null;
    sessionState.buildFor = null;
    sessionState.answeredCurrent = false;
    sessionState.isCorrect = false;
    sessionState.userAnswer = "";
    sessionState.selectedOptionIdx = null;
    sessionState.typedTransformation = "";
    sessionState.revealedTarget = false;
    prepareDetectiveItemState(sessionState.items[sessionState.index]);
  } else {
    sessionState.finished = true;
    prepareDetectiveItemState(null);
  }
  renderGameStage();
}
