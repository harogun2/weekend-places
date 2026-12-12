// Korea Unlocked. data/places.json 을 읽어 레벨 지도, 도시 상세, 레벨 안내를 그린다.
// 화면 규칙은 docs/화면기획서.md 를 따른다.
const $ = id => document.getElementById(id);
const APP = 'Korea Unlocked';
let data = null;
let current = null;

function el(tag, attrs = {}, ...kids) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === 'class') e.className = v;
    else if (k === 'html') e.innerHTML = v;
    else e.setAttribute(k, v);
  }
  for (const k of kids) if (k != null) e.append(k);
  return e;
}

function starsEl(level, big = false) {
  const s = el('span', { class: 'stars' + (big ? ' big' : ''), role: 'img', 'aria-label': `Difficulty ${level} out of 5` });
  for (let i = 1; i <= 5; i++) s.append(el('span', { class: i <= level ? 'on' : 'off', 'aria-hidden': 'true' }, i <= level ? '★' : '☆'));
  return s;
}

const levelName = n => data.levels.find(l => l.level === n).name;
const placesOf = id => data.places.filter(p => p.city === id);
const byLevel = () => [...data.cities].sort((a, b) => a.level - b.level);
const isCity = h => data.cities.some(c => c.id === h);
const hashId = () => decodeURIComponent(location.hash.slice(1)).toLowerCase();

function setStatus(box, text, retry = false) {
  box.textContent = text;
  if (retry) {
    const b = el('button', { type: 'button', class: 'retry' }, 'Try again');
    b.addEventListener('click', load);
    box.append(el('br'), b);
  }
}

function fillStats() {
  const nums = [data.cities.length, data.places.length, data.levels.length];
  const words = ['cities', 'spots', 'levels'];
  document.querySelector('.hero-stats').replaceChildren(...nums.map((n, i) => el('li', {}, el('b', {}, String(n)), ` ${words[i]}`)));
}

function buildLevels() {
  $('levels').replaceChildren(...byLevel().map(c => {
    const label = `${c.name}, level ${c.level} of 5, ${levelName(c.level)}. ${c.tagline}`;
    const b = el('button', { type: 'button', class: 'level-card', 'data-city': c.id, 'aria-pressed': 'false', 'aria-label': label },
      el('span', { class: 'art', 'aria-hidden': 'true', html: ART[c.landmark]('c-' + c.id) }),
      el('span', { class: 'body' },
        el('span', { class: 'lv' }, `LV.${c.level}`),
        starsEl(c.level),
        el('span', { class: 'name' }, c.name, el('span', { class: 'ko', lang: 'ko' }, c.nameKo)),
        el('span', { class: 'tag' }, c.tagline),
        el('span', { class: 'count' }, `${placesOf(c.id).length} spots`)),
      el('span', { class: 'picked', 'aria-hidden': 'true' }, '✓ Selected'));
    b.addEventListener('click', () => choose(c.id, true));
    return b;
  }));
}

function buildGuide() {
  $('guide').replaceChildren(...data.levels.map(l => {
    const where = byLevel().filter(c => c.level === l.level).map(c => c.name).join(', ');
    return el('tr', {},
      el('th', { scope: 'row' }, `LV.${l.level}`, el('span', { class: 'lvname' }, l.name)),
      el('td', {}, starsEl(l.level)),
      el('td', {}, l.rule, el('span', { class: 'where' }, where)));
  }));
}

// 음식은 장소가 아니므로 "여기로 가 주세요" 대신 식당에서 쓰는 문장을 보여 준다.
const ASK = {
  place: ['Show this to your driver or a local', '여기로 가 주세요.', '"Please take me here."'],
  food: ['Show this to the restaurant staff', '이거 주세요.', '"This one, please."'],
};

function showKorean(p) {
  const [hint, ask, askEn] = ASK[p.kind === 'Food' ? 'food' : 'place'];
  $('show-ko-hint').textContent = hint;
  $('show-ko-ask').textContent = ask;
  $('show-ko-ask-en').textContent = askEn;
  $('show-ko-name').textContent = p.nameKo;
  $('show-ko-en').textContent = p.name;
  $('show-ko').showModal();
}

function placeCard(p) {
  const ko = el('button', { type: 'button', class: 'show-btn', 'aria-label': `Show ${p.name} in Korean` }, 'Show in Korean');
  ko.addEventListener('click', () => showKorean(p));
  const wiki = el('a', { href: p.source, target: '_blank', rel: 'noopener', 'aria-label': `Read more about ${p.name} on Wikipedia${p.sourceLang ? ' in Korean' : ''}, opens in new tab` },
    `Wikipedia${p.sourceLang ? ' (Korean)' : ''} ↗`);
  return el('li', { class: 'place' },
    el('span', { class: 'kind' }, p.kind),
    el('h3', {}, p.name),
    el('p', { class: 'ko', lang: 'ko' }, p.nameKo),
    el('p', { class: 'desc' }, p.desc),
    el('p', { class: 'tip' }, el('b', {}, 'Fan tip '), p.tip),
    el('div', { class: 'actions' }, ko, wiki));
}

function render(id, scroll) {
  current = id;
  const c = data.cities.find(x => x.id === id);
  for (const b of $('levels').querySelectorAll('.level-card')) b.setAttribute('aria-pressed', String(b.dataset.city === id));
  $('city').hidden = false;
  $('city-art').innerHTML = ART[c.landmark]('d-' + c.id);
  $('city-level').textContent = `Level ${c.level}, ${levelName(c.level)}`;
  $('city-title').textContent = c.name;
  $('city-ko').textContent = c.nameKo;
  $('city-stars').replaceWith(Object.assign(starsEl(c.level, true), { id: 'city-stars' }));
  $('city-vibe').textContent = c.vibe;
  $('city-facts').replaceChildren(...[['Getting there', c.there], ['Getting around', c.around], ['English signs', c.english]]
    .map(([k, v]) => el('div', {}, el('dt', {}, k), el('dd', {}, v))));
  $('places').replaceChildren(...placesOf(id).map(placeCard));
  document.title = `${c.name}, Level ${c.level} | ${APP}`;
  if (scroll) {
    $('city').scrollIntoView({ block: 'start' });
    $('city-title').focus({ preventScroll: true });
  }
}

function choose(id, scroll) {
  if (location.hash !== '#' + id) history.pushState(null, '', '#' + id);
  render(id, scroll);
}

async function load() {
  setStatus($('status'), 'Loading the map…');
  try {
    const res = await fetch('data/places.json');
    if (!res.ok) throw new Error(res.status);
    data = await res.json();
    setStatus($('status'), '');
    fillStats();
    buildLevels();
    buildGuide();
    const h = hashId();
    render(isCity(h) ? h : (current || byLevel()[0].id), false);
  } catch (e) {
    const hint = location.protocol === 'file:'
      ? ' Browsers block data files opened directly from disk. Run a local server (for example python3 -m http.server 8000) and open it there.'
      : ' Please try again in a moment.';
    setStatus($('status'), "We couldn't load the map." + hint, true);
  }
}

$('skyline').innerHTML = ART.skyline();
// 메뉴나 건너뛰기 링크처럼 도시가 아닌 #주소로 갈 때는 고른 도시를 그대로 둔다.
window.addEventListener('popstate', () => {
  if (!data) return;
  const h = hashId();
  if (isCity(h)) render(h, false);
  else if (!h) render(byLevel()[0].id, false);
});
load();
