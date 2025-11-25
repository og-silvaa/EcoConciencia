// ===== QUIZ AMBIENTAL =====
const quizQuestions = [
    {
        question: "¿Cuánto tiempo tarda en degradarse una botella de plástico?",
        options: ["10 años", "100 años", "450 años", "1000 años"],
        correct: 2
    },
    {
        question: "¿Cuál es el gas principal responsable del efecto invernadero?",
        options: ["Oxígeno", "Dióxido de carbono", "Nitrógeno", "Hidrógeno"],
        correct: 1
    },
    {
        question: "¿Qué porcentaje de agua en la Tierra es agua dulce?",
        options: ["3%", "10%", "25%", "50%"],
        correct: 0
    },
    {
        question: "¿Cuál es la principal causa de la deforestación?",
        options: ["Incendios naturales", "Agricultura y ganadería", "Urbanización", "Minería"],
        correct: 1
    },
    {
        question: "¿Cuántos litros de agua se necesitan para producir 1 kg de carne de res?",
        options: ["100 litros", "1,000 litros", "5,000 litros", "15,000 litros"],
        correct: 3
    }
];

let currentQuestion = 0;
let score = 0;
let quizAnswered = [];

function initQuiz() {
    currentQuestion = 0;
    score = 0;
    quizAnswered = [];
    document.getElementById('quiz-score').classList.remove('show');
    renderQuiz();
}

function renderQuiz() {
    const container = document.getElementById('quiz-container');
    container.innerHTML = '';
    
    quizQuestions.forEach((q, qIndex) => {
        const questionDiv = document.createElement('div');
        questionDiv.className = 'quiz-question';
        questionDiv.innerHTML = `
            <h4>Pregunta ${qIndex + 1}: ${q.question}</h4>
            <div class="quiz-options" id="options-${qIndex}">
                ${q.options.map((opt, oIndex) => `
                    <div class="quiz-option" data-question="${qIndex}" data-option="${oIndex}" onclick="selectOption(${qIndex}, ${oIndex})">
                        ${opt}
                    </div>
                `).join('')}
            </div>
        `;
        container.appendChild(questionDiv);
    });
}

function selectOption(questionIndex, optionIndex) {
    if (quizAnswered.includes(questionIndex)) return;
    
    quizAnswered.push(questionIndex);
    const options = document.querySelectorAll(`#options-${questionIndex} .quiz-option`);
    const correctIndex = quizQuestions[questionIndex].correct;
    
    options.forEach((opt, idx) => {
        if (idx === correctIndex) {
            opt.classList.add('correct');
        } else if (idx === optionIndex && idx !== correctIndex) {
            opt.classList.add('incorrect');
        }
    });
    
    if (optionIndex === correctIndex) {
        score++;
    }
    
    if (quizAnswered.length === quizQuestions.length) {
        setTimeout(showScore, 500);
    }
}

function showScore() {
    const scoreDiv = document.getElementById('quiz-score');
    const scoreText = document.getElementById('score-text');
    
    let message = "";
    const percentage = (score / quizQuestions.length) * 100;
    
    if (percentage === 100) {
        message = "¡Perfecto! Eres un verdadero experto ambiental. 🌟";
        unlockAchievement('quiz-master');
    } else if (percentage >= 60) {
        message = "¡Muy bien! Tienes buenos conocimientos ambientales. 👏";
    } else {
        message = "Puedes mejorar. ¡Sigue aprendiendo sobre el medio ambiente! 📚";
    }
    
    scoreText.textContent = `Has acertado ${score} de ${quizQuestions.length} preguntas. ${message}`;
    scoreDiv.classList.add('show');
}

function reiniciarQuiz() {
    initQuiz();
}
