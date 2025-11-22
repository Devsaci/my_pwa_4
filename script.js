// ========================================
// NAVIGATION MENU TOGGLE
// ========================================

const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');

if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
        menuToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close menu when clicking on a link
    const navLinks = navMenu.querySelectorAll('a');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            menuToggle.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!menuToggle.contains(e.target) && !navMenu.contains(e.target)) {
            menuToggle.classList.remove('active');
            navMenu.classList.remove('active');
        }
    });
}

// ========================================
// EXTRACT TOGGLE FUNCTIONALITY
// ========================================

const extractToggleBtns = document.querySelectorAll('.toggle-btn');
const extractContents = document.querySelectorAll('.extract-content');

extractToggleBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const targetExtract = btn.getAttribute('data-extract');
        
        // Remove active class from all buttons and contents
        extractToggleBtns.forEach(b => b.classList.remove('active'));
        extractContents.forEach(content => content.classList.remove('active'));
        
        // Add active class to clicked button and corresponding content
        btn.classList.add('active');
        const targetContent = document.getElementById(`extract-${targetExtract}`);
        if (targetContent) {
            targetContent.classList.add('active');
        }
    });
});

// ========================================
// QUIZ FUNCTIONALITY
// ========================================

let currentQuestion = 1;
const totalQuestions = 3;
const quizAnswers = {
    q1: null,
    q2: null,
    q3: null
};

const quizQuestions = document.querySelectorAll('.quiz-question');
const quizPrevBtn = document.getElementById('quizPrev');
const quizNextBtn = document.getElementById('quizNext');
const quizSubmitBtn = document.getElementById('quizSubmit');
const quizResult = document.getElementById('quizResult');
const quizRestartBtn = document.getElementById('quizRestart');

// Quiz profiles
const quizProfiles = {
    lena: {
        title: "Tu es comme Léna ! 🌊",
        avatar: "🧒",
        text: "Tu es une personne curieuse et aventureuse ! Comme Léna, tu adores explorer et découvrir de nouvelles choses. Tu n'as pas peur de te lancer dans l'inconnu et ta spontanéité est ta plus grande force. Continue à suivre ton instinct, mais n'oublie pas que parfois, un peu de patience peut t'aider à aller encore plus loin !"
    },
    theo: {
        title: "Tu es comme Théo ! 🔬",
        avatar: "👦",
        text: "Tu es une personne méthodique et réfléchie ! Comme Théo, tu aimes comprendre comment les choses fonctionnent et tu prends le temps d'analyser avant d'agir. Ta rigueur scientifique est impressionnante ! N'oublie pas que parfois, oser prendre des risques calculés peut mener à de grandes découvertes. Fais confiance en tes capacités !"
    },
    archimede: {
        title: "Tu es comme le Dr Archimède ! 📚",
        avatar: "👨‍🔬",
        text: "Tu es une personne sage et cultivée ! Comme le Dr Archimède, tu adores apprendre et partager tes connaissances avec les autres. Ta passion pour la science et ton désir de transmettre ton savoir font de toi un excellent mentor. Continue à nourrir ta curiosité et à inspirer ceux qui t'entourent !"
    }
};

// Update quiz navigation
function updateQuizNavigation() {
    quizPrevBtn.disabled = currentQuestion === 1;
    
    if (currentQuestion === totalQuestions) {
        quizNextBtn.style.display = 'none';
        quizSubmitBtn.style.display = 'inline-block';
    } else {
        quizNextBtn.style.display = 'inline-block';
        quizSubmitBtn.style.display = 'none';
    }
}

// Show specific question
function showQuestion(questionNumber) {
    quizQuestions.forEach(q => {
        q.classList.remove('active');
        if (parseInt(q.getAttribute('data-question')) === questionNumber) {
            q.classList.add('active');
        }
    });
    updateQuizNavigation();
}

// Save answer
function saveAnswer(questionNum, value) {
    quizAnswers[`q${questionNum}`] = value;
}

// Listen to radio button changes
document.querySelectorAll('.quiz-option input[type="radio"]').forEach(radio => {
    radio.addEventListener('change', (e) => {
        const questionNum = parseInt(e.target.name.replace('q', ''));
        saveAnswer(questionNum, e.target.value);
    });
});

// Previous button
if (quizPrevBtn) {
    quizPrevBtn.addEventListener('click', () => {
        if (currentQuestion > 1) {
            currentQuestion--;
            showQuestion(currentQuestion);
        }
    });
}

// Next button
if (quizNextBtn) {
    quizNextBtn.addEventListener('click', () => {
        if (currentQuestion < totalQuestions) {
            currentQuestion++;
            showQuestion(currentQuestion);
        }
    });
}

// Submit button
if (quizSubmitBtn) {
    quizSubmitBtn.addEventListener('click', () => {
        // Check if all questions are answered
        if (!quizAnswers.q1 || !quizAnswers.q2 || !quizAnswers.q3) {
            alert('Merci de répondre à toutes les questions avant de voir ton résultat ! 😊');
            return;
        }
        
        // Calculate result
        const scores = { lena: 0, theo: 0, archimede: 0 };
        scores[quizAnswers.q1]++;
        scores[quizAnswers.q2]++;
        scores[quizAnswers.q3]++;
        
        // Find the character with highest score
        let maxScore = 0;
        let resultCharacter = 'lena';
        for (const [character, score] of Object.entries(scores)) {
            if (score > maxScore) {
                maxScore = score;
                resultCharacter = character;
            }
        }
        
        // Display result
        const profile = quizProfiles[resultCharacter];
        document.getElementById('resultTitle').textContent = profile.title;
        document.getElementById('resultAvatar').textContent = profile.avatar;
        document.getElementById('resultText').textContent = profile.text;
        
        // Hide questions and show result
        document.getElementById('quizQuestions').style.display = 'none';
        document.querySelector('.quiz-navigation').style.display = 'none';
        quizResult.style.display = 'block';
    });
}

// Restart quiz
if (quizRestartBtn) {
    quizRestartBtn.addEventListener('click', () => {
        // Reset answers
        quizAnswers.q1 = null;
        quizAnswers.q2 = null;
        quizAnswers.q3 = null;
        
        // Reset radio buttons
        document.querySelectorAll('.quiz-option input[type="radio"]').forEach(radio => {
            radio.checked = false;
        });
        
        // Reset to first question
        currentQuestion = 1;
        showQuestion(1);
        
        // Show questions and hide result
        document.getElementById('quizQuestions').style.display = 'block';
        document.querySelector('.quiz-navigation').style.display = 'flex';
        quizResult.style.display = 'none';
    });
}

// ========================================
// POLL FUNCTIONALITY
// ========================================

const pollOptions = document.querySelectorAll('.poll-option');
const pollThanks = document.getElementById('pollThanks');
const POLL_STORAGE_KEY = 'portMystralPollVote';
const POLL_RESULTS_KEY = 'portMystralPollResults';

// Initialize poll results
let pollResults = {
    ocean: 0,
    chemistry: 0,
    ecology: 0,
    mystery: 0
};

// Load existing results from localStorage
function loadPollResults() {
    const savedResults = localStorage.getItem(POLL_RESULTS_KEY);
    if (savedResults) {
        pollResults = JSON.parse(savedResults);
    }
}

// Save results to localStorage
function savePollResults() {
    localStorage.setItem(POLL_RESULTS_KEY, JSON.stringify(pollResults));
}

// Check if user has already voted
function hasVoted() {
    return localStorage.getItem(POLL_STORAGE_KEY) !== null;
}

// Update poll display
function updatePollDisplay() {
    const totalVotes = Object.values(pollResults).reduce((sum, votes) => sum + votes, 0);
    
    pollOptions.forEach(option => {
        const optionValue = option.getAttribute('data-option');
        const votes = pollResults[optionValue];
        const percentage = totalVotes > 0 ? Math.round((votes / totalVotes) * 100) : 0;
        
        const fillBar = option.querySelector('.poll-fill');
        const percentageSpan = option.querySelector('.poll-percentage');
        
        if (fillBar) {
            fillBar.style.width = `${percentage}%`;
        }
        if (percentageSpan) {
            percentageSpan.textContent = `${percentage}%`;
        }
    });
}

// Initialize poll on page load
loadPollResults();

if (hasVoted()) {
    // User has already voted, show results
    pollOptions.forEach(option => {
        option.classList.add('voted');
        option.disabled = true;
    });
    updatePollDisplay();
    if (pollThanks) {
        pollThanks.style.display = 'block';
    }
} else {
    // User hasn't voted, enable voting
    pollOptions.forEach(option => {
        option.addEventListener('click', () => {
            if (hasVoted()) return;
            
            const selectedOption = option.getAttribute('data-option');
            
            // Increment vote count
            pollResults[selectedOption]++;
            
            // Save vote and results
            localStorage.setItem(POLL_STORAGE_KEY, selectedOption);
            savePollResults();
            
            // Mark all options as voted
            pollOptions.forEach(opt => {
                opt.classList.add('voted');
                opt.disabled = true;
            });
            
            // Update display
            updatePollDisplay();
            
            // Show thank you message
            if (pollThanks) {
                pollThanks.style.display = 'block';
            }
        });
    });
}

// ========================================
// SMOOTH SCROLL FOR ANCHOR LINKS
// ========================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href === '#') return;
        
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ========================================
// INTERSECTION OBSERVER FOR ANIMATIONS
// ========================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe sections for fade-in animations
document.querySelectorAll('section').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(20px)';
    section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(section);
});

// ========================================
// CONSOLE MESSAGE
// ========================================

console.log('%c🌊 Bienvenue dans Les Mystères de Port-Mystral ! 🔬', 
    'color: #E8A87C; font-size: 20px; font-weight: bold;');
console.log('%cCurieux de découvrir les secrets du code ? Continue à explorer ! 🚀', 
    'color: #A8C69F; font-size: 14px;');
