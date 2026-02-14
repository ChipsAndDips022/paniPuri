// ============================================
// EDIT POINTS - Customize these values below
// ============================================

// PASSWORD: Change this to set the password
const PASSWORD = "284581";

// Q2: Prom ask date (MM/DD/YYYY format)
const PROM_ASK_DATE = "03/23/2024";

// Q3: Barcelona answer
const BARCELONA = "barcelona";

// Q4: First food date (accept either)
const FIRST_DATE_ACCEPTED = ["thai basil kitchen", "waffle house"];

// Q5: Italian place (with apostrophe)
const ITALIAN_PLACE = "annunziata's";

// Q6: Days dating (calculated from May 29, 2023)
const DAYS_DATING = 992;

// Q7: Favorite president
const FAVORITE_PRESIDENT = "fdr";

// Q8: Favorite person
const FAVORITE_PERSON = "atikaa";

// Q9: I love you date (MM/DD/YYYY format)
// TODO: UPDATE THIS DATE - Currently set to placeholder
const I_LOVE_YOU_DATE = "02/14/2024"; // ⚠️ CHANGE THIS TO THE ACTUAL DATE!

// ============================================
// END OF EDIT POINTS
// ============================================

// DOM Elements
const passwordGate = document.getElementById('passwordGate');
const quizContainer = document.getElementById('quizContainer');
const passwordInput = document.getElementById('passwordInput');
const unlockBtn = document.getElementById('unlockBtn');
const errorMsg = document.getElementById('errorMsg');
const currentQuestionEl = document.getElementById('currentQuestion');
const progressFillEl = document.getElementById('progressFill');
const questionPromptEl = document.getElementById('questionPrompt');
const mcqOptionsEl = document.getElementById('mcqOptions');
const textInputContainer = document.getElementById('textInputContainer');
const textInput = document.getElementById('textInput');
const dateInputContainer = document.getElementById('dateInputContainer');
const dateInput = document.getElementById('dateInput');
const numberInputContainer = document.getElementById('numberInputContainer');
const numberInput = document.getElementById('numberInput');
const finalButtons = document.getElementById('finalButtons');
const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const submitBtn = document.getElementById('submitBtn');
const feedbackArea = document.getElementById('feedbackArea');
const restartBtn = document.getElementById('restartBtn');
const successOverlay = document.getElementById('successOverlay');
const closeOverlayBtn = document.getElementById('closeOverlayBtn');
const playAgainBtn = document.getElementById('playAgainBtn');

// Quiz State
let currentQuestionIndex = 0;
let selectedMcqOption = null;

// Normalization Helpers
function normalizeText(str) {
    return str.trim().toLowerCase().replace(/\s+/g, ' ');
}

function normalizeApostrophes(str) {
    return str.replace(/['']/g, "'");
}

function normalizeDate(str) {
    // Remove spaces and validate MM/DD/YYYY format
    const cleaned = str.trim().replace(/\s+/g, '');
    const dateRegex = /^(\d{2})\/(\d{2})\/(\d{4})$/;
    const match = cleaned.match(dateRegex);
    if (!match) return null;
    
    const [, month, day, year] = match;
    // Basic validation
    if (parseInt(month) < 1 || parseInt(month) > 12) return null;
    if (parseInt(day) < 1 || parseInt(day) > 31) return null;
    
    return `${month}/${day}/${year}`;
}

function normalizeNumber(str) {
    // Remove commas and spaces, then parse
    const cleaned = str.trim().replace(/[, ]/g, '');
    const num = parseInt(cleaned, 10);
    return isNaN(num) ? null : num;
}

// Questions Array
const questions = [
    {
        type: "mcq",
        prompt: "Which of the following is Srikar's love language?",
        options: [
            { label: "a) Gifts", value: "a" },
            { label: "b) Touch", value: "b" },
            { label: "c) Anything Atikaa does", value: "c" },
            { label: "d) All of the above", value: "d" }
        ],
        correctAnswer: "d",
        validator: (answer) => normalizeText(answer) === "d"
    },
    {
        type: "date",
        prompt: "What day did Srikar ask Atikaa to prom? (MM/DD/YYYY)",
        correctAnswer: PROM_ASK_DATE,
        validator: (answer) => {
            const normalized = normalizeDate(answer);
            return normalized === PROM_ASK_DATE;
        }
    },
    {
        type: "text",
        prompt: "What city outside of the United States does Srikar want to go with Atikaa to?",
        correctAnswer: BARCELONA,
        validator: (answer) => normalizeText(answer) === BARCELONA
    },
    {
        type: "text",
        prompt: "Where was Srikar and Atikaa's first food date? (two possible answers hehe)",
        correctAnswer: FIRST_DATE_ACCEPTED,
        validator: (answer) => {
            const normalized = normalizeText(answer);
            return FIRST_DATE_ACCEPTED.includes(normalized);
        }
    },
    {
        type: "text",
        prompt: "What is Srikar and Atikaa's favorite Italian place? (goodluck finding the spelling lol; include the apostrophe s)",
        correctAnswer: ITALIAN_PLACE,
        validator: (answer) => {
            const normalized = normalizeApostrophes(normalizeText(answer));
            return normalized === ITALIAN_PLACE;
        }
    },
    {
        type: "number",
        prompt: "How many days have we been dating? (ps. u can use a calculator)",
        correctAnswer: DAYS_DATING,
        validator: (answer) => {
            const num = normalizeNumber(answer);
            return num === DAYS_DATING;
        },
        wrongMessage: "So close… back to the start 😭"
    },
    {
        type: "text",
        prompt: "Who is Srikar's favorite president (think internship!! ps its three letters)",
        correctAnswer: FAVORITE_PRESIDENT,
        validator: (answer) => normalizeText(answer) === FAVORITE_PRESIDENT
    },
    {
        type: "text",
        prompt: "Who is your boyfriend's favorite person in the world…?",
        correctAnswer: FAVORITE_PERSON,
        validator: (answer) => normalizeText(answer) === FAVORITE_PERSON
    },
    {
        type: "date",
        prompt: "What day did we say I love you? (MM/DD/YYYY)",
        correctAnswer: I_LOVE_YOU_DATE,
        validator: (answer) => {
            const normalized = normalizeDate(answer);
            return normalized === I_LOVE_YOU_DATE;
        }
    },
    {
        type: "final",
        prompt: "Will you be my Valentine? 💘",
        correctAnswer: "yes"
    }
];

// Password Check Function
function checkPassword() {
    const enteredPassword = passwordInput.value.trim();
    
    if (enteredPassword === PASSWORD) {
        // Correct password - hide gate and show quiz
        passwordGate.classList.add('hidden');
        quizContainer.classList.remove('hidden');
        errorMsg.textContent = '';
        passwordInput.value = '';
        displayQuestion();
    } else {
        // Incorrect password - show error
        errorMsg.textContent = 'Incorrect password. Please try again.';
        passwordInput.value = '';
        passwordInput.focus();
    }
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    // Password gate event listeners
    unlockBtn.addEventListener('click', checkPassword);
    passwordInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            checkPassword();
        }
    });
    
    // Quiz event listeners
    submitBtn.addEventListener('click', handleSubmit);
    restartBtn.addEventListener('click', restartQuiz);
    yesBtn.addEventListener('click', handleYesClick);
    noBtn.addEventListener('click', handleNoClick);
    closeOverlayBtn.addEventListener('click', closeOverlay);
    playAgainBtn.addEventListener('click', () => {
        closeOverlay();
        restartQuiz();
    });
    
    // Enter key for inputs
    textInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleSubmit();
    });
    
    dateInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleSubmit();
    });
    
    numberInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleSubmit();
    });
    
    // Date input formatting
    dateInput.addEventListener('input', (e) => {
        let value = e.target.value.replace(/\D/g, '');
        if (value.length >= 2) {
            value = value.substring(0, 2) + '/' + value.substring(2);
        }
        if (value.length >= 5) {
            value = value.substring(0, 5) + '/' + value.substring(5, 9);
        }
        e.target.value = value;
    });
    
    // Close overlay on background click
    successOverlay.addEventListener('click', (e) => {
        if (e.target === successOverlay) {
            closeOverlay();
        }
    });
});

// Display Current Question
function displayQuestion() {
    const question = questions[currentQuestionIndex];
    questionPromptEl.textContent = question.prompt;
    
    // Update progress
    currentQuestionEl.textContent = currentQuestionIndex + 1;
    progressFillEl.style.width = `${((currentQuestionIndex + 1) / 10) * 100}%`;
    
    // Hide all input types
    mcqOptionsEl.classList.add('hidden');
    textInputContainer.classList.add('hidden');
    dateInputContainer.classList.add('hidden');
    numberInputContainer.classList.add('hidden');
    finalButtons.classList.add('hidden');
    submitBtn.classList.add('hidden');
    feedbackArea.textContent = '';
    feedbackArea.className = 'feedback-area';
    
    // Clear inputs
    textInput.value = '';
    dateInput.value = '';
    numberInput.value = '';
    selectedMcqOption = null;
    
    // Show appropriate input based on question type
    if (question.type === "mcq") {
        displayMcqOptions(question.options);
        submitBtn.classList.remove('hidden');
    } else if (question.type === "text") {
        textInputContainer.classList.remove('hidden');
        textInput.focus();
        submitBtn.classList.remove('hidden');
    } else if (question.type === "date") {
        dateInputContainer.classList.remove('hidden');
        dateInput.focus();
        submitBtn.classList.remove('hidden');
    } else if (question.type === "number") {
        numberInputContainer.classList.remove('hidden');
        numberInput.focus();
        submitBtn.classList.remove('hidden');
    } else if (question.type === "final") {
        finalButtons.classList.remove('hidden');
    }
}

// Display MCQ Options
function displayMcqOptions(options) {
    mcqOptionsEl.innerHTML = '';
    mcqOptionsEl.classList.remove('hidden');
    
    options.forEach((option, index) => {
        const optionEl = document.createElement('button');
        optionEl.className = 'mcq-option';
        optionEl.textContent = option.label;
        optionEl.addEventListener('click', () => {
            // Remove selected from all
            document.querySelectorAll('.mcq-option').forEach(opt => {
                opt.classList.remove('selected');
            });
            // Add selected to clicked
            optionEl.classList.add('selected');
            selectedMcqOption = option.value;
        });
        mcqOptionsEl.appendChild(optionEl);
    });
}

// Handle Submit
function handleSubmit() {
    const question = questions[currentQuestionIndex];
    let userAnswer = '';
    
    // Get answer based on question type
    if (question.type === "mcq") {
        if (!selectedMcqOption) {
            feedbackArea.textContent = "Please select an option!";
            feedbackArea.className = 'feedback-area wrong';
            return;
        }
        userAnswer = selectedMcqOption;
    } else if (question.type === "text") {
        userAnswer = textInput.value;
        if (!userAnswer.trim()) {
            feedbackArea.textContent = "Please enter an answer!";
            feedbackArea.className = 'feedback-area wrong';
            return;
        }
    } else if (question.type === "date") {
        userAnswer = dateInput.value;
        if (!userAnswer.trim()) {
            feedbackArea.textContent = "Please enter a date!";
            feedbackArea.className = 'feedback-area wrong';
            return;
        }
    } else if (question.type === "number") {
        userAnswer = numberInput.value;
        if (!userAnswer.trim()) {
            feedbackArea.textContent = "Please enter a number!";
            feedbackArea.className = 'feedback-area wrong';
            return;
        }
    }
    
    // Validate answer
    const isCorrect = question.validator(userAnswer);
    
    if (isCorrect) {
        // Correct answer
        feedbackArea.textContent = "Correct!";
        feedbackArea.className = 'feedback-area correct';
        
        // Move to next question after a short delay
        setTimeout(() => {
            if (currentQuestionIndex < questions.length - 1) {
                currentQuestionIndex++;
                displayQuestion();
            } else {
                // All questions answered - this shouldn't happen as Q10 is final
                handleYesClick();
            }
        }, 1000);
    } else {
        // Wrong answer - reset to Q1
        feedbackArea.textContent = question.wrongMessage || "Nope 😅 back to the start";
        feedbackArea.className = 'feedback-area wrong';
        
        setTimeout(() => {
            currentQuestionIndex = 0;
            displayQuestion();
        }, 2000);
    }
}

// Handle Final Question - Yes
function handleYesClick() {
    showSuccessOverlay();
    createHeartsAnimation();
}

// Handle Final Question - No
function handleNoClick() {
    feedbackArea.textContent = "nice try 😌";
    feedbackArea.className = 'feedback-area wrong';
    
    setTimeout(() => {
        currentQuestionIndex = 0;
        displayQuestion();
    }, 1500);
}

// Restart Quiz
function restartQuiz() {
    currentQuestionIndex = 0;
    selectedMcqOption = null;
    displayQuestion();
}

// Show Success Overlay
function showSuccessOverlay() {
    successOverlay.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

// Close Success Overlay
function closeOverlay() {
    successOverlay.classList.add('hidden');
    document.body.style.overflow = '';
}

// Create Hearts Animation
function createHeartsAnimation() {
    const heartsContainer = document.getElementById('heartsContainer');
    const heartSymbols = ['💖', '💕', '💗', '💓', '💝', '💞', '💘'];
    
    heartsContainer.innerHTML = '';
    
    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.className = 'heart';
            heart.textContent = heartSymbols[Math.floor(Math.random() * heartSymbols.length)];
            
            const left = Math.random() * 100;
            heart.style.left = left + '%';
            
            const delay = Math.random() * 0.5;
            heart.style.animationDelay = delay + 's';
            
            heartsContainer.appendChild(heart);
            
            setTimeout(() => {
                if (heart.parentNode) {
                    heart.parentNode.removeChild(heart);
                }
            }, 3000 + delay * 1000);
        }, i * 100);
    }
}
