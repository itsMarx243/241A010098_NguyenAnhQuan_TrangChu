const MOVE_INTERVAL = 1000; // mục tiêu tự đổi vị trí mỗi 1 giây (ms)
const MIN_TIME = 5;
const MAX_TIME = 300;

const arena = document.getElementById('arena');
const target = document.getElementById('target');
const scoreEl = document.getElementById('score');
const timeEl = document.getElementById('time');
const resultEl = document.getElementById('result');
const finalScoreEl = document.getElementById('finalScore');
const startBtn = document.getElementById('startBtn');
const colorBtn = document.getElementById('colorBtn');
const playerBtn = document.getElementById('playerBtn');
const playerInfo = document.getElementById('playerInfo');
const timeInput = document.getElementById('timeInput');

let score = 0;
let timeLeft = 0;
let playing = false;
let countdownTimer = null;
let moveTimer = null;

// Đặt mục tiêu ở tọa độ top/left ngẫu nhiên trong #arena
function moveTarget() {
  const maxLeft = arena.clientWidth - target.offsetWidth;
  const maxTop = arena.clientHeight - target.offsetHeight;
  target.style.left = Math.floor(Math.random() * (maxLeft + 1)) + 'px';
  target.style.top = Math.floor(Math.random() * (maxTop + 1)) + 'px';
}

function restartMoveTimer() {
  clearInterval(moveTimer);
  moveTimer = setInterval(moveTarget, MOVE_INTERVAL);
}

// Đọc thời gian tùy chọn, giới hạn trong khoảng cho phép
function readGameTime() {
  let t = parseInt(timeInput.value, 10);
  if (isNaN(t)) t = 30;
  t = Math.min(MAX_TIME, Math.max(MIN_TIME, t));
  timeInput.value = t;
  return t;
}

function startGame() {
  score = 0;
  timeLeft = readGameTime();
  playing = true;
  scoreEl.textContent = score;
  timeEl.textContent = timeLeft;
  timeEl.classList.remove('low');
  resultEl.style.display = 'none';
  arena.classList.remove('locked');
  startBtn.disabled = true;
  timeInput.disabled = true;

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
  resultEl.style.display = 'flex';
  startBtn.disabled = false;
  startBtn.textContent = 'Chơi lại';
  timeInput.disabled = false;
}

// Click trúng mục tiêu: +1 điểm, đổi vị trí ngay, tính lại 1 giây
target.addEventListener('click', (e) => {
  e.stopPropagation();
  if (!playing) return;
  score++;
  scoreEl.textContent = score;
  moveTarget();
  restartMoveTimer();
});

// Đổi màu nền #arena ngẫu nhiên (màu sáng để mục tiêu đỏ vẫn dễ thấy)
colorBtn.addEventListener('click', () => {
  const hue = Math.floor(Math.random() * 360);
  arena.style.backgroundColor = `hsl(${hue}, 60%, 80%)`;
});

// Hiện / ẩn mã sinh viên
playerBtn.addEventListener('click', () => {
  playerInfo.hidden = !playerInfo.hidden;
});

startBtn.addEventListener('click', startGame);
