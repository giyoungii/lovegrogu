// 레크 2.svg의 배치를 참고한 각 층별 그로구 위치 (%)
const floors = {
  1: {
    map: 'floor1.svg',
    grogus: [
      { image: 'grogu-bab.svg', x: 44, y: 49, width: 7.5, label: '먹이 주기', target: 'feeding' },
      { image: 'grogu-sleep.svg', x: 69.1, y: 44.9, width: 5.2, label: '잠자는 그로구', target: 'sleep' }
    ]
  },
  2: {
    map: 'floor2.svg',
    grogus: [
      { image: 'grogu.svg', x: 84, y: 50, width: 3.5, label: '조종석', target: 'cockpit' }
    ]
  }
};

const mapImage = document.querySelector('#floor-map');
const layer = document.querySelector('#grogu-layer');
const buttons = document.querySelectorAll('.floor-btn');

let currentFloor=1;
let roaming=null;
function showFloor(number) {
  currentFloor=Number(number);
  const floor = floors[number];
  mapImage.src = floor.map;
  mapImage.alt = `레이저 크레스트 ${number}층 도면`;
  layer.replaceChildren();

  floor.grogus.forEach(item => {
    const grogu = document.createElement('button');
    grogu.type = 'button';
    grogu.setAttribute('aria-label', item.label);
    const icon = document.createElement('img');
    icon.src = item.image;
    icon.alt = '';
    grogu.append(icon);
    grogu.addEventListener('click', () => { window.location.href = `../${item.target}/index.html`; });
    grogu.className = 'grogu';
    grogu.title = item.label;
    grogu.style.left = `${item.x}%`;
    grogu.style.top = `${item.y}%`;
    grogu.style.width = `${item.width}%`;
    layer.appendChild(grogu);
  });

  drawRoamer();
  updateProgress();
  buttons.forEach(button => {
    const selected = button.dataset.floor === String(number);
    button.classList.toggle('active', selected);
    button.setAttribute('aria-pressed', String(selected));
  });
}

buttons.forEach(button => {
  button.addEventListener('click', () => showFloor(button.dataset.floor));
});

const spots={1:[[17,46],[24,53],[37,48],[45,55],[55,48],[60,48]],2:[[38,43],[46,48],[55,48],[64,50],[74,49],[80,50]]};
let heading=0;
function drawRoamer(){
 const old=layer.querySelector('.roamer');
 if(!roaming || roaming.floor!==currentFloor){old?.remove();return;}
 if(old){const dx=(roaming.x-parseFloat(old.style.left))*layer.clientWidth,dy=(roaming.y-parseFloat(old.style.top))*layer.clientHeight; if(Math.hypot(dx,dy)>1){const angle=Math.atan2(dy,dx)*180/Math.PI;heading+=((angle-heading+540)%360)-180;old.style.setProperty('--heading',heading+'deg');old.classList.add('walking');clearTimeout(old.stopTimer);clearTimeout(old.moveTimer);old.moveTimer=setTimeout(()=>{old.style.left=roaming.x+'%';old.style.top=roaming.y+'%'},550);old.stopTimer=setTimeout(()=>old.classList.remove('walking'),5550);}return;}
 const b=document.createElement('button');b.className='grogu roamer';b.type='button';b.setAttribute('aria-label','돌아다니는 그로구');b.style.left=roaming.x+'%';b.style.top=roaming.y+'%';b.style.width='3.7%';b.style.setProperty('--heading',heading+'deg');
 const body=document.createElement('span');body.className='roamer-body';const img=document.createElement('img');img.src='grogu.svg';img.alt='';body.append(img);if(Experience.read().knob){const ball=document.createElement('span');ball.className='held-ball';body.append(ball);}b.append(body);b.onclick=()=>location.href='../play/index.html';layer.append(b);
}
function wander(){if(Math.random()<.035){roaming=null;}else{const floor=roaming&&Math.random()<.93?roaming.floor:1+Math.floor(Math.random()*2);const choices=spots[floor];const nearby=roaming&&roaming.floor===floor?choices.filter(([x,y])=>Math.hypot(x-roaming.x,y-roaming.y)<28&&Math.hypot(x-roaming.x,y-roaming.y)>2):choices;const [x,y]=(nearby.length?nearby:choices)[Math.floor(Math.random()*(nearby.length||choices.length))];roaming={floor,x,y};}drawRoamer();setTimeout(wander,roaming?5800+Math.random()*1800:1800+Math.random()*1800);}
showFloor(1);wander();

function updateProgress() {
  const done = ['feeding','sleep','cockpit','play','knob'].filter(k => sessionStorage.getItem('done-'+k) === '1');
  const progress = document.querySelector('#progress');
  progress.textContent = `체험 완료 ${done.length}/5`;
  document.querySelector('#finish').hidden = false;
}
