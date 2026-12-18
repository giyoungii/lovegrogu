const area=document.querySelector('#area'),grogu=document.querySelector('#grogu'),toy=document.querySelector('#toy'),cursor=document.querySelector('#cursor');
const hasBall=Experience.read().knob;
let dragging=false,busy=false,inside=false,nearSince=0,holdTimer;
let pointer={x:innerWidth*.2,y:innerHeight*.7},shown={...pointer};
function reward(){Experience.update(d=>d.play=Math.min(5,(d.play||0)+1));sessionStorage.setItem('done-play','1');grogu.classList.remove('nibble');void grogu.offsetWidth;grogu.classList.add('nibble');grogu.src='../feeding/assets/grogu-food.svg';setTimeout(()=>grogu.src='../feeding/assets/grogu-bab.svg',650);}
function mouth(){const r=grogu.getBoundingClientRect();const h=Math.min(r.height,r.width*grogu.naturalHeight/(grogu.naturalWidth||1));return {x:r.left+r.width*.5,y:r.top+(r.height-h)/2+h*.49};}
function resetToy(){toy.style.left='22%';toy.style.top='73%';grogu.style.rotate='0deg';}
if(hasBall){
 toy.hidden=false;
 toy.addEventListener('pointerdown',e=>{if(busy)return;dragging=true;toy.setPointerCapture(e.pointerId);holdTimer=setTimeout(()=>{if(!dragging)return;dragging=false;busy=true;grogu.style.rotate='0deg';const w=grogu.clientWidth,h=grogu.clientHeight,ratio=grogu.naturalWidth/grogu.naturalHeight,aw=Math.min(w,h*ratio),ah=aw/ratio;toy.style.transition='left .55s,top .55s';toy.style.left=(innerWidth/2+aw*(.91-.5))+'px';toy.style.top=(innerHeight/2+ah*(.35-.5))+'px';setTimeout(()=>{Experience.update(d=>d.play=Math.min(5,(d.play||0)+1));sessionStorage.setItem('done-play','1');setTimeout(()=>{toy.style.transition='';resetToy();busy=false},1400)},550)},1800)});
 toy.addEventListener('pointermove',e=>{if(!dragging)return;toy.style.left=e.clientX+'px';toy.style.top=e.clientY+'px';grogu.style.rotate=((e.clientX-innerWidth/2)/innerWidth*12)+'deg'});
 toy.addEventListener('pointerup',e=>{clearTimeout(holdTimer);if(!dragging)return;dragging=false;const r=grogu.getBoundingClientRect();if(e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom)reward();resetToy()});
 toy.addEventListener('pointercancel',()=>{clearTimeout(holdTimer);dragging=false;if(!busy)resetToy()});toy.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();reward()}});
}else{
 document.body.classList.add('force');cursor.classList.add('gone');
 area.addEventListener('pointermove',e=>{pointer={x:e.clientX,y:e.clientY};if(!inside&&!busy){shown={...pointer};cursor.classList.remove('gone')}inside=true});
 area.addEventListener('pointerleave',()=>{inside=false;nearSince=0;cursor.classList.add('gone')});
 function frame(t){const m=mouth();if(inside&&!busy){const dist=Math.hypot(pointer.x-m.x,pointer.y-m.y);if(inside){if(!nearSince)nearSince=t;const pull=Math.min(1,(t-nearSince)/1100);shown.x+=(pointer.x*(1-pull)+m.x*pull-shown.x)*.16;shown.y+=(pointer.y*(1-pull)+m.y*pull-shown.y)*.16;grogu.style.rotate=((shown.x-m.x)/100)+'deg';if(pull===1&&Math.hypot(shown.x-m.x,shown.y-m.y)<12){busy=true;cursor.classList.add('gone');reward();setTimeout(()=>{busy=false;nearSince=0;shown={...pointer};if(inside)cursor.classList.remove('gone')},1300)}}else{nearSince=0;shown.x+=(pointer.x-shown.x)*.4;shown.y+=(pointer.y-shown.y)*.4;grogu.style.rotate='0deg'}}cursor.style.left=shown.x+'px';cursor.style.top=shown.y+'px';requestAnimationFrame(frame)}requestAnimationFrame(frame);
}
