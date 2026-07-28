// ============ FINGER MAP ============
const FINGER_MAP = {
  'q': 'kp','a': 'kp','z': 'kp',
  'w': 'mn','s': 'mn','x': 'mn',
  'e': 'tg','d': 'tg','c': 'tg',
  'r': 'tl','t': 'tl','f': 'tl','g': 'tl','v': 'tl','b': 'tl','4': 'tl','5': 'tl',
  'y': 'tr','u': 'tr','h': 'tr','j': 'tr','n': 'tr','m': 'tr','6': 'tr','7': 'tr',
  'i': 'tgr','k': 'tgr','8': 'tgr',
  'o': 'mnr','l': 'mnr','9': 'mnr',
  'p': 'kpr','0': 'kpr',
  '1': 'kp','2': 'mn','3': 'tg',
  ' ': 'space'
};

const FINGER_NAMES = {
  'kp': 'Kelingking Kiri','mn': 'Manis Kiri','tg': 'Tengah Kiri','tl': 'Telunjuk Kiri',
  'tr': 'Telunjuk Kanan','tgr': 'Tengah Kanan','mnr': 'Manis Kanan','kpr': 'Kelingking Kanan',
  'space': 'Ibu Jari (spasi)'
};

const FINGER_HAND_ORDER = ['kp','mn','tg','tl','space','tr','tgr','mnr','kpr'];

function getFinger(ch) {
  ch = ch.toLowerCase();
  return FINGER_MAP[ch] || null;
}

function updateFingerGuide(ch) {
  const f = getFinger(ch);
  const label = document.getElementById('fingerLabel');
  if (!f) {
    label.textContent = '👆 Pakai jari: —';
    document.querySelectorAll('.finger, .finger-space').forEach(el => el.classList.remove('active'));
    return;
  }
  label.textContent = '👆 Pakai jari: ' + FINGER_NAMES[f];
  document.querySelectorAll('.finger, .finger-space').forEach(el => {
    el.classList.toggle('active', el.dataset.finger === f);
  });
}

// ============ LEVELS ============
const LEVELS = [
  {
    name: 'Jari Jaga',
    desc: 'Kenalan sama jari jaga (j)',
    lessons: [
      'j', 'jj', 'jjj', 'jjjj', 'jjjjj',
      'j j j j j', 'jj jj jj', 'jjj jjj jjj'
    ]
  },
  {
    name: 'Jari Telunjuk',
    desc: 'Jari telunjuk kiri & kanan (f j)',
    lessons: [
      'f', 'j', 'fj', 'jf', 'ff', 'jj',
      'fjf', 'jfj', 'ff jj', 'fj fj fj',
      'f j f j', 'j f j f'
    ]
  },
  {
    name: 'Home Row',
    desc: 'Baris utama (a s d f j k l)',
    lessons: [
      'a', 's', 'd', 'f', 'j', 'k', 'l',
      'as', 'df', 'jk', 'kl', 'asdf',
      'fdsa', 'jkl', 'asdf jkl',
      'a s d f', 'j k l', 'al', 'sk', 'dj'
    ]
  },
  {
    name: 'Home Row Lengkap',
    desc: 'Semua home row digabung',
    lessons: [
      'asdf jkl', 'fdsa lkj', 'al al al',
      'as as as', 'df df df', 'jk jk jk',
      'sk sk sk', 'dj dj dj', 'fl fl fl',
      'asdf jkl asdf', 'fdsa lkj fdsa'
    ]
  },
  {
    name: 'Baris Atas',
    desc: 'Jari ke atas (q w e r t y u i o p)',
    lessons: [
      'q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p',
      'qw', 'er', 'ty', 'ui', 'op',
      'qwer', 'tyui', 'op',
      'q w e r', 't y u i', 'o p',
      'qwerty', 'uiop', 'qwertyuiop'
    ]
  },
  {
    name: 'Baris Bawah',
    desc: 'Jari ke bawah (z x c v b n m)',
    lessons: [
      'z', 'x', 'c', 'v', 'b', 'n', 'm',
      'zx', 'cv', 'bn', 'nm',
      'zxcv', 'bnm', 'mnb',
      'z x c v', 'b n m',
      'zxcvbnm', 'mnbvcxz',
      'zv', 'xm', 'cn', 'vb'
    ]
  },
  {
    name: 'Semua Baris',
    desc: 'Campuran semua baris',
    lessons: [
      'asdf zxcv', 'qwer uiop', 'jkl bnm',
      'a q z', 's w x', 'd e c', 'f r v',
      'j u m', 'k i n', 'l o p',
      'the quick brown fox',
      'jumps over the lazy dog',
      'pack my box with five',
      'dozen liquor jugs',
      'two driven jocks',
      'help fax my big quiz'
    ]
  },
  {
    name: 'Kata Sehari',
    desc: 'Kata sederhana sehari-hari',
    lessons: [
      'aku', 'mau', 'makan', 'bakso',
      'aku mau', 'makan bakso',
      'saya', 'pergi', 'ke', 'sekolah',
      'saya pergi ke sekolah',
      'ibu', 'ayah', 'kakak', 'adik',
      'aku sayang keluargaku',
      'hari ini aku belajar',
      'buku', 'pensil', 'meja', 'kursi',
      'lampu terang', 'pintu terbuka'
    ]
  },
  {
    name: 'Kalimat Seru',
    desc: 'Kalimat sehari-hari',
    lessons: [
      'aku mau makan bakso',
      'saya suka bermain bola',
      'hari ini cuaca cerah',
      'kucingku lucu sekali',
      'ayah pergi ke kantor',
      'ibu memasak di dapur',
      'kakak membaca buku',
      'adik tidur di kamar',
      'teman baikku bernama ali',
      'besok aku mau libur'
    ]
  },
  {
    name: 'Tantangan',
    desc: 'Campuran angka & huruf',
    lessons: [
      'aku punya 2 kucing',
      'rumahku no 15',
      'ada 3 buku di meja',
      'tanggal 17 agustus',
      'aku kelas 5 sd',
      'bangun jam 6 pagi',
      'beratku 35 kg',
      'tinggiku 140 cm',
      'telpon 081234',
      'ada 12 bulan'
    ]
  }
];

// ============ STATE ============
let S = {
  level: 0,
  qIdx: 0,         // question index
  phase: 'idle',   // idle | playing | done
  target: '',
  cIdx: 0,         // character index within target
  correct: 0,
  wrong: 0,
  startTime: null,
  totalCorrect: 0,
  totalWrong: 0,
  unlocked: 1,
  stars: {}        // level -> star count
};

// Load save
function loadSave() {
  try {
    const d = localStorage.getItem('typingSave');
    if (d) {
      const p = JSON.parse(d);
      S.unlocked = p.unlocked || 1;
      S.stars = p.stars || {};
    }
  } catch (e) {}
}

function save() {
  try {
    localStorage.setItem('typingSave', JSON.stringify({
      unlocked: S.unlocked,
      stars: S.stars
    }));
  } catch (e) {}
}

// ============ DOM ============
const $ = id => document.getElementById(id);
const targetText = $('targetText');
const targetHint = $('targetHint');
const startBtn = $('startBtn');
const resetBtn = $('resetBtn');
const levelsBtn = $('levelsBtn');
const levelNum = $('levelNum');
const levelName = $('levelName');
const levelDesc = $('levelDesc');
const progressDots = $('progressDots');
const charCounter = $('charCounter');
const lessonCounter = $('lessonCounter');
const resultOverlay = $('resultOverlay');
const levelOverlay = $('levelOverlay');
const levelGrid = $('levelGrid');
const nextBtn = $('nextBtn');
const retryBtn = $('retryBtn');

// ============ RENDER ============
function renderTarget() {
  const t = S.target;
  const idx = S.cIdx;
  let html = '';
  for (let i = 0; i < t.length; i++) {
    let cls = 'char';
    if (i < idx) cls += ' done';
    else if (i === idx) cls += ' current';
    const ch = t[i] === ' ' ? '&nbsp;' : t[i];
    html += `<span class="${cls}">${ch}</span>`;
  }
  targetText.innerHTML = html;
  charCounter.textContent = `${idx} / ${t.length} huruf`;
}

function renderLevelInfo() {
  const lv = LEVELS[S.level];
  levelNum.textContent = S.level + 1;
  levelName.textContent = lv.name;
  levelDesc.textContent = lv.desc;

  const total = lv.lessons.length;
  let dots = '';
  for (let i = 0; i < total; i++) {
    let cls = 'dot';
    if (i < S.qIdx) cls += ' done';
    else if (i === S.qIdx) cls += ' current-dot';
    dots += `<span class="${cls}"></span>`;
  }
  progressDots.innerHTML = dots;
  lessonCounter.textContent = `Soal ${Math.min(S.qIdx + 1, total)} / ${total}`;
}

// ============ GAME ============
function loadQuestion() {
  const lv = LEVELS[S.level];
  if (S.qIdx >= lv.lessons.length) S.qIdx = 0;
  S.target = lv.lessons[S.qIdx];
  S.cIdx = 0;
  S.startTime = null;
  renderTarget();
  renderLevelInfo();
  updateFingerGuide(S.target[0] || '');
}

function startLesson() {
  if (S.phase === 'playing') return;
  S.phase = 'playing';
  S.totalCorrect = 0;
  S.totalWrong = 0;
  S.qIdx = 0;
  S.startTime = null;
  loadQuestion();
  startBtn.disabled = true;
  startBtn.textContent = '⏳ Ketik...';
  targetHint.textContent = '⌨️ Ketuk huruf yang menyala!';
}

function resetAll() {
  S.phase = 'idle';
  S.totalCorrect = 0;
  S.totalWrong = 0;
  S.qIdx = 0;
  S.cIdx = 0;
  S.startTime = null;
  loadQuestion();
  startBtn.disabled = false;
  startBtn.textContent = '▶ Mulai';
  targetHint.textContent = '✏️ Tekan huruf yang menyala:';
  renderTarget();
  updateFingerGuide(S.target[0] || '');
}

// ============ KEYBOARD HANDLING ============
document.addEventListener('keydown', (e) => {
  if (levelOverlay.classList.contains('show')) {
    if (e.key === 'Escape' || e.key === 'Esc') levelOverlay.classList.remove('show');
    return;
  }

  if (resultOverlay.classList.contains('show')) {
    if (e.key === 'Escape' || e.key === 'Esc') closeResult();
    if (e.key === 'Enter') {
      if (nextBtn.style.display !== 'none') nextBtn.click();
      else retryBtn.click();
    }
    return;
  }

  if (e.key === 'Escape' || e.key === 'Esc') { resetAll(); return; }
  if (e.key === 'F2') { renderLevelGrid(); levelOverlay.classList.add('show'); return; }

  if (S.phase !== 'playing') return;
  if (e.ctrlKey || e.altKey || e.metaKey) return;
  if (e.key.length !== 1) return;
  e.preventDefault();

  const target = S.target;
  if (S.cIdx >= target.length) return;

  if (!S.startTime) S.startTime = Date.now();

  // Show finger guide for next char
  const nextIdx = S.cIdx;
  if (nextIdx < target.length) updateFingerGuide(target[nextIdx]);

  const expected = target[S.cIdx];
  const pressed = e.key;

  if (pressed === expected) {
    S.correct++;
    S.totalCorrect++;
    S.cIdx++;
    renderTarget();

    if (S.cIdx >= target.length) {
      finishQuestion();
    } else {
      updateFingerGuide(target[S.cIdx]);
    }
  } else {
    S.wrong++;
    S.totalWrong++;

    const chars = targetText.querySelectorAll('.char');
    if (chars[S.cIdx]) {
      chars[S.cIdx].classList.remove('current');
      chars[S.cIdx].classList.add('wrong');
      targetText.classList.remove('shake');
      void targetText.offsetWidth;
      targetText.classList.add('shake');
    }

    setTimeout(() => {
      if (S.phase !== 'playing') return;
      S.cIdx++;
      renderTarget();
      targetText.classList.remove('shake');
      if (S.cIdx < target.length) updateFingerGuide(target[S.cIdx]);
    }, 250);

    const dots = progressDots.querySelectorAll('.dot');
    if (dots[S.qIdx]) dots[S.qIdx].classList.add('wrong-dot');
  }
});

function finishQuestion() {
  S.phase = 'done';

  const lv = LEVELS[S.level];
  S.qIdx++;

  if (S.qIdx >= lv.lessons.length) {
    const total = S.totalCorrect + S.totalWrong;
    const acc = total > 0 ? Math.round((S.totalCorrect / total) * 100) : 0;

    let stars = 0;
    if (acc >= 95) stars = 3;
    else if (acc >= 80) stars = 2;
    else stars = 1;

    const prev = S.stars[S.level] || 0;
    if (stars > prev) S.stars[S.level] = stars;

    if (S.level + 1 < LEVELS.length && S.level + 1 >= S.unlocked) {
      S.unlocked = S.level + 2;
    }
    save();

    showResult(true, acc, stars);
  } else {
    setTimeout(() => {
      S.phase = 'playing';
      S.cIdx = 0;
      S.startTime = null;
      loadQuestion();
    }, 400);
  }
}

// ============ RESULT ============
function showResult(levelComplete, accuracy, starCount) {
  const total = S.totalCorrect + S.totalWrong;
  const acc = accuracy >= 0 ? accuracy : (total > 0 ? Math.round((S.totalCorrect / total) * 100) : 0);
  const elapsed = S.startTime ? (Date.now() - S.startTime) / 60000 : 0.01;
  const kpm = Math.round((S.totalCorrect + S.totalWrong) / Math.max(elapsed, 0.01));

  let emoji, title, sub;
  if (acc >= 95)     { emoji = '🏆'; title = 'Luar Biasa!'; sub = 'Jago banget!'; }
  else if (acc >= 80) { emoji = '⭐'; title = 'Bagus!'; sub = 'Terus tingkatkan!'; }
  else if (acc >= 60) { emoji = '💪'; title = 'Cukup!'; sub = 'Ayo coba lagi!'; }
  else                { emoji = '🤔'; title = 'Ayo Lagi!'; sub = 'Pelan aja, yg penting tepat!'; }

  $('resultEmoji').textContent = emoji;
  $('resultTitle').textContent = title;
  $('resultSub').textContent = sub;
  $('rSpeed').textContent = kpm + ' KPM';
  $('rAccuracy').textContent = acc + '%';
  $('rCorrect').textContent = S.totalCorrect;
  $('rWrong').textContent = S.totalWrong;

  $('starsContainer').innerHTML = [1,2,3].map(i =>
    `<span class="star${i <= starCount ? ' active' : ''}">⭐</span>`
  ).join('');

  if (levelComplete && S.level + 1 < LEVELS.length) {
    nextBtn.style.display = 'inline-block';
  } else {
    nextBtn.style.display = 'none';
  }

  resultOverlay.classList.add('show');

  if (starCount === 3) spawnConfetti();
}

function closeResult() {
  resultOverlay.classList.remove('show');
}

nextBtn.addEventListener('click', () => {
  closeResult();
  if (S.level + 1 < LEVELS.length) {
    S.level++;
    S.qIdx = 0;
    S.totalCorrect = 0;
    S.totalWrong = 0;
    S.phase = 'idle';
    S.startTime = null;
    startBtn.disabled = false;
    startBtn.textContent = '▶ Mulai';
    targetHint.textContent = '✏️ Tekan huruf yang menyala:';
    loadQuestion();
  }
});

retryBtn.addEventListener('click', () => {
  closeResult();
  S.qIdx = 0;
  S.totalCorrect = 0;
  S.totalWrong = 0;
  S.phase = 'idle';
  startBtn.disabled = false;
  startBtn.textContent = '▶ Mulai';
  targetHint.textContent = '✏️ Tekan huruf yang menyala:';
  loadQuestion();
});

// ============ LEVEL SELECT ============
function renderLevelGrid() {
  levelGrid.innerHTML = '';
  LEVELS.forEach((lv, i) => {
    const div = document.createElement('div');
    div.className = 'level-option';
    if (i === S.level) div.classList.add('active');
    if (i >= S.unlocked) div.classList.add('locked');

    const s = S.stars[i] || 0;
    div.innerHTML = `
      <div class="l-num">${i + 1}</div>
      <div class="l-name">${lv.name}</div>
      ${i < S.unlocked
        ? `<div class="l-stars">${'⭐'.repeat(s)}</div>`
        : `<div class="l-lock">🔒</div>`}
    `;

    if (i < S.unlocked) {
      div.addEventListener('click', () => {
        S.level = i;
        S.qIdx = 0;
        S.totalCorrect = 0;
        S.totalWrong = 0;
        S.phase = 'idle';
        S.startTime = null;
        startBtn.disabled = false;
        startBtn.textContent = '▶ Mulai';
        targetHint.textContent = '✏️ Tekan huruf yang menyala:';
        loadQuestion();
        levelOverlay.classList.remove('show');
      });
    }
    levelGrid.appendChild(div);
  });
}

levelsBtn.addEventListener('click', () => {
  renderLevelGrid();
  levelOverlay.classList.add('show');
});

closeLevelsBtn.addEventListener('click', () => {
  levelOverlay.classList.remove('show');
});

levelOverlay.addEventListener('click', (e) => {
  if (e.target === levelOverlay) levelOverlay.classList.remove('show');
});

// ============ BUTTONS ============
startBtn.addEventListener('click', startLesson);
resetBtn.addEventListener('click', resetAll);

resultOverlay.addEventListener('click', (e) => {
  if (e.target === resultOverlay) closeResult();
});

// ============ CONFETTI ============
function spawnConfetti() {
  const c = document.createElement('div');
  c.className = 'confetti-container';
  document.body.appendChild(c);
  const colors = ['#f5576c','#4facfe','#43e97b','#f6b93b','#a55eea','#f093fb','#00f2fe'];
  for (let i = 0; i < 60; i++) {
    const p = document.createElement('div');
    p.className = 'confetti-piece';
    p.style.left = Math.random() * 100 + '%';
    p.style.background = colors[Math.floor(Math.random() * colors.length)];
    p.style.width = (Math.random() * 8 + 4) + 'px';
    p.style.height = (Math.random() * 8 + 4) + 'px';
    p.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
    p.style.animationDuration = (Math.random() * 2 + 2) + 's';
    p.style.animationDelay = (Math.random() * 1.5) + 's';
    c.appendChild(p);
  }
  setTimeout(() => c.remove(), 5000);
}

// ============ INIT ============
loadSave();
resetAll();
renderLevelGrid();
