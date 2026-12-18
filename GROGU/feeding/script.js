const grogu = document.querySelector('#grogu');
const message = document.querySelector('#message');
const foods = document.querySelectorAll('.food');

foods.forEach(food => {
  function feed() {
    const d=Experience.update(d=>{const n=food.dataset.name;d.foods[n]=(d.foods[n]||0)+1;});
    const total=Experience.sum(d.foods);
    if(total>=20){grogu.src='assets/grogu-full.svg';grogu.alt='배부른 그로구';message.textContent='배불러요. 이제 그만!';return;}
    grogu.src = total>=15 ? 'assets/grogu-full.svg' : 'assets/grogu-food.svg';
    grogu.alt = total>=15 ? '조금 배부른 그로구' : `${food.dataset.name}을 먹는 그로구`;
    message.textContent = total>=15 ? "조금 배불러요…" : d.foods[food.dataset.name]>=8 ? "또 같은 음식이네요!" : `${food.dataset.name} 맛있어요!`;
    grogu.classList.remove('eating');
    void grogu.offsetWidth; // 연속 클릭해도 애니메이션 다시 시작
    grogu.classList.add('eating');
  }
  let start=null,ghost=null,suppress=false;
  food.addEventListener('pointerdown',e=>{start={x:e.clientX,y:e.clientY};food.setPointerCapture(e.pointerId);});
  food.addEventListener('pointermove',e=>{if(!start)return;if(!ghost&&Math.hypot(e.clientX-start.x,e.clientY-start.y)>8){ghost=food.querySelector('img').cloneNode();Object.assign(ghost.style,{position:'fixed',width:'80px',height:'80px',pointerEvents:'none',zIndex:100,transform:'translate(-50%,-50%)'});document.body.append(ghost);}if(ghost){ghost.style.left=e.clientX+'px';ghost.style.top=e.clientY+'px';}});
  food.addEventListener('pointerup',e=>{if(ghost){const r=grogu.getBoundingClientRect();if(e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom)feed();ghost.remove();ghost=null;suppress=true;setTimeout(()=>suppress=false,0);}start=null;});
  food.addEventListener('pointercancel',()=>{ghost?.remove();ghost=null;start=null;});
  food.addEventListener('click',()=>{if(!suppress)feed();});
});

const initialTotal=Experience.sum(Experience.read().foods);
if(initialTotal>=15){grogu.src='assets/grogu-full.svg';grogu.alt='배부른 그로구';message.textContent=initialTotal>=20?'배불러요. 이제 그만!':'조금 배불러요…';}

