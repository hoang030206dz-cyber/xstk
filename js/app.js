// =============================================================================
// XSTK PRO - VUTM | NỀN TẢNG LUYỆN TẬP XÁC SUẤT THỐNG KÊ Y DƯỢC
// Main Application Controller & State Engine
// =============================================================================

// --- 1. AUDIO SYNTHESIZER (WEB AUDIO API) ---
class SoundManager {
  constructor() {
    this.ctx = null;
    this.muted = localStorage.getItem('xstk_muted') === 'true';
  }

  init() {
    if (!this.ctx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (AudioContext) {
        this.ctx = new AudioContext();
      }
    }
  }

  toggleMute() {
    this.muted = !this.muted;
    localStorage.setItem('xstk_muted', this.muted);
    return this.muted;
  }

  playTone(freq, type = 'sine', duration = 0.15, gain = 0.08) {
    if (this.muted) return;
    try {
      this.init();
      if (!this.ctx) return;
      if (this.ctx.state === 'suspended') {
        this.ctx.resume();
      }
      const osc = this.ctx.createOscillator();
      const gainNode = this.ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime);

      gainNode.gain.setValueAtTime(gain, this.ctx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + duration);

      osc.connect(gainNode);
      gainNode.connect(this.ctx.destination);

      osc.start();
      osc.stop(this.ctx.currentTime + duration);
    } catch (e) {
      console.warn("Audio play error", e);
    }
  }

  click() {
    this.playTone(600, 'triangle', 0.05, 0.04);
  }

  correct() {
    if (this.muted) return;
    try {
      this.init();
      if (!this.ctx) return;
      if (this.ctx.state === 'suspended') this.ctx.resume();
      const now = this.ctx.currentTime;
      // Arpeggio C5 -> E5 -> G5
      [523.25, 659.25, 783.99].forEach((freq, idx) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(0.07, now + idx * 0.08);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.08 + 0.2);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now + idx * 0.08);
        osc.stop(now + idx * 0.08 + 0.2);
      });
    } catch (e) {}
  }

  wrong() {
    if (this.muted) return;
    try {
      this.init();
      if (!this.ctx) return;
      if (this.ctx.state === 'suspended') this.ctx.resume();
      const now = this.ctx.currentTime;
      [311.13, 261.63].forEach((freq, idx) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(0.06, now + idx * 0.12);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.12 + 0.25);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now + idx * 0.12);
        osc.stop(now + idx * 0.12 + 0.25);
      });
    } catch (e) {}
  }

  fanfare() {
    if (this.muted) return;
    try {
      this.init();
      if (!this.ctx) return;
      if (this.ctx.state === 'suspended') this.ctx.resume();
      const now = this.ctx.currentTime;
      [523.25, 659.25, 783.99, 1046.50].forEach((freq, idx) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(0.08, now + idx * 0.1);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.1 + 0.35);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now + idx * 0.1);
        osc.stop(now + idx * 0.1 + 0.35);
      });
    } catch (e) {}
  }
}

const sounds = new SoundManager();

// --- 2. CELEBRATION CONFETTI ENGINE ---
function triggerConfetti() {
  const canvas = document.getElementById('confetti-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const pieces = [];
  const colors = ['#2563eb', '#10b981', '#f59e0b', '#ec4899', '#8b5cf6', '#06b6d4'];

  for (let i = 0; i < 120; i++) {
    pieces.push({
      x: canvas.width * 0.5,
      y: canvas.height * 0.5,
      w: Math.random() * 10 + 6,
      h: Math.random() * 6 + 4,
      color: colors[Math.floor(Math.random() * colors.length)],
      vx: (Math.random() - 0.5) * 22,
      vy: (Math.random() - 0.7) * 20,
      rotation: Math.random() * 360,
      rspeed: (Math.random() - 0.5) * 10,
      gravity: 0.4
    });
  }

  let animationFrame;
  let life = 120;

  function render() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    let alive = 0;

    pieces.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += p.gravity;
      p.vx *= 0.98;
      p.rotation += p.rspeed;

      if (p.y < canvas.height) alive++;

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rotation * Math.PI) / 180);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    });

    life--;
    if (life > 0 && alive > 0) {
      animationFrame = requestAnimationFrame(render);
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      cancelAnimationFrame(animationFrame);
    }
  }

  render();
}

// --- 3. STATE & STORAGE MANAGEMENT ---
const AppState = {
  activeTab: 'practice', // 'practice' | 'exam' | 'mistakes' | 'bookmarks' | 'handbook' | 'calculator'
  currentCategory: 'all',
  levelFilter: 'all',
  statusFilter: 'all',
  searchQuery: '',
  practiceIndex: 0,
  
  // Storage items
  answers: JSON.parse(localStorage.getItem('xstk_answers') || '{}'),
  bookmarks: new Set(JSON.parse(localStorage.getItem('xstk_bookmarks') || '[]')),
  examHistory: JSON.parse(localStorage.getItem('xstk_exam_history') || '[]'),
  
  // Exam session
  exam: {
    active: false,
    questions: [],
    currentIndex: 0,
    answers: {},
    flags: new Set(),
    timeRemaining: 0,
    totalDuration: 0,
    interval: null,
    result: null
  }
};

function saveStorage() {
  localStorage.setItem('xstk_answers', JSON.stringify(AppState.answers));
  localStorage.setItem('xstk_bookmarks', JSON.stringify([...AppState.bookmarks]));
  localStorage.setItem('xstk_exam_history', JSON.stringify(AppState.examHistory));
}

// --- 4. MATH RENDERING HELPER ---
function renderMath() {
  if (typeof renderMathInElement === 'function') {
    try {
      renderMathInElement(document.body, {
        delimiters: [
          { left: '$$', right: '$$', display: true },
          { left: '$', right: '$', display: false },
          { left: '\\[', right: '\\]', display: true },
          { left: '\\(', right: '\\)', display: false }
        ],
        throwOnError: false
      });
    } catch (e) {
      console.warn("KaTeX render notice:", e);
    }
  } else {
    setTimeout(() => {
      if (typeof renderMathInElement === 'function') {
        renderMath();
      }
    }, 250);
  }
}

// --- 5. PRACTICE MODE CONTROLLER ---
function getFilteredPracticeQuestions() {
  let list = QUESTIONS_DATA;

  // Filter Category
  if (AppState.currentCategory !== 'all') {
    const catId = parseInt(AppState.currentCategory);
    list = list.filter(q => q.category === catId);
  }

  // Filter Level
  if (AppState.levelFilter !== 'all') {
    list = list.filter(q => q.level === AppState.levelFilter);
  }

  // Filter Status
  if (AppState.statusFilter !== 'all') {
    list = list.filter(q => {
      const ans = AppState.answers[q.id];
      if (AppState.statusFilter === 'unattempted') return ans === undefined;
      if (AppState.statusFilter === 'correct') return ans === q.correct;
      if (AppState.statusFilter === 'wrong') return ans !== undefined && ans !== q.correct;
      if (AppState.statusFilter === 'bookmarked') return AppState.bookmarks.has(q.id);
      return true;
    });
  }

  // Search Query
  if (AppState.searchQuery.trim()) {
    const query = AppState.searchQuery.toLowerCase().trim();
    list = list.filter(q => 
      q.question.toLowerCase().includes(query) ||
      q.explanation.toLowerCase().includes(query) ||
      (q.source && q.source.toLowerCase().includes(query)) ||
      q.options.some(opt => opt.toLowerCase().includes(query))
    );
  }

  return list;
}

function renderPracticeView() {
  const container = document.getElementById('practice-question-container');
  if (!container) return;

  const questions = getFilteredPracticeQuestions();
  updateCategoryStats();

  if (questions.length === 0) {
    container.innerHTML = `
      <div class="text-center py-16 bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700">
        <div class="text-5xl mb-4">🔍</div>
        <h3 class="text-xl font-bold text-slate-800 dark:text-slate-100">Không tìm thấy câu hỏi phù hợp</h3>
        <p class="text-slate-500 dark:text-slate-400 mt-2">Vui lòng thử chọn dạng bài khác hoặc xóa bộ lọc tìm kiếm.</p>
        <button onclick="resetPracticeFilters()" class="mt-4 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-medium shadow-sm transition">
          Xóa tất cả bộ lọc
        </button>
      </div>
    `;
    document.getElementById('practice-pagination').classList.add('hidden');
    return;
  }

  document.getElementById('practice-pagination').classList.remove('hidden');

  // Ensure index is in bounds
  if (AppState.practiceIndex >= questions.length) {
    AppState.practiceIndex = questions.length - 1;
  }
  if (AppState.practiceIndex < 0) {
    AppState.practiceIndex = 0;
  }

  const q = questions[AppState.practiceIndex];
  const categoryInfo = QUESTION_CATEGORIES.find(c => c.id === q.category) || {};
  const isBookmarked = AppState.bookmarks.has(q.id);
  const selectedAnswer = AppState.answers[q.id];
  const isAnswered = selectedAnswer !== undefined;
  const isCorrect = isAnswered && selectedAnswer === q.correct;

  // Question metadata
  const currentNum = AppState.practiceIndex + 1;
  const totalNum = questions.length;

  document.getElementById('practice-counter').innerText = `Câu ${currentNum} / ${totalNum}`;
  document.getElementById('practice-prev-btn').disabled = AppState.practiceIndex === 0;
  document.getElementById('practice-next-btn').disabled = AppState.practiceIndex === questions.length - 1;

  let optionsHtml = '';
  const optLabels = ['A', 'B', 'C', 'D'];

  q.options.forEach((optText, idx) => {
    let btnClass = 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200';
    let iconHtml = `<span class="w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 mr-3 flex-shrink-0">${optLabels[idx]}</span>`;

    if (isAnswered) {
      if (idx === q.correct) {
        btnClass = 'selected-correct font-semibold';
        iconHtml = `<span class="w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm bg-emerald-500 text-white mr-3 flex-shrink-0">✓</span>`;
      } else if (idx === selectedAnswer) {
        btnClass = 'selected-wrong font-semibold';
        iconHtml = `<span class="w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm bg-rose-500 text-white mr-3 flex-shrink-0">✗</span>`;
      }
    }

    optionsHtml += `
      <button 
        onclick="selectPracticeAnswer(${q.id}, ${idx})"
        ${isAnswered ? 'disabled' : ''}
        class="option-btn w-full p-4 text-left border rounded-xl flex items-start ${btnClass} transition">
        ${iconHtml}
        <div class="flex-1 pt-1 text-base leading-relaxed break-words">${optText}</div>
      </button>
    `;
  });

  let explanationHtml = '';
  if (isAnswered) {
    explanationHtml = `
      <div class="mt-6 p-5 rounded-2xl explanation-box border">
        <div class="flex items-center justify-between mb-3">
          <div class="flex items-center space-x-2">
            <span class="text-xl">${isCorrect ? '🎉' : '💡'}</span>
            <span class="font-bold text-slate-800 dark:text-slate-100 text-base">
              ${isCorrect ? 'Chính xác! Lời giải chi tiết:' : 'Chưa đúng rồi! Hãy xem kỹ lời giải:'}
            </span>
          </div>
          <span class="text-xs px-2.5 py-1 rounded-md font-medium ${isCorrect ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300' : 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'}">
            Đáp án đúng: ${optLabels[q.correct]}
          </span>
        </div>
        <div class="text-slate-700 dark:text-slate-200 text-sm leading-relaxed whitespace-pre-line font-normal">
          ${q.explanation}
        </div>
        <div class="mt-3 pt-3 border-t border-slate-200/70 dark:border-slate-700 flex justify-between items-center text-xs text-slate-500 dark:text-slate-400">
          <span>📚 Nguồn đề: ${q.source || 'Đề thi VUTM'}</span>
          <button onclick="retryQuestion(${q.id})" class="text-blue-600 dark:text-blue-400 font-medium hover:underline flex items-center space-x-1">
            <span>🔄 Làm lại câu này</span>
          </button>
        </div>
      </div>
    `;
  }

  container.innerHTML = `
    <div class="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 p-6 md:p-8 transition">
      <!-- Header tags -->
      <div class="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div class="flex flex-wrap items-center gap-2">
          <span class="px-3 py-1 rounded-full text-xs font-semibold ${categoryInfo.badgeColor || 'bg-slate-100 text-slate-700'}">
            ${categoryInfo.name || 'Dạng bài'}
          </span>
          <span class="px-2.5 py-1 rounded-full text-xs font-medium bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300">
            Mức: ${q.level || 'Thông hiểu'}
          </span>
          <span class="text-xs text-slate-400 dark:text-slate-500 font-mono">ID #${q.id}</span>
        </div>

        <!-- Bookmark button -->
        <button onclick="toggleBookmark(${q.id})" class="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium hover:bg-slate-50 dark:hover:bg-slate-700/50 transition ${isBookmarked ? 'text-amber-500 border-amber-300 dark:border-amber-700' : 'text-slate-500 dark:text-slate-400'}">
          <span>${isBookmarked ? '★' : '☆'}</span>
          <span>${isBookmarked ? 'Đã lưu câu này' : 'Đánh dấu câu khó'}</span>
        </button>
      </div>

      <!-- Question Text -->
      <div class="text-slate-900 dark:text-slate-100 text-lg md:text-xl font-medium leading-relaxed mb-6">
        ${q.question}
      </div>

      <!-- Options Grid -->
      <div class="grid grid-cols-1 gap-3">
        ${optionsHtml}
      </div>

      <!-- Explanation Box -->
      ${explanationHtml}
    </div>
  `;

  renderMath();
}

function selectPracticeAnswer(qId, selectedIdx) {
  sounds.click();
  const q = QUESTIONS_DATA.find(item => item.id === qId);
  if (!q) return;

  AppState.answers[qId] = selectedIdx;
  saveStorage();

  if (selectedIdx === q.correct) {
    sounds.correct();
  } else {
    sounds.wrong();
  }

  renderPracticeView();
}

function retryQuestion(qId) {
  delete AppState.answers[qId];
  saveStorage();
  sounds.click();
  renderPracticeView();
}

function toggleBookmark(qId) {
  sounds.click();
  if (AppState.bookmarks.has(qId)) {
    AppState.bookmarks.delete(qId);
  } else {
    AppState.bookmarks.add(qId);
  }
  saveStorage();
  renderPracticeView();
  updateHeaderStats();
}

function nextPracticeQuestion() {
  const questions = getFilteredPracticeQuestions();
  if (AppState.practiceIndex < questions.length - 1) {
    AppState.practiceIndex++;
    sounds.click();
    renderPracticeView();
    window.scrollTo({ top: 180, behavior: 'smooth' });
  }
}

function prevPracticeQuestion() {
  if (AppState.practiceIndex > 0) {
    AppState.practiceIndex--;
    sounds.click();
    renderPracticeView();
    window.scrollTo({ top: 180, behavior: 'smooth' });
  }
}

function resetPracticeFilters() {
  AppState.currentCategory = 'all';
  AppState.levelFilter = 'all';
  AppState.statusFilter = 'all';
  AppState.searchQuery = '';
  AppState.practiceIndex = 0;

  document.getElementById('cat-filter-select').value = 'all';
  document.getElementById('level-filter-select').value = 'all';
  document.getElementById('status-filter-select').value = 'all';
  document.getElementById('search-input').value = '';

  renderCategoryPills();
  renderPracticeView();
}

// --- 6. CATEGORY STATS & PROGRESS ---
function updateCategoryStats() {
  const total = QUESTIONS_DATA.length;
  const answeredCount = Object.keys(AppState.answers).length;
  let correctCount = 0;

  Object.entries(AppState.answers).forEach(([qId, ans]) => {
    const q = QUESTIONS_DATA.find(item => item.id === parseInt(qId));
    if (q && q.correct === ans) correctCount++;
  });

  const accuracy = answeredCount > 0 ? Math.round((correctCount / answeredCount) * 100) : 0;
  const progressPercent = Math.round((answeredCount / total) * 100);

  // Update top banner
  const progressBar = document.getElementById('global-progress-bar');
  const progressText = document.getElementById('global-progress-text');
  const accuracyText = document.getElementById('global-accuracy-text');

  if (progressBar) progressBar.style.width = `${progressPercent}%`;
  if (progressText) progressText.innerText = `${answeredCount}/${total} (${progressPercent}%)`;
  if (accuracyText) accuracyText.innerText = `${accuracy}%`;

  updateHeaderStats();
}

function updateHeaderStats() {
  const bookmarkCountEl = document.getElementById('header-bookmark-count');
  if (bookmarkCountEl) bookmarkCountEl.innerText = AppState.bookmarks.size;

  const mistakes = getMistakeQuestions();
  const mistakeCountEl = document.getElementById('header-mistake-count');
  if (mistakeCountEl) mistakeCountEl.innerText = mistakes.length;
}

function renderCategoryPills() {
  const container = document.getElementById('category-pills-container');
  if (!container) return;

  let html = `
    <button 
      onclick="setCategory('all')" 
      class="px-4 py-2 rounded-xl text-sm font-medium transition flex items-center space-x-2 ${AppState.currentCategory === 'all' ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20' : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-100'}">
      <span>📚</span>
      <span>Tất cả dạng (${QUESTIONS_DATA.length})</span>
    </button>
  `;

  QUESTION_CATEGORIES.forEach(cat => {
    const count = QUESTIONS_DATA.filter(q => q.category === cat.id).length;
    const answered = QUESTIONS_DATA.filter(q => q.category === cat.id && AppState.answers[q.id] !== undefined).length;
    const isSelected = AppState.currentCategory == cat.id;

    html += `
      <button 
        onclick="setCategory(${cat.id})" 
        class="px-4 py-2 rounded-xl text-sm font-medium transition flex items-center space-x-2 ${isSelected ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20' : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-100'}">
        <span>${cat.icon}</span>
        <span>Dạng ${cat.id} (${answered}/${count})</span>
      </button>
    `;
  });

  container.innerHTML = html;
}

function setCategory(catId) {
  sounds.click();
  AppState.currentCategory = catId;
  AppState.practiceIndex = 0;
  renderCategoryPills();
  const sel = document.getElementById('cat-filter-select');
  if (sel) sel.value = catId;
  renderPracticeView();
}

// --- 7. EXAM MODE (THI THỬ CHUẨN VUTM) ---
function startExam(questionCount = 30, durationMinutes = 30) {
  sounds.click();
  const questions = getRandomExamQuestions(questionCount);

  AppState.exam = {
    active: true,
    questions: questions,
    currentIndex: 0,
    answers: {},
    flags: new Set(),
    timeRemaining: durationMinutes * 60,
    totalDuration: durationMinutes * 60,
    interval: null,
    result: null
  };

  // Start timer
  if (AppState.exam.interval) clearInterval(AppState.exam.interval);
  AppState.exam.interval = setInterval(() => {
    AppState.exam.timeRemaining--;
    updateExamTimer();

    if (AppState.exam.timeRemaining <= 0) {
      clearInterval(AppState.exam.interval);
      submitExam(true); // Auto submit on timeout
    }
  }, 1000);

  document.getElementById('exam-start-view').classList.add('hidden');
  document.getElementById('exam-result-view').classList.add('hidden');
  document.getElementById('exam-taking-view').classList.remove('hidden');

  renderExamQuestion();
  renderExamMatrix();
  updateExamTimer();
}

function updateExamTimer() {
  const el = document.getElementById('exam-timer-display');
  if (!el) return;

  const mins = Math.floor(AppState.exam.timeRemaining / 60);
  const secs = AppState.exam.timeRemaining % 60;
  el.innerText = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;

  if (AppState.exam.timeRemaining < 300) { // Under 5 mins
    el.classList.add('timer-warn');
  } else {
    el.classList.remove('timer-warn');
  }
}

function renderExamQuestion() {
  const container = document.getElementById('exam-question-body');
  if (!container || !AppState.exam.active) return;

  const q = AppState.exam.questions[AppState.exam.currentIndex];
  const currentNum = AppState.exam.currentIndex + 1;
  const total = AppState.exam.questions.length;
  const selected = AppState.exam.answers[q.id];
  const isFlagged = AppState.exam.flags.has(AppState.exam.currentIndex);

  document.getElementById('exam-q-counter').innerText = `Câu ${currentNum} / ${total}`;
  document.getElementById('exam-prev-btn').disabled = AppState.exam.currentIndex === 0;
  document.getElementById('exam-next-btn').disabled = AppState.exam.currentIndex === total - 1;

  const flagBtn = document.getElementById('exam-flag-btn');
  if (flagBtn) {
    flagBtn.innerHTML = isFlagged ? '★ Đã đặt cờ' : '☆ Đặt cờ xem lại';
    flagBtn.className = isFlagged 
      ? 'px-3 py-1.5 rounded-lg border border-amber-400 bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-300 text-xs font-semibold'
      : 'px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 text-xs font-medium hover:bg-slate-50';
  }

  const optLabels = ['A', 'B', 'C', 'D'];
  let optsHtml = '';

  q.options.forEach((optText, idx) => {
    const isSelected = selected === idx;
    const btnClass = isSelected
      ? 'border-blue-600 bg-blue-50 dark:bg-blue-900/30 text-blue-900 dark:text-blue-200 ring-2 ring-blue-500/20'
      : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-blue-400';

    const badgeClass = isSelected
      ? 'bg-blue-600 text-white'
      : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300';

    optsHtml += `
      <button 
        onclick="selectExamAnswer(${q.id}, ${idx})"
        class="option-btn w-full p-4 text-left border rounded-xl flex items-start ${btnClass} transition">
        <span class="w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm ${badgeClass} mr-3 flex-shrink-0">${optLabels[idx]}</span>
        <div class="flex-1 pt-1 text-base leading-relaxed break-words">${optText}</div>
      </button>
    `;
  });

  container.innerHTML = `
    <div class="text-slate-900 dark:text-slate-100 text-lg md:text-xl font-medium leading-relaxed mb-6">
      ${q.question}
    </div>
    <div class="grid grid-cols-1 gap-3">
      ${optsHtml}
    </div>
  `;

  renderExamMatrix();
  renderMath();
}

function selectExamAnswer(qId, optIdx) {
  sounds.click();
  AppState.exam.answers[qId] = optIdx;
  renderExamQuestion();
  renderExamMatrix();
}

function toggleExamFlag() {
  sounds.click();
  const idx = AppState.exam.currentIndex;
  if (AppState.exam.flags.has(idx)) {
    AppState.exam.flags.delete(idx);
  } else {
    AppState.exam.flags.add(idx);
  }
  renderExamQuestion();
  renderExamMatrix();
}

function examGoTo(idx) {
  if (idx >= 0 && idx < AppState.exam.questions.length) {
    sounds.click();
    AppState.exam.currentIndex = idx;
    renderExamQuestion();
  }
}

function examNext() {
  if (AppState.exam.currentIndex < AppState.exam.questions.length - 1) {
    AppState.exam.currentIndex++;
    sounds.click();
    renderExamQuestion();
  }
}

function examPrev() {
  if (AppState.exam.currentIndex > 0) {
    AppState.exam.currentIndex--;
    sounds.click();
    renderExamQuestion();
  }
}

function renderExamMatrix() {
  const container = document.getElementById('exam-matrix-grid');
  if (!container || !AppState.exam.active) return;

  let html = '';
  AppState.exam.questions.forEach((q, idx) => {
    const isCurrent = idx === AppState.exam.currentIndex;
    const isAnswered = AppState.exam.answers[q.id] !== undefined;
    const isFlagged = AppState.exam.flags.has(idx);

    let classes = 'q-matrix-btn border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200';
    if (isAnswered) classes += ' answered';
    if (isFlagged) classes += ' flagged';
    if (isCurrent) classes += ' current';

    html += `
      <button onclick="examGoTo(${idx})" class="${classes}">
        ${idx + 1}
      </button>
    `;
  });

  container.innerHTML = html;
}

function confirmSubmitExam() {
  const answeredCount = Object.keys(AppState.exam.answers).length;
  const total = AppState.exam.questions.length;
  const unAnswered = total - answeredCount;

  let msg = `Bạn đã hoàn thành ${answeredCount}/${total} câu hỏi.`;
  if (unAnswered > 0) {
    msg += ` Còn ${unAnswered} câu chưa trả lời. Bạn có chắc chắn muốn nộp bài?`;
  } else {
    msg += ` Bạn có muốn nộp bài để chấm điểm ngay?`;
  }

  if (confirm(msg)) {
    submitExam();
  }
}

function submitExam(isAuto = false) {
  if (AppState.exam.interval) clearInterval(AppState.exam.interval);
  AppState.exam.active = false;

  const total = AppState.exam.questions.length;
  let correctCount = 0;
  const categoryBreakdown = {};

  QUESTION_CATEGORIES.forEach(c => {
    categoryBreakdown[c.id] = { name: c.name, total: 0, correct: 0 };
  });

  AppState.exam.questions.forEach(q => {
    categoryBreakdown[q.category].total++;
    const userAns = AppState.exam.answers[q.id];
    if (userAns === q.correct) {
      correctCount++;
      categoryBreakdown[q.category].correct++;
      // Also update overall practice memory
      AppState.answers[q.id] = userAns;
    } else if (userAns !== undefined) {
      AppState.answers[q.id] = userAns;
    }
  });

  saveStorage();

  const score10 = ((correctCount / total) * 10).toFixed(1);
  const timeUsed = AppState.exam.totalDuration - AppState.exam.timeRemaining;
  const minutesUsed = Math.floor(timeUsed / 60);
  const secondsUsed = timeUsed % 60;

  // Grade evaluation
  let rating = '';
  let ratingColor = '';
  if (score10 >= 8.5) {
    rating = 'Xuất sắc! Nắm rất vững kiến thức.';
    ratingColor = 'text-emerald-600';
    sounds.fanfare();
    triggerConfetti();
  } else if (score10 >= 7.0) {
    rating = 'Khá giỏi! Cần ôn kỹ một số dạng bài còn sai.';
    ratingColor = 'text-blue-600';
    sounds.correct();
  } else if (score10 >= 5.0) {
    rating = 'Đạt yêu cầu! Hãy luyện tập thêm ở các dạng bài yếu.';
    ratingColor = 'text-amber-600';
    sounds.correct();
  } else {
    rating = 'Chưa đạt! Cần ôn tập kỹ công thức và làm lại các dạng bài.';
    ratingColor = 'text-rose-600';
    sounds.wrong();
  }

  // Save to exam history
  AppState.examHistory.unshift({
    date: new Date().toLocaleString('vi-VN'),
    total,
    correctCount,
    score10,
    timeUsed
  });
  saveStorage();

  // Render Result Screen
  document.getElementById('exam-taking-view').classList.add('hidden');
  const resultView = document.getElementById('exam-result-view');
  resultView.classList.remove('hidden');

  let breakdownHtml = '';
  Object.values(categoryBreakdown).forEach(item => {
    if (item.total > 0) {
      const pct = Math.round((item.correct / item.total) * 100);
      breakdownHtml += `
        <div class="p-3.5 bg-slate-50 dark:bg-slate-700/50 rounded-xl flex items-center justify-between">
          <div class="text-sm font-medium text-slate-700 dark:text-slate-200">${item.name}</div>
          <div class="text-right">
            <span class="font-bold text-sm ${pct >= 70 ? 'text-emerald-600' : 'text-amber-600'}">${item.correct}/${item.total}</span>
            <span class="text-xs text-slate-400 ml-1">(${pct}%)</span>
          </div>
        </div>
      `;
    }
  });

  // Render Review list
  let reviewHtml = '';
  const optLabels = ['A', 'B', 'C', 'D'];

  AppState.exam.questions.forEach((q, idx) => {
    const userAns = AppState.exam.answers[q.id];
    const isCorrect = userAns === q.correct;
    const isSkipped = userAns === undefined;

    reviewHtml += `
      <div class="p-6 rounded-2xl border ${isCorrect ? 'border-emerald-200 bg-emerald-50/20 dark:border-emerald-900/40' : 'border-rose-200 bg-rose-50/20 dark:border-rose-900/40'} bg-white dark:bg-slate-800 transition">
        <div class="flex items-center justify-between mb-3">
          <div class="flex items-center space-x-2">
            <span class="w-7 h-7 rounded-lg flex items-center justify-center font-bold text-xs ${isCorrect ? 'bg-emerald-600 text-white' : 'bg-rose-600 text-white'}">
              ${idx + 1}
            </span>
            <span class="font-bold text-sm ${isCorrect ? 'text-emerald-700 dark:text-emerald-400' : 'text-rose-700 dark:text-rose-400'}">
              ${isCorrect ? 'ĐÚNG' : (isSkipped ? 'CHƯA TRẢ LỜI' : 'SAI')}
            </span>
          </div>
          <span class="text-xs text-slate-400">ID #${q.id}</span>
        </div>

        <div class="text-slate-800 dark:text-slate-200 font-medium mb-3">${q.question}</div>

        <div class="text-xs space-y-1 mb-4">
          <div class="text-slate-600 dark:text-slate-400">
            Bạn chọn: <strong class="${isCorrect ? 'text-emerald-600 font-bold' : 'text-rose-600 font-bold'}">
              ${isSkipped ? 'Chưa chọn' : `${optLabels[userAns]}. ${q.options[userAns]}`}
            </strong>
          </div>
          ${!isCorrect ? `
            <div class="text-emerald-600 dark:text-emerald-400 font-medium">
              Đáp án đúng: <strong>${optLabels[q.correct]}. ${q.options[q.correct]}</strong>
            </div>
          ` : ''}
        </div>

        <div class="p-4 bg-slate-50 dark:bg-slate-700/40 rounded-xl text-xs text-slate-700 dark:text-slate-300 leading-relaxed border border-slate-200/60 dark:border-slate-700">
          <strong class="text-blue-600 dark:text-blue-400 block mb-1">📖 Lời giải chi tiết:</strong>
          <div class="whitespace-pre-line">${q.explanation}</div>
        </div>
      </div>
    `;
  });

  resultView.innerHTML = `
    <div class="max-w-4xl mx-auto space-y-6">
      <!-- Score summary card -->
      <div class="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 p-8 text-center">
        <span class="text-5xl block mb-2">${score10 >= 8 ? '🏆' : (score10 >= 5 ? '🎯' : '💪')}</span>
        <h2 class="text-2xl font-bold text-slate-800 dark:text-slate-100">Kết Quả Bài Thi Thử</h2>
        <p class="${ratingColor} font-semibold mt-1 text-base">${rating}</p>

        <div class="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6">
          <div class="p-4 bg-blue-50 dark:bg-blue-950/40 rounded-2xl border border-blue-100 dark:border-blue-900">
            <span class="text-xs text-blue-600 dark:text-blue-300 font-medium block">Điểm thang 10</span>
            <span class="text-3xl font-extrabold text-blue-700 dark:text-blue-200">${score10}</span>
          </div>
          <div class="p-4 bg-emerald-50 dark:bg-emerald-950/40 rounded-2xl border border-emerald-100 dark:border-emerald-900">
            <span class="text-xs text-emerald-600 dark:text-emerald-300 font-medium block">Số câu đúng</span>
            <span class="text-3xl font-extrabold text-emerald-700 dark:text-emerald-200">${correctCount}/${total}</span>
          </div>
          <div class="p-4 bg-purple-50 dark:bg-purple-950/40 rounded-2xl border border-purple-100 dark:border-purple-900">
            <span class="text-xs text-purple-600 dark:text-purple-300 font-medium block">Độ chính xác</span>
            <span class="text-3xl font-extrabold text-purple-700 dark:text-purple-200">${Math.round((correctCount/total)*100)}%</span>
          </div>
          <div class="p-4 bg-amber-50 dark:bg-amber-950/40 rounded-2xl border border-amber-100 dark:border-amber-900">
            <span class="text-xs text-amber-600 dark:text-amber-300 font-medium block">Thời gian làm</span>
            <span class="text-3xl font-extrabold text-amber-700 dark:text-amber-200">${minutesUsed}m ${secondsUsed}s</span>
          </div>
        </div>

        <div class="mt-8 flex flex-wrap justify-center gap-3">
          <button onclick="startExam(30, 30)" class="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-medium shadow-sm transition">
            🔄 Làm đề thi mới
          </button>
          <button onclick="switchTab('practice')" class="px-6 py-2.5 bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 text-slate-700 dark:text-slate-200 rounded-xl font-medium transition">
            📚 Về phòng luyện tập
          </button>
        </div>
      </div>

      <!-- Breakdown card -->
      <div class="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 p-6">
        <h3 class="text-lg font-bold text-slate-800 dark:text-slate-100 mb-4">Phân Tích Chi Tiết Theo Dạng Bài</h3>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
          ${breakdownHtml}
        </div>
      </div>

      <!-- Detailed Question Review -->
      <div class="space-y-4">
        <h3 class="text-lg font-bold text-slate-800 dark:text-slate-100">Xem Lại Từng Câu & Lời Giải Chi Tiết</h3>
        ${reviewHtml}
      </div>
    </div>
  `;

  renderMath();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// --- 8. MISTAKES & BOOKMARKS VIEWS ---
function getMistakeQuestions() {
  return QUESTIONS_DATA.filter(q => {
    const userAns = AppState.answers[q.id];
    return userAns !== undefined && userAns !== q.correct;
  });
}

function renderMistakesView() {
  const container = document.getElementById('mistakes-container');
  if (!container) return;

  const mistakes = getMistakeQuestions();

  if (mistakes.length === 0) {
    container.innerHTML = `
      <div class="text-center py-16 bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700">
        <div class="text-5xl mb-4">🎉</div>
        <h3 class="text-xl font-bold text-slate-800 dark:text-slate-100">Tuyệt vời! Bạn không có câu sai nào</h3>
        <p class="text-slate-500 dark:text-slate-400 mt-2">Mọi câu hỏi bạn đã làm đều đạt kết quả chính xác.</p>
        <button onclick="switchTab('practice')" class="mt-4 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-medium shadow-sm transition">
          Luyện tập thêm câu mới
        </button>
      </div>
    `;
    return;
  }

  const optLabels = ['A', 'B', 'C', 'D'];
  let html = `
    <div class="flex items-center justify-between mb-4">
      <h3 class="text-lg font-bold text-slate-800 dark:text-slate-100">
        Sổ Tay Câu Sai (${mistakes.length} câu cần ôn lại)
      </h3>
      <button onclick="clearAllMistakes()" class="text-xs text-rose-600 hover:underline">
        Xóa danh sách câu sai
      </button>
    </div>
    <div class="space-y-4">
  `;

  mistakes.forEach((q, idx) => {
    const userAns = AppState.answers[q.id];
    html += `
      <div class="p-6 rounded-2xl border border-rose-200 dark:border-rose-900/50 bg-white dark:bg-slate-800 shadow-sm transition">
        <div class="flex items-center justify-between mb-2">
          <span class="text-xs font-bold text-rose-600 bg-rose-50 dark:bg-rose-950/50 px-2.5 py-1 rounded-md">
            Câu sai #${idx + 1} (ID #${q.id})
          </span>
          <button onclick="retryQuestionInMistakes(${q.id})" class="text-xs text-blue-600 dark:text-blue-400 font-medium hover:underline">
            🔄 Làm lại câu này
          </button>
        </div>
        <div class="text-slate-800 dark:text-slate-100 font-medium text-base mb-3">${q.question}</div>
        
        <div class="text-xs space-y-1 mb-4">
          <div class="text-rose-600 font-medium">Bạn đã chọn sai: ${optLabels[userAns]}. ${q.options[userAns]}</div>
          <div class="text-emerald-600 font-medium">Đáp án đúng: ${optLabels[q.correct]}. ${q.options[q.correct]}</div>
        </div>

        <div class="p-4 bg-slate-50 dark:bg-slate-700/40 rounded-xl text-xs text-slate-700 dark:text-slate-300 leading-relaxed border border-slate-200/60 dark:border-slate-700">
          <strong class="text-blue-600 dark:text-blue-400 block mb-1">📖 Lời giải chi tiết:</strong>
          <div class="whitespace-pre-line">${q.explanation}</div>
        </div>
      </div>
    `;
  });

  html += '</div>';
  container.innerHTML = html;
  renderMath();
}

function clearAllMistakes() {
  if (confirm("Bạn có chắc chắn muốn xóa toàn bộ lịch sử các câu làm sai không?")) {
    const mistakes = getMistakeQuestions();
    mistakes.forEach(q => delete AppState.answers[q.id]);
    saveStorage();
    renderMistakesView();
    updateHeaderStats();
    updateCategoryStats();
  }
}

function retryQuestionInMistakes(qId) {
  delete AppState.answers[qId];
  saveStorage();
  AppState.currentCategory = 'all';
  AppState.searchQuery = '';
  const filtered = getFilteredPracticeQuestions();
  const targetIdx = filtered.findIndex(item => item.id === qId);
  if (targetIdx !== -1) {
    AppState.practiceIndex = targetIdx;
  }
  switchTab('practice');
}

function renderBookmarksView() {
  const container = document.getElementById('bookmarks-container');
  if (!container) return;

  const bookmarkedQuestions = QUESTIONS_DATA.filter(q => AppState.bookmarks.has(q.id));

  if (bookmarkedQuestions.length === 0) {
    container.innerHTML = `
      <div class="text-center py-16 bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700">
        <div class="text-5xl mb-4">⭐</div>
        <h3 class="text-xl font-bold text-slate-800 dark:text-slate-100">Chưa có câu hỏi nào được lưu</h3>
        <p class="text-slate-500 dark:text-slate-400 mt-2">Trong lúc luyện tập, hãy bấm nút "Đánh dấu câu khó" để lưu lại ôn luyện sau.</p>
        <button onclick="switchTab('practice')" class="mt-4 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-medium shadow-sm transition">
          Đến phòng luyện tập
        </button>
      </div>
    `;
    return;
  }

  let html = `
    <div class="flex items-center justify-between mb-4">
      <h3 class="text-lg font-bold text-slate-800 dark:text-slate-100">
        Câu Đã Đánh Dấu (${bookmarkedQuestions.length} câu)
      </h3>
    </div>
    <div class="space-y-4">
  `;

  bookmarkedQuestions.forEach(q => {
    html += `
      <div class="p-6 rounded-2xl border border-amber-200 dark:border-amber-900/50 bg-white dark:bg-slate-800 shadow-sm transition">
        <div class="flex items-center justify-between mb-2">
          <span class="text-xs font-semibold text-amber-600 bg-amber-50 dark:bg-amber-950/40 px-2.5 py-1 rounded-md">
            Dạng ${q.category} - ID #${q.id}
          </span>
          <button onclick="toggleBookmark(${q.id}); renderBookmarksView();" class="text-xs text-rose-500 hover:underline">
            ✕ Bỏ đánh dấu
          </button>
        </div>
        <div class="text-slate-800 dark:text-slate-100 font-medium text-base mb-3">${q.question}</div>
        <div class="p-4 bg-slate-50 dark:bg-slate-700/40 rounded-xl text-xs text-slate-700 dark:text-slate-300 leading-relaxed border border-slate-200/60 dark:border-slate-700">
          <strong class="text-blue-600 dark:text-blue-400 block mb-1">📖 Lời giải chi tiết:</strong>
          <div class="whitespace-pre-line">${q.explanation}</div>
        </div>
      </div>
    `;
  });

  html += '</div>';
  container.innerHTML = html;
  renderMath();
}

// --- 9. STATISTICAL CALCULATOR ENGINE ---
function calculateSampleStats() {
  const input = document.getElementById('stat-input-numbers').value;
  const numbers = input
    .replace(/,/g, ' ')
    .split(/\s+/)
    .map(x => parseFloat(x))
    .filter(x => !isNaN(x));

  const resultContainer = document.getElementById('stat-calc-results');

  if (numbers.length === 0) {
    resultContainer.innerHTML = `<p class="text-sm text-slate-400">Vui lòng nhập các giá trị số cách nhau bởi dấu cách hoặc dấu phẩy.</p>`;
    return;
  }

  const n = numbers.length;
  const sum = numbers.reduce((a, b) => a + b, 0);
  const mean = sum / n;

  // Sorted for quartiles
  const sorted = [...numbers].sort((a, b) => a - b);
  const min = sorted[0];
  const max = sorted[n - 1];

  // Variance & Std
  const ss = numbers.reduce((acc, val) => acc + Math.pow(val - mean, 2), 0);
  const varianceSample = ss / n;
  const varianceAdjusted = n > 1 ? ss / (n - 1) : 0;
  const stdSample = Math.sqrt(varianceSample);
  const stdAdjusted = Math.sqrt(varianceAdjusted);

  // Median
  let median = 0;
  if (n % 2 === 1) {
    median = sorted[Math.floor(n / 2)];
  } else {
    median = (sorted[n / 2 - 1] + sorted[n / 2]) / 2;
  }

  // Quartiles (Type 7 / Excel method)
  function getPercentile(data, p) {
    const pos = (data.length - 1) * p;
    const base = Math.floor(pos);
    const rest = pos - base;
    if (data[base + 1] !== undefined) {
      return data[base] + rest * (data[base + 1] - data[base]);
    } else {
      return data[base];
    }
  }

  const q1 = getPercentile(sorted, 0.25);
  const q3 = getPercentile(sorted, 0.75);
  const iqr = q3 - q1;

  // Mode
  const counts = {};
  numbers.forEach(num => counts[num] = (counts[num] || 0) + 1);
  let maxFreq = 0;
  for (let num in counts) {
    if (counts[num] > maxFreq) maxFreq = counts[num];
  }
  let modes = [];
  if (maxFreq > 1) {
    for (let num in counts) {
      if (counts[num] === maxFreq) modes.push(num);
    }
  }

  resultContainer.innerHTML = `
    <div class="grid grid-cols-2 sm:grid-cols-3 gap-3 text-sm">
      <div class="p-3 bg-slate-50 dark:bg-slate-700/50 rounded-xl">
        <span class="text-xs text-slate-400 block">Cỡ mẫu ($n$)</span>
        <strong class="text-base text-slate-800 dark:text-slate-100">${n}</strong>
      </div>
      <div class="p-3 bg-slate-50 dark:bg-slate-700/50 rounded-xl">
        <span class="text-xs text-slate-400 block">Trung bình mẫu ($\\bar{x}$)</span>
        <strong class="text-base text-blue-600 dark:text-blue-400">${mean.toFixed(4)}</strong>
      </div>
      <div class="p-3 bg-slate-50 dark:bg-slate-700/50 rounded-xl">
        <span class="text-xs text-slate-400 block">Phương sai mẫu ($s^2$)</span>
        <strong class="text-base text-slate-800 dark:text-slate-100">${varianceSample.toFixed(4)}</strong>
      </div>
      <div class="p-3 bg-slate-50 dark:bg-slate-700/50 rounded-xl">
        <span class="text-xs text-slate-400 block">Độ lệch chuẩn ($s$)</span>
        <strong class="text-base text-slate-800 dark:text-slate-100">${stdSample.toFixed(4)}</strong>
      </div>
      <div class="p-3 bg-slate-50 dark:bg-slate-700/50 rounded-xl">
        <span class="text-xs text-slate-400 block">Độ lệch chuẩn điều chỉnh ($\\hat{s}$)</span>
        <strong class="text-base text-emerald-600 dark:text-emerald-400">${stdAdjusted.toFixed(4)}</strong>
      </div>
      <div class="p-3 bg-slate-50 dark:bg-slate-700/50 rounded-xl">
        <span class="text-xs text-slate-400 block">Trung vị (Median)</span>
        <strong class="text-base text-slate-800 dark:text-slate-100">${median.toFixed(2)}</strong>
      </div>
      <div class="p-3 bg-slate-50 dark:bg-slate-700/50 rounded-xl">
        <span class="text-xs text-slate-400 block">Mốt (Mode)</span>
        <strong class="text-base text-slate-800 dark:text-slate-100">${modes.length > 0 ? modes.join(', ') : 'Không có'}</strong>
      </div>
      <div class="p-3 bg-slate-50 dark:bg-slate-700/50 rounded-xl">
        <span class="text-xs text-slate-400 block">Tứ phân vị ($Q_1; Q_3$)</span>
        <strong class="text-base text-slate-800 dark:text-slate-100">${q1.toFixed(2)} ; ${q3.toFixed(2)}</strong>
      </div>
      <div class="p-3 bg-slate-50 dark:bg-slate-700/50 rounded-xl">
        <span class="text-xs text-slate-400 block">Khoảng phân vị ($IQR$)</span>
        <strong class="text-base text-slate-800 dark:text-slate-100">${iqr.toFixed(2)}</strong>
      </div>
    </div>
  `;

  renderMath();
}

// Normal Distribution Helper
function erf(x) {
  // Constants for Abramowitz and Stegun approximation
  const a1 =  0.254829592;
  const a2 = -0.284496736;
  const a3 =  1.421413741;
  const a4 = -1.453152027;
  const a5 =  1.061405429;
  const p  =  0.3275911;

  const sign = x < 0 ? -1 : 1;
  x = Math.abs(x);

  const t = 1.0 / (1.0 + p * x);
  const y = 1.0 - (((((a5 * t + a4) * t) + a3) * t + a2) * t + a1) * t * Math.exp(-x * x);

  return sign * y;
}

function stdNormalCDF(z) {
  return 0.5 * (1.0 + erf(z / Math.SQRT2));
}

function calculateNormalProb() {
  const mu = parseFloat(document.getElementById('norm-mu').value) || 0;
  const sigma = parseFloat(document.getElementById('norm-sigma').value) || 1;
  const xVal = parseFloat(document.getElementById('norm-x').value);

  const resEl = document.getElementById('norm-calc-result');
  if (isNaN(xVal) || sigma <= 0) {
    resEl.innerHTML = `<span class="text-rose-500 text-xs">Vui lòng nhập giá trị hợp lệ ($\\sigma > 0$)</span>`;
    return;
  }

  const z = (xVal - mu) / sigma;
  const probLess = stdNormalCDF(z);
  const probGreater = 1 - probLess;

  resEl.innerHTML = `
    <div class="p-3 bg-slate-50 dark:bg-slate-700/50 rounded-xl text-sm space-y-1">
      <div>Điểm chuẩn hóa: $Z = \\frac{${xVal} - ${mu}}{${sigma}} = ${z.toFixed(4)}$</div>
      <div>Hàm phân phối: $\\pi(Z) = P(X \\le ${xVal}) = \\mathbf{${probLess.toFixed(4)}}$ (${(probLess * 100).toFixed(2)}%)</div>
      <div>Xác suất vượt quá: $P(X > ${xVal}) = 1 - \\pi(Z) = \\mathbf{${probGreater.toFixed(4)}}$ (${(probGreater * 100).toFixed(2)}%)</div>
    </div>
  `;

  renderMath();
}

function calculateChiSquare2x2() {
  const m11 = parseFloat(document.getElementById('chi-m11').value) || 0;
  const m12 = parseFloat(document.getElementById('chi-m12').value) || 0;
  const m21 = parseFloat(document.getElementById('chi-m21').value) || 0;
  const m22 = parseFloat(document.getElementById('chi-m22').value) || 0;

  const resEl = document.getElementById('chi-calc-result');

  const r1 = m11 + m12;
  const r2 = m21 + m22;
  const c1 = m11 + m21;
  const c2 = m12 + m22;
  const n = r1 + r2;

  if (r1 <= 0 || r2 <= 0 || c1 <= 0 || c2 <= 0) {
    resEl.innerHTML = `<span class="text-rose-500 text-xs">Vui lòng nhập số liệu hợp lệ cho bảng $2\\times 2$.</span>`;
    return;
  }

  const numerator = Math.pow(m11 * m22 - m12 * m21, 2) * n;
  const denominator = r1 * r2 * c1 * c2;
  const Q = numerator / denominator;
  const critical = 3.841; // Chi-square df=1, alpha=0.05
  const isReject = Q > critical;

  resEl.innerHTML = `
    <div class="p-3.5 bg-slate-50 dark:bg-slate-700/50 rounded-xl text-sm space-y-2 border border-slate-200 dark:border-slate-700">
      <div>Tổng quan sát: $n = ${n}$ | Bậc tự do $df = (2-1)(2-1) = 1$</div>
      <div class="text-base font-bold text-blue-600 dark:text-blue-400">
        Giá trị kiểm định: $Q = \\mathbf{${Q.toFixed(4)}}$
      </div>
      <div>Giá trị tới hạn tra bảng ($\\alpha = 0.05$): $\\chi^2_{1; 0.05} = \\mathbf{3.841}$</div>
      <div class="p-2 rounded-lg ${isReject ? 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300' : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'} font-semibold text-xs">
        ${isReject ? `Vì $Q = ${Q.toFixed(4)} > 3.841$ ➔ BÁC BỎ $H_0$, chấp nhận $H_1$ (Có sự khác biệt / Hai đặc tính KHÔNG độc lập).` : `Vì $Q = ${Q.toFixed(4)} \\le 3.841$ ➔ CHẤP NHẬN $H_0$ (Chưa đủ bằng chứng bác bỏ, hai đặc tính ĐỘC LẬP / Tỷ lệ như nhau).`}
      </div>
    </div>
  `;

  renderMath();
}

function calculateDiagnosticTest() {
  const sePct = parseFloat(document.getElementById('diag-se').value) || 0;
  const spPct = parseFloat(document.getElementById('diag-sp').value) || 0;
  const prevPct = parseFloat(document.getElementById('diag-prev').value) || 0;
  const resEl = document.getElementById('diag-calc-result');

  if (sePct <= 0 || spPct <= 0 || prevPct <= 0 || sePct > 100 || spPct > 100 || prevPct > 100) {
    resEl.innerHTML = `<span class="text-rose-500 text-xs">Vui lòng nhập Se, Sp và Tỷ lệ hiện mắc trong khoảng (0% - 100%).</span>`;
    return;
  }

  const Se = sePct / 100;
  const Sp = spPct / 100;
  const P = prevPct / 100;

  // Bayes calculation
  const PPV = (P * Se) / (P * Se + (1 - P) * (1 - Sp));
  const NPV = ((1 - P) * Sp) / ((1 - P) * Sp + P * (1 - Se));

  const LR_plus = Sp < 1 ? (Se / (1 - Sp)) : 999;
  const LR_minus = Sp > 0 ? ((1 - Se) / Sp) : 0;

  // Simulation on 10,000 population
  const totalPop = 10000;
  const diseased = Math.round(totalPop * P);
  const healthy = totalPop - diseased;
  const TP = Math.round(diseased * Se);
  const FN = diseased - TP;
  const TN = Math.round(healthy * Sp);
  const FP = healthy - TN;

  resEl.innerHTML = `
    <div class="p-3.5 bg-slate-50 dark:bg-slate-700/50 rounded-xl text-xs space-y-2 border border-slate-200 dark:border-slate-700">
      <div class="grid grid-cols-2 gap-2 text-sm font-semibold">
        <div class="p-2.5 rounded-lg bg-teal-50 dark:bg-teal-950/40 text-teal-800 dark:text-teal-300 border border-teal-200 dark:border-teal-800">
          <span class="text-[11px] block font-normal text-slate-500">Giá trị tiên đoán dương:</span>
          PPV: <strong>${(PPV * 100).toFixed(2)}%</strong>
        </div>
        <div class="p-2.5 rounded-lg bg-cyan-50 dark:bg-cyan-950/40 text-cyan-800 dark:text-cyan-300 border border-cyan-200 dark:border-cyan-800">
          <span class="text-[11px] block font-normal text-slate-500">Giá trị tiên đoán âm:</span>
          NPV: <strong>${(NPV * 100).toFixed(2)}%</strong>
        </div>
      </div>

      <div class="grid grid-cols-2 gap-2 text-xs">
        <div>Tỷ số khả dĩ dương ($LR^+$): <strong>${LR_plus.toFixed(2)}</strong></div>
        <div>Tỷ số khả dĩ âm ($LR^-$): <strong>${LR_minus.toFixed(4)}</strong></div>
      </div>

      <div class="mt-2 pt-2 border-t border-slate-200 dark:border-slate-600">
        <div class="font-bold text-[11px] text-slate-700 dark:text-slate-300 mb-1">Mô phỏng trên 10,000 dân số:</div>
        <table class="w-full text-[11px] text-center border-collapse border border-slate-200 dark:border-slate-600">
          <tr class="bg-slate-100 dark:bg-slate-800 font-semibold">
            <th class="p-1 border border-slate-200 dark:border-slate-600"></th>
            <th class="p-1 border border-slate-200 dark:border-slate-600 text-rose-600">Có bệnh (${diseased})</th>
            <th class="p-1 border border-slate-200 dark:border-slate-600 text-emerald-600">Không bệnh (${healthy})</th>
          </tr>
          <tr>
            <td class="p-1 border border-slate-200 dark:border-slate-600 font-medium">Test Dương (+)</td>
            <td class="p-1 border border-slate-200 dark:border-slate-600 font-bold text-teal-600">TP: ${TP}</td>
            <td class="p-1 border border-slate-200 dark:border-slate-600 text-rose-500 font-bold">FP: ${FP}</td>
          </tr>
          <tr>
            <td class="p-1 border border-slate-200 dark:border-slate-600 font-medium">Test Âm (-)</td>
            <td class="p-1 border border-slate-200 dark:border-slate-600 text-amber-500">FN: ${FN}</td>
            <td class="p-1 border border-slate-200 dark:border-slate-600 font-bold text-emerald-600">TN: ${TN}</td>
          </tr>
        </table>
      </div>
    </div>
  `;
  renderMath();
}

function calculateEpidemiology() {
  const a = parseFloat(document.getElementById('epi-a').value) || 0;
  const b = parseFloat(document.getElementById('epi-b').value) || 0;
  const c = parseFloat(document.getElementById('epi-c').value) || 0;
  const d = parseFloat(document.getElementById('epi-d').value) || 0;
  const resEl = document.getElementById('epi-calc-result');

  const exposed = a + b;
  const unexposed = c + d;

  if (exposed <= 0 || unexposed <= 0 || (a + c) <= 0 || (b + d) <= 0) {
    resEl.innerHTML = `<span class="text-rose-500 text-xs">Vui lòng nhập các giá trị hợp lệ (> 0).</span>`;
    return;
  }

  const I_e = a / exposed;
  const I_u = c / unexposed;
  const RR = I_u > 0 ? (I_e / I_u) : 0;
  const OR = (b * c > 0) ? ((a * d) / (b * c)) : 0;
  const AR = I_e - I_u;
  const AR_pct = I_e > 0 ? ((AR / I_e) * 100) : 0;
  const ARR = Math.abs(AR);
  const NNT = ARR > 0 ? Math.ceil(1 / ARR) : 0;

  resEl.innerHTML = `
    <div class="p-3.5 bg-slate-50 dark:bg-slate-700/50 rounded-xl text-xs space-y-2 border border-slate-200 dark:border-slate-700">
      <div class="grid grid-cols-2 gap-2 text-sm font-semibold">
        <div class="p-2.5 rounded-lg bg-blue-50 dark:bg-blue-950/40 text-blue-800 dark:text-blue-300 border border-blue-200 dark:border-blue-800">
          <span class="text-[11px] block font-normal text-slate-500">Nguy cơ tương đối (RR):</span>
          RR: <strong>${RR.toFixed(2)}</strong>
        </div>
        <div class="p-2.5 rounded-lg bg-indigo-50 dark:bg-indigo-950/40 text-indigo-800 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800">
          <span class="text-[11px] block font-normal text-slate-500">Tỷ số số chênh (OR):</span>
          OR: <strong>${OR.toFixed(2)}</strong>
        </div>
      </div>

      <div class="space-y-1 text-slate-700 dark:text-slate-300 pt-1">
        <div>• Tỷ lệ mắc nhóm phơi nhiễm: $I_e = ${(I_e * 100).toFixed(2)}\\%$ | Nhóm chứng: $I_u = ${(I_u * 100).toFixed(2)}\\%$</div>
        <div>• Nguy cơ quy thuộc: $AR = ${(AR * 100).toFixed(2)}\\%$ (Phần trăm quy thuộc: $AR\\% = ${AR_pct.toFixed(1)}\\%$)</div>
        <div>• Giảm nguy cơ tuyệt đối: $ARR = ${(ARR * 100).toFixed(2)}\\%$</div>
        <div class="font-bold text-emerald-600 dark:text-emerald-400">• Số bệnh nhân cần điều trị (NNT): <strong>${NNT}</strong></div>
      </div>
    </div>
  `;
  renderMath();
}
function switchTab(tabId) {
  sounds.click();
  AppState.activeTab = tabId;

  document.querySelectorAll('.tab-content').forEach(tab => tab.classList.remove('active'));
  document.querySelectorAll('.nav-tab-btn').forEach(btn => {
    btn.classList.remove('bg-blue-600', 'text-white', 'shadow-sm');
    btn.classList.add('text-slate-600', 'dark:text-slate-300');
  });

  const targetTab = document.getElementById(`tab-${tabId}`);
  const targetBtn = document.getElementById(`nav-btn-${tabId}`);

  if (targetTab) targetTab.classList.add('active');
  if (targetBtn) {
    targetBtn.classList.remove('text-slate-600', 'dark:text-slate-300');
    targetBtn.classList.add('bg-blue-600', 'text-white', 'shadow-sm');
  }

  if (tabId === 'practice') {
    renderPracticeView();
  } else if (tabId === 'mistakes') {
    renderMistakesView();
  } else if (tabId === 'bookmarks') {
    renderBookmarksView();
  }

  renderMath();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function toggleTheme() {
  const isDark = document.documentElement.classList.toggle('dark');
  localStorage.setItem('xstk_theme', isDark ? 'dark' : 'light');
  sounds.click();
}

function initTheme() {
  const saved = localStorage.getItem('xstk_theme');
  if (saved === 'dark' || (!saved && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
    document.documentElement.classList.add('dark');
  } else {
    document.documentElement.classList.remove('dark');
  }
}

// Global Keyboard Navigation
document.addEventListener('keydown', (e) => {
  // If user is typing in search or input fields, ignore shortcuts
  if (['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) return;

  if (AppState.activeTab === 'practice') {
    if (e.key === 'ArrowRight') nextPracticeQuestion();
    if (e.key === 'ArrowLeft') prevPracticeQuestion();
    if (['1', '2', '3', '4'].includes(e.key)) {
      const q = getFilteredPracticeQuestions()[AppState.practiceIndex];
      if (q && AppState.answers[q.id] === undefined) {
        selectPracticeAnswer(q.id, parseInt(e.key) - 1);
      }
    }
  } else if (AppState.activeTab === 'exam' && AppState.exam.active) {
    if (e.key === 'ArrowRight') examNext();
    if (e.key === 'ArrowLeft') examPrev();
    if (['1', '2', '3', '4'].includes(e.key)) {
      const q = AppState.exam.questions[AppState.exam.currentIndex];
      if (q) selectExamAnswer(q.id, parseInt(e.key) - 1);
    }
    if (e.key === 'f' || e.key === 'F') toggleExamFlag();
  }
});

// App Entrypoint
window.addEventListener('DOMContentLoaded', () => {
  initTheme();
  renderCategoryPills();
  updateCategoryStats();
  renderPracticeView();

  // Search input debounce
  const searchInput = document.getElementById('search-input');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      AppState.searchQuery = e.target.value;
      AppState.practiceIndex = 0;
      renderPracticeView();
    });
  }

  // Filter selects
  const catSel = document.getElementById('cat-filter-select');
  if (catSel) {
    catSel.addEventListener('change', (e) => {
      AppState.currentCategory = e.target.value;
      AppState.practiceIndex = 0;
      renderCategoryPills();
      renderPracticeView();
    });
  }

  const levelSel = document.getElementById('level-filter-select');
  if (levelSel) {
    levelSel.addEventListener('change', (e) => {
      AppState.levelFilter = e.target.value;
      AppState.practiceIndex = 0;
      renderPracticeView();
    });
  }

  const statusSel = document.getElementById('status-filter-select');
  if (statusSel) {
    statusSel.addEventListener('change', (e) => {
      AppState.statusFilter = e.target.value;
      AppState.practiceIndex = 0;
      renderPracticeView();
    });
  }

  // Sound toggle button init
  const soundBtn = document.getElementById('sound-toggle-btn');
  if (soundBtn) {
    soundBtn.innerText = sounds.muted ? '🔇 Âm thanh: Tắt' : '🔊 Âm thanh: Bật';
    soundBtn.addEventListener('click', () => {
      const isMuted = sounds.toggleMute();
      soundBtn.innerText = isMuted ? '🔇 Âm thanh: Tắt' : '🔊 Âm thanh: Bật';
      sounds.click();
    });
  }

  renderMath();
});
