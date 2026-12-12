// data/places.json 을 읽어 지역 버튼과 장소 카드를 그린다.
// 화면 규칙은 docs/화면기획서.md 를 따른다.
const regionsEl = document.getElementById('regions');
const titleEl = document.getElementById('result-title');
const statusEl = document.getElementById('status');
const cardsEl = document.getElementById('cards');
const APP_TITLE = '주말 어디갈까';

let data = null;

function regionFromHash() {
  const name = decodeURIComponent(location.hash.slice(1));
  return data.regions.includes(name) ? name : data.regions[0];
}

function setStatus(text, withRetry = false) {
  statusEl.textContent = text;
  if (withRetry) {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = '다시 시도';
    b.addEventListener('click', load);
    statusEl.append(document.createElement('br'), b);
  }
}

function makeCard(p) {
  const li = document.createElement('li');
  li.className = 'card';

  const kind = document.createElement('span');
  kind.className = 'kind';
  kind.textContent = p.kind;

  const h3 = document.createElement('h3');
  h3.textContent = p.name;

  const desc = document.createElement('p');
  desc.textContent = p.desc;

  const a = document.createElement('a');
  a.href = p.source;
  a.target = '_blank';
  a.rel = 'noopener';
  a.textContent = '위키백과에서 보기 ↗';
  a.setAttribute('aria-label', `${p.name} 위키백과에서 보기, 새 창`);

  li.append(kind, h3, desc, a);
  return li;
}

function render(region) {
  for (const b of regionsEl.querySelectorAll('button')) {
    b.setAttribute('aria-pressed', String(b.dataset.region === region));
  }
  const places = data.places.filter(p => p.region === region);
  titleEl.textContent = `${region} 여행지 ${places.length}곳`;
  document.title = `${region} | ${APP_TITLE}`;
  cardsEl.replaceChildren(...places.map(makeCard));
  setStatus(places.length ? '' : `${region}에는 아직 등록된 곳이 없어요. 곧 채울 예정입니다.`);
}

function choose(region) {
  const hash = '#' + encodeURIComponent(region);
  if (location.hash !== hash) history.pushState(null, '', hash);
  render(region);
}

function buildButtons() {
  regionsEl.replaceChildren(...data.regions.map(region => {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = region;
    b.dataset.region = region;
    b.setAttribute('aria-pressed', 'false');
    b.addEventListener('click', () => choose(region));
    return b;
  }));
}

async function load() {
  titleEl.textContent = '';
  cardsEl.replaceChildren();
  setStatus('장소를 불러오는 중입니다.');
  try {
    const res = await fetch('data/places.json');
    if (!res.ok) throw new Error(res.status);
    data = await res.json();
    buildButtons();
    render(regionFromHash());
  } catch (e) {
    titleEl.textContent = '장소를 불러오지 못했습니다';
    const hint = location.protocol === 'file:'
      ? ' 파일을 바로 열면 브라우저가 데이터를 막습니다. 미리 보기 서버(예: python3 -m http.server 8000)로 열어 주세요.'
      : ' 잠시 뒤 다시 시도해 주세요.';
    setStatus('장소 목록을 읽지 못했어요.' + hint, true);
  }
}

window.addEventListener('popstate', () => { if (data) render(regionFromHash()); });
window.addEventListener('hashchange', () => { if (data) render(regionFromHash()); });

load();
