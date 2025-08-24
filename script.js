// Quiz data for different categories
const quizData = {
    history: {
        title: "India History Quiz",
        questions: [
            {
                question: "Who was the first Prime Minister of India?",
                options: ["Mahatma Gandhi", "Jawaharlal Nehru", "Sardar Patel", "Dr. Rajendra Prasad"],
                correct: 1
            },
            {
                question: "In which year did India gain independence?",
                options: ["1945", "1947", "1950", "1942"],
                correct: 1
            },
            {
                question: "Who is known as the Father of the Indian Constitution?",
                options: ["B.R. Ambedkar", "Mahatma Gandhi", "Jawaharlal Nehru", "Subhas Chandra Bose"],
                correct: 0
            },
            {
                question: "The Indian Rebellion of 1857 started from which city?",
                options: ["Delhi", "Meerut", "Kolkata", "Mumbai"],
                correct: 1
            },
            {
                question: "Who was the first woman Prime Minister of India?",
                options: ["Sonia Gandhi", "Indira Gandhi", "Pratibha Patil", "Sarojini Naidu"],
                correct: 1
            }
        ]
    },
    general: {
        title: "General Knowledge Quiz",
        questions: [
            {
                question: "What is the capital of France?",
                options: ["Berlin", "Madrid", "Paris", "Rome"],
                correct: 2
            },
            {
                question: "Which planet is known as the Red Planet?",
                options: ["Venus", "Mars", "Jupiter", "Saturn"],
                correct: 1
            },
            {
                question: "What is the largest ocean on Earth?",
                options: ["Atlantic Ocean", "Indian Ocean", "Arctic Ocean", "Pacific Ocean"],
                correct: 3
            },
            {
                question: "How many continents are there on Earth?",
                options: ["5", "6", "7", "8"],
                correct: 2
            },
            {
                question: "Which is the longest river in the world?",
                options: ["Amazon", "Nile", "Mississippi", "Yangtze"],
                correct: 1
            }
        ]
    },
    science: {
        title: "Science Quiz",
        questions: [
            {
                question: "What is the chemical symbol for gold?",
                options: ["Go", "Gd", "Au", "Ag"],
                correct: 2
            },
            {
                question: "Which gas do plants absorb from the atmosphere?",
                options: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Hydrogen"],
                correct: 1
            },
            {
                question: "What is the hardest natural substance on Earth?",
                options: ["Gold", "Iron", "Diamond", "Platinum"],
                correct: 2
            },
            {
                question: "What is the main gas found in Earth's atmosphere?",
                options: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Hydrogen"],
                correct: 2
            },
            {
                question: "What is the smallest unit of life?",
                options: ["Atom", "Cell", "Molecule", "Organ"],
                correct: 1
            }
        ]
    },
    math: {
        title: "Mathematics Quiz",
        questions: [
            {
                question: "What is the value of π (pi) approximately?",
                options: ["3.14", "3.24", "3.41", "3.15"],
                correct: 0
            },
            {
                question: "What is the square root of 64?",
                options: ["6", "7", "8", "9"],
                correct: 2
            },
            {
                question: "Solve: 2x + 5 = 15. What is the value of x?",
                options: ["5", "10", "7.5", "5.5"],
                correct: 0
            },
            {
                question: "What is the area of a circle with radius 5?",
                options: ["25π", "10π", "5π", "50π"],
                correct: 0
            },
            {
                question: "What is 25% of 80?",
                options: ["20", "25", "40", "50"],
                correct: 0
            }
        ]
    },
    geography: {
        title: "Indian Geography Quiz",
        questions: [
            {
                question: "Which is the longest river in India?",
                options: ["Ganges", "Yamuna", "Godavari", "Brahmaputra"],
                correct: 0
            },
            {
                question: "Which state has the longest coastline in India?",
                options: ["Tamil Nadu", "Gujarat", "Andhra Pradesh", "Kerala"],
                correct: 1
            },
            {
                question: "What is the capital of Maharashtra?",
                options: ["Pune", "Mumbai", "Nagpur", "Nashik"],
                correct: 1
            },
            {
                question: "Which is the largest state in India by area?",
                options: ["Uttar Pradesh", "Madhya Pradesh", "Maharashtra", "Rajasthan"],
                correct: 3
            },
            {
                question: "The Himalayas are located in which part of India?",
                options: ["East", "West", "North", "South"],
                correct: 2
            }
        ]
    },
    random: {
        title: "Random Quiz",
        questions: [
            {
                question: "Which animal is known as the 'Ship of the Desert'?",
                options: ["Horse", "Camel", "Elephant", "Donkey"],
                correct: 1
            },
            {
                question: "How many players are there in a cricket team?",
                options: ["9", "10", "11", "12"],
                correct: 2
            },
            {
                question: "Who wrote 'Romeo and Juliet'?",
                options: ["Charles Dickens", "William Shakespeare", "Jane Austen", "Mark Twain"],
                correct: 1
            },
            {
                question: "What is the national currency of Japan?",
                options: ["Yuan", "Won", "Yen", "Ringgit"],
                correct: 2
            },
            {
                question: "Which is the largest mammal?",
                options: ["African Elephant", "Blue Whale", "Giraffe", "Hippopotamus"],
                correct: 1
            }
        ]
    }
};

// DOM Elements
const randomQuizButton = document.querySelector('.play-button');
const categoryCards = document.querySelectorAll('.category-card');
const startButtons = document.querySelectorAll('.start-btn');
const modal = document.getElementById('quizModal');
const closeModal = document.querySelector('.close');
const modalTitle = document.getElementById('modalTitle');
const questionElement = document.getElementById('question');
const optionsElement = document.getElementById('options');
const scoreElement = document.getElementById('score');
const currentQuestionElement = document.getElementById('currentQuestion');
const totalQuestionsElement = document.getElementById('totalQuestions');
const nextButton = document.getElementById('nextButton');

// Quiz state variables
let currentCategory = '';
let currentQuestionIndex = 0;
let score = 0;
let selectedOption = null;

// Event Listeners
randomQuizButton.addEventListener('click', () => {
    startQuiz('random');
});

categoryCards.forEach(card => {
    card.addEventListener('click', (e) => {
        if (!e.target.classList.contains('start-btn')) {
            const category = card.getAttribute('data-category');
            startQuiz(category);
        }
    });
});

startButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        e.stopPropagation();
        const card = button.closest('.category-card');
        const category = card.getAttribute('data-category');
        startQuiz(category);
    });
});

closeModal.addEventListener('click', () => {
    modal.style.display = 'none';
});

window.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.style.display = 'none';
    }
});

nextButton.addEventListener('click', () => {
    if (selectedOption === null) {
        alert('Please select an option!');
        return;
    }
    
    // Check if answer is correct
    const correctIndex = quizData[currentCategory].questions[currentQuestionIndex].correct;
    if (selectedOption === correctIndex) {
        score++;
        scoreElement.textContent = score;
    }
    
    // Move to next question or end quiz
    currentQuestionIndex++;
    
    if (currentQuestionIndex < quizData[currentCategory].questions.length) {
        showQuestion();
    } else {
        endQuiz();
    }
});

// Functions
function startQuiz(category) {
    currentCategory = category;
    currentQuestionIndex = 0;
    score = 0;
    selectedOption = null;
    
    // Update modal title
    modalTitle.textContent = quizData[category].title;
    
    // Update total questions
    totalQuestionsElement.textContent = quizData[category].questions.length;
    
    // Reset score
    scoreElement.textContent = score;
    
    // Show first question
    showQuestion();
    
    // Show modal
    modal.style.display = 'block';
}

function showQuestion() {
    const question = quizData[currentCategory].questions[currentQuestionIndex];
    
    // Update question number
    currentQuestionElement.textContent = currentQuestionIndex + 1;
    
    // Set question text
    questionElement.textContent = question.question;
    
    // Clear options
    optionsElement.innerHTML = '';
    
    // Add options
    question.options.forEach((option, index) => {
        const optionElement = document.createElement('div');
        optionElement.classList.add('option');
        optionElement.textContent = option;
        optionElement.addEventListener('click', () => selectOption(optionElement, index));
        optionsElement.appendChild(optionElement);
    });
    
    // Reset selected option
    selectedOption = null;
    
    // Update next button text if last question
    if (currentQuestionIndex === quizData[currentCategory].questions.length - 1) {
        nextButton.textContent = 'Finish Quiz';
    } else {
        nextButton.textContent = 'Next Question';
    }
}

function selectOption(optionElement, index) {
    // Remove selected class from all options
    const allOptions = document.querySelectorAll('.option');
    allOptions.forEach(option => option.classList.remove('selected'));
    
    // Add selected class to clicked option
    optionElement.classList.add('selected');
    
    // Set selected option
    selectedOption = index;
}

function endQuiz() {
    // Show final score
    questionElement.textContent = `Quiz Completed! Your score: ${score}/${quizData[currentCategory].questions.length}`;
    
    // Hide options and next button
    optionsElement.innerHTML = '';
    nextButton.style.display = 'none';
    
    // Add play again button
    const playAgainButton = document.createElement('button');
    playAgainButton.textContent = 'Play Again';
    playAgainButton.classList.add('play-button');
    playAgainButton.addEventListener('click', () => {
        modal.style.display = 'none';
        nextButton.style.display = 'block';
    });
    
    optionsElement.appendChild(playAgainButton);
}

// Add event listener for keyboard navigation
document.addEventListener('keydown', (e) => {
    if (modal.style.display === 'block') {
        if (e.key >= 1 && e.key <= 4) {
            const index = parseInt(e.key) - 1;
            const options = document.querySelectorAll('.option');
            if (index < options.length) {
                selectOption(options[index], index);
            }
        } else if (e.key === 'Enter') {
            nextButton.click();
        } else if (e.key === 'Escape') {
            modal.style.display = 'none';
        }
    }
});