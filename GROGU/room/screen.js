const grid = document.querySelector('#grid');
const statusText = document.querySelector('#status');
const restart = document.querySelector('#restart');
const TILE_COUNT = 24;

let wrong=0, restarts=0;
function newGame() {
  grid.replaceChildren();
  statusText.textContent = '그로구를 찾아 클릭하세요.';
  const groguIndex = Math.floor(Math.random() * TILE_COUNT);
  let found = false;

  for (let i = 0; i < TILE_COUNT; i++) {
    const isGrogu = i === groguIndex;
    const tile = document.createElement('button');
    tile.className = 'tile';
    tile.type = 'button';
    tile.setAttribute('aria-label', `${i + 1}번 캐릭터`);

    const img = document.createElement('img');
    img.src = isGrogu ? 'babyyoda.svg' : 'yoda.svg';
    img.alt = '';
    tile.append(img);

    tile.addEventListener('click', () => {
      if (found) return;
      if (isGrogu) {
        found = true;
        tile.classList.add('found');
        statusText.textContent = '그로구를 찾았습니다!';
        window.parent.postMessage({ type: 'grogu-found', wrong, restarts }, '*');
      } else {
        wrong++;
        statusText.textContent = '요다예요. 다시 찾아보세요!';
      }
    });
    grid.append(tile);
  }
}

restart.addEventListener('click', ()=>{restarts++;newGame();});
newGame();
