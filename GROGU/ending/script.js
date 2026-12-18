// 두 공간을 전환하고, 클릭한 물건의 기억을 보여주는 코드입니다.
const kitchen = document.querySelector('#kitchen');
const bedroom = document.querySelector('#bedroom');
const kitchenButton = document.querySelector('#toKitchen');
const bedroomButton = document.querySelector('#toBedroom');
const modal = document.querySelector('#modal');

function switchRoom(name) {
  const isKitchen = name === 'kitchen';
  kitchen.classList.toggle('active', isKitchen);
  bedroom.classList.toggle('active', !isKitchen);
  kitchenButton.hidden = isKitchen;
  bedroomButton.hidden = !isKitchen;
}
kitchenButton.addEventListener('click', () => switchRoom('kitchen'));
bedroomButton.addEventListener('click', () => switchRoom('bedroom'));

const memories = {
  fridge: {
    label: 'MEMORY 01 / FEEDING', title: '냉장고 안의 간식',
    visual: '<div class="food-items"><span>🫐</span><span>🍪</span><span>🐸</span></div>',
    text: '그로구에게 먹이를 주던 순간. 냉장고에는 그때를 떠올리게 하는 간식들이 남아 있습니다.'
  },
  laptop: {
    label: 'MEMORY 02 / JOURNEY', title: '노트북 속 기록',
    visual: '<div class="laptop-screen">&gt; GROGU FOUND ✓<br>&gt; FEEDING MEMORY SAVED<br>&gt; COCKPIT MEMORY SAVED<br>&gt; SLEEP MEMORY SAVED</div>',
    text: '처음 이 노트북에서 그로구를 찾았습니다. 가상 세계에서 보낸 시간은 화면 속 기록으로 남았습니다.'
  },
  bed: {
    label: 'MEMORY 03 / SLEEP', title: '잠깐의 낮잠',
    visual: '<div class="bed-symbol">☾</div>',
    text: '잠든 그로구를 깨웠던 순간. 지금 침대에는 그로구 대신 그때의 기억만 남아 있습니다.'
  }
};
let memoryTimer;
function openMemory(name) {
  const memory = memories[name];
  document.querySelector('#modalLabel').hidden = true;
  document.querySelector('#modalTitle').textContent = memory.title;
  document.querySelector('#modalVisual').innerHTML = memory.visual;
  document.querySelector('#modalText').textContent = memory.text;
  modal.hidden = false;
  if (name === 'bed' && outcome.levels[2] === 2) {
    const ghost = document.querySelector('#memory');
    ghost.classList.add('show');
    clearTimeout(memoryTimer);
    memoryTimer = setTimeout(() => ghost.classList.remove('show'), 2000);
  }
}
// 세 물건에 클릭 이벤트를 연결합니다.
document.querySelectorAll('[data-action]').forEach(button => {
  button.addEventListener('click', () => openMemory(button.dataset.action));
});
function closeMemory() { modal.hidden = true; }
document.querySelector('#closeModal').addEventListener('click', closeMemory);
document.querySelector('#continue').addEventListener('click', closeMemory);
document.querySelector('#shade').addEventListener('click', closeMemory);
document.addEventListener('keydown', event => { if (event.key === 'Escape') closeMemory(); });

const record=Experience.read(), outcome=Experience.score(record);
const arrival=document.querySelector('#arrival');
arrival.hidden=true; // 캐릭터는 방 SVG에 이미 포함되어 있으므로 중복 표시하지 않음
const [found,fed,rested,controlled]=outcome.levels;
const foodNames={'파란 마카롱':'macaron','개구리':'frog','문어':'octopus','거미':'spider'};
const favorite=Object.entries(record.foods).sort((a,b)=>b[1]-a[1])[0]?.[0];
kitchen.querySelector('img').src=fed?`kitchen-${foodNames[favorite]||'nofood'}${fed===1?'-mid':''}.svg`:'kitchen-empty.svg';
bedroom.querySelector('img').src=`bedroom-level-${found}${rested}.svg`;
// 새 SVG를 확실히 불러오고, 개별 연결 상태를 표시합니다.
for (const scene of [kitchen, bedroom]) {
  const img=scene.querySelector('img');
  img.src=img.getAttribute('src')+'?v=opacity25';
}
const count=outcome.levels.filter(Boolean).length;
document.querySelector('#connection').textContent=`먹이 ${outcome.rates[1]}% · 수면 ${outcome.rates[2]}% · 발견 ${outcome.rates[0]}% · 조종 ${outcome.rates[3]}%`;
const foods=Object.entries(record.foods).filter(([n,c])=>c>0&&foodNames[n]);
const snacks=foods.map(([n])=>`<img src="../feeding/assets/${foodNames[n]}.svg" alt="${n}">`).join('');
memories.fridge.visual=`<div class="fridge-interior"><div class="fridge-shelf shelf-top">${snacks}</div><div class="fridge-shelf shelf-bottom">${snacks}</div>${fed?`<div class="fridge-eater" style="opacity:${fed===1?.25:1}"><img src="fridge-grogu.svg" alt="먹고 있는 그로구">${favorite&&foodNames[favorite]?`<img class="fridge-bite" src="../feeding/assets/${foodNames[favorite]}.svg" alt="">`:''}</div>`:''}</div>`;
memories.fridge.text=foods.length?foods.map(([n,c])=>n+' '+c+'개').join(' · '):'먹이를 주지 않았습니다.';
memories.laptop.visual='<div class="laptop-screen">그로구 찾기'+(sessionStorage.getItem('done-cockpit')==='1'?'<br>우주선 조종':'')+(record.destination?'<br>방문한 행성: '+Object.keys(record.planets||{}).join(', '):'')+(record.knob?'<br>은색 공 발견':'')+(record.play?'<br>그로구와 놀기':'')+'</div>';
memories.laptop.text='버튼 조작 '+outcome.buttons+'회 · 조종간 조작 '+record.drags+'회';
memories.bed.visual='';
memories.bed.text=sessionStorage.getItem('done-sleep')==='1'?`그로구 건드리기 ${record.touches}회 · 소란 ${record.noise}회`:'수면 체험을 하지 않았습니다.';

// All four scored experiences must be fully visible; bonus experiences are not required.
if (outcome.levels.every(level => level === 2)) {
  for (const [scene, name] of [[kitchen, 'kitchen'], [bedroom, 'bedroom']]) {
    const goods = document.createElement('img');
    goods.className = 'room-goods';
    goods.src = `goods-${name}.svg`;
    goods.alt = '';
    goods.setAttribute('aria-hidden', 'true');
    scene.append(goods);
  }
}
