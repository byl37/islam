// Islamic Education App - JavaScript

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    // Display Islamic date on load
    displayIslamicDate();
    
    // Display a welcome verse
    getDailyVerse();
}

// ==================== Prayer Times ====================
function getPrayerTimes() {
    const city = document.getElementById('city').value.trim();
    
    if (!city) {
        alert('Please enter a city name');
        return;
    }
    
    // In a real app, you would use an API like Aladhan API
    // For this demo, we'll show sample prayer times
    const prayerTimesDisplay = document.getElementById('prayer-times-display');
    
    // Sample prayer times (in a real app, fetch from API)
    const sampleTimes = {
        'Fajr': '05:30 AM',
        'Dhuhr': '12:45 PM',
        'Asr': '04:15 PM',
        'Maghrib': '07:20 PM',
        'Isha': '08:45 PM'
    };
    
    let html = '';
    for (const [prayer, time] of Object.entries(sampleTimes)) {
        html += `
            <div class="prayer-time-item">
                <h4>${prayer}</h4>
                <p>${time}</p>
            </div>
        `;
    }
    
    prayerTimesDisplay.innerHTML = html;
    prayerTimesDisplay.innerHTML = `
        <p style="margin-bottom: 1rem;"><strong>Prayer times for: ${city}</strong></p>
        ${html}
        <p style="margin-top: 1rem; font-size: 0.9rem; color: #666;">
            Note: These are sample times. For accurate prayer times, please use a dedicated prayer times API or consult your local mosque.
        </p>
    `;
}

// ==================== Quran Verses ====================
const quranVerses = [
    {
        arabic: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
        translation: "In the name of Allah, the Entirely Merciful, the Especially Merciful.",
        reference: "Quran 1:1"
    },
    {
        arabic: "الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ",
        translation: "All praise is due to Allah, Lord of the worlds.",
        reference: "Quran 1:2"
    },
    {
        arabic: "إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ",
        translation: "It is You we worship and You we ask for help.",
        reference: "Quran 1:5"
    },
    {
        arabic: "فَإِنَّ مَعَ الْعُسْرِ يُسْرًا",
        translation: "For indeed, with hardship [will be] ease.",
        reference: "Quran 94:5"
    },
    {
        arabic: "وَذَكِّرْ فَإِنَّ الذِّكْرَىٰ تَنفَعُ الْمُؤْمِنِينَ",
        translation: "And remind, for indeed, the reminder benefits the believers.",
        reference: "Quran 51:55"
    },
    {
        arabic: "رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ",
        translation: "Our Lord, give us in this world [that which is] good and in the Hereafter [that which is] good and protect us from the punishment of the Fire.",
        reference: "Quran 2:201"
    },
    {
        arabic: "إِنَّ اللَّهَ مَعَ الصَّابِرِينَ",
        translation: "Indeed, Allah is with the patient.",
        reference: "Quran 2:153"
    },
    {
        arabic: "وَمَا خَلَقْتُ الْجِنَّ وَالْإِنسَ إِلَّا لِيَعْبُدُونِ",
        translation: "And I did not create the jinn and mankind except to worship Me.",
        reference: "Quran 51:56"
    },
    {
        arabic: "فَاذْكُرُونِي أَذْكُرْكُمْ وَاشْكُرُوا لِي وَلَا تَكْفُرُونِ",
        translation: "So remember Me; I will remember you. And be grateful to Me and do not deny Me.",
        reference: "Quran 2:152"
    },
    {
        arabic: "وَقُلْ رَبِّ زِدْنِي عِلْمًا",
        translation: "And say, 'My Lord, increase me in knowledge.'",
        reference: "Quran 20:114"
    }
];

function getRandomVerse() {
    const randomIndex = Math.floor(Math.random() * quranVerses.length);
    displayVerse(quranVerses[randomIndex]);
}

function getDailyVerse() {
    // Use date as seed for daily verse
    const today = new Date();
    const dayOfYear = Math.floor((today - new Date(today.getFullYear(), 0, 0)) / 1000 / 60 / 60 / 24);
    const index = dayOfYear % quranVerses.length;
    displayVerse(quranVerses[index]);
}

function displayVerse(verse) {
    document.getElementById('verse-arabic').textContent = verse.arabic;
    document.getElementById('verse-translation').textContent = verse.translation;
    document.getElementById('verse-reference').textContent = verse.reference;
}

// ==================== Islamic Calendar ====================
function displayIslamicDate() {
    const today = new Date();
    const gregorianDate = today.toLocaleDateString('en-US', { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    });
    
    // Simple Hijri date approximation (for accurate dates, use a proper API)
    const hijriDate = convertToHijri(today);
    
    document.getElementById('gregorian-date').textContent = gregorianDate;
    document.getElementById('hijri-date').textContent = hijriDate;
}

function convertToHijri(date) {
    // This is a simplified approximation
    // For accurate conversion, use a proper Islamic calendar API
    const islamicMonths = [
        'Muharram', 'Safar', 'Rabi al-Awwal', 'Rabi al-Thani',
        'Jumada al-Awwal', 'Jumada al-Thani', 'Rajab', "Sha'ban",
        'Ramadan', 'Shawwal', 'Dhul-Qi\'dah', 'Dhul-Hijjah'
    ];
    
    // Simple calculation (not astronomically accurate)
    const gregorianYear = date.getFullYear();
    const hijriYear = Math.floor((gregorianYear - 622) * 1.030684);
    const monthIndex = date.getMonth();
    const day = date.getDate();
    
    return `${day} ${islamicMonths[monthIndex]} ${hijriYear} AH (approximate)`;
}

// ==================== Dhikr Counter ====================
let counterValue = 0;
let counterGoal = null;

function incrementCounter() {
    counterValue++;
    updateCounterDisplay();
    
    if (counterGoal && counterValue === counterGoal) {
        showCompletionMessage();
    }
}

function resetCounter() {
    counterValue = 0;
    counterGoal = null;
    updateCounterDisplay();
    document.getElementById('goal-display').innerHTML = '';
}

function updateCounterDisplay() {
    document.getElementById('counter-display').textContent = counterValue;
}

function setCounterGoal(goal) {
    counterGoal = goal;
    document.getElementById('goal-display').innerHTML = `
        <p>Goal: ${counterValue} / ${goal}</p>
    `;
}

function showCompletionMessage() {
    const goalDisplay = document.getElementById('goal-display');
    goalDisplay.innerHTML = `
        <p style="color: #28a745; font-size: 1.5rem;">
            🎉 Alhamdulillah! Goal completed! 🎉
        </p>
    `;
    
    // Optional: Play a subtle notification sound
    setTimeout(() => {
        if (confirm('Alhamdulillah! You completed your dhikr goal. Reset counter?')) {
            resetCounter();
        }
    }, 1000);
}

// ==================== 99 Names of Allah ====================
const namesOfAllah = [
    { arabic: "الرَّحْمَن", transliteration: "Ar-Rahman", meaning: "The Most Merciful" },
    { arabic: "الرَّحِيم", transliteration: "Ar-Raheem", meaning: "The Bestower of Mercy" },
    { arabic: "الْمَلِك", transliteration: "Al-Malik", meaning: "The King" },
    { arabic: "الْقُدُّوس", transliteration: "Al-Quddus", meaning: "The Most Sacred" },
    { arabic: "السَّلاَم", transliteration: "As-Salam", meaning: "The Source of Peace" },
    { arabic: "الْمُؤْمِن", transliteration: "Al-Mu'min", meaning: "The Bestower of Faith" },
    { arabic: "الْمُهَيْمِن", transliteration: "Al-Muhaymin", meaning: "The Guardian" },
    { arabic: "الْعَزِيز", transliteration: "Al-Aziz", meaning: "The All Mighty" },
    { arabic: "الْجَبَّار", transliteration: "Al-Jabbar", meaning: "The Compeller" },
    { arabic: "الْمُتَكَبِّر", transliteration: "Al-Mutakabbir", meaning: "The Supreme" },
    { arabic: "الْخَالِق", transliteration: "Al-Khaaliq", meaning: "The Creator" },
    { arabic: "الْبَارِئ", transliteration: "Al-Baari", meaning: "The Originator" },
    { arabic: "الْمُصَوِّر", transliteration: "Al-Musawwir", meaning: "The Fashioner" },
    { arabic: "الْغَفَّار", transliteration: "Al-Ghaffar", meaning: "The All Forgiving" },
    { arabic: "الْقَهَّار", transliteration: "Al-Qahhar", meaning: "The Dominant" },
    { arabic: "الْوَهَّاب", transliteration: "Al-Wahhab", meaning: "The Supreme Bestower" },
    { arabic: "الرَّزَّاق", transliteration: "Ar-Razzaq", meaning: "The Provider" },
    { arabic: "الْفَتَّاح", transliteration: "Al-Fattah", meaning: "The Supreme Solver" },
    { arabic: "اَلْعَلِيْم", transliteration: "Al-Aleem", meaning: "The All Knowing" },
    { arabic: "الْقَابِض", transliteration: "Al-Qaabid", meaning: "The Withholder" },
    { arabic: "الْبَاسِط", transliteration: "Al-Baasit", meaning: "The Extender" },
    { arabic: "الْخَافِض", transliteration: "Al-Khaafid", meaning: "The Reducer" },
    { arabic: "الرَّافِع", transliteration: "Ar-Raafi", meaning: "The Exalter" },
    { arabic: "الْمُعِزّ", transliteration: "Al-Mu'izz", meaning: "The Honourer" },
    { arabic: "المُذِلّ", transliteration: "Al-Muzil", meaning: "The Dishonourer" }
];

function showNamesOfAllah() {
    const namesDisplay = document.getElementById('names-display');
    
    if (namesDisplay.innerHTML !== '') {
        namesDisplay.innerHTML = '';
        return;
    }
    
    let html = '';
    namesOfAllah.forEach(name => {
        html += `
            <div class="name-item">
                <span style="font-size: 1.5rem;">${name.arabic}</span>
                <div>
                    <strong>${name.transliteration}</strong><br>
                    <span style="font-size: 0.9rem;">${name.meaning}</span>
                </div>
            </div>
        `;
    });
    
    namesDisplay.innerHTML = html + `
        <p style="margin-top: 1rem; text-align: center; color: #666;">
            Showing 25 of 99 names. Learn all 99 beautiful names of Allah!
        </p>
    `;
}

// ==================== Islamic Quiz ====================
const quizQuestions = [
    {
        question: "How many pillars of Islam are there?",
        options: ["3", "5", "7", "10"],
        correct: 1
    },
    {
        question: "What is the first pillar of Islam?",
        options: ["Salah (Prayer)", "Shahada (Declaration of Faith)", "Zakat (Charity)", "Hajj (Pilgrimage)"],
        correct: 1
    },
    {
        question: "How many times do Muslims pray each day?",
        options: ["3 times", "5 times", "7 times", "As many as they wish"],
        correct: 1
    },
    {
        question: "What is the month of fasting called?",
        options: ["Muharram", "Rajab", "Ramadan", "Shawwal"],
        correct: 2
    },
    {
        question: "What is Zakat?",
        options: ["Fasting", "Prayer", "Charitable giving", "Pilgrimage"],
        correct: 2
    },
    {
        question: "Where do Muslims perform Hajj?",
        options: ["Medina", "Jerusalem", "Mecca", "Cairo"],
        correct: 2
    },
    {
        question: "What is the holy book of Islam?",
        options: ["Torah", "Bible", "Quran", "Vedas"],
        correct: 2
    },
    {
        question: "Who was the last Prophet in Islam?",
        options: ["Prophet Ibrahim", "Prophet Musa", "Prophet Isa", "Prophet Muhammad (PBUH)"],
        correct: 3
    }
];

let currentQuizIndex = 0;
let quizScore = 0;

function startQuiz() {
    currentQuizIndex = 0;
    quizScore = 0;
    displayQuizQuestion();
}

function displayQuizQuestion() {
    if (currentQuizIndex >= quizQuestions.length) {
        displayQuizResult();
        return;
    }
    
    const question = quizQuestions[currentQuizIndex];
    const quizDisplay = document.getElementById('quiz-display');
    
    let optionsHtml = '';
    question.options.forEach((option, index) => {
        optionsHtml += `
            <div class="quiz-option" onclick="checkAnswer(${index})">
                ${option}
            </div>
        `;
    });
    
    quizDisplay.innerHTML = `
        <div class="quiz-question">
            <h3>Question ${currentQuizIndex + 1} of ${quizQuestions.length}</h3>
            <p style="font-size: 1.2rem; margin: 1.5rem 0;">${question.question}</p>
            <div class="quiz-options">
                ${optionsHtml}
            </div>
        </div>
    `;
}

function checkAnswer(selectedIndex) {
    const question = quizQuestions[currentQuizIndex];
    const options = document.querySelectorAll('.quiz-option');
    
    if (selectedIndex === question.correct) {
        quizScore++;
        options[selectedIndex].classList.add('correct');
    } else {
        options[selectedIndex].classList.add('incorrect');
        options[question.correct].classList.add('correct');
    }
    
    // Disable all options after selection
    options.forEach(option => {
        option.style.pointerEvents = 'none';
    });
    
    setTimeout(() => {
        currentQuizIndex++;
        displayQuizQuestion();
    }, 1500);
}

function displayQuizResult() {
    const quizDisplay = document.getElementById('quiz-display');
    const percentage = (quizScore / quizQuestions.length) * 100;
    const passed = percentage >= 70;
    
    quizDisplay.innerHTML = `
        <div class="quiz-result ${passed ? 'pass' : 'fail'}">
            <h3>${passed ? 'Mashallah! Well Done!' : 'Keep Learning!'}</h3>
            <p>You scored ${quizScore} out of ${quizQuestions.length}</p>
            <p>${percentage.toFixed(0)}% correct</p>
            <button onclick="startQuiz()" style="margin-top: 1rem;">Take Quiz Again</button>
        </div>
    `;
}

// ==================== Utility Functions ====================

// Add keyboard support for counter
document.addEventListener('keydown', function(event) {
    const activeElement = document.activeElement;
    const isInputField = activeElement.tagName === 'INPUT' || activeElement.tagName === 'TEXTAREA';
    
    if (!isInputField && event.key === ' ') {
        event.preventDefault();
        incrementCounter();
    }
});
