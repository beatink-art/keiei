const state = {
  streak: 7,
  level: 12,
  points: 340,
  answered: false,
  selected: null,
  log: [
    {
      date: "2/21",
      category: "資金繰り",
      question: "資金繰りが厳しくなり始めた。最初に確認すべきものは？",
      selected: "C",
      feedback: "キャッシュ視点を優先した堅実な思考です。短期資金管理では非常に重要な着眼点です。",
      memo: "まず現金の動きを確認する",
    },
    { date: "2/20", category: "銀行対応", question: "銀行との面談前、最優先で確認するものは？", selected: "A", feedback: "準備重視の堅実な判断です。", memo: "" },
    { date: "2/19", category: "値決め", question: "競合が値下げした時、最初に見るべき点は？", selected: "D", feedback: "リスク管理意識が高い選択です。", memo: "利益構造を確認" },
  ],
};

const choices = [
  ["A", "売上目標"],
  ["B", "固定費"],
  ["C", "入出金タイミング"],
  ["D", "借入可能額"],
];

const quickTags = ["キャッシュ優先", "リスク回避", "成長優先", "顧客優先", "まず確認"];

const feedbackMap = {
  A: "攻めの判断ですね。目標設定は大事ですが、今は資金の流れ確認が先です。",
  B: "堅実な視点です。固定費の把握は有効ですが、最初は現金の動きを押さえるのが安全です。",
  C: "キャッシュ視点を優先した堅実な思考です。短期資金管理では非常に重要な着眼点です。",
  D: "リスク管理意識が高い選択です。借入余力確認も重要ですが、先に入出金タイミングが判断軸になります。",
};

const screens = {
  home: document.getElementById("screen-home"),
  question: document.getElementById("screen-question"),
  feedback: document.getElementById("screen-feedback"),
  log: document.getElementById("screen-log"),
  logDetail: document.getElementById("screen-log-detail"),
  badges: document.getElementById("screen-badges"),
  settings: document.getElementById("screen-settings"),
};

const toast = document.getElementById("toast");
const choiceList = document.getElementById("choice-list");
const quickButtons = document.getElementById("quick-buttons");
const selectedAnswer = document.getElementById("selected-answer");
const feedbackText = document.getElementById("feedback-text");
const memoInput = document.getElementById("memo-input");
const logList = document.getElementById("log-list");
const detailCard = document.getElementById("detail-card");

function showScreen(name) {
  Object.values(screens).forEach((s) => s.classList.remove("active"));
  screens[name].classList.add("active");

  document.querySelectorAll(".nav-btn").forEach((btn) => btn.classList.remove("active"));
  const navTarget = name === "logDetail" ? "log" : name;
  const navButton = document.querySelector(`.nav-btn[data-screen="${navTarget}"]`);
  if (navButton) navButton.classList.add("active");
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 1800);
}

function renderChoices() {
  choiceList.innerHTML = "";
  choices.forEach(([label, text]) => {
    const btn = document.createElement("button");
    btn.className = "choice-btn";
    btn.textContent = `[${label}] ${text}`;
    btn.addEventListener("click", () => {
      state.selected = label;
      state.answered = true;
      selectedAnswer.textContent = label;
      feedbackText.textContent = feedbackMap[label];
      showScreen("feedback");
      showToast("+10pt");
    });
    choiceList.appendChild(btn);
  });
}

function renderQuickTags() {
  quickButtons.innerHTML = "";
  quickTags.forEach((tag) => {
    const btn = document.createElement("button");
    btn.className = "quick-tag";
    btn.textContent = tag;
    btn.addEventListener("click", () => {
      memoInput.value = memoInput.value ? `${memoInput.value} / ${tag}` : tag;
    });
    quickButtons.appendChild(btn);
  });
}

function renderLog() {
  logList.innerHTML = "";
  state.log.forEach((item, idx) => {
    const li = document.createElement("li");
    li.className = "log-item";
    li.innerHTML = `${item.date}　${item.category}　選択：${item.selected} ${item.memo ? "📝" : ""}`;
    li.addEventListener("click", () => openLogDetail(idx));
    logList.appendChild(li);
  });
}

function openLogDetail(index) {
  const item = state.log[index];
  detailCard.innerHTML = `
    <h3>${item.date}｜${item.category}</h3>
    <p>${item.question}</p>
    <p><strong>選択結果：</strong>${item.selected}</p>
    <p><strong>フィードバック：</strong>${item.feedback}</p>
    <p><strong>メモ：</strong>${item.memo || "（なし）"}</p>
    <button class="secondary-btn" type="button">編集（モック）</button>
  `;
  showScreen("logDetail");
}

function saveToday(withMemo) {
  state.points += 10;
  state.streak += 1;
  document.getElementById("points").textContent = state.points;
  document.getElementById("streak").textContent = state.streak;

  state.log.unshift({
    date: "今日",
    category: "資金繰り",
    question: "資金繰りが厳しくなり始めた。最初に確認すべきものは？",
    selected: state.selected || "-",
    feedback: feedbackMap[state.selected] || "-",
    memo: withMemo ? memoInput.value.trim() : "",
  });

  renderLog();
  showScreen("home");
  showToast(withMemo ? "保存しました 🔥 連続記録更新！" : "スキップして記録しました");
  memoInput.value = "";
}

renderChoices();
renderQuickTags();
renderLog();


document.getElementById("start-btn").addEventListener("click", () => showScreen("question"));
document.getElementById("save-btn").addEventListener("click", () => saveToday(true));
document.getElementById("skip-btn").addEventListener("click", () => saveToday(false));
document.getElementById("back-to-log").addEventListener("click", () => showScreen("log"));

document.querySelectorAll(".nav-btn").forEach((btn) => {
  btn.addEventListener("click", () => showScreen(btn.dataset.screen));
});
