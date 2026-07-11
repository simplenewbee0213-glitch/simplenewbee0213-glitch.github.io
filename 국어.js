/* ==========================================================
   속담 마스터 시뮬레이터 - script.js (1/2)
   데이터 정의 + 전역 상태 + 화면 전환 + 초기화
   ========================================================== */

/* ---------------- 속담 문제 데이터 (20문제) ---------------- */
const PROVERB_DATA = [
  { q: "가는 말이 고와야 오는 말이 곱다", options: ["내가 잘해야 남도 잘해준다", "말은 항상 조심해야 한다", "가는 사람은 뒤돌아보지 않는다", "말보다 행동이 중요하다"], answer: 0 },
  { q: "낮말은 새가 듣고 밤말은 쥐가 듣는다", options: ["동물은 말을 알아듣는다", "비밀은 언젠가 새어나간다", "밤에는 조용히 해야 한다", "새와 쥐는 사람 말을 배운다"], answer: 1 },
  { q: "백지장도 맞들면 낫다", options: ["종이는 여럿이 들어야 안 찢어진다", "쉬운 일도 협력하면 더 낫다", "가벼운 것도 무겁게 느껴진다", "혼자 하는 일이 더 정확하다"], answer: 1 },
  { q: "가재는 게 편이다", options: ["비슷한 처지끼리 서로 편을 든다", "가재와 게는 사이가 나쁘다", "약자는 늘 손해를 본다", "친구는 많을수록 좋다"], answer: 0 },
  { q: "고생 끝에 낙이 온다", options: ["힘든 일을 하면 병이 난다", "고생한 뒤에는 좋은 일이 생긴다", "낙천적인 사람이 성공한다", "끝이 좋으면 다 좋다"], answer: 1 },
  { q: "구르는 돌에는 이끼가 끼지 않는다", options: ["부지런히 움직이면 발전이 없다", "가만히 있으면 안정된다", "부지런한 사람은 도태되지 않는다", "돌은 오래될수록 단단해진다"], answer: 2 },
  { q: "그림의 떡", options: ["보기만 좋고 실제로는 쓸모없는 것", "먹음직스러운 음식", "노력해서 얻은 결과물", "겉과 속이 다른 사람"], answer: 0 },
  { q: "긁어 부스럼", options: ["작은 상처가 커진다", "가만히 두면 될 일을 건드려 문제를 만든다", "부스럼은 긁으면 낫는다", "작은 일도 신경 써야 한다"], answer: 1 },
  { q: "꿩 대신 닭", options: ["꿩과 닭은 맛이 비슷하다", "적당한 것으로 대신한다", "닭이 꿩보다 낫다", "원하는 것을 반드시 얻어야 한다"], answer: 1 },
  { q: "누워서 떡 먹기", options: ["매우 쉬운 일", "매우 어려운 일", "위험한 일", "귀찮은 일"], answer: 0 },
  { q: "달면 삼키고 쓰면 뱉는다", options: ["음식을 가려 먹는다", "자기에게 이로우면 취하고 불리하면 버린다", "쓴 것을 먼저 먹어야 한다", "달콤한 말에 속기 쉽다"], answer: 1 },
  { q: "등잔 밑이 어둡다", options: ["가까운 곳의 사정을 잘 모른다", "등불은 밝을수록 좋다", "어두운 곳에서는 조심해야 한다", "먼 곳의 일이 더 잘 보인다"], answer: 0 },
  { q: "말 한마디에 천 냥 빚도 갚는다", options: ["돈이 많아야 빚을 갚는다", "말을 잘하면 어려운 일도 해결된다", "천 냥은 매우 큰돈이다", "빚은 반드시 갚아야 한다"], answer: 1 },
  { q: "믿는 도끼에 발등 찍힌다", options: ["도구는 항상 조심히 다뤄야 한다", "믿었던 사람에게 배신당한다", "발등은 다치기 쉬운 부위다", "도끼는 날카로워야 잘 든다"], answer: 1 },
  { q: "발 없는 말이 천 리 간다", options: ["소문은 순식간에 퍼진다", "말은 다리가 없어 못 걷는다", "먼 길은 걸어서 가야 한다", "말은 신중하게 골라야 한다"], answer: 0 },
  { q: "벼는 익을수록 고개를 숙인다", options: ["벼농사는 가을에 끝난다", "사람은 성숙할수록 겸손해진다", "곡식은 무거우면 고개를 숙인다", "나이가 들수록 몸이 굽는다"], answer: 1 },
  { q: "산 넘어 산", options: ["산은 겹겹이 이어져 있다", "등산은 힘든 운동이다", "어려움이 끝나도 또 다른 어려움이 온다", "높은 산일수록 경치가 좋다"], answer: 2 },
  { q: "소 잃고 외양간 고친다", options: ["일이 벌어진 후에 뒤늦게 대비한다", "소는 외양간에서 키워야 한다", "미리 준비하면 손해가 없다", "가축은 잘 관리해야 한다"], answer: 0 },
  { q: "천 리 길도 한 걸음부터", options: ["멀리 가려면 튼튼한 신발이 필요하다", "무슨 일이든 시작이 중요하다", "천 리는 걸어서 갈 수 없다", "한 걸음씩 신중하게 가야 한다"], answer: 1 },
  { q: "호랑이도 제 말 하면 온다", options: ["호랑이는 사람 말을 알아듣는다", "누군가에 대해 이야기하면 그 사람이 나타난다", "무서운 존재는 늘 조심해야 한다", "말은 늘 조심해서 해야 한다"], answer: 1 }
];

/* ---------------- 전역 상태 ---------------- */
const STORAGE_KEY = "proverbMasterHighScore";

const state = {
  questions: [],     // 이번 판에 랜덤으로 뒤섞인 20문제
  currentIndex: 0,
  score: 0,
  timer: null,
  timeLeft: 15,
  isAnswered: false,
  highScore: 0
};

/* ---------------- DOM 참조 ---------------- */
const screens = {
  start: document.getElementById("screen-start"),
  quiz: document.getElementById("screen-quiz"),
  result: document.getElementById("screen-result")
};

const el = {
  startBtn: document.getElementById("startBtn"),
  highScoreDisplay: document.getElementById("highScoreDisplay"),

  progressBar: document.getElementById("progressBar"),
  questionNumber: document.getElementById("questionNumber"),
  scoreDisplay: document.getElementById("scoreDisplay"),

  timerBar: document.getElementById("timerBar"),
  timerText: document.getElementById("timerText"),

  questionText: document.getElementById("questionText"),
  optionsGrid: document.getElementById("optionsGrid"),

  resultGrade: document.getElementById("resultGrade"),
  resultScore: document.getElementById("resultScore"),
  resultHighScore: document.getElementById("resultHighScore"),
  resultMessage: document.getElementById("resultMessage"),
  retryBtn: document.getElementById("retryBtn"),
  homeBtn: document.getElementById("homeBtn")
};

/* ---------------- 화면 전환 유틸 ---------------- */
function showScreen(name) {
  Object.values(screens).forEach(s => s.classList.remove("active-screen"));
  screens[name].classList.add("active-screen");
}

/* ---------------- 유틸: 배열 셔플 ---------------- */
function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/* ---------------- 최고 점수 불러오기/저장 ---------------- */
function loadHighScore() {
  const saved = localStorage.getItem(STORAGE_KEY);
  state.highScore = saved ? parseInt(saved, 10) : 0;
  el.highScoreDisplay.textContent = state.highScore;
}

function saveHighScoreIfNeeded(finalScore) {
  if (finalScore > state.highScore) {
    state.highScore = finalScore;
    localStorage.setItem(STORAGE_KEY, String(finalScore));
    return true;
  }
  return false;
}

/* ---------------- 초기화 (앱 시작 시 1회) ---------------- */
function init() {
  loadHighScore();
  showScreen("start");

  el.startBtn.addEventListener("click", startGame);
  el.retryBtn.addEventListener("click", startGame);
  el.homeBtn.addEventListener("click", goHome);
}

document.addEventListener("DOMContentLoaded", init);

/* ---------------- 게임 시작 ---------------- */
function startGame() {
  // 20문제 랜덤 셔플 (문제 순서 + 보기 순서 모두 섞기)
  state.questions = shuffleArray(PROVERB_DATA).map(item => {
    const optionIndices = shuffleArray([0, 1, 2, 3]);
    const newOptions = optionIndices.map(i => item.options[i]);
    const newAnswer = optionIndices.indexOf(item.answer);
    return { q: item.q, options: newOptions, answer: newAnswer };
  });

  state.currentIndex = 0;
  state.score = 0;
  state.isAnswered = false;

  showScreen("quiz");
  renderQuestion();
}

/* ---------------- 메인으로 이동 ---------------- */
function goHome() {
  clearTimer();
  showScreen("start");
  el.highScoreDisplay.textContent = state.highScore;
}

/* ==========================================================
   ↓↓↓ 다음 메시지(2/2)에서 이어짐 ↓↓↓
   renderQuestion, 타이머 로직(startTimer/clearTimer),
   selectOption(카드 클릭 처리), lockOptions, nextQuestion,
   finishGame(채점/등급/결과화면) 함수가 여기 아래에 추가됩니다.
   ========================================================== */
   /* ==========================================================
   속담 마스터 시뮬레이터 - script.js (2/2)
   문제 렌더링 + 타이머 + 정답 처리 + 채점 + 결과 화면
   ========================================================== */

/* ---------------- 문제 렌더링 ---------------- */
function renderQuestion() {
  state.isAnswered = false;
  const total = state.questions.length;
  const current = state.questions[state.currentIndex];

  // 진행률 & 상단 정보
  el.questionNumber.textContent = `${state.currentIndex + 1} / ${total}`;
  el.scoreDisplay.textContent = `점수: ${state.score}`;
  const progressPercent = (state.currentIndex / total) * 100;
  el.progressBar.style.width = `${progressPercent}%`;

  // 문제 텍스트
  el.questionText.textContent = current.q;

  // 보기 카드 렌더링
  el.optionsGrid.innerHTML = "";
  current.options.forEach((optionText, idx) => {
    const card = document.createElement("div");
    card.className = "card";
    card.textContent = optionText;
    card.dataset.index = idx;
    card.addEventListener("click", () => selectOption(idx, card));
    el.optionsGrid.appendChild(card);
  });

  startTimer();
}

/* ---------------- 타이머 ---------------- */
function startTimer() {
  clearTimer();
  state.timeLeft = 15;
  updateTimerUI();

  state.timer = setInterval(() => {
    state.timeLeft--;
    updateTimerUI();

    if (state.timeLeft <= 0) {
      clearTimer();
      if (!state.isAnswered) {
        handleTimeout();
      }
    }
  }, 1000);
}

function clearTimer() {
  if (state.timer) {
    clearInterval(state.timer);
    state.timer = null;
  }
}

function updateTimerUI() {
  const percent = (state.timeLeft / 15) * 100;
  el.timerBar.style.width = `${percent}%`;
  el.timerText.textContent = state.timeLeft;

  el.timerBar.classList.remove("timer-warning", "timer-danger");
  if (state.timeLeft <= 5 && state.timeLeft > 2) {
    el.timerBar.classList.add("timer-warning");
  } else if (state.timeLeft <= 2) {
    el.timerBar.classList.add("timer-danger");
  }
}

/* ---------------- 시간 초과 처리 ---------------- */
function handleTimeout() {
  state.isAnswered = true;
  const current = state.questions[state.currentIndex];
  const cards = el.optionsGrid.querySelectorAll(".card");

  // 정답만 표시, 선택 못했으므로 오답 처리 없음
  cards.forEach(card => {
    card.classList.add("disabled");
    if (parseInt(card.dataset.index, 10) === current.answer) {
      card.classList.add("correct");
    }
  });

  setTimeout(goToNextQuestion, 1200);
}

/* ---------------- 카드 선택(정답 체크) ---------------- */
function selectOption(selectedIdx, cardEl) {
  if (state.isAnswered) return;
  state.isAnswered = true;
  clearTimer();

  const current = state.questions[state.currentIndex];
  const isCorrect = selectedIdx === current.answer;
  const cards = el.optionsGrid.querySelectorAll(".card");

  // 선택한 카드: 황금색으로 계속 빛나게 표시
  cardEl.classList.add("selected");

  if (isCorrect) {
    state.score++;
    el.scoreDisplay.textContent = `점수: ${state.score}`;
  } else {
    // 오답이면 오답 표시 + 정답 카드도 별도로 강조
    cardEl.classList.add("wrong");
    cards.forEach(c => {
      if (parseInt(c.dataset.index, 10) === current.answer) {
        c.classList.add("correct");
      }
    });
  }

  cards.forEach(c => c.classList.add("disabled"));

  setTimeout(goToNextQuestion, 1200);
}

/* ---------------- 다음 문제로 이동 / 종료 판단 ---------------- */
function goToNextQuestion() {
  state.currentIndex++;

  if (state.currentIndex >= state.questions.length) {
    finishGame();
  } else {
    renderQuestion();
  }
}

/* ---------------- 게임 종료 & 결과 처리 ---------------- */
function finishGame() {
  clearTimer();

  // 진행률 바 100% 채우기
  el.progressBar.style.width = "100%";

  const total = state.questions.length;
  const finalScore = state.score;
  const isNewRecord = saveHighScoreIfNeeded(finalScore);

  const grade = calculateGrade(finalScore, total);

  el.resultGrade.textContent = grade.letter;
  el.resultGrade.style.background = grade.gradient;
  el.resultScore.textContent = `${finalScore} / ${total}`;
  el.resultHighScore.textContent = state.highScore;

  let message = grade.message;
  if (isNewRecord) {
    message = `🎉 최고 기록 갱신! ${message}`;
  }
  el.resultMessage.textContent = message;

  showScreen("result");
}

/* ---------------- 등급 산정 ---------------- */
function calculateGrade(score, total) {
  const ratio = score / total;

  if (ratio >= 0.9) {
    return {
      letter: "S",
      gradient: "linear-gradient(135deg, #fde68a, #f59e0b)",
      message: "속담의 신! 완벽한 실력입니다."
    };
  } else if (ratio >= 0.7) {
    return {
      letter: "A",
      gradient: "linear-gradient(135deg, #a7f3d0, #34d399)",
      message: "훌륭해요! 속담 고수네요."
    };
  } else if (ratio >= 0.5) {
    return {
      letter: "B",
      gradient: "linear-gradient(135deg, #93c5fd, #60a5fa)",
      message: "괜찮아요! 조금만 더 공부해봐요."
    };
  } else {
    return {
      letter: "C",
      gradient: "linear-gradient(135deg, #d1d5db, #9ca3af)",
      message: "속담 공부가 조금 더 필요해요!"
    };
  }
}