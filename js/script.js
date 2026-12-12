// Quiz application logic

const screens = document.querySelectorAll(".screen");
const startButton = document.getElementById("start-btn");
const backHomeButton = document.getElementById("back-home-btn");
const levelButtons = document.querySelectorAll(".level-card");
const nextButton = document.getElementById("next-btn");
const quitButton = document.getElementById("quit-btn");
const playAgainButton = document.getElementById("play-again-btn");
const homeButton = document.getElementById("home-btn");

let currentLevel = "";
let currentQuestionIndex = 0;
let score = 0;
let hasAnswered = false;

function showScreen(screenName) {
  screens.forEach((screen) => screen.classList.remove("active"));
  document.getElementById(`${screenName}-screen`).classList.add("active");
}

startButton.addEventListener("click", () => showScreen("level"));
backHomeButton.addEventListener("click", () => showScreen("home"));
quitButton.addEventListener("click", () => showScreen("level"));
homeButton.addEventListener("click", () => showScreen("home"));
playAgainButton.addEventListener("click", () => showScreen("level"));

levelButtons.forEach((button) => {
  button.addEventListener("click", () => startQuiz(button.dataset.level));
});

function startQuiz(level) {
  currentLevel = level;
  currentQuestionIndex = 0;
  score = 0;

  document.getElementById("current-level").textContent = `${level.toUpperCase()} LEVEL`;
  showScreen("quiz");
  renderQuestion();
}

function renderQuestion() {
  hasAnswered = false;

  const questions = quizData[currentLevel];
  const [question, options] = questions[currentQuestionIndex];

  document.getElementById("question-text").textContent = question;
  document.getElementById("question-label").textContent =
    `QUESTION ${String(currentQuestionIndex + 1).padStart(2, "0")}`;
  document.getElementById("question-count").textContent =
    `Question ${currentQuestionIndex + 1} of ${questions.length}`;
  document.getElementById("progress-fill").style.width =
    `${(currentQuestionIndex / questions.length) * 100}%`;
  document.getElementById("answer-feedback").textContent = "";

  nextButton.disabled = true;
  nextButton.textContent =
    currentQuestionIndex === questions.length - 1 ? "View results →" : "Next question →";

  const answerList = document.getElementById("answer-list");
  answerList.innerHTML = "";

  options.forEach((option, index) => {
    const answerButton = document.createElement("button");
    answerButton.className = "answer-option";
    answerButton.textContent = `${String.fromCharCode(65 + index)}. ${option}`;
    answerButton.addEventListener("click", () => selectAnswer(index));
    answerList.appendChild(answerButton);
  });
}

function selectAnswer(selectedIndex) {
  if (hasAnswered) return;
  hasAnswered = true;

  const correctIndex = quizData[currentLevel][currentQuestionIndex][2];
  const answerButtons = document.querySelectorAll(".answer-option");

  answerButtons.forEach((button, index) => {
    button.disabled = true;
    if (index === correctIndex) button.classList.add("correct");
    if (index === selectedIndex && index !== correctIndex) button.classList.add("wrong");
  });

  const feedback = document.getElementById("answer-feedback");

  if (selectedIndex === correctIndex) {
    score += 1;
    feedback.textContent = "Correct answer! Well done.";
    feedback.style.color = "#218653";
  } else {
    feedback.textContent = "Not quite. The correct answer is highlighted above.";
    feedback.style.color = "#c34e4e";
  }

  nextButton.disabled = false;
}

nextButton.addEventListener("click", () => {
  if (!hasAnswered) return;

  const totalQuestions = quizData[currentLevel].length;
  currentQuestionIndex += 1;

  if (currentQuestionIndex < totalQuestions) {
    renderQuestion();
  } else {
    showResult();
  }
});

function showResult() {
  const totalQuestions = quizData[currentLevel].length;
  const percentage = Math.round((score / totalQuestions) * 100);

  document.getElementById("final-score").textContent = `${score}/${totalQuestions}`;
  document.getElementById("score-percent").textContent = `${percentage}% accuracy`;

  let title = "Keep practising!";
  let message = "Every quiz is a chance to learn something new.";

  if (percentage === 100) {
    title = "Perfect score!";
    message = "Outstanding! You answered every question correctly.";
  } else if (percentage >= 70) {
    title = "Excellent work!";
    message = "You have a great general knowledge foundation.";
  } else if (percentage >= 40) {
    title = "Good effort!";
    message = "You're making progress. Keep learning and try again.";
  }

  document.getElementById("result-title").textContent = title;
  document.getElementById("result-message").textContent = message;
  document.getElementById("progress-fill").style.width = "100%";

  showScreen("result");
}
