const grogu = document.querySelector('#grogu');
const touch = document.querySelector('#touch');
const reaction = document.querySelector('#reaction');
const scene = document.querySelector('#scene');
let busy = false;
let history = [];
let messageTimer;

function react(type) {
  const d = Experience.read();
  if (d.touches + 2*d.noise >= 20) {
    clearTimeout(messageTimer);
    grogu.classList.remove('turn', 'annoyed');
    grogu.src = 'awake.svg';
    reaction.textContent = '결국 잠에서 깼어요!';
    reaction.classList.add('show');
    busy = false;
    return;
  }
  if (busy) return;
  busy = true;
  const isTouch = type === 'turn';
  grogu.classList.remove('turn', 'annoyed');
  void grogu.offsetWidth; // 같은 애니메이션을 다시 실행하기 위한 초기화
  grogu.classList.add(isTouch ? 'turn' : 'annoyed');
  reaction.textContent = isTouch ? '으응…' : Experience.read().touches+2*Experience.read().noise>=10 ? '이제 정말 자고 싶어요!' : '으으… 조용히 해줘…';
  reaction.classList.add('show');
  clearTimeout(messageTimer);
  const duration = isTouch ? 950 : 1400;
  messageTimer = setTimeout(() => {
    grogu.classList.remove('turn', 'annoyed');
    reaction.classList.remove('show');
    grogu.src = 'grogu.svg';
    busy = false;
  }, duration);
}

touch.addEventListener('click', () => {const d=Experience.update(d=>d.touches++);react(d.touches+2*d.noise>=10?'annoyed':'turn');});

// 최근 0.6초 동안 마우스가 이동한 거리를 합산합니다.
scene.addEventListener('pointermove', (event) => {
  if (event.pointerType !== 'mouse' || busy) return;
  const now = performance.now();
  history.push({ x: event.clientX, y: event.clientY, t: now });
  history = history.filter(point => now - point.t <= 600);
  let distance = 0;
  for (let i = 1; i < history.length; i++) {
    distance += Math.hypot(history[i].x - history[i - 1].x, history[i].y - history[i - 1].y);
  }
  if (distance > Math.min(scene.clientWidth * 0.9, 650)) {
    history = [];
    Experience.update(d=>d.noise++);
    react('annoyed');
  }
});
scene.addEventListener('pointerleave', () => { history = []; });

if (Experience.read().touches + 2*Experience.read().noise >= 20) react('annoyed');
