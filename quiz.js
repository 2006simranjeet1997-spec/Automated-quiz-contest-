const questions = [
    {
        question: "What does HTML stand for?",
        options: ["Hyper Text Markup Language", "High Tech Modern Language", "Hyperlink Mark Language", "None"],
        answer: 0
    },
    {
        question: "Which language is used for styling?",
        options: ["HTML", "Python", "CSS", "C++"],
        answer: 2
    },
    {
        question: "Which keyword declares a variable in JS?",
        options: ["var", "int", "let", "Both var and let"],
        answer: 3
    },
    {
        question: "Which is your dream company?",
        options: ["Microsoft", "Tata", "Google", "IBM"],
        answer: 1
    }
];

let currentQuestion = 0;
let score = 0;
let timeLeft = 90;
let timer;

const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("results-screen");
const startBtn = document.getElementById("start-btn");
const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("next-btn");
const scoreEl = document.getElementById("score");
const finalScore = document.getElementById("final-score");
const restartBtn = document.getElementById("restart-btn");
const timerEl = document.getElementById("timer");

startBtn.addEventListener("click", startQuiz);

function startQuiz() {
    startScreen.classList.add("hidden");
    quizScreen.classList.remove("hidden");

    timer = setInterval(updateTimer, 1000);
}

