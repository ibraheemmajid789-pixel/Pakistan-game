// Quiz Game Logic
class PakistanQuiz {
    constructor() {
        this.currentQuestion = 0;
        this.score = 0;
        this.questions = [
            {
                question: "What is the capital city of Pakistan? 🏛️",
                options: ["Karachi", "Islamabad", "Lahore", "Peshawar"],
                correct: 1,
                explanation: "Islamabad is the beautiful capital city of Pakistan, built in the 1960s!"
            },
            {
                question: "What colors are in Pakistan's flag? 🇵🇰",
                options: ["Red and Blue", "Green and White", "Yellow and Black", "Orange and Purple"],
                correct: 1,
                explanation: "Pakistan's flag has green and white stripes with a white crescent moon and star!"
            },
            {
                question: "Which famous mountain is in Pakistan? 🏔️",
                options: ["Mount Everest", "K2", "Mount Kilimanjaro", "Mount Fuji"],
                correct: 1,
                explanation: "K2 is the second highest mountain in the world and is located in Pakistan!"
            },
            {
                question: "What is Pakistan's national flower? 🌸",
                options: ["Rose", "Jasmine", "Tulip", "Sunflower"],
                correct: 1,
                explanation: "Jasmine is Pakistan's national flower and it smells wonderful!"
            },
            {
                question: "Which river flows through Pakistan? 🌊",
                options: ["Nile", "Amazon", "Indus", "Ganges"],
                correct: 2,
                explanation: "The Indus River is very important to Pakistan and gives water to many people!"
            },
            {
                question: "What is Pakistan's national animal? 🦁",
                options: ["Snow Leopard", "Markhor", "Tiger", "Elephant"],
                correct: 1,
                explanation: "The Markhor is a beautiful wild goat that lives in Pakistan's mountains!"
            },
            {
                question: "Which famous building is in Lahore? 🏰",
                options: ["Taj Mahal", "Badshahi Mosque", "Eiffel Tower", "Big Ben"],
                correct: 1,
                explanation: "The Badshahi Mosque in Lahore is one of the largest mosques in the world!"
            },
            {
                question: "What do people in Pakistan eat a lot of? 🍚",
                options: ["Pizza", "Rice and Curry", "Hamburgers", "Sushi"],
                correct: 1,
                explanation: "Rice and curry are very popular foods in Pakistan - they're delicious!"
            },
            {
                question: "Which sport is very popular in Pakistan? 🏏",
                options: ["Soccer", "Cricket", "Basketball", "Tennis"],
                correct: 1,
                explanation: "Cricket is Pakistan's favorite sport! Many kids love playing it!"
            },
            {
                question: "What is the name of Pakistan's currency? 💰",
                options: ["Dollar", "Euro", "Rupee", "Pound"],
                correct: 2,
                explanation: "Pakistan uses the Rupee as its money, just like India and some other countries!"
            }
        ];
        this.init();
    }

    init() {
        this.bindEvents();
        this.updateProgress();
    }

    bindEvents() {
        document.getElementById('start-btn').addEventListener('click', () => this.startQuiz());
        document.getElementById('next-btn').addEventListener('click', () => this.nextQuestion());
        document.getElementById('play-again-btn').addEventListener('click', () => this.restartQuiz());
        document.getElementById('learn-more-btn').addEventListener('click', () => this.learnMore());
    }

    startQuiz() {
        this.showScreen('quiz-screen');
        this.displayQuestion();
    }

    showScreen(screenId) {
        document.querySelectorAll('.screen').forEach(screen => screen.classList.remove('active'));
        document.getElementById(screenId).classList.add('active');
    }

    displayQuestion() {
        const question = this.questions[this.currentQuestion];
        document.getElementById('question-text').textContent = question.question;
        document.getElementById('current-question').textContent = this.currentQuestion + 1;
        document.getElementById('total-questions').textContent = this.questions.length;
        
        this.displayOptions(question.options);
        this.updateProgress();
        
        // Reset feedback
        document.getElementById('feedback').textContent = '';
        document.getElementById('feedback').className = 'feedback';
        document.getElementById('next-btn').style.display = 'none';
    }

    displayOptions(options) {
        const container = document.getElementById('options-container');
        container.innerHTML = '';
        
        options.forEach((option, index) => {
            const optionElement = document.createElement('div');
            optionElement.className = 'option';
            optionElement.textContent = option;
            optionElement.addEventListener('click', () => this.selectOption(index));
            container.appendChild(optionElement);
        });
    }

    selectOption(selectedIndex) {
        const question = this.questions[this.currentQuestion];
        const options = document.querySelectorAll('.option');
        const feedback = document.getElementById('feedback');
        
        // Disable all options
        options.forEach(option => {
            option.classList.add('disabled');
            option.style.pointerEvents = 'none';
        });
        
        if (selectedIndex === question.correct) {
            // Correct answer
            options[selectedIndex].classList.add('correct');
            feedback.textContent = `🎉 Correct! ${question.explanation}`;
            feedback.className = 'feedback correct';
            this.score++;
            document.getElementById('score').textContent = this.score;
        } else {
            // Incorrect answer
            options[selectedIndex].classList.add('incorrect');
            options[question.correct].classList.add('correct');
            feedback.textContent = `❌ Not quite right. ${question.explanation}`;
            feedback.className = 'feedback incorrect';
        }
        
        document.getElementById('next-btn').style.display = 'inline-block';
    }

    nextQuestion() {
        this.currentQuestion++;
        
        if (this.currentQuestion < this.questions.length) {
            this.displayQuestion();
        } else {
            this.showResults();
        }
    }

    showResults() {
        this.showScreen('results-screen');
        document.getElementById('final-score').textContent = this.score;
        
        const percentage = (this.score / this.questions.length) * 100;
        let message = '';
        let achievement = '';
        
        if (percentage === 100) {
            message = "🏆 Amazing! You're a Pakistan expert! 🌟";
            achievement = "Perfect Score Achievement Unlocked! 🎯";
        } else if (percentage >= 80) {
            message = "🎉 Excellent! You know Pakistan very well! 🌟";
            achievement = "Pakistan Knowledge Master! 🏅";
        } else if (percentage >= 60) {
            message = "👍 Good job! You're learning about Pakistan! 📚";
            achievement = "Pakistan Explorer! 🗺️";
        } else if (percentage >= 40) {
            message = "💪 Keep learning! Pakistan has so much to discover! 🌍";
            achievement = "Pakistan Learner! 📖";
        } else {
            message = "🌟 Don't worry! Every expert was once a beginner! 🚀";
            achievement = "Pakistan Beginner! 🌱";
        }
        
        document.getElementById('score-message').textContent = message;
        document.getElementById('achievement').textContent = achievement;
    }

    restartQuiz() {
        this.currentQuestion = 0;
        this.score = 0;
        document.getElementById('score').textContent = '0';
        this.showScreen('welcome-screen');
    }

    learnMore() {
        const facts = [
            "Pakistan became independent in 1947! 🎉",
            "Pakistan has the world's highest paved road! 🛣️",
            "The world's oldest salt mine is in Pakistan! ⛏️",
            "Pakistan has beautiful beaches along the Arabian Sea! 🏖️",
            "Many famous scientists and artists come from Pakistan! 🎨",
            "Pakistan has amazing food like biryani and kebabs! 🍖",
            "The ancient city of Mohenjo-daro is in Pakistan! 🏛️",
            "Pakistan has beautiful valleys and mountains! 🏔️",
            "Many languages are spoken in Pakistan! 🗣️",
            "Pakistan has a rich history and culture! 📚"
        ];
        
        const randomFact = facts[Math.floor(Math.random() * facts.length)];
        alert(`Did you know?\n\n${randomFact}\n\nKeep exploring to learn more about Pakistan! 🇵🇰`);
    }

    updateProgress() {
        const progress = ((this.currentQuestion) / this.questions.length) * 100;
        document.querySelector('.progress-fill').style.width = progress + '%';
    }
}

// Initialize the quiz when the page loads
document.addEventListener('DOMContentLoaded', () => {
    new PakistanQuiz();
}); 