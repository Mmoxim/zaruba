const heroes = [
  {
    "id": "0",
    "name": "Капля",
    "art": "card0.webp",
    "picture": "art0.webp",
    "strength": 3,
    "rarity": "Обычная",
    "skill": "Я тебя могну",
    "effect": "При вскрытии снизьте силу каждого противника на крайней позиции на 1."
  },
  {
    "id": "1",
    "name": "Воронов",
    "art": "card1.webp",
    "picture": "art1.webp",
    "strength": 3,
    "rarity": "Редкая",
    "skill": "Сам придумал",
    "effect": "При вскрытии скопируйте способность одного уже вскрытого персонажа противника и примените её."
  },
  {
    "id": "2",
    "name": "Рус",
    "art": "card2.webp",
    "picture": "art2.webp",
    "strength": 4,
    "rarity": "Необычная",
    "skill": "Все же знают Руса",
    "effect": "При вскрытии можете поменять Руса местами с одним ещё не вскрытым союзником. Этот союзник получает плюс 1 к силе."
  },
  {
    "id": "3",
    "name": "Бойко",
    "art": "card3.webp",
    "picture": "art3.webp",
    "strength": 3,
    "rarity": "Обычная",
    "skill": "Ярость Бойки",
    "effect": "Получает плюс 3 к силе, если после применения остальных способностей её сила ниже силы противника напротив (игрока слева)."
  },
  {
    "id": "4",
    "name": "Вальпурга",
    "art": "card4.webp",
    "picture": "art4.webp",
    "strength": 4,
    "rarity": "Редкая",
    "skill": "Святая защита",
    "effect": "Один раз за раунд, когда противник пытается снизить силу союзных карт, отменяет эффект и получает плюс 1 к силе."
  },
  {
    "id": "5",
    "name": "Велес",
    "art": "card5.webp",
    "picture": "art5.webp",
    "strength": 4,
    "rarity": "Необычная",
    "skill": "Кара Велеса",
    "effect": "При вскрытии снизьте силу одного противника на 2."
  },
  {
    "id": "6",
    "name": "Гипер",
    "art": "card6.webp",
    "picture": "art6.webp",
    "strength": 3,
    "rarity": "Редкая",
    "skill": "Гипер-мотивация",
    "effect": "При вскрытии все остальные союзники получают плюс 1 к силе."
  },
  {
    "id": "7",
    "name": "Евпатий Коловрат",
    "art": "card7.webp",
    "picture": "art7.webp",
    "strength": 3,
    "rarity": "Легендарная",
    "skill": "Сила братства",
    "effect": "При вскрытии получает плюс 2 к силе за каждого вскрытого союзника на поле."
  },
  {
    "id": "8",
    "name": "Игорь Рыбалкин",
    "art": "card8.webp",
    "picture": "art8.webp",
    "strength": 3,
    "rarity": "Необычная",
    "skill": "Занятная история",
    "effect": "При вскрытии выберите один эффект: · Дайте одному союзнику плюс 2 к силе (себя выбирать нельзя). · Снизьте силу одного противника на 2."
  },
  {
    "id": "9",
    "name": "Казуб",
    "art": "card9.webp",
    "picture": "art9.webp",
    "strength": 4,
    "rarity": "Необычная",
    "skill": "Рокировка",
    "effect": "При вскрытии можете поменять местами любые две союзные (включая себя) или вражеские карты."
  },
  {
    "id": "10",
    "name": "Лёня Кроль",
    "art": "card10.webp",
    "picture": "art10.webp",
    "strength": 3,
    "rarity": "Обычная",
    "skill": "Боевое братство",
    "effect": "Получает плюс 1 к силе за каждого соседнего союзника."
  },
  {
    "id": "11",
    "name": "Локи",
    "art": "card11.webp",
    "picture": "art11.webp",
    "strength": 3,
    "rarity": "Обычная",
    "skill": "Хитрый ход",
    "effect": "Получает плюс 2 к силе, если находится на крайней позиции."
  },
  {
    "id": "12",
    "name": "Лобач",
    "art": "card12.webp",
    "picture": "art12.webp",
    "strength": 4,
    "rarity": "Редкая",
    "skill": "Оберег из-за кулис",
    "effect": "При вскрытии выбираете одного союзника. До конца раунда тот не может терять силу и не может быть перемещён способностями противника."
  },
  {
    "id": "13",
    "name": "Надежда",
    "art": "card13.webp",
    "picture": "art13.webp",
    "strength": 4,
    "rarity": "Обычная",
    "skill": "Вера, Надежда, Любовь",
    "effect": "При вскрытии выбираете одного соседнего союзника. До конца раунда тот не может терять силу от способностей противника и получает плюс 1 к силе."
  },
  {
    "id": "14",
    "name": "Саня Ф",
    "art": "card14.webp",
    "picture": "art14.webp",
    "strength": 3,
    "rarity": "Необычная",
    "skill": "Ф - от слова...",
    "effect": "При вскрытии выберите один эффект: · Снизьте силу одного противника на 2. · Поменяйте местами две карты оппонента."
  },
  {
    "id": "15",
    "name": "Хель",
    "art": "card15.webp",
    "picture": "art15.webp",
    "strength": 4,
    "rarity": "Обычная",
    "skill": "Смерть не страшна",
    "effect": "Получает плюс 2 к силе, если базовая сила противника напротив (игрока слева) составляет 4 или больше."
  },
  {
    "id": "16",
    "name": "Якуш",
    "art": "card16.webp",
    "picture": "art16.webp",
    "strength": 3,
    "rarity": "Обычная",
    "skill": "Сласть для ушей",
    "effect": "При вскрытии повысьте силу одному союзнику на 2."
  },
  {
    "id": "17",
    "name": "Рерих",
    "art": "card17.webp",
    "picture": "art17.webp",
    "strength": 3,
    "rarity": "Легендарная",
    "skill": "Великий и могучий",
    "effect": "При вскрытии выберите один эффект: · Снизьте силу одного противника на 3. · Повысьте силу всем союзникам на 1 (включая себя)."
  }
];
const $ = selector => document.querySelector(selector);
const rarities = ['Все', 'Легендарная', 'Редкая', 'Необычная', 'Обычная'];
heroes.sort((a, b) => rarities.indexOf(a.rarity) - rarities.indexOf(b.rarity));
let filter = 'Все';
function matchesHero(hero) {
  const strength = $('#strength').value;
  return (filter === 'Все' || hero.rarity === filter) && (!strength || hero.strength === Number(strength));
}
$('#strength').onchange = render;
function render() {
  $('#empty').hidden = heroes.some(matchesHero);
  $('#cards').innerHTML = heroes.filter(matchesHero).map(hero => `<article class="card">
    <button type="button" class="portrait-button" data-id="${hero.id}" aria-haspopup="dialog" aria-label="Увеличить карточку: ${hero.name}"><img class="portrait" loading="lazy" src="./assets/${hero.art}" alt="${hero.name}"></button>
    <div class="info"><span class="meta">${hero.rarity} · Сила ${hero.strength}</span><h3>${hero.name}</h3>
    <p><strong>${hero.skill}:</strong> ${hero.effect}</p></div></article>`).join('');

}
for (const rarity of rarities) {
  const button = document.createElement('button');
  button.textContent = rarity;
  button.setAttribute('aria-pressed', String(rarity === filter));
  button.onclick = () => {
    if (filter === rarity) return;
    filter = rarity;
    for (const item of $('.filters').children) item.setAttribute('aria-pressed', String(item === button));
    render();
  };
  $('.filters').append(button);
}
const viewer = $('#viewer');
const gallery = heroes.map(h=>[h.picture,h.name]);
gallery.push(['back.webp','Рубашка «Зарубы»']);
for (const [file, caption] of gallery) {
  const button = document.createElement('button');
  button.innerHTML = `<img loading="lazy" src="./assets/${file}" alt="${caption}">`;
  button.onclick = () => {
    activeHero = null;
    $('#tools').hidden = true;
    showImage(file, caption);
    viewer.showModal();
  };
  $('#gallery').append(button);
}
$('#close').onclick = () => $('#viewer').close();
render();
let activeHero = null;
let artwork = false;
const motion = matchMedia('(prefers-reduced-motion: no-preference)');
const full = $('#full');
function showImage(file, name) {
  full.src = './assets/' + file;
  full.alt = name;
  $('#caption').textContent = name;
}
function displayHero() {
  const file = artwork ? gallery.find(([, name]) => name === activeHero.name)[0] : activeHero.art;
  showImage(file, activeHero.name);
  $('#art-mode').setAttribute('aria-pressed', String(artwork));
  $('#card-mode').setAttribute('aria-pressed', String(!artwork));
}
function setMode(next) {
  if (artwork === next) return;
  artwork = next;
  displayHero();
  if (motion.matches) full.animate([
    {clipPath: 'circle(33% at 50% 50%)', opacity: .65},
    {clipPath: 'circle(75% at 50% 50%)', opacity: 1}
  ], {duration: 360, easing: 'ease-out'});
}
$('#cards').addEventListener('click', event => {
  const button = event.target.closest('.portrait-button');
  if (!button) return;
  const from = button.getBoundingClientRect();
  activeHero = heroes.find(hero => hero.id === button.dataset.id);
  artwork = false;
  $('#tools').hidden = false;
  displayHero();
  viewer.showModal();
  if (motion.matches) {
    const to = $('#frame').getBoundingClientRect();
    const x = from.x + from.width/2 - to.x - to.width/2;
    const y = from.y + from.height/2 - to.y - to.height/2;
    full.animate([{transform: 'translate('+x+'px,'+y+'px) scale('+from.width/to.width+')'}, {transform:'none'}], {duration:300,easing:'ease-out'});
  }
});
function stepHero(direction) {
  const visible = heroes.filter(matchesHero);
  const index = visible.indexOf(activeHero);
  activeHero = visible[(index + direction + visible.length) % visible.length];
  displayHero();
}
$('#prev').onclick = () => stepHero(-1);
$('#next').onclick = () => stepHero(1);
$('#card-mode').onclick = () => setMode(false);
$('#art-mode').onclick = () => setMode(true);
viewer.addEventListener('click', event => {
  if (event.target === viewer || event.target === $('#frame')) viewer.close();
});
viewer.addEventListener('keydown', event => {
  if (!activeHero) return;
  if (event.key === 'ArrowLeft') stepHero(-1);
  if (event.key === 'ArrowRight') stepHero(1);
});
let touch;
viewer.addEventListener('touchstart', event => { touch = event.touches[0]; }, {passive:true});
viewer.addEventListener('touchend', event => {
  if (!activeHero || !touch) return;
  const dx = event.changedTouches[0].clientX - touch.clientX;
  const dy = event.changedTouches[0].clientY - touch.clientY;
  if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) stepHero(dx < 0 ? 1 : -1);
  touch = null;
});

const twilight = document.querySelector('.twilight');
const stage = twilight.querySelector('.twilight-stage');
const print = document.querySelector('.twilight-print');
const clamp = value => Math.max(0, Math.min(1, value));
let framePending = false;
function paintTwilight() {
  framePending = false;
  if (!motion.matches) {
    twilight.removeAttribute('style'); print.style.removeProperty('--shine');
    return;
  }
  const bounds = stage.getBoundingClientRect();
  const progress = clamp((innerHeight - bounds.top) / (innerHeight + bounds.height));
  const first = clamp((progress - .14) / .20);
  const second = clamp((progress - .20) / .20);
  twilight.style.setProperty('--drift', (progress - .5) * 36 + 'px');
  twilight.style.setProperty('--reveal', first);
  twilight.style.setProperty('--rise', (1-first)*24 + 'px');
  twilight.style.setProperty('--second', second);
  twilight.style.setProperty('--delay-rise', (1-second)*24 + 'px');
  const stamp = print.getBoundingClientRect();
  const light = clamp((innerHeight - stamp.top) / (innerHeight + stamp.height));
  print.style.setProperty('--shine', (light * 260 - 130) + '%');
}
function scheduleTwilight() {
  if (framePending) return;
  framePending = true;
  requestAnimationFrame(paintTwilight);
}
window.addEventListener('scroll', scheduleTwilight, {passive:true});
window.addEventListener('resize', scheduleTwilight);
motion.addEventListener('change', scheduleTwilight);
paintTwilight();


// Flag centers in the desktop and mobile paintings, measured in source pixels.
const desktopLayout = matchMedia('(min-width:768px)');
const storyHeading = document.querySelector('.twilight-heading h2');
function alignLandscape() {
  const bounds = storyHeading.getBoundingClientRect();
  const center = window.scrollY + bounds.top + bounds.height / 2;
  const flag = desktopLayout.matches ? 6080 / 1920 : 1120 / 1080;
  const top = center - document.documentElement.clientWidth * flag;
  const ground = desktopLayout.matches ? 7200 / 1920 : 1630 / 1080;
  document.body.style.setProperty('--ground-top', Math.round(top + document.documentElement.clientWidth * ground) + 'px');
  document.body.style.setProperty('--landscape-top', Math.round(top) + 'px');
}
const landscapeObserver = new ResizeObserver(alignLandscape);
for (const section of document.querySelectorAll('main section, .twilight-ending')) landscapeObserver.observe(section);
window.addEventListener('resize', alignLandscape);
alignLandscape();

function switchRules(multi) {
  $('#duel').hidden = multi;
  $('#multi').hidden = !multi;
  $('#classic').setAttribute('aria-pressed',String(!multi));
  $('#great').setAttribute('aria-pressed',String(multi));
}
$('#classic').onclick = () => switchRules(false);
$('#great').onclick = () => switchRules(true);
const players = $('#players');
const size = $('#size');
function setupNames() {
  if (!players.validity.valid) return;
  const names = $('#names');
  while (names.children.length > Number(players.value)) names.lastChild.remove();
  while (names.children.length < Number(players.value)) {
    const field = document.createElement('input');
    field.placeholder = 'Игрок ' + (names.children.length + 1);
    field.setAttribute('aria-label',field.placeholder);
    field.maxLength = 32;
    names.append(field);
  }
}
function duration() {
  $('#length').textContent = size.disabled ? 'До 3 раундов' : 'Раундов — ' + Number(size.value)/3;
}
$('#mode').onchange = () => {
  const classic = $('#mode').selectedIndex === 0;
  players.disabled = size.disabled = classic;
  players.min = players.value = classic ? 2 : 3;
  size.value = 9;
  setupNames();
  duration();
};
players.onchange = setupNames;
size.onchange = duration;
setupNames();
duration();
const key = 'zaruba.match.v1';
let game = null;
let editing = 0;
try { game = JSON.parse(localStorage.getItem(key)); } catch {}
function save() {
  try { localStorage.setItem(key, JSON.stringify(game)); }
  catch { $('#storage').textContent = 'Браузер не сохранил партию. Оставьте вкладку открытой.'; }
}
$('#setup').onsubmit = event => {
  event.preventDefault();
  setupNames();
  game = {names:Array.from($('#names').children, input=>input.value.trim() || input.placeholder), limit:Number(size.value)/3, results:[]};
  save();
  draw();
};
function summarize(results) {
  const points = game.names.map(()=>0);
  const sums = game.names.map(()=>0);
  for (const row of results) {
    row.forEach((power,i)=>{
      sums[i] += power;
      points[i] += row.filter(other=>other < power).length;
    });
  }
  const classic = points.length === 2;
  const best = Math.max(...points);
  const done = results.length === game.limit || (classic && best >= 2);
  let leaders = points.map((_,i)=>i).filter(i=>points[i] === best);
  if (done && !classic) {
    const highest = Math.max(...leaders.map(i=>sums[i]));
    leaders = leaders.filter(i=>sums[i] === highest);
  }
  const winners = leaders.map(i=>game.names[i]).join(', ');
  let title = (leaders.length === 1 ? 'Лидирует ' : 'Делят первое место — ') + winners;
  if (!results.length) title = 'Начало партии';
  if (done) title = leaders.length === 1 ? 'Победа — ' + winners : classic ? 'Ничья' : 'Разделили победу — ' + winners;
  return {points,sums,done,title};
}
function draw(index) {
  $('#setup').hidden = !!game;
  $('#match').hidden = !game;
  if (!game) return;
  const {results,names,limit} = game;
  const {points,sums,done,title} = summarize(results);
  $('#status').textContent = title;
  $('#totals').replaceChildren();
  names.forEach((name,i)=>{
    const line = document.createElement('p');
    line.textContent = name + ' · ' + (names.length===2?'побед ':'очков ') + points[i] + ' · суммарная сила ' + sums[i];
    $('#totals').append(line);
  });
  $('#rounds').replaceChildren();
  results.forEach((row,i)=>{
    const button = document.createElement('button');
    button.textContent = 'Исправить раунд ' + (i+1);
    button.onclick = ()=>draw(i);
    $('#rounds').append(button);
  });
  editing = index ?? results.length;
  $('#record').hidden = done && index === undefined;
  if ($('#record').hidden) return;
  $('#turn').textContent = 'Раунд ' + (editing+1) + ' из ' + limit + ' · начинает ' + names[editing % names.length];
  $('#values').replaceChildren();
  names.forEach((name,i)=>{
    const label = document.createElement('label');
    label.textContent = name;
    const field = document.createElement('input');
    field.type = 'number';
    field.required = true;
    field.placeholder = 'Сила';
    field.value = results[editing]?.[i] ?? '';
    label.append(field);
    $('#values').append(label);
  });
}
$('#record').onsubmit = event=>{
  event.preventDefault();
  const rows = game.results.slice();
  rows[editing] = Array.from($('#values').children,label=>label.lastChild.valueAsNumber);
  if (rows.length === 3 && summarize(rows.slice(0,2)).done) {
    if (!confirm('После исправления партия завершится во втором раунде. Убрать третий раунд?')) return;
    rows.pop();
  }
  game.results = rows;
  save();
  draw();
};
$('#reset').onclick = ()=>{
  if (!confirm('Начать новую партию и сбросить текущий счёт?')) return;
  game = null;
  save();
  draw();
};
draw();

const modeDetails = document.querySelector('#modes details');
function openModes() {
  modeDetails.open = true;
}
document.querySelector('nav a[href="#modes"]').addEventListener('click', openModes);
function revealLinkedModes() {
  if (location.hash === '#modes') openModes();
}
window.addEventListener('hashchange', revealLinkedModes);
revealLinkedModes();
