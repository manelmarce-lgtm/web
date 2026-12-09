/* Mini test de teoría en Learn */

let quizOrder = [], quizPicks = [];

function renderQuiz() {
  document.getElementById("quiz-box").innerHTML = QUIZ.map(([q, options, why], n) => {
    const picked = quizPicks[n], done = picked !== undefined;
    return `<fieldset><legend>${n + 1}. ${q}</legend>
      ${quizOrder[n].map(i => `<button type="button" id="q${n}-${i}" onclick="answerQuiz(${n}, ${i})" aria-disabled="${done}"
        class="choice ${!done ? "" : i === 0 ? "right" : i === picked ? "wrong" : "dim"}">${options[i]}</button>`).join("")}
      ${done ? `<p class="explain"><strong>${picked === 0 ? "Correct." : "Not quite."}</strong> ${why}</p>` : ""}</fieldset>`;
  }).join("");
  const answered = quizPicks.filter(x => x !== undefined).length;
  document.getElementById("quiz-score").textContent = answered === QUIZ.length
    ? `You got ${quizPicks.filter(x => x === 0).length} out of ${QUIZ.length}.`
    : `${answered} of ${QUIZ.length} answered.`;
}
function answerQuiz(n, i) {
  if (quizPicks[n] !== undefined) return;
  quizPicks[n] = i;
  renderQuiz();
  document.getElementById(`q${n}-${i}`).focus({ preventScroll: true });
}
function resetQuiz() {
  quizOrder = QUIZ.map(q => shuffleArray([0, 1, 2]));
  quizPicks = [];
  renderQuiz();
}
document.addEventListener("DOMContentLoaded", resetQuiz);
