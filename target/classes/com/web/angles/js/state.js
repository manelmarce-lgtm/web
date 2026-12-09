/* Textos de etiquetas y estado guardado en el navegador */

const TENSE_META = { present: { label: "Present Passive" }, past: { label: "Past Passive" } };
const CATEGORY_META = { transformation: { label: "Active → Passive" }, form: { label: "Passive Form" } };

function getTenseBadgeHTML(tense) {
  return `<span class="tag">${TENSE_META[tense].label}</span>`;
}

function getCategoryBadgeHTML(category) {
  return `<span class="tag">${CATEGORY_META[category].label}</span>`;
}

function escapeHTML(str) {
  return String(str).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function getItemPromptText(item) {
  if (modeFilter === "detective") return getDetectiveSentence(item);
  if (item.category === "transformation") return item.activeSentence;
  return item.promptSentence;
}

function getRuleCheckHTML(item, panelId) {
  return `<div id="${panelId}" class="rule hidden"><h4>The rule</h4><p>${item.ruleCheckSlot}</p></div>`;
}

function toggleRulePanel(panelId) {
  const el = document.getElementById(panelId);
  if (el) el.classList.toggle("hidden");
}

/* =======================================================================
   3. LOCAL STORAGE STATE (NO ACCOUNTS, NO PERSONAL DATA)
   ======================================================================= */
const STORAGE_KEY = "case13_passive_voice_progress_v1";

const DEFAULT_STATE = {
  totalCorrect: 0,
  totalAttempts: 0,
  completedItemIds: [],
  mistakes: []
};

let progressState = loadState();
let currentView = "home";
let modeFilter = "detective"; // 'detective' | 'transformation' | 'form' | 'random'

let sessionState = {
  items: [],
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

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (err) {
    console.warn("Unable to read local progress:", err);
  }
  return JSON.parse(JSON.stringify(DEFAULT_STATE));
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progressState));
  } catch (err) {
    console.warn("Unable to save local progress:", err);
  }
  updateHeaderAndGameStats();
}

function recordItemResult(item, isCorrect, userAnswerText) {
  progressState.totalAttempts++;
  sessionState.answeredCount++;

  if (isCorrect) {
    progressState.totalCorrect++;
    sessionState.score++;
    if (modeFilter === "review") {
      progressState.mistakes = progressState.mistakes.filter(m => m.itemId !== item.id);
    }
    if (!progressState.completedItemIds.includes(item.id)) {
      progressState.completedItemIds.push(item.id);
    }
  } else {
    // una sola entrada por frase: la más reciente
    progressState.mistakes = progressState.mistakes.filter(m => m.itemId !== item.id);
    progressState.mistakes.unshift({
      uid: Date.now() + "-" + Math.random().toString(36).slice(2, 7),
      itemId: item.id,
      tense: item.tense,
      category: item.category,
      prompt: getItemPromptText(item),
      userAnswer: userAnswerText || "—",
      correctVerbForm: item.correctVerbForm,
      verbFormFeedbackSlot: item.verbFormFeedbackSlot,
      suitabilityFeedbackSlot: item.suitabilityFeedbackSlot,
      ruleCheckSlot: item.ruleCheckSlot
    });
  }
  saveState();
}

function shuffleArray(list) {
  const arr = [...list];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function getItemsForMode(mode) {
  if (mode === "random" || mode === "detective") return shuffleArray(APP_CONTENT.items);
  if (mode === "review") {
    return APP_CONTENT.items.filter(item => progressState.mistakes.some(m => m.itemId === item.id));
  }
  return APP_CONTENT.items.filter(item => item.category === mode);
}

function prepareDetectiveItemState(item) {
  sessionState.detectiveSelectedTense = null;
  sessionState.detectiveSelectedPattern = null;
  if (!item) {
    sessionState.detectivePatternOptions = [];
    sessionState.detectiveCorrectPattern = "";
    return;
  }
  const sentence = getDetectiveSentence(item);
  const patternData = getDetectivePatternOptions(sentence);
  sessionState.detectivePatternOptions = patternData.options;
  sessionState.detectiveCorrectPattern = patternData.correctLabel;
}
