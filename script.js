const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("results-screen");
const startButton = document.getElementById("start-btn");
const questionText = document.getElementById("question-text");
const answersContainer = document.getElementById("answers-container");
const currentQuestionSpan = document.getElementById("current-question");
const totalQuestionsSpan = document.getElementById("total-questions");
const scoreSpan = document.getElementById("score");
const finalScoreSpan = document.getElementById("final-score");
const maxScoreSpan = document.getElementById("max-score");
const resultMessage = document.getElementById("results-message");
const restartButton = document.getElementById("restart-btn");
const progressBar = document.getElementById("progress");

// Quiz questions
const quizQuestions = [
  {
    question: "What is the capital of France?",
    answers: [
      { text: "London", correct: false },
      { text: "Berlin", correct: false },
      { text: "Paris", correct: true },
      { text: "Madrid", correct: false },
    ],
  },
  {
    question: "Which planet is known as the Red Planet?",
    answers: [
      { text: "Venus", correct: false },
      { text: "Mars", correct: true },
      { text: "Jupiter", correct: false },
      { text: "Saturn", correct: false },
    ],
  },
  {
    question: "What is the largest ocean on Earth?",
    answers: [
      { text: "Atlantic Ocean", correct: false },
      { text: "Indian Ocean", correct: false },
      { text: "Arctic Ocean", correct: false },
      { text: "Pacific Ocean", correct: true },
    ],
  },
  {
    question: "Which of these is NOT a programming language?",
    answers: [
      { text: "Java", correct: false },
      { text: "Python", correct: false },
      { text: "Banana", correct: true },
      { text: "JavaScript", correct: false },
    ],
  },
  {
    question: "What is the chemical symbol for gold?",
    answers: [
      { text: "Go", correct: false },
      { text: "Gd", correct: false },
      { text: "Au", correct: true },
      { text: "Ag", correct: false },
    ],
  },
];

startButton.addEventListener("click", () => {
  startScreen.classList.remove("active");
  quizScreen.classList.add("active");
  startQuiz();
});

let currentQuestionIndex = 0;
let score = 0;

function startQuiz() {
  totalQuestionsSpan.textContent = quizQuestions.length;
  currentQuestionIndex = 0;
  score = 0;
  loadQuestion();
}

function loadQuestion() {
  const current = quizQuestions[currentQuestionIndex];
  
  // Set question text
  questionText.textContent = current.question;

  // Clear old answers
  answersContainer.innerHTML = "";

  let progress = ((currentQuestionIndex) / quizQuestions.length) * 100;
  progressBar.style.width = progress + "%";

  // Create answer buttons
  current.answers.forEach((answer) => {
    const btn = document.createElement("button");
    btn.classList.add("answer-btn");
    btn.textContent = answer.text;

    btn.addEventListener("click", () => {
      if (answer.correct) score++;

      currentQuestionIndex++;

      if (currentQuestionIndex < quizQuestions.length) {
        loadQuestion();
      } else {
        showResults();
      }
    });

    answersContainer.appendChild(btn);
  });

  // Update display
  currentQuestionSpan.textContent = currentQuestionIndex + 1;
  scoreSpan.textContent = score;
}

function showResults() {
  quizScreen.classList.remove("active");
  resultScreen.classList.add("active");

  finalScoreSpan.textContent = score;
  maxScoreSpan.textContent = quizQuestions.length;

  resultMessage.textContent =
    score >= quizQuestions.length / 2 ? "Great job!" : "Keep practicing!";
}


restartButton.addEventListener("click", () => {
  // Hide results screen
  resultScreen.classList.remove("active");

  // Hide quiz screen (important if someone restarts early)
  quizScreen.classList.remove("active");

  // Show start screen
  startScreen.classList.add("active");

  // Reset progress
  currentQuestionIndex = 0;
  score = 0;
  scoreSpan.textContent = 0;
  questionText.textContent = "Question goes here";
  answersContainer.innerHTML = "";
  progressBar.style.width = "0%";
});
