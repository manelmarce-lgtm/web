/* Contenido: lecciones, ejercicios, frases de la portada y preguntas del test */

const APP_CONTENT = {
  appTitle: "Passive Voice Practice App",
  appSubtitle: "Learn and Practice English Passive Voice",

  learnSections: [
    {
      id: "Basic Explanation",
      examples: [["Someone cleans the office every day.", "The office is cleaned every day."], ["Someone stole my bike.", "My bike was stolen."]],
      slotLabel: "1. General Passive Voice Explanation",
      text: "The <strong>Passive Voice</strong> is used when the focus is on the <mark>action or result</mark> rather than the subject performing it. It is formed with a form of <strong>'to be' + past participle</strong> ('is eaten', 'was written'). In a passive sentence, the grammatical subject <mark>receives the action</mark> instead of doing it, and the agent is often omitted when it is <mark>unknown, obvious, or unimportant</mark>. For regular verbs, the past participle ends in <strong>'-ed'</strong>, while irregular verbs use their specific past participle form (such as 'written', 'built', 'sent', or 'taken')."
    },
    {
      id: "present-passive",
      examples: [["They update the app every week.", "The app is updated every week."], ["They don't share passwords.", "Passwords aren't shared."], ["Do they test every feature?", "Is every feature tested?"]],
      slotLabel: "2. Present Passive Form",
      text: "The <strong>Present Passive</strong> is used for habits, general truths, processes, or facts in the present when the focus is on the action.<br><strong>Affirmative:</strong> [Subject] + <strong>[am/is/are]</strong> + <strong>[past participle]</strong> (+ by + [agent]). Ex.: 'The repository is updated every afternoon.'<br><strong>Negative:</strong> [Subject] + <strong>[am not / isn't / aren't]</strong> + <strong>[past participle]</strong>. Ex.: 'Unreviewed pull requests aren't merged into main.'<br><strong>Questions:</strong> <strong>[Am/Is/Are]</strong> + [subject] + <strong>[past participle]</strong>? (or [Wh-word] + [am/is/are] + [subject] + [past participle]?). Ex.: 'Are all edge cases checked before release?'"
    },
    {
      id: "past-passive",
      examples: [["They sent the email yesterday.", "The email was sent yesterday."], ["They didn't fix the bugs.", "The bugs weren't fixed."], ["Did they save the file?", "Was the file saved?"]],
      slotLabel: "3. Past Passive Form",
      text: "The <strong>Past Passive</strong> is used for completed actions or events in the past when the action or outcome matters more than who performed it.<br><strong>Affirmative:</strong> [Subject] + <strong>[was/were]</strong> + <strong>[past participle]</strong> (+ by + [agent]). Ex.: 'The prototype was tested yesterday.'<br><strong>Negative:</strong> [Subject] + <strong>[wasn't / weren't]</strong> + <strong>[past participle]</strong>. Ex.: 'The refactor wasn't finished before the demo.'<br><strong>Questions:</strong> <strong>[Was/Were]</strong> + [subject] + <strong>[past participle]</strong>? (or [Wh-word] + [was/were] + [subject] + [past participle]?). Ex.: 'Were the handover notes sent on time?'"
    },
    {
      id: "when-suitable",
      examples: [["Somebody hacked the server.", "The server was hacked."], ["A technician installs the updates automatically.", "The updates are installed automatically."]],
      slotLabel: "4. When Passive Is Suitable",
      text: "Passive voice is especially suitable when the doer of the action is <mark>unknown, unimportant, or already clear</mark> from context, as well as in <strong>formal, technical, or scientific writing</strong> where processes and results take priority. Include <strong>'by + agent'</strong> only when naming who did the action adds useful information. For example: 'The experiment was conducted successfully' focuses on the experiment rather than the person who ran it."
    },
    {
      id: "active-to-passive",
      examples: [["Anna writes the report.", "The report is written by Anna."], ["Tom built these pages.", "These pages were built by Tom."]],
      slotLabel: "5. Active-to-Passive Transformation Guide",
      text: "To transform an active sentence into passive voice, follow these steps:<br>1) Identify the <strong>subject, verb (and tense), and object</strong> in the active sentence.<br>2) Move the <strong>object</strong> of the active sentence to the <strong>subject position</strong> of the passive sentence.<br>3) Use <strong>'to be'</strong> in the same tense as the active verb ('am/is/are' for present, 'was/were' for past) + the <strong>past participle</strong> of the main verb (keeping negatives on 'to be' and inverting 'to be' before the subject in questions).<br>4) Add <strong>'by + agent'</strong> only if it adds relevant information.<br>For example: 'The teacher explains the lesson' becomes 'The lesson is explained by the teacher.'"
    }
  ],

  // 14 items:
  // - Items 1–5: category "transformation" (mix of "present" and "past")
  // - Items 6–14: category "form" (mix of "present" and "past")
  items: [
    // --- ACTIVE-TO-PASSIVE TRANSFORMATIONS (Items 1–5) ---
    {
      id: 1,
      category: "transformation",
      tense: "present",
      activeSentence: "David designs the user interface for the learning app.",
      targetPassive: "The user interface is designed by David.",
      correctVerbForm: "is designed",
      verbFormFeedbackSlot: "The correct passive verb form is 'is designed' because the subject 'the user interface' is singular and the action is happening in the present tense.",
      suitabilityFeedbackSlot: "Passive voice is suitable here because the focus is on the user interface being designed, rather than on David performing the action.",
      ruleCheckSlot: "To form the present passive, we use 'is' (for singular subjects) + past participle of the main verb. In this case, 'design' becomes 'is designed'."
    },
    {
      id: 2,
      category: "transformation",
      alternatives: ["The final specifications were approved on Monday by Sanchez.", "On Monday, the final specifications were approved by Sanchez."],
      tense: "past",
      activeSentence: "Sanchez approved the final specifications on Monday.",
      targetPassive: "The final specifications were approved by Sanchez on Monday.",
      correctVerbForm: "were approved",
      verbFormFeedbackSlot: "The correct passive verb form is 'were approved' because the subject 'the final specifications' is plural and the action happened in the past tense.",
      suitabilityFeedbackSlot: "Passive voice is suitable here because the focus is on the final specifications being approved, rather than on Sanchez performing the action.",
      ruleCheckSlot: "To form the past passive, we use 'were' (for plural subjects) + past participle of the main verb. In this case, 'approve' becomes 'were approved'."
    },
    {
      id: 3,
      category: "transformation",
      alternatives: ["Are all edge cases checked before the app goes live by Raul?"],
      tense: "present",
      activeSentence: "Does Raul check all edge cases before the app goes live?",
      targetPassive: "Are all edge cases checked by Raul before the app goes live?",
      correctVerbForm: "are checked",
      verbFormFeedbackSlot: "The correct passive verb form is 'are checked' because the subject 'all edge cases' is plural and the action happens regularly in the present tense.",
      suitabilityFeedbackSlot: "Passive voice is suitable here because the focus is on whether the edge cases are checked, rather than on Raul performing the action.",
      ruleCheckSlot: "In present passive yes/no questions, put 'Am/Is/Are' before the subject + past participle. Since 'all edge cases' is plural, we use 'Are ... checked'."
    },
    {
      id: 4,
      category: "transformation",
      alternatives: ["No progress was made by Fran because the website had not been started yet."],
      tense: "past",
      activeSentence: "Fran did not make any progress because he hadn't started the website yet.",
      targetPassive: "No progress was made by Fran because he hadn't started the website yet.",
      correctVerbForm: "was made",
      verbFormFeedbackSlot: "The correct passive verb form is 'was made' (with 'No progress' as the negative subject) because 'progress' is uncountable/singular and the action happened in the past.",
      suitabilityFeedbackSlot: "Passive voice is suitable here because the focus is on the lack of progress made, rather than on Fran performing the action.",
      ruleCheckSlot: "To form the past passive with a singular or uncountable subject, use 'was' + past participle. 'Make' is irregular, so its past participle is 'made'."
    },
    {
      id: 5,
      category: "transformation",
      alternatives: ["Unrevised pull requests are not merged by Jeremy into the main branch."],
      tense: "present",
      activeSentence: "Jeremy does not merge unrevised pull requests into the main branch.",
      targetPassive: "Unrevised pull requests are not merged into the main branch by Jeremy.",
      correctVerbForm: "are not merged",
      verbFormFeedbackSlot: "The correct passive verb form is 'are not merged' (or 'aren't merged') because the subject 'unrevised pull requests' is plural and the sentence is negative in the present tense.",
      suitabilityFeedbackSlot: "Passive voice is suitable here because the focus is on unrevised pull requests not being merged into the main branch, rather than on Jeremy.",
      ruleCheckSlot: "To form a negative present passive with a plural subject, use 'are not' / 'aren't' + past participle. 'Merge' is regular, so its past participle is 'merged'."
    },

    // --- PRESENT & PAST PASSIVE FORM ITEMS (Items 6–14) ---
    {
      id: 6,
      category: "form",
      tense: "present",
      promptSentence: "New updates _____ (release) every month.",
      options: ["are released", "is released", "release"],
      correctOptionIndex: 0,
      correctVerbForm: "are released",
      verbFormFeedbackSlot: "The correct passive verb form is 'are released' because the subject 'New updates' is plural and the action happens regularly in the present tense.",
      suitabilityFeedbackSlot: "Passive voice is suitable here because the focus is on the new updates being released, rather than on who releases them.",
      ruleCheckSlot: "To form the present passive with a plural subject, use 'are' + past participle. For 'release', the past participle is 'released'."
    },
    {
      id: 7,
      category: "form",
      tense: "past",
      promptSentence: "The windows _____ (break) during the storm.",
      options: ["were broken", "was broken", "were broke"],
      correctOptionIndex: 0,
      correctVerbForm: "were broken",
      verbFormFeedbackSlot: "The correct passive verb form is 'were broken' because the subject 'The windows' is plural and the action happened in the past.",
      suitabilityFeedbackSlot: "Passive voice is suitable here because the focus is on the windows being broken, rather than on the cause or agent.",
      ruleCheckSlot: "To form the past passive with a plural subject, use 'were' + past participle. 'Break' is irregular, so its past participle is 'broken'."
    },
    {
      id: 8,
      category: "form",
      tense: "present",
      promptSentence: "Are all security checks _______ (complete) before the app is updated?",
      options: ["completed", "complete", "completing"],
      correctOptionIndex: 0,
      correctVerbForm: "completed",
      verbFormFeedbackSlot: "The correct participle here is 'completed' because 'Are all security checks' already provides the present passive auxiliary 'Are' before the plural subject.",
      suitabilityFeedbackSlot: "Passive voice is suitable here because the focus is on whether the security checks are finished, rather than on who checks them.",
      ruleCheckSlot: "In present passive yes/no questions, the structure is 'Are + [plural subject] + [past participle]'. Since 'Are' is already at the start, only 'completed' goes in the gap."
    },
    {
      id: 9,
      category: "form",
      tense: "past",
      promptSentence: "Why wasn't Sanchez _____ (tell) that the local backup had failed before the demo started?",
      options: ["told", "telling", "tell"],
      correctOptionIndex: 0,
      correctVerbForm: "told",
      verbFormFeedbackSlot: "The correct passive verb form is 'told' because 'wasn't' is already there and passive voice requires the past participle of 'tell' ('told').",
      suitabilityFeedbackSlot: "Passive voice is suitable here because the focus is on Sanchez receiving or missing the information, rather than on who forgot to tell him.",
      ruleCheckSlot: "In past passive negative questions, use 'wasn't/weren't + [subject] + [past participle]'. The past participle of 'tell' is 'told'."
    },
    {
      id: 10,
      category: "form",
      tense: "present",
      promptSentence: "Are students ________ (offer) enough guidance when they choose unfamiliar tools for their prototype?",
      options: ["offered", "offer", "offering"],
      correctOptionIndex: 0,
      correctVerbForm: "offered",
      verbFormFeedbackSlot: "The correct participle here is 'offered' because 'Are students' already supplies the present passive auxiliary 'Are' before the plural subject.",
      suitabilityFeedbackSlot: "Passive voice is suitable here because the focus is on the students receiving guidance during tool selection, rather than on who offers it.",
      ruleCheckSlot: "In present passive questions with 'Are + [plural subject]', complete the passive verb with the past participle 'offered'."
    },
    {
      id: 11,
      category: "form",
      tense: "present",
      promptSentence: "Due to the lack of review, the pull requests _____ (not merge) into the main branch.",
      options: [" aren't merged", "isn't merged", "not merged"],
      correctOptionIndex: 0,
      correctVerbForm: " aren't merged",
      verbFormFeedbackSlot: " The correct passive verb form is 'aren't merged' because the subject 'the pull requests' is plural and the sentence is negative in the present tense.",
      suitabilityFeedbackSlot: "Passive voice is suitable here because the focus is on the pull requests not being merged into the main branch.",
      ruleCheckSlot: "To form a negative present passive with a plural subject, use 'aren't' (are not) + past participle. 'Merge' is regular, so its past participle is 'merged'."
    },
    {
      id: 12,
      category: "form",
      tense: "past",
      promptSentence: "The navigation bar _____ (already redesign) by David before the second review.",
      options: ["was already redesigned", "were already redesigned", "already redesigns"],
      correctOptionIndex: 0,
      correctVerbForm: "was already redesigned",
      verbFormFeedbackSlot: "The correct passive verb form is 'was already redesigned' because 'The navigation bar' is singular and the event took place in the past.",
      suitabilityFeedbackSlot: "Passive voice is suitable here because the emphasis is on the navigation bar already being in its redesigned state before the second review.",
      ruleCheckSlot: "To form a past passive with a singular subject, use 'was' + past participle. Adverbs like 'already' normally sit between 'was/were' and the past participle."
    },
    {
      id: 13,
      category: "form",
      tense: "present",
      promptSentence: "Sensitive user passwords _____ (never store) in plain text.",
      options: ["are never stored", "is never stored", "never store"],
      correctOptionIndex: 0,
      correctVerbForm: "are never stored",
      verbFormFeedbackSlot: "The correct passive verb form is 'are never stored' because 'Sensitive user passwords' is plural and the statement describes a general present rule.",
      suitabilityFeedbackSlot: "Passive voice is suitable here because security rules focus on what happens to the data, rather than on who stores it.",
      ruleCheckSlot: "Use 'are + never + [past participle]' for a habitual present passive statement with a plural subject. The past participle of 'store' is 'stored'."
    },
    {
      id: 14,
      category: "form",
      tense: "past",
      promptSentence: "Were the handover notes _____ (send) to Raul before the deadline expired?",
      options: ["sent", "send", "sending"],
      correctOptionIndex: 0,
      correctVerbForm: "sent",
      verbFormFeedbackSlot: "The correct participle here is 'sent' because the past passive question already begins with 'Were' and 'sent' is the irregular past participle of 'send'.",
      suitabilityFeedbackSlot: "Passive voice is suitable here because the question asks about the completion of sending the notes on time rather than focusing on the sender.",
      ruleCheckSlot: "In past passive questions ('Were + [subject] + [past participle]?'), use the past participle of the main verb. For 'send', the past participle is 'sent'."
    }
  ]
};


const SAMPLES = [
  { s: "David", v: ["designs", "is designed"], o: ["the interface", "The interface"], why: "Present: the verb becomes am / is / are + past participle." },
  { s: "Anna", v: ["wrote", "was written"], o: ["the report", "The report"], why: "Past: the verb becomes was / were + past participle." },
  { s: "Tom", v: ["doesn't check", "aren't checked"], o: ["the files", "The files"], why: "Negative: “not” stays with “be”, and “be” agrees with the new subject (the files are)." }
];

/* Mini test de la teoría (no cuenta para el progreso). La primera opción es la correcta; se barajan al pintar. */
const QUIZ = [
  ["When do we usually use the passive voice?", ["When the action or result matters more than who does it", "When we want to stress who does the action", "Only when we talk about the future"], "The passive puts the focus on the action or the result."],
  ["How is the passive voice formed?", ["“to be” + past participle", "“to have” + past participle", "“to be” + verb ending in -ing"], "For example: is eaten, was written."],
  ["Which forms of “be” do we use in the present passive?", ["am / is / are", "was / were", "do / does"], "Was and were are for the past passive; do and does are not used in the passive."],
  ["Which sentence is a correct past passive negative?", ["The email wasn't sent.", "The email didn't sent.", "The email wasn't send."], "Use wasn't or weren't + past participle (sent)."],
  ["When do we add “by + agent”?", ["Only when naming who did it adds useful information", "In every passive sentence", "Never"], "The agent is often left out when it is unknown, obvious or unimportant."],
  ["In “Tom writes the report”, what becomes the subject of the passive sentence?", ["The report", "Tom", "Writes"], "The object of the active sentence moves to the subject position: The report is written by Tom."]
];
