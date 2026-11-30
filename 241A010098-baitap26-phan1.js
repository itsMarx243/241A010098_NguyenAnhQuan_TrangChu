// ===== Cấu hình Level =====
// speed: thời gian (ms) mục tiêu đứng yên trước khi tự đổi vị trí
// max: điểm tối đa của Level. Lên Level khi điểm trong Level > 2/3 max
const LEVELS = [
  { name: 'chậm',       speed: 1500, max: 10 },
  { name: 'trung bình', speed: 1000, max: 15 },
  { name: 'nhanh',      speed: 600,  max: 20 }
];
const MIN_TIME = 5;
const MAX_TIME = 300;
const STORAGE_KEY = 'baitap26_top5';

const $ = (id) => document.getElementById(id);
const arena = $('arena'), target = $('target'), banner = $('banner');
const scoreEl = $('score'), timeEl = $('time'), levelEl = $('level'), hintEl = $('levelHint');
const resultEl = $('result'), finalScoreEl = $('finalScore'), finalNote = $('finalNote');
const startBtn = $('startBtn'), colorBtn = $('colorBtn'), playerBtn = $('playerBtn'), clearBtn = $('clearBtn');
const playerInfo = $('playerInfo'), timeInput = $('timeInput'), nameInput = $('nameInput');
const boardBody = $('boardBody');

let score = 0;          // tổng điểm
let levelScore = 0;     // điểm trong Level hiện tại
let levelIdx = 0;
let timeLeft = 0;
let gameTime = 30;
let playing = false;
let countdownTimer = null, moveTimer = null, bannerTimer = null;

// Điểm cần vượt để lên Level (hơn 2/3 điểm max)
const needScore = (lv) => Math.floor(LEVELS[lv].max * 2 / 3) + 1;

function moveTarget() {
  const maxLeft = arena.clientWidth - target.offsetWidth;
  const maxTop = arena.clientHeight - target.offsetHeight;
  target.style.left = Math.floor(Math.random() * (maxLeft + 1)) + 'px';
  target.style.top = Math.floor(Math.random() * (maxTop + 1)) + 'px';
}

function restartMoveTimer() {
  clearInterval(moveTimer);
  moveTimer = setInterval(moveTarget, LEVELS[levelIdx].speed);
}

function showBanner(text) {
  banner.textContent = text;
  banner.style.display = 'block';
  clearTimeout(bannerTimer);
  bannerTimer = setTimeout(() => (banner.style.display = 'none'), 1500);
}

function updateLevelUI() {
  const lv = LEVELS[levelIdx];
  levelEl.textContent = levelIdx + 1;
  target.className = 'lv' + (levelIdx + 1);
  hintEl.textContent = levelIdx < LEVELS.length - 1
    ? `Level ${levelIdx + 1} (${lv.name}): đạt ${needScore(levelIdx)} điểm để lên Level ${levelIdx + 2}`
    : `Level ${levelIdx + 1} (${lv.name}): level cao nhất, ghi thật nhiều điểm!`;
}

function readGameTime() {
  let t = parseInt(timeInput.value, 10);
  if (isNaN(t)) t = 30;
  t = Math.min(MAX_TIME, Math.max(MIN_TIME, t));
  timeInput.value = t;
  return t;
}

function startGame() {
  score = 0;
  levelScore = 0;
  levelIdx = 0;
  gameTime = readGameTime();
  timeLeft = gameTime;
  playing = true;
  scoreEl.textContent = 0;
  timeEl.textContent = timeLeft;
  timeEl.classList.remove('low');
  resultEl.style.display = 'none';
  banner.style.display = 'none';
  arena.classList.remove('locked');
  startBtn.disabled = true;
  timeInput.disabled = true;
  nameInput.disabled = true;
  updateLevelUI();

  target.style.display = 'block';
  moveTarget();
  restartMoveTimer();

  countdownTimer = setInterval(() => {
    timeLeft--;
    timeEl.textContent = timeLeft;
    if (timeLeft <= 5) timeEl.classList.add('low');
    if (timeLeft <= 0) endGame();
  }, 1000);
}

function endGame() {
  playing = false;
  clearInterval(countdownTimer);
  clearInterval(moveTimer);
  arena.classList.add('locked');   // khóa thao tác
  target.style.display = 'none';
  finalScoreEl.textContent = score;

  const rank = saveScore();
  finalNote.textContent = `Đạt Level ${levelIdx + 1}` +
    (rank > 0 ? ` - Hạng ${rank} trong top 5!` : '');
  resultEl.style.display = 'flex';
  startBtn.disabled = false;
  startBtn.textContent = 'Chơi lại';
  timeInput.disabled = false;
  nameInput.disabled = false;
}

// Click trúng: +1 điểm, đổi vị trí ngay, kiểm tra lên Level
target.addEventListener('click', (e) => {
  e.stopPropagation();
  if (!playing) return;
  score++;
  levelScore++;
  scoreEl.textContent = score;

  if (levelIdx < LEVELS.length - 1 && levelScore >= needScore(levelIdx)) {
    levelIdx++;
    levelScore = 0;
    updateLevelUI();
    showBanner(`Level ${levelIdx + 1} - ${LEVELS[levelIdx].name}!`);
  }
  moveTarget();
  restartMoveTimer();
});

colorBtn.addEventListener('click', () => {
  const hue = Math.floor(Math.random() * 360);
  arena.style.backgroundColor = `hsl(${hue}, 60%, 80%)`;
});

playerBtn.addEventListener('click', () => { playerInfo.hidden = !playerInfo.hidden; });
startBtn.addEventListener('click', startGame);

// ===== Top 5 người chơi tốt nhất (localStorage) =====
function loadBoard() {
  try {
    const data = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(data) ? data : [];
  } catch (e) { return []; }
}

function storeBoard(list) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(list)); } catch (e) {}
}

// Trả về hạng (1-5) nếu vào top 5, ngược lại 0
function saveScore() {
  const entry = {
    name: nameInput.value.trim() || 'Người chơi',
    score: score,
    level: levelIdx + 1,
    time: gameTime,
    date: new Date().toLocaleDateString('vi-VN'),
    id: Date.now()
  };
  const list = loadBoard();
  list.push(entry);
  list.sort((a, b) => b.score - a.score || a.id - b.id); // điểm cao trước, bằng điểm thì ai chơi trước
  const top = list.slice(0, 5);
  storeBoard(top);
  renderBoard(top, entry.id);
  const pos = top.findIndex((x) => x.id === entry.id);
  return pos + 1;
}

function renderBoard(list = loadBoard(), highlightId = null) {
  boardBody.innerHTML = '';
  if (list.length === 0) {
    boardBody.innerHTML = '<tr><td class="empty" colspan="6">Chưa có dữ liệu. Hãy chơi để ghi tên!</td></tr>';
    return;
  }
  list.forEach((p, i) => {
    const tr = document.createElement('tr');
    if (p.id === highlightId) tr.className = 'new';
    [i + 1, p.name, p.score, p.level, p.time + 's', p.date].forEach((v) => {
      const td = document.createElement('td');
      td.textContent = v;   // textContent để tránh chèn HTML từ tên người chơi
      tr.appendChild(td);
    });
    boardBody.appendChild(tr);
  });
}

clearBtn.addEventListener('click', () => {
  if (confirm('Xóa toàn bộ bảng xếp hạng?')) {
    storeBoard([]);
    renderBoard([]);
  }
});

renderBoard();
updateLevelUI();
