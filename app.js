// DOM Elements
const chapterList = document.getElementById('chapterList');
const questionBadge = document.getElementById('questionBadge');
const scoreBadge = document.getElementById('scoreBadge');
const questionText = document.getElementById('questionText');
const optionsContainer = document.getElementById('optionsContainer');
const explanationBox = document.getElementById('explanationBox');
const explanationText = document.getElementById('explanationText');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const progressFill = document.getElementById('progressFill');

let currentChapter = "";
let currentQuestions = [];
let currentIndex = 0;
let userAnswers = {}; // { chapter: [ans1, ans2, ...] }
let inReviewMode = false;

// Init Chapters
Object.keys(quizData).forEach((chapter, index) => {
    const li = document.createElement('li');
    li.textContent = chapter;
    li.onclick = () => loadChapter(chapter, li);
    chapterList.appendChild(li);
});

function loadChapter(chapter, element) {
    document.querySelectorAll('.chapter-list li').forEach(el => el.classList.remove('active'));
    if(element) element.classList.add('active');

    currentChapter = chapter;
    currentQuestions = [...quizData[chapter]];
    currentIndex = 0;
    inReviewMode = false;
    
    if(!userAnswers[chapter]) {
        userAnswers[chapter] = new Array(currentQuestions.length).fill(null);
    }
    
    nextBtn.onclick = handleNextBtn;
    loadQuestion();
}

function loadQuestion() {
    if(currentIndex >= currentQuestions.length) {
        finishChapter();
        return;
    }

    explanationBox.style.display = 'none';
    
    prevBtn.disabled = currentIndex === 0;
    
    const q = currentQuestions[currentIndex];
    const prevAnswer = userAnswers[currentChapter][currentIndex];
    
    if (prevAnswer !== null) {
        nextBtn.disabled = false;
        nextBtn.textContent = currentIndex === currentQuestions.length - 1 ? "결과 보기 🏆" : "다음 문제 ➡️";
    } else {
        nextBtn.disabled = true;
        nextBtn.textContent = "다음 문제 ➡️";
    }

    questionBadge.textContent = inReviewMode ? `오답노트 ${currentIndex + 1} / ${currentQuestions.length}` : `문제 ${currentIndex + 1} / ${currentQuestions.length}`;
    
    // Calculate Score based on current progress
    let score = 0;
    userAnswers[currentChapter].forEach((ans, idx) => {
        if(ans !== null && currentQuestions[idx] && ans === currentQuestions[idx].ans && !inReviewMode) {
            score += 10;
        }
    });
    scoreBadge.textContent = inReviewMode ? "오답 복습 중" : `점수: ${score}점`;
    
    questionText.textContent = q.q;

    // Update Progress
    const progress = (currentIndex / currentQuestions.length) * 100;
    progressFill.style.width = `${progress}%`;

    optionsContainer.innerHTML = '';
    q.options.forEach((optText, index) => {
        const optDiv = document.createElement('div');
        optDiv.className = 'option';
        optDiv.textContent = `${String.fromCharCode(65 + index)}) ${optText}`;
        optDiv.onclick = () => selectOption(index, optDiv);
        optionsContainer.appendChild(optDiv);
    });
    
    // If already answered, show results
    if (prevAnswer !== null) {
        showAnswerState(prevAnswer);
    }
}

function showAnswerState(selectedIndex) {
    const q = currentQuestions[currentIndex];
    const allOptions = optionsContainer.children;
    allOptions[q.ans].classList.add('show-correct');
    
    if (selectedIndex === q.ans) {
        allOptions[selectedIndex].classList.add('selected', 'correct');
    } else {
        allOptions[selectedIndex].classList.add('selected', 'incorrect');
    }
    
    explanationText.textContent = q.exp;
    explanationBox.style.display = 'block';
}

function selectOption(index, element) {
    if(userAnswers[currentChapter][currentIndex] !== null) return;
    
    userAnswers[currentChapter][currentIndex] = index;
    nextBtn.disabled = false;
    
    const q = currentQuestions[currentIndex];
    const isCorrect = index === q.ans;
    
    if (isCorrect) {
        showCelebration("🎉");
    } else {
        showCelebration("❌");
    }
    
    // Update score immediately
    let score = 0;
    userAnswers[currentChapter].forEach((ans, idx) => {
        if(ans !== null && ans === currentQuestions[idx].ans && !inReviewMode) {
            score += 10;
        }
    });
    if (!inReviewMode) scoreBadge.textContent = `점수: ${score}점`;

    showAnswerState(index);

    if(currentIndex === currentQuestions.length - 1) {
        nextBtn.textContent = "결과 보기 🏆";
    }
}

function showCelebration(emoji) {
    const el = document.createElement('div');
    el.className = 'celebration';
    el.textContent = emoji;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 1000);
}

function finishChapter() {
    progressFill.style.width = '100%';
    
    if (inReviewMode) {
        questionBadge.textContent = "오답노트 완료!";
        questionText.innerHTML = `📝 <b>오답노트</b> 학습을 완료했습니다!`;
        optionsContainer.innerHTML = '';
        explanationBox.style.display = 'none';
        prevBtn.disabled = true;
        nextBtn.disabled = true;
        nextBtn.textContent = "수고하셨습니다 👏";
        return;
    }
    
    questionBadge.textContent = "완료!";
    
    let score = 0;
    let incorrectIndices = [];
    userAnswers[currentChapter].forEach((ans, idx) => {
        if(ans === currentQuestions[idx].ans) {
            score += 10;
        } else {
            incorrectIndices.push(idx);
        }
    });
    
    questionText.innerHTML = `🎉 <b>${currentChapter}</b> 학습을 완료했습니다!<br><br>최종 점수: <b>${score} / ${currentQuestions.length * 10}</b> 점`;
    optionsContainer.innerHTML = '';
    explanationBox.style.display = 'none';
    prevBtn.disabled = true;
    
    if (incorrectIndices.length > 0) {
        nextBtn.disabled = false;
        nextBtn.textContent = "오답노트 보기 📝";
        nextBtn.onclick = () => startReview(incorrectIndices);
    } else {
        nextBtn.disabled = true;
        nextBtn.textContent = "모두 맞혔습니다! 💯";
    }
}

function startReview(incorrectIndices) {
    inReviewMode = true;
    let reviewQuestions = [];
    let reviewAnswers = [];
    incorrectIndices.forEach(idx => {
        reviewQuestions.push(quizData[currentChapter][idx]);
        reviewAnswers.push(userAnswers[currentChapter][idx]);
    });
    
    currentQuestions = reviewQuestions;
    userAnswers['REVIEW'] = reviewAnswers;
    currentChapter = 'REVIEW';
    currentIndex = 0;
    
    nextBtn.onclick = handleNextBtn;
    loadQuestion();
}

function handleNextBtn() {
    currentIndex++;
    loadQuestion();
}
nextBtn.onclick = handleNextBtn;

prevBtn.onclick = () => {
    if (currentIndex > 0) {
        currentIndex--;
        loadQuestion();
    }
};

// Load first chapter by default
const firstChapter = Object.keys(quizData)[0];
loadChapter(firstChapter, chapterList.firstChild);