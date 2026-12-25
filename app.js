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
    "effect": "Отменяет первую попытку противника снизить силу героев вашей дружины и получает плюс 1 к силе."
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
    "effect": "При вскрытии можете поменять местами любые две карты в своей дружине или в дружине одного соперника."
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
    "effect": "При вскрытии выберите одного союзника. До конца раунда тот не может терять силу и не может быть перемещён способностями противника."
  },
  {
    "id": "13",
    "name": "Надежда",
    "art": "card13.webp",
    "picture": "art13.webp",
    "strength": 4,
    "rarity": "Обычная",
    "skill": "Вера, Надежда, Любовь",
    "effect": "При вскрытии выберите одного соседнего союзника. До конца раунда тот не может терять силу от способностей противника и получает плюс 1 к силе."
  },
  {
    "id": "14",
    "name": "Саня Ф",
    "art": "card14.webp",
    "picture": "art14.webp",
    "strength": 3,
    "rarity": "Необычная",
    "skill": "Ф — от слова…",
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
    "effect": "При вскрытии повысьте силу одного союзника на 2."
  },
  {
    "id": "17",
    "name": "Рерих",
    "art": "card17.webp",
    "picture": "art17.webp",
    "strength": 3,
    "rarity": "Легендарная",
    "skill": "Великий и могучий",
    "effect": "При вскрытии выберите один эффект: · Снизьте силу одного противника на 3. · Повысьте силу всех героев своей дружины на 1."
  }
];
const $ = selector => document.querySelector(selector);
const rarities = ['Все', 'Легендарная', 'Редкая', 'Необычная', 'Обычная'];
heroes.sort((a, b) => rarities.indexOf(a.rarity) - rarities.indexOf(b.rarity));
let filter = 'Все';
function matchesHero(hero) {
  return filter === 'Все' || hero.rarity === filter;
}
function render() {
  $('#empty').hidden = heroes.some(matchesHero);
  $('#cards').innerHTML = heroes.filter(matchesHero).map(hero => `<article class="card" data-rarity="${hero.rarity}">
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
$('#back').onclick = () => {
  activeHero = null;
  $('#tools').hidden = true;
  showImage('back.webp', 'Рубашка «Зарубы»');
  viewer.showModal();
};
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
  const file = artwork ? activeHero.picture : activeHero.art;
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

function switchRules(multi) {
  $('#duel').hidden = multi;
  $('#multi').hidden = !multi;
  $('#classic').setAttribute('aria-pressed',String(!multi));
  $('#great').setAttribute('aria-pressed',String(multi));
}
$('#classic').onclick = () => switchRules(false);
$('#great').onclick = () => switchRules(true);

if (motion.matches && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.animate([{opacity: .4, transform: 'translateY(14px)'}, {opacity: 1, transform: 'none'}], {duration: 420, easing: 'ease-out'});
      observer.unobserve(entry.target);
    }
  });
  document.querySelectorAll('.section h2, .modes article').forEach(item => observer.observe(item));
}
