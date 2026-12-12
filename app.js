// data/places.json 을 읽어 지역 버튼과 장소 카드를 그린다.
const regionsEl = document.getElementById('regions');
const cardsEl = document.getElementById('cards');

function showRegion(data, region) {
  for (const b of regionsEl.querySelectorAll('button')) {
    b.setAttribute('aria-pressed', String(b.textContent === region));
  }
  const places = data.places.filter(p => p.region === region);
  cardsEl.innerHTML = '';
  if (places.length === 0) {
    cardsEl.innerHTML = '<p class="empty">아직 등록된 곳이 없어요.</p>';
    return;
  }
  for (const p of places) {
    const card = document.createElement('article');
    card.className = 'card';
    card.innerHTML = `<span class="kind"></span><h2></h2><p></p><a target="_blank" rel="noopener">참고한 곳</a>`;
    card.querySelector('.kind').textContent = p.kind;
    card.querySelector('h2').textContent = p.name;
    card.querySelector('p').textContent = p.desc;
    card.querySelector('a').href = p.source;
    cardsEl.appendChild(card);
  }
}

fetch('data/places.json')
  .then(r => r.json())
  .then(data => {
    for (const region of data.regions) {
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = region;
      b.addEventListener('click', () => showRegion(data, region));
      regionsEl.appendChild(b);
    }
    showRegion(data, data.regions[0]);
  })
  .catch(() => { cardsEl.innerHTML = '<p class="empty">장소 목록을 불러오지 못했어요.</p>'; });
