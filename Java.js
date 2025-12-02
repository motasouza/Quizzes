const quizData = [
    {
        question: "Qual é a capital do Brasil?",
        options: ["Rio de Janeiro", "Brasília", "São Paulo", "Salvador"],
        answer: 1
    },
    {
        question: "Quanto é 5 + 7?",
        options: ["10", "11", "12", "13"],
        answer: 2
    },
    {
        question: "Qual destes é um navegador?",
        options: ["Chrome", "Windows", "Android", "iOS"],
        answer: 0
    }
];

let currentQuestion = 0;
let score = 0;
const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("nextBtn");
const resultEl = document.getElementById("result");

function loadQuestion() {
    const q = quizData[currentQuestion];
    questionEl.textContent = q.question;
    optionsEl.innerHTML = "";
    nextBtn.disabled = true;

    q.options.forEach((opt, index) => {
        const div = document.createElement("div");
        div.classList.add("option");
        div.textContent = opt;

        div.addEventListener("click", () => selectOption(div, index));
        optionsEl.appendChild(div);
    });
}

function selectOption(div, index) {
    const q = quizData[currentQuestion];

    // Desabilitar outras opções
    const allOptions = document.querySelectorAll(".option");
    allOptions.forEach(opt => opt.style.pointerEvents = "none");

    if (index === q.answer) {
        div.classList.add("correct");
        score++;
    } else {
        div.classList.add("wrong");
        allOptions[q.answer].classList.add("correct");
    }

    nextBtn.disabled = false;
}

nextBtn.addEventListener("click", () => {
    currentQuestion++;

    if (currentQuestion < quizData.length) {
        loadQuestion();
    } else {
        showResult();
    }
});

function showResult() {
    questionEl.style.display = "none";
    optionsEl.style.display = "none";
    nextBtn.style.display = "none";

    resultEl.textContent = `Fim do Quiz! Você acertou ${score} de ${quizData.length}.`;
}

loadQuestion();
