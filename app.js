const quizData = [
    {
        question: "What does HTML stand for?",
        options: ["Hyper Text Markup Language", "Hyperlinks and Text Markup Language", "Home Tool Markup Language", "Hyper Tool Multi Language"],
        answer: "Hyper Text Markup Language"
    },
    {
        question: "What CSS property is used to change the text color of an element?",
        options: ["font-color", "text-color", "color", "font-style"],
        answer: "color"
    },
    {
        question: "Which HTML tag is used to define an internal style sheet?",
        options: ["<script>", "<css>", "<style>", "<link>"],
        answer: "<style>"
    },
    {
        question: "Which JavaScript keyword is used to declare a variable that cannot be reassigned?",
        options: ["var", "let", "const", "static"],
        answer: "const"
    },
    {
        question: "What is the correct way to select an element with id 'demo' in CSS?",
        options: [".demo", "demo", "#demo", "*demo"],
        answer: "#demo"
    },
    {
        question: "What does 'DOM' stand for in JavaScript?",
        options: ["Document Object Model", "Data Object Model", "Document Order Model", "Desktop Object Mover"],
        answer: "Document Object Model"
    },
    {
        question: "What HTML attribute specifies an alternate text for an image, if the image cannot be displayed?",
        options: ["src", "title", "href", "alt"],
        answer: "alt"
    },
    {
        question: "Which method is used to add a new item to the end of an array in JavaScript?",
        options: ["push()", "pop()", "shift()", "unshift()"],
        answer: "push()"
    },
    {
        question: "What does CSS stand for?",
        options: ["Creative Style Sheets", "Computer Style Sheets", "Cascading Style Sheets", "Colorful Style Sheets"],
        answer: "Cascading Style Sheets"
    },
    {
        question: "How do you write a comment in JavaScript?",
        options: ["<!-- This is a comment -->", "/* This is a comment */", "// This is a comment", "Both // and /* */"],
        answer: "Both // and /* */"
    }
];

const quizContainer = document.getElementById('quiz-container');
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const submitBtn = document.getElementById('submit-btn');
const resultContainer = document.getElementById('result-container');
const resultText = document.getElementById('result-text');
const percentageText = document.getElementById('percentage-text');
const restartBtn = document.getElementById('restart-btn');
const errorText = document.getElementById('error-message');

let currentQuestionIndex = 0;
let score = 0;


function loadQuestion() {
    errorText.textContent = '';
    
    const currentQuestion = quizData[currentQuestionIndex];
    
    questionText.textContent = currentQuestion.question;
    
    optionsContainer.innerHTML = '';
    
    currentQuestion.options.forEach((option, index) => {
        const optionId = `option${index}`;
        const optionDiv = document.createElement('div');
        optionDiv.className = 'option-container';
        
        optionDiv.innerHTML = `
            <input type="radio" id="${optionId}" name="option" value="${option}">
            <label for="${optionId}" class="option-label">${option}</label>
        `;
        optionsContainer.appendChild(optionDiv);
    });
}
function showResults() {
   
    quizContainer.style.display = 'none';
    
    resultContainer.style.display = 'block';
    
    const percentage = ((score / quizData.length) * 100).toFixed(1);
    
    resultText.textContent = `You scored ${score} out of ${quizData.length} correct!`;
    percentageText.textContent = `Percentage: ${percentage}%`;
}

function restartQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    
    quizContainer.style.display = 'block';
    
    resultContainer.style.display = 'none';
    
    loadQuestion();
}

submitBtn.addEventListener('click', () => {
    const selectedOptionInput = document.querySelector('input[name="option"]:checked');
    
    if (!selectedOptionInput) {
        errorText.textContent = 'Please select an option before submitting.';
        return;
    }
    
    const selectedAnswer = selectedOptionInput.value;
    
    if (selectedAnswer === quizData[currentQuestionIndex].answer) {
        score++; 
    }
    
    currentQuestionIndex++;
    
    if (currentQuestionIndex < quizData.length) {
        loadQuestion(); 
    } else {
        showResults(); 
    }
});


restartBtn.addEventListener('click', restartQuiz);

loadQuestion();