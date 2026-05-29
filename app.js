// ===== STATE =====
let currentUser = null;
let users = JSON.parse(localStorage.getItem('formulix_users') || '[]');
let quizState = null;
let activeCategory = 'all';

// ===== FORMULA DATA =====
const formulas = [
  {
    id: 1,
    name: "Persamaan Kuadrat",
    expr: "x = (-b ± √(b²-4ac)) / 2a",
    desc: "Digunakan untuk mencari akar-akar dari persamaan kuadrat ax² + bx + c = 0.",
    vars: ["a, b, c = koefisien persamaan", "x = nilai yang dicari", "b²-4ac = diskriminan (D)"],
    cat: "aljabar"
  },
  {
    id: 2,
    name: "Luas Lingkaran",
    expr: "L = π × r²",
    desc: "Menghitung luas daerah di dalam lingkaran.",
    vars: ["L = luas", "π ≈ 3.14159", "r = jari-jari lingkaran"],
    cat: "geometri"
  },
  {
    id: 3,
    name: "Teorema Pythagoras",
    expr: "c² = a² + b²",
    desc: "Berlaku pada segitiga siku-siku. Sisi miring (c) dikuadratkan sama dengan jumlah kuadrat dua sisi lainnya.",
    vars: ["c = sisi miring (hipotenusa)", "a, b = sisi tegak"],
    cat: "geometri"
  },
  {
    id: 4,
    name: "Sin",
    expr: "sin(α) = sisi depan / hipotenusa",
    desc: "Perbandingan trigonometri sinus pada segitiga siku-siku.",
    vars: ["α = sudut yang ditinjau", "sisi depan = sisi di hadapan sudut", "hipotenusa = sisi miring"],
    cat: "trigonometri"
  },
  {
    id: 5,
    name: "Cos",
    expr: "cos(α) = sisi samping / hipotenusa",
    desc: "Perbandingan trigonometri cosinus pada segitiga siku-siku.",
    vars: ["α = sudut yang ditinjau", "sisi samping = sisi di samping sudut", "hipotenusa = sisi miring"],
    cat: "trigonometri"
  },
  {
    id: 6,
    name: "Tan",
    expr: "tan(α) = sisi depan / sisi samping",
    desc: "Perbandingan trigonometri tangen pada segitiga siku-siku.",
    vars: ["α = sudut yang ditinjau", "sisi depan = sisi di hadapan sudut", "sisi samping = sisi di samping sudut"],
    cat: "trigonometri"
  },
  {
    id: 7,
    name: "Keliling Lingkaran",
    expr: "K = 2 × π × r",
    desc: "Menghitung panjang keliling (tepi) dari sebuah lingkaran.",
    vars: ["K = keliling", "π ≈ 3.14159", "r = jari-jari"],
    cat: "geometri"
  },
  {
    id: 8,
    name: "Luas Persegi Panjang",
    expr: "L = p × l",
    desc: "Menghitung luas persegi panjang dengan panjang p dan lebar l.",
    vars: ["L = luas", "p = panjang", "l = lebar"],
    cat: "geometri"
  },
  {
    id: 9,
    name: "Rata-rata (Mean)",
    expr: "x̄ = Σxi / n",
    desc: "Nilai rata-rata dari sekumpulan data. Jumlah semua data dibagi banyaknya data.",
    vars: ["x̄ = rata-rata", "Σxi = jumlah semua data", "n = banyak data"],
    cat: "statistika"
  },
  {
    id: 10,
    name: "Variansi",
    expr: "σ² = Σ(xi - x̄)² / n",
    desc: "Ukuran sebaran data. Semakin besar variansi, semakin beragam data.",
    vars: ["σ² = variansi", "xi = nilai data ke-i", "x̄ = rata-rata", "n = banyak data"],
    cat: "statistika"
  },
  {
    id: 11,
    name: "Deret Aritmatika",
    expr: "Sn = n/2 × (a + Un)",
    desc: "Jumlah n suku pertama deret aritmatika.",
    vars: ["Sn = jumlah n suku", "a = suku pertama", "Un = suku ke-n", "n = banyak suku"],
    cat: "aljabar"
  },
  {
    id: 12,
    name: "Suku ke-n Aritmatika",
    expr: "Un = a + (n-1)b",
    desc: "Rumus untuk mencari nilai suku ke-n dari barisan aritmatika.",
    vars: ["Un = suku ke-n", "a = suku pertama", "b = beda", "n = urutan suku"],
    cat: "aljabar"
  },
  {
    id: 13,
    name: "Luas Segitiga",
    expr: "L = ½ × a × t",
    desc: "Menghitung luas segitiga dari panjang alas dan tingginya.",
    vars: ["L = luas", "a = alas", "t = tinggi"],
    cat: "geometri"
  },
  {
    id: 14,
    name: "Volume Balok",
    expr: "V = p × l × t",
    desc: "Menghitung volume ruang berbentuk balok.",
    vars: ["V = volume", "p = panjang", "l = lebar", "t = tinggi"],
    cat: "geometri"
  },
  {
    id: 15,
    name: "Identitas Pythagoras",
    expr: "sin²(α) + cos²(α) = 1",
    desc: "Identitas trigonometri dasar yang selalu berlaku untuk semua nilai sudut.",
    vars: ["sin(α) = nilai sinus sudut α", "cos(α) = nilai cosinus sudut α"],
    cat: "trigonometri"
  },
];

// ===== QUIZ QUESTIONS =====
const quizBank = [
  {
    q: "Rumus luas lingkaran adalah...",
    opts: ["L = π × r²", "L = 2πr", "L = πd", "L = r²"],
    ans: 0
  },
  {
    q: "Jika a=1, b=-5, c=6, maka akar-akar persamaan kuadrat ax²+bx+c=0 adalah...",
    opts: ["x=2 dan x=3", "x=1 dan x=6", "x=-2 dan x=-3", "x=5 dan x=1"],
    ans: 0
  },
  {
    q: "Pada segitiga siku-siku dengan sisi 3, 4, dan 5. Sisi miringnya adalah...",
    opts: ["3", "4", "5", "7"],
    ans: 2
  },
  {
    q: "sin(30°) = ...",
    opts: ["1/2", "√3/2", "√2/2", "1"],
    ans: 0
  },
  {
    q: "Rata-rata dari data 5, 10, 15, 20 adalah...",
    opts: ["10", "12.5", "15", "11"],
    ans: 1
  },
  {
    q: "Suku ke-5 dari barisan 2, 5, 8, 11, ... adalah...",
    opts: ["13", "14", "15", "16"],
    ans: 1
  },
  {
    q: "cos(0°) = ...",
    opts: ["0", "1/2", "1", "√3/2"],
    ans: 2
  },
  {
    q: "Volume balok dengan p=4, l=3, t=2 adalah...",
    opts: ["18", "20", "24", "26"],
    ans: 2
  },
  {
    q: "Luas segitiga dengan alas 8 dan tinggi 5 adalah...",
    opts: ["20", "40", "13", "16"],
    ans: 0
  },
  {
    q: "Identitas trigonometri: sin²(α) + cos²(α) = ...",
    opts: ["0", "2", "1", "π"],
    ans: 2
  },
  {
    q: "tan(45°) = ...",
    opts: ["0", "1", "√3", "1/√3"],
    ans: 1
  },
  {
    q: "Keliling lingkaran dengan r=7 adalah... (π≈22/7)",
    opts: ["44", "154", "22", "66"],
    ans: 0
  },
  {
    q: "Diskriminan dari x²-4x+4=0 adalah...",
    opts: ["0", "4", "-4", "16"],
    ans: 0
  },
  {
    q: "Barisan: 1, 4, 9, 16, ... Suku ke-5 adalah...",
    opts: ["20", "25", "30", "36"],
    ans: 1
  },
  {
    q: "Luas persegi panjang dengan p=10 dan l=6 adalah...",
    opts: ["16", "32", "60", "100"],
    ans: 2
  },
];

// default leaderboard entries
const defaultLB = [
  { username: 'mathwizard', points: 850, initial: 'M' },
  { username: 'rumusking', points: 720, initial: 'R' },
  { username: 'algebruh', points: 610, initial: 'A' },
  { username: 'calculus99', points: 540, initial: 'C' },
  { username: 'pivalue', points: 430, initial: 'P' },
];

// ===== NAVIGATION =====
function showPage(name) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const target = document.getElementById('page-' + name);
  if (target) {
    target.classList.add('active');
    onPageLoad(name);
  }
}

function onPageLoad(name) {
  if (name === 'dashboard') refreshDashboard();
  if (name === 'formula') renderFormulas();
  if (name === 'quiz') initQuizPage();
  if (name === 'leaderboard') renderLeaderboard();
  if (name === 'profile') renderProfile();
}

// ===== AUTH =====
function handleLogin() {
  const username = document.getElementById('login-username').value.trim();
  const password = document.getElementById('login-password').value;
  const err = document.getElementById('login-error');

  if (!username || !password) {
    err.textContent = 'Username dan password harus diisi.';
    return;
  }

  const user = users.find(u => u.username === username && u.password === password);
  if (!user) {
    err.textContent = 'Username atau password salah.';
    return;
  }

  err.textContent = '';
  currentUser = user;
  showPage('dashboard');
}

function handleRegister() {
  const username = document.getElementById('reg-username').value.trim();
  const password = document.getElementById('reg-password').value;
  const confirm = document.getElementById('reg-confirm').value;
  const err = document.getElementById('reg-error');

  if (!username || !password) { err.textContent = 'Semua field harus diisi.'; return; }
  if (password.length < 4) { err.textContent = 'Password minimal 4 karakter.'; return; }
  if (password !== confirm) { err.textContent = 'Konfirmasi password tidak cocok.'; return; }
  if (users.find(u => u.username === username)) { err.textContent = 'Username sudah dipakai.'; return; }

  const newUser = { username, password, points: 0, avatar: null, lastQuiz: null };
  users.push(newUser);
  saveUsers();

  err.textContent = '';
  currentUser = newUser;
  showPage('dashboard');
}

function handleLogout() {
  currentUser = null;
  showPage('landing');
}

function saveUsers() {
  localStorage.setItem('formulix_users', JSON.stringify(users));
}

// ===== DASHBOARD =====
function refreshDashboard() {
  if (!currentUser) return;
  document.getElementById('dash-username').textContent = currentUser.username;
  document.getElementById('dash-points').textContent = currentUser.points;
  const nav = document.getElementById('nav-avatar');
  if (currentUser.avatar) {
    nav.innerHTML = `<img src="${currentUser.avatar}" alt="avatar" />`;
  } else {
    nav.innerHTML = currentUser.username[0].toUpperCase();
  }
}

// ===== FORMULA =====
let currentSearch = '';

function renderFormulas() {
  const list = document.getElementById('formula-list');
  const search = currentSearch.toLowerCase();
  let filtered = formulas;
  if (activeCategory !== 'all') filtered = filtered.filter(f => f.cat === activeCategory);
  if (search) filtered = filtered.filter(f =>
    f.name.toLowerCase().includes(search) ||
    f.expr.toLowerCase().includes(search) ||
    f.cat.toLowerCase().includes(search)
  );
  if (filtered.length === 0) {
    list.innerHTML = '<p style="color:var(--text-muted);font-size:0.9rem;padding:12px 0;">Rumus tidak ditemukan.</p>';
    return;
  }
  list.innerHTML = filtered.map(f => `
    <div class="formula-card" onclick="openFormulaModal(${f.id})">
      <div class="formula-card-name">${f.name}</div>
      <div class="formula-card-expr">${f.expr}</div>
      <div class="formula-card-cat">${capitalize(f.cat)}</div>
    </div>
  `).join('');
}

function filterFormulas() {
  currentSearch = document.getElementById('formula-search').value;
  renderFormulas();
}

function filterCategory(cat, el) {
  activeCategory = cat;
  document.querySelectorAll('.cat-chip').forEach(c => c.classList.remove('active'));
  el.classList.add('active');
  renderFormulas();
}

function openFormulaModal(id) {
  const f = formulas.find(x => x.id === id);
  if (!f) return;
  document.getElementById('modal-content').innerHTML = `
    <h3>${f.name}</h3>
    <div class="modal-expr">${f.expr}</div>
    <div class="modal-desc">${f.desc}</div>
    <div class="modal-vars">
      ${f.vars.map(v => `<p>• ${v}</p>`).join('')}
    </div>
  `;
  document.getElementById('formula-modal').classList.remove('hidden');
}

function closeModal() {
  document.getElementById('formula-modal').classList.add('hidden');
}

// ===== QUIZ =====
function initQuizPage() {
  const body = document.getElementById('quiz-body');
  const today = new Date().toDateString();
  if (currentUser && currentUser.lastQuiz === today) {
    body.innerHTML = `
      <div class="quiz-start">
        <h3>Quiz hari ini sudah selesai!</h3>
        <p>Kamu sudah mengerjakan quiz hari ini. Kembali besok untuk soal baru.</p>
        <p style="color:var(--accent);font-family:var(--font-mono);font-size:1.1rem;">Total poin: ${currentUser.points}</p>
      </div>
    `;
    quizState = null;
    return;
  }
  body.innerHTML = `
    <div class="quiz-start">
      <h3>Siap Quiz?</h3>
      <p>Uji kemampuan matematikamu sekarang.</p>
      <ul class="quiz-rules">
        <li>10 soal pilihan ganda</li>
        <li>Setiap jawaban benar: +10 poin</li>
        <li>Hanya bisa 1x per hari</li>
        <li>Skor masuk ke leaderboard</li>
      </ul>
      <button class="btn-primary" onclick="startQuiz()">Mulai Quiz</button>
    </div>
  `;
  quizState = null;
}

function startQuiz() {
  const shuffled = [...quizBank].sort(() => Math.random() - 0.5).slice(0, 10);
  quizState = { questions: shuffled, current: 0, score: 0, answered: false };
  renderQuestion();
}

function renderQuestion() {
  if (!quizState) return;
  const { questions, current } = quizState;
  const q = questions[current];
  const pct = (current / questions.length) * 100;

  document.getElementById('quiz-body').innerHTML = `
    <div class="quiz-question-wrap">
      <div class="quiz-progress">
        <span>${current + 1}/${questions.length}</span>
        <div class="progress-bar"><div class="progress-fill" style="width:${pct}%"></div></div>
        <span>${quizState.score} poin</span>
      </div>
      <div class="quiz-q-text">${q.q}</div>
      <div class="quiz-options">
        ${q.opts.map((opt, i) => `
          <button class="quiz-opt" onclick="answerQuiz(${i})" id="opt-${i}">${opt}</button>
        `).join('')}
      </div>
      <div class="quiz-feedback" id="quiz-feedback"></div>
    </div>
  `;
}

function answerQuiz(idx) {
  if (quizState.answered) return;
  quizState.answered = true;
  const q = quizState.questions[quizState.current];
  const fb = document.getElementById('quiz-feedback');
  const opts = document.querySelectorAll('.quiz-opt');

  opts.forEach(b => b.disabled = true);
  opts[q.ans].classList.add('correct');

  if (idx === q.ans) {
    quizState.score += 10;
    fb.textContent = 'Benar! +10 poin';
    fb.className = 'quiz-feedback right';
  } else {
    opts[idx].classList.add('wrong');
    fb.textContent = `Salah. Jawaban: ${q.opts[q.ans]}`;
    fb.className = 'quiz-feedback wrong';
  }

  setTimeout(() => {
    quizState.current++;
    quizState.answered = false;
    if (quizState.current >= quizState.questions.length) {
      finishQuiz();
    } else {
      renderQuestion();
    }
  }, 1200);
}

function finishQuiz() {
  const { score, questions } = quizState;
  const correct = score / 10;
  const today = new Date().toDateString();

  if (currentUser) {
    currentUser.points += score;
    currentUser.lastQuiz = today;
    const idx = users.findIndex(u => u.username === currentUser.username);
    if (idx !== -1) users[idx] = currentUser;
    saveUsers();
  }

  document.getElementById('quiz-body').innerHTML = `
    <div class="quiz-result">
      <h3>Quiz Selesai!</h3>
      <div class="quiz-score-big">+${score}</div>
      <p>${correct} dari ${questions.length} jawaban benar</p>
      <p style="color:var(--text-muted);">Total poin kamu: <span style="color:var(--accent);font-family:var(--font-mono)">${currentUser ? currentUser.points : score}</span></p>
      <button class="btn-primary" onclick="showPage('leaderboard')">Lihat Leaderboard</button>
      <button class="btn-secondary" onclick="showPage('dashboard')">Kembali</button>
    </div>
  `;
  quizState = null;
}

function confirmLeaveQuiz() {
  if (quizState && quizState.current > 0) {
    if (!confirm('Quiz belum selesai. Yakin mau keluar?')) return;
  }
  quizState = null;
  showPage('dashboard');
}

// ===== LEADERBOARD =====
function renderLeaderboard() {
  const list = document.getElementById('lb-list');
  let entries = [...defaultLB];

  users.forEach(u => {
    if (u.points > 0) {
      entries.push({ username: u.username, points: u.points, initial: u.username[0].toUpperCase(), avatar: u.avatar });
    }
  });

  entries.sort((a, b) => b.points - a.points);
  const unique = [];
  const seen = new Set();
  entries.forEach(e => { if (!seen.has(e.username)) { seen.add(e.username); unique.push(e); } });

  list.innerHTML = unique.map((e, i) => {
    const rankClass = i === 0 ? 'top1' : i === 1 ? 'top2' : i === 2 ? 'top3' : '';
    const isMe = currentUser && e.username === currentUser.username;
    const avatarContent = e.avatar
      ? `<img src="${e.avatar}" alt="avatar" />`
      : e.initial;
    return `
      <div class="lb-item${isMe ? ' me' : ''}">
        <div class="lb-rank ${rankClass}">${i + 1}</div>
        <div class="lb-avatar">${avatarContent}</div>
        <div class="lb-name">${e.username}${isMe ? ' <span style="color:var(--accent);font-size:0.75rem;font-family:var(--font-mono)">(kamu)</span>' : ''}</div>
        <div class="lb-points">${e.points}</div>
      </div>
    `;
  }).join('');
}

// ===== PROFILE =====
function renderProfile() {
  if (!currentUser) return;
  document.getElementById('profile-username-input').value = currentUser.username;
  document.getElementById('profile-points-display').textContent = currentUser.points;

  const av = document.getElementById('profile-avatar-display');
  if (currentUser.avatar) {
    av.innerHTML = `<img src="${currentUser.avatar}" alt="avatar" />`;
  } else {
    av.innerHTML = currentUser.username[0].toUpperCase();
    av.style.background = 'var(--accent)';
    av.style.color = '#000';
  }
}

function saveProfile() {
  const newName = document.getElementById('profile-username-input').value.trim();
  if (!newName) { alert('Username tidak boleh kosong.'); return; }
  if (newName !== currentUser.username && users.find(u => u.username === newName)) {
    alert('Username sudah dipakai.');
    return;
  }
  currentUser.username = newName;
  const idx = users.findIndex(u => u.username === currentUser.username || u.password === currentUser.password);
  if (idx !== -1) users[idx] = currentUser;
  saveUsers();
  refreshDashboard();
  alert('Profil berhasil disimpan!');
}

function handleAvatarUpload(event) {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (e) => {
    currentUser.avatar = e.target.result;
    const idx = users.findIndex(u => u.username === currentUser.username);
    if (idx !== -1) users[idx] = currentUser;
    saveUsers();
    renderProfile();
    refreshDashboard();
  };
  reader.readAsDataURL(file);
}

// ===== UTILS =====
function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

// Close modal on backdrop click
document.getElementById('formula-modal').addEventListener('click', function(e) {
  if (e.target === this) closeModal();
});
