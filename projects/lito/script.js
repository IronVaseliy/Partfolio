const PRODUCTS = [
  // ПАСТИЛА — КЛАСИЧНІ СМАКИ
  {id:'p14',name:'Яблуко-м’ята',category:'pastila',label:'Пастила',price:145,weight:'100 г',weights:[{weight:'50 г',price:115},{weight:'100 г',price:145}],desc:'Ніжна фруктова пастила.',emoji:'🍏',badge:'Хіт',art:'pastila'},
  {id:'p13',name:'Яблучно-апельсинова',category:'pastila',label:'Пастила',price:145,weight:'100 г',weights:[{weight:'50 г',price:115},{weight:'100 г',price:145}],desc:'Яблуко з цитрусовими нотками.',emoji:'🍊',badge:'Хіт',art:'pastila'},
  {id:'p12',name:'Яблучно-бананова',category:'pastila',label:'Пастила',price:145,weight:'100 г',weights:[{weight:'50 г',price:115},{weight:'100 г',price:145}],desc:'Яблуко та банан.',emoji:'🍌',badge:'Хіт',art:'pastila'},
  {id:'p11',name:'Яблучно-виноградна',category:'pastila',label:'Пастила',price:145,weight:'100 г',weights:[{weight:'50 г',price:115},{weight:'100 г',price:145}],desc:'Яблуко та виноград.',emoji:'🍇',badge:'Хіт',art:'pastila'},
  {id:'p10',name:'Яблучно-полунична',category:'pastila',label:'Пастила',price:145,weight:'100 г',weights:[{weight:'50 г',price:115},{weight:'100 г',price:145}],desc:'Яблуко та полуниця.',emoji:'🍓',badge:'Хіт',art:'pastila'},
  {id:'p9',name:'Яблучно-смородинова',category:'pastila',label:'Пастила',price:145,weight:'100 г',weights:[{weight:'50 г',price:115},{weight:'100 г',price:145}],desc:'Яблуко та смородина.',emoji:'🍇',badge:'Хіт',art:'pastila'},
  {id:'p8',name:'Яблучно-малинова',category:'pastila',label:'Пастила',price:145,weight:'100 г',weights:[{weight:'50 г',price:115},{weight:'100 г',price:145}],desc:'Яблуко та малина.',emoji:'🍓',badge:'Хіт',art:'pastila'},
  {id:'p7',name:'Яблучно-вишнева',category:'pastila',label:'Пастила',price:145,weight:'100 г',weights:[{weight:'50 г',price:115},{weight:'100 г',price:145}],desc:'Яблуко та вишня.',emoji:'🍒',badge:'Хіт',art:'pastila'},
  {id:'p6',name:'Яблучно-абрикосова',category:'pastila',label:'Пастила',price:145,weight:'100 г',weights:[{weight:'50 г',price:115},{weight:'100 г',price:145}],desc:'Яблуко та абрикос.',emoji:'🍑',badge:'Хіт',art:'pastila'},
  {id:'p5',name:'Яблучно-сливова',category:'pastila',label:'Пастила',price:145,weight:'100 г',weights:[{weight:'50 г',price:115},{weight:'100 г',price:145}],desc:'Яблуко та слива.',emoji:'🍑',badge:'Хіт',art:'pastila'},
  {id:'p4',name:'Яблучно-грушева',category:'pastila',label:'Пастила',price:145,weight:'100 г',weights:[{weight:'50 г',price:115},{weight:'100 г',price:145}],desc:'Яблуко та груша.',emoji:'🍐',badge:'Хіт',art:'pastila'},
  {id:'p3',name:'Пастила яблучна',category:'pastila',label:'Пастила',price:145,weight:'100 г',weights:[{weight:'50 г',price:115},{weight:'100 г',price:145}],desc:'Ніжна яблучна пастила.',emoji:'🍎',badge:'Хіт',art:'pastila'},
  {id:'p2',name:'Пастила ягідна',category:'pastila',label:'Пастила',price:240,weight:'100 г',weights:[{weight:'50 г',price:120},{weight:'100 г',price:240}],desc:'Полуниця, вишня-черешня, абрикос-персик, лісові ягоди та чорниця.',emoji:'🍓',badge:'Ягідна',art:'pastila'},
  {id:'p1',name:'Мікс пастили',category:'pastila',label:'Пастила',price:240,weight:'100 г',weights:[{weight:'50 г',price:120},{weight:'100 г',price:240}],desc:'Асорті фруктових смаків.',emoji:'🍑',badge:'Мікс',art:'mix'},

  // ОСОБЛИВІ СМАКИ ПАСТИЛИ
  {id:'p15',name:'Яблуко-манго',category:'pastila',label:'Пастила',price:260,weight:'100 г',weights:[{weight:'100 г',price:260}],desc:'Особливий фруктовий смак.',emoji:'🥭',badge:'Особливий смак',art:'pastila'},
  {id:'p16',name:'Яблуко-маракуя',category:'pastila',label:'Пастила',price:260,weight:'100 г',weights:[{weight:'100 г',price:260}],desc:'З кісточками або без.',emoji:'🥭',badge:'Особливий смак',art:'pastila'},
  {id:'p17',name:'Яблуко-лайм-м’ята-мед',category:'pastila',label:'Пастила',price:260,weight:'100 г',weights:[{weight:'100 г',price:260}],desc:'Лайм, м’ята та мед.',emoji:'🍃',badge:'Особливий смак',art:'pastila'},
  {id:'p18',name:'Яблуко-обліпиха',category:'pastila',label:'Пастила',price:260,weight:'100 г',weights:[{weight:'100 г',price:260}],desc:'Можна з медом або без.',emoji:'🟠',badge:'Особливий смак',art:'pastila'},
  {id:'p19',name:'Яблуко-ананас',category:'pastila',label:'Пастила',price:260,weight:'100 г',weights:[{weight:'100 г',price:260}],desc:'Яблуко та ананас.',emoji:'🍍',badge:'Особливий смак',art:'pastila'},
  {id:'p20',name:'Яблуко-ківі',category:'pastila',label:'Пастила',price:260,weight:'100 г',weights:[{weight:'100 г',price:260}],desc:'Яблуко та ківі.',emoji:'🥝',badge:'Особливий смак',art:'pastila'},
  {id:'p21',name:'Яблуко-пітахая',category:'pastila',label:'Пастила',price:260,weight:'100 г',weights:[{weight:'100 г',price:260}],desc:'Незвичайний фруктовий смак.',emoji:'🌺',badge:'Особливий смак',art:'pastila'},
  {id:'p22',name:'Яблуко-кизил-банан',category:'pastila',label:'Пастила',price:260,weight:'100 г',weights:[{weight:'100 г',price:260}],desc:'Яблуко, кизил і банан.',emoji:'🍌',badge:'Особливий смак',art:'pastila'},
  {id:'p23',name:'Яблуко-лимон-мед-імбир-м’ята',category:'pastila',label:'Пастила',price:260,weight:'100 г',weights:[{weight:'100 г',price:260}],desc:'Лимон, мед, імбир та м’ята.',emoji:'🍋',badge:'Особливий смак',art:'pastila'},

  // ОВОЧЕВА ПАСТИЛА
  {id:'p24',name:'Яблуко-морква',category:'pastila',label:'Овочева пастила',price:230,weight:'100 г',weights:[{weight:'100 г',price:230}],desc:'Овочева пастила на яблучній основі.',emoji:'🥕',badge:'Овочева',art:'pastila'},
  {id:'p25',name:'Яблуко-гарбуз',category:'pastila',label:'Овочева пастила',price:230,weight:'100 г',weights:[{weight:'100 г',price:230}],desc:'Овочева пастила на яблучній основі.',emoji:'🎃',badge:'Овочева',art:'pastila'},
  {id:'p26',name:'Яблуко-буряк',category:'pastila',label:'Овочева пастила',price:230,weight:'100 г',weights:[{weight:'100 г',price:230}],desc:'Овочева пастила на яблучній основі.',emoji:'🍎',badge:'Овочева',art:'pastila'},
  {id:'p27',name:'Яблуко-шпинат',category:'pastila',label:'Овочева пастила',price:230,weight:'100 г',weights:[{weight:'100 г',price:230}],desc:'Овочева пастила на яблучній основі.',emoji:'🥬',badge:'Овочева',art:'pastila'},

  // АВТОРСЬКА ПАСТИЛА — УКАЖИ ЦІНИ ЗАМІСТЬ 0
  {id:'p28',name:'Фінікова',category:'pastila',label:'Авторська пастила',price:0,weight:'100 г',weights:[{weight:'100 г',price:0}],desc:'Авторська пастила. Уточни ціну.',emoji:'🌴',badge:'Авторська',art:'pastila'},
  {id:'p29',name:'Шарлотка',category:'pastila',label:'Авторська пастила',price:0,weight:'100 г',weights:[{weight:'100 г',price:0}],desc:'Яблуко, лимон, цедра, ванілін, мед та імбир.',emoji:'🍏',badge:'Авторська',art:'pastila'},
  {id:'p30',name:'Гарбузова з апельсином',category:'pastila',label:'Авторська пастила',price:0,weight:'100 г',weights:[{weight:'100 г',price:0}],desc:'Гарбуз, апельсин, цедра, кориця та мед.',emoji:'🎃',badge:'Авторська',art:'pastila'},

  // ПОПСИ ТА ДИТЯЧА ПАСТИЛА
  {id:'po1',name:'Попси з пастили',category:'pastila',label:'Попси з пастили',price:80,weight:'1 шт.',desc:'Попси з пастили.',emoji:'🍭',badge:'80 грн/шт',art:'pastila'},
  {id:'kid1',name:'Пастила в дитячому пакуванні',category:'pastila',label:'Дитяча пастила',price:190,weight:'75 г',weights:[{weight:'75 г',price:190},{weight:'100 г',price:250}],desc:'Пастила в яскравому дитячому пакуванні.',emoji:'🧸',badge:'Для дітей',art:'pastila'},

  // ФРУКТОВІ ЧИПСИ
  {id:'f1',name:'Фріпси яблучні',category:'fripsy',label:'Фруктові чипси',price:310,weight:'100 г',weights:[{weight:'50 г',price:155},{weight:'100 г',price:310}],desc:'Хрумкі яблучні чипси.',emoji:'🍏',badge:'Фріпси',art:'fripsy'},
  {id:'f2',name:'Фріпси грушеві',category:'fripsy',label:'Фруктові чипси',price:310,weight:'100 г',weights:[{weight:'50 г',price:155},{weight:'100 г',price:310}],desc:'Чипси з груші.',emoji:'🍐',badge:'Фріпси',art:'fripsy'},
  {id:'f3',name:'Фріпси апельсинові',category:'fripsy',label:'Фруктові чипси',price:310,weight:'100 г',weights:[{weight:'50 г',price:155},{weight:'100 г',price:310}],desc:'Цитрусові чипси.',emoji:'🍊',badge:'Фріпси',art:'fripsy'},
  {id:'f4',name:'Фріпси ківі',category:'fripsy',label:'Фруктові чипси',price:310,weight:'100 г',weights:[{weight:'50 г',price:155},{weight:'100 г',price:310}],desc:'Чипси з ківі.',emoji:'🥝',badge:'Фріпси',art:'fripsy'},
  {id:'f5',name:'Фріпси кокосові',category:'fripsy',label:'Фруктові чипси',price:310,weight:'100 г',weights:[{weight:'50 г',price:155},{weight:'100 г',price:310}],desc:'Кокосові чипси.',emoji:'🥥',badge:'Фріпси',art:'fripsy'},
  {id:'f6',name:'Фріпси хурма',category:'fripsy',label:'Фруктові чипси',price:310,weight:'100 г',weights:[{weight:'50 г',price:155},{weight:'100 г',price:310}],desc:'Чипси з хурми.',emoji:'🟠',badge:'Фріпси',art:'fripsy'},
  {id:'f7',name:'Фріпси ананасові',category:'fripsy',label:'Фруктові чипси',price:310,weight:'100 г',weights:[{weight:'50 г',price:155},{weight:'100 г',price:310}],desc:'Ананасові чипси.',emoji:'🍍',badge:'Фріпси',art:'fripsy'},
  {id:'f8',name:'Фріпси бананові',category:'fripsy',label:'Фруктові чипси',price:310,weight:'100 г',weights:[{weight:'50 г',price:155},{weight:'100 г',price:310}],desc:'Бананові чипси.',emoji:'🍌',badge:'Фріпси',art:'fripsy'},
  {id:'f9',name:'Фріпси гарбузові',category:'fripsy',label:'Фруктові чипси',price:310,weight:'100 г',weights:[{weight:'50 г',price:155},{weight:'100 г',price:310}],desc:'Чипси з гарбуза.',emoji:'🎃',badge:'Фріпси',art:'fripsy'},

  // ДЖЕРКИ
  {id:'j1',name:'Джерки курячі',category:'jerky',label:'Джерки',price:250,weight:'100 г',weights:[{weight:'50 г',price:125},{weight:'100 г',price:250}],desc:'М’ясний перекус із курятини.',emoji:'🍗',badge:'Джерки',art:'jerky'},
  {id:'j2',name:'Джерки свинячі',category:'jerky',label:'Джерки',price:260,weight:'100 г',weights:[{weight:'50 г',price:130},{weight:'100 г',price:260}],desc:'М’ясний перекус зі свинини.',emoji:'🥩',badge:'Джерки',art:'jerky'},
  {id:'j3',name:'Джерки індичі',category:'jerky',label:'Джерки',price:300,weight:'100 г',weights:[{weight:'50 г',price:150},{weight:'100 г',price:300}],desc:'М’ясний перекус з індички.',emoji:'🍗',badge:'Джерки',art:'jerky'},
  {id:'j4',name:'Джерки телячі',category:'jerky',label:'Джерки',price:350,weight:'100 г',weights:[{weight:'50 г',price:175},{weight:'100 г',price:350}],desc:'М’ясний перекус із телятини.',emoji:'🥩',badge:'Джерки',art:'jerky'},

  // БУКЕТИ З ПАСТИЛИ
  {id:'b1',name:'Букет із пастили «Ніжність»',category:'bouquets',label:'Букети з пастили',price:600,weight:'від 600 грн',desc:'Букет із пастили. Ціна залежить від обраного варіанту.',emoji:'💐',badge:'На вибір',art:'bouquets'},
  {id:'b2',name:'Букет із пастили «Сонячний»',category:'bouquets',label:'Букети з пастили',price:900,weight:'від 900 грн',desc:'Букет із пастили. Ціна залежить від обраного варіанту.',emoji:'🌷',badge:'На вибір',art:'bouquets'},

  // БЕЗЕ ТА ДЕСЕРТИ
  {id:'m1',name:'Безе без цукру',category:'desserts',label:'Безе',price:220,weight:'50 г',weights:[{weight:'25 г',price:110},{weight:'50 г',price:220}],desc:'Безе без цукру.',emoji:'☁️',badge:'Без цукру',art:'gifts'},
  {id:'d1',name:'Десерт «Груша» з медом та волоським горіхом',category:'desserts',label:'Десерт',price:320,weight:'100 г',weights:[{weight:'50 г',price:160},{weight:'100 г',price:320}],desc:'Груша з медом та волоським горіхом.',emoji:'🍐',badge:'Десерт',art:'gifts'},

  // БОРЩІ ТА СУПИ ШВИДКОГО ПРИГОТУВАННЯ
  {id:'s1',name:'Борщ зі свининою',category:'soups',label:'Борщ швидкого приготування',price:100,weight:'пакет',desc:'Борщ швидкого приготування зі свининою.',emoji:'🥣',badge:'100 грн',art:'gifts'},
  {id:'s2',name:'Борщ грибний',category:'soups',label:'Борщ швидкого приготування',price:100,weight:'пакет',desc:'Борщ швидкого приготування з грибами.',emoji:'🍄',badge:'100 грн',art:'gifts'},
  {id:'s3',name:'Борщ зі свининою у стакані',category:'soups',label:'Борщ швидкого приготування',price:110,weight:'стакан',desc:'Борщ зі свининою у зручному стакані.',emoji:'🥣',badge:'110 грн',art:'gifts'},
  {id:'s4',name:'Борщ грибний у стакані',category:'soups',label:'Борщ швидкого приготування',price:110,weight:'стакан',desc:'Грибний борщ у зручному стакані.',emoji:'🍄',badge:'110 грн',art:'gifts'}
];
/* ---------- Мова / Language (тексти — у файлі i18n.js) ---------- */
const LANG_KEY = 'lito-tsilyi-rik-lang';

function loadLang() {
  try {
    const saved = localStorage.getItem(LANG_KEY);
    if (saved && I18N[saved]) return saved;
  } catch {}
  return 'uk';
}

let lang = loadLang();

/* Текст інтерфейсу. Якщо ключа немає в мові — беремо українську */
function t(key, ...args) {
  const value = I18N[lang].ui[key] ?? I18N.uk.ui[key] ?? key;
  return typeof value === 'function' ? value(...args) : value;
}

/* Назви, описи, мітки й бейджі товарів: переклад за українським текстом (dict) */
const tp = text => I18N[lang].dict?.[text] ?? text;

/* Вага: '100 г' -> '100 g' за правилами weightRules */
function tw(weight = '') {
  for (const [pattern, replacement] of I18N[lang].weightRules || []) {
    if (pattern.test(weight)) return weight.replace(pattern, replacement);
  }
  return weight;
}

const CART_KEY = 'lito-tsilyi-rik-cart';
const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];

const money = n =>
  new Intl.NumberFormat(I18N[lang].locale, { maximumFractionDigits: 0 }).format(n) + ' ' + I18N[lang].currency;

const product = id => PRODUCTS.find(p => p.id === id);

let category = 'all';
let query = '';
let cart = loadCart();
let toastTimer;

function loadCart() {
  try {
    const items = JSON.parse(localStorage.getItem(CART_KEY) || '[]');
    if (!Array.isArray(items)) return [];
    return items.filter(item =>
      product(item.id) &&
      Number.isInteger(item.qty) &&
      item.qty > 0
    );
  } catch {
    return [];
  }
}

function count() {
  return cart.reduce((sum, item) => sum + item.qty, 0);
}

function total() {
  return cart.reduce((sum, item) =>
    sum + (item.price ?? product(item.id).price) * item.qty, 0);
}

function toast(message) {
  $('#toast').textContent = message;
  $('#toast').classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    $('#toast').classList.remove('show');
  }, 2500);
}

function save() {
  try {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  } catch {
    toast(t('toastSaveFail'));
  }
  renderCart();
}

/* Яка вага обрана в картках: { id товару: індекс у weights } */
const picked = {};

function renderProducts() {
  let list = PRODUCTS.filter(p =>
    (category === 'all' || p.category === category) &&
    `${tp(p.name)} ${tp(p.label)} ${tp(p.desc)} ${p.name} ${p.label} ${p.desc}`
      .toLocaleLowerCase('uk-UA')
      .includes(query)
  );

  const sort = $('#sortProducts').value;

  if (sort === 'price-asc') list.sort((a, b) => a.price - b.price);
  if (sort === 'price-desc') list.sort((a, b) => b.price - a.price);
  if (sort === 'name') list.sort((a, b) => tp(a.name).localeCompare(tp(b.name), lang));

  $('#productGrid').innerHTML = list.map((p, i) => {
    const index = Math.min(picked[p.id] ?? 0, (p.weights?.length || 1) - 1);
    const current = p.weights?.[index];

    const options = p.weights?.length
      ? `<label class="weight-label" for="weight-${p.id}">${t('chooseWeight')}</label>
         <select class="weight-select" id="weight-${p.id}" data-weight-select="${p.id}">
           ${p.weights.map((w, n) =>
             `<option value="${n}"${n === index ? ' selected' : ''}>${tw(w.weight)} — ${money(w.price)}</option>`
           ).join('')}
         </select>`
      : '';

    const price = current?.price ?? p.price;
    const weight = current?.weight ?? p.weight ?? '';

    return `
      <article class="product" style="animation-delay:${Math.min(i * 45, 270)}ms">
        <div class="visual ${p.art}">
          <span class="badge">${tp(p.badge)}</span>
          <span class="emoji">${p.emoji}</span>
          <span class="art-caption">${
            p.category === 'bouquets' ? t('captionBouquets') :
            p.category === 'gifts' ? t('captionGifts') :
            t('captionDefault')
          }</span>
          <button class="add" data-add="${p.id}"
            aria-label="${t('addAria', tp(p.name))}">+</button>
        </div>
        <div class="product-info">
          <p class="cat-label">${tp(p.label)}</p>
          <h3>${tp(p.name)}</h3>
          <p class="description">${tp(p.desc)}</p>
          ${options}
          <div class="price-row">
            <span class="price" data-price-for="${p.id}">${money(price)}</span>
            <span class="weight" data-weight-for="${p.id}">${tw(weight)}</span>
          </div>
        </div>
      </article>
    `;
  }).join('');

  $('#emptyProducts').hidden = list.length > 0;
  $('#productGrid').hidden = list.length === 0;
}function bumpCart() {
  const c = $('#cartCount');
  c.classList.remove('bump');
  void c.offsetWidth;
  c.classList.add('bump');
}

/* Емодзі «летить» у кошик. Повертає false, якщо анімацію пропущено */
function flyToCart(source, emoji) {
  if (!source || !source.getBoundingClientRect) return false;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;

  const from = source.getBoundingClientRect();
  const to = $('#cartOpen').getBoundingClientRect();
  const x0 = from.left + from.width / 2;
  const y0 = from.top + from.height / 2;
  const dx = to.left + to.width / 2 - x0;
  const dy = to.top + to.height / 2 - y0;

  const el = document.createElement('span');
  el.className = 'fly';
  el.textContent = emoji;
  el.style.left = x0 + 'px';
  el.style.top = y0 + 'px';
  document.body.appendChild(el);

  const anim = el.animate([
    { transform: 'translate(-50%, -50%) scale(1)', opacity: 1 },
    { transform: `translate(calc(-50% + ${dx * 0.45}px), calc(-50% + ${dy * 0.45 - 70}px)) scale(1.25)`, opacity: 1, offset: 0.45 },
    { transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(0.3)`, opacity: 0.25 }
  ], { duration: 750, easing: 'cubic-bezier(.45,.05,.55,.95)' });

  anim.onfinish = () => {
    el.remove();
    bumpCart();
  };
  return true;
}

$('#productGrid').addEventListener('change', event => {
  const select = event.target.closest('[data-weight-select]');
  if (!select) return;

  const p = product(select.dataset.weightSelect);
  const selected = p?.weights?.[Number(select.value)];

  if (!p || !selected) return;

  picked[p.id] = Number(select.value);

  const price = $(`[data-price-for="${p.id}"]`);
  const weight = $(`[data-weight-for="${p.id}"]`);

  if (price) price.textContent = money(selected.price);
  if (weight) weight.textContent = tw(selected.weight);
});

function add(id, source) {
  const p = product(id);
  if (!p) return;

  const card = source?.closest('.product');
  const selector = card?.querySelector(`[data-weight-select="${id}"]`);
  const selected = selector && p.weights
    ? p.weights[Number(selector.value)]
    : null;

  const weight = selected?.weight ?? p.weight ?? '';
  const price = selected?.price ?? p.price;

  const found = cart.find(item =>
    item.id === id &&
    item.weight === weight
  );

  if (found) {
    found.qty++;
  } else {
    cart.push({ id, weight, price, qty: 1 });
  }

  save();
  toast(t('toastAdded', tp(p.name), tw(weight)));

  if (source && source.classList) {
    source.classList.remove('added');
    void source.offsetWidth;
    source.classList.add('added');
    source.addEventListener('animationend', () => {
      source.classList.remove('added');
    }, { once: true });
  }

  if (!flyToCart(source, p.emoji)) bumpCart();
}

function cartKey(item) {
  return `${item.id}::${item.weight ?? product(item.id).weight ?? ''}`;
}

function change(key, delta) {
  const item = cart.find(i => cartKey(i) === key);
  if (!item) return;

  item.qty += delta;

  if (item.qty <= 0) {
    cart = cart.filter(i => cartKey(i) !== key);
  }

  save();
}
function renderCart() {
  const n = count();

  $('#cartCount').textContent = n;
  $('#drawerCount').textContent = `(${n})`;

  $('#cartItems').innerHTML = cart.map(item => {
    const p = product(item.id);
    if (!p) return '';

    const price = item.price ?? p.price;
    const weight = item.weight ?? p.weight ?? '';
    const key = cartKey(item);

    return `
      <article class="cart-item">
        <div class="cart-art">${p.emoji}</div>
        <div>
          <h3>${tp(p.name)}</h3>
          <div class="cart-price">${money(price * item.qty)}</div>
          <small>${tw(weight)} · ${money(price)} ${t('perPiece')}</small>
          <div class="qty">
            <button data-qty="${key}" data-delta="-1">−</button>
            <span>${item.qty}</span>
            <button data-qty="${key}" data-delta="1">+</button>
          </div>
        </div>
        <button class="remove" data-remove="${key}">×</button>
      </article>
    `;
  }).join('');

  const empty = cart.length === 0;

  $('#cartEmpty').hidden = !empty;
  $('#cartItems').hidden = empty;
  $('#cartFooter').hidden = empty;
  $('#cartTotal').textContent = money(total());
  $('#checkoutTotal').textContent = money(total());
}

function showOverlay() {
  const overlay = $('#overlay');
  overlay.hidden = false;

  requestAnimationFrame(() => overlay.classList.add('visible'));
  document.body.classList.add('lock');
}

function hideOverlay() {
  $('#overlay').classList.remove('visible');
  $('#cartDrawer').classList.remove('open');
  $('#checkoutModal').classList.remove('open');
  document.body.classList.remove('lock');

  setTimeout(() => {
    if (
      !$('#cartDrawer').classList.contains('open') &&
      !$('#checkoutModal').classList.contains('open')
    ) {
      $('#overlay').hidden = true;
      $('#checkoutModal').hidden = true;
    }
  }, 250);
}

function openCart() {
  showOverlay();
  $('#cartDrawer').classList.add('open');
}

function openCheckout() {
  if (!cart.length) {
    toast(t('toastNeedItem'));
    return;
  }

  $('#cartDrawer').classList.remove('open');
  $('#checkoutModal').hidden = false;
  $('#checkoutForm').hidden = false;
  $('#checkoutSuccess').hidden = true;

  showOverlay();

  requestAnimationFrame(() => {
    $('#checkoutModal').classList.add('open');
  });
}

/* Кнопки товарів у каталозі */
document.addEventListener('click', event => {
  const addButton = event.target.closest('[data-add]');
  if (addButton) {
    add(addButton.dataset.add, addButton);
    return;
  }

  const qtyButton = event.target.closest('[data-qty]');
  if (qtyButton) {
    change(qtyButton.dataset.qty, Number(qtyButton.dataset.delta));
    return;
  }

  const removeButton = event.target.closest('[data-remove]');
  if (removeButton) {
    const key = removeButton.dataset.remove;
    cart = cart.filter(item => cartKey(item) !== key);
    save();
    toast(t('toastRemoved'));
    return;
  }
});

/* Кошик */
$('#cartOpen').addEventListener('click', openCart);
$('#cartClose').addEventListener('click', hideOverlay);
$('#overlay').addEventListener('click', hideOverlay);

$('#continueShopping').addEventListener('click', () => {
  hideOverlay();
  $('#catalog').scrollIntoView({behavior:'smooth'});
});

$('#checkoutOpen').addEventListener('click', openCheckout);
$('#checkoutClose').addEventListener('click', hideOverlay);

$('#clearCart').addEventListener('click', () => {
  cart = [];
  save();
  toast(t('toastCleared'));
});

/* Фільтри та сортування */
$('#categoryFilters').addEventListener('click', event => {
  const button = event.target.closest('[data-category]');
  if (!button) return;

  category = button.dataset.category;

  $$('.chip').forEach(chip => {
    chip.classList.toggle('active', chip === button);
  });

  renderProducts();
});

$('#sortProducts').addEventListener('change', renderProducts);

/* Пошук */
$('#searchToggle').addEventListener('click', () => {
  const bar = $('#searchBar');
  bar.hidden = !bar.hidden;

  if (!bar.hidden) {
    $('#searchInput').focus();
  } else {
    query = '';
    $('#searchInput').value = '';
    renderProducts();
  }
});

$('#searchInput').addEventListener('input', event => {
  query = event.target.value.trim().toLocaleLowerCase('uk-UA');
  renderProducts();
});

$('#searchClear').addEventListener('click', () => {
  $('#searchInput').value = '';
  query = '';
  renderProducts();
  $('#searchInput').focus();
});

$('#resetFilters').addEventListener('click', () => {
  category = 'all';
  query = '';
  $('#searchInput').value = '';

  $$('.chip').forEach(button => {
    button.classList.toggle('active', button.dataset.category === 'all');
  });

  renderProducts();
});

$('#giftButton').addEventListener('click', () => {
  category = 'gifts';

  $$('.chip').forEach(button => {
    button.classList.toggle('active', button.dataset.category === 'gifts');
  });

  renderProducts();
});

/* Меню та верхній банер */
$('#announcementClose').addEventListener('click', () => {
  const bar = $('#announcement');
  if (!bar) return;

  bar.style.overflow = 'hidden';
  const h = bar.offsetHeight;
  const anim = bar.animate([
    { height: h + 'px', minHeight: h + 'px', opacity: 1 },
    { height: '0px', minHeight: '0px', paddingTop: '0px', paddingBottom: '0px', opacity: 0 }
  ], { duration: 320, easing: 'ease', fill: 'forwards' });

  anim.onfinish = () => bar.remove();
});

/* Тінь у шапки при прокручуванні */
const header = $('.header');
const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 10);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

$('#menuToggle').addEventListener('click', () => {
  $('#nav').classList.toggle('open');
});

$('#nav').addEventListener('click', event => {
  if (event.target.closest('a')) {
    $('#nav').classList.remove('open');
  }
});

/* Демонстраційне оформлення */
let orderName = '';
/* Обмеження полів: ім’я — лише літери, телефон — лише цифри */
const nameInput = $('#checkoutForm [name="name"]');
const phoneInput = $('#checkoutForm [name="phone"]');

const BAD_NAME_CHAR = /[^\p{L}\s'’ʼ.\-]/u;      // дозволено: літери, пробіл, ' ’ ʼ . -
const BAD_PHONE_CHAR = /[^\d+\s()\-]/;          // дозволено: цифри, +, пробіл, ( ) -

function checkCheckoutFields() {
  const letters = (nameInput.value.match(/\p{L}/gu) || []).length;
  const digits = phoneInput.value.replace(/\D/g, '').length;
  nameInput.setCustomValidity(letters >= 2 ? '' : t('errName'));
  phoneInput.setCustomValidity(digits >= 9 && digits <= 15 ? '' : t('errPhone'));
}

/* Не даємо надрукувати заборонений символ */
nameInput.addEventListener('beforeinput', event => {
  if (event.data?.length === 1 && BAD_NAME_CHAR.test(event.data)) event.preventDefault();
});
phoneInput.addEventListener('beforeinput', event => {
  if (event.data?.length === 1 && BAD_PHONE_CHAR.test(event.data)) event.preventDefault();
});

/* Якщо вставили текст — чистимо його */
nameInput.addEventListener('input', () => {
  nameInput.value = nameInput.value.replace(/[^\p{L}\s'’ʼ.\-]/gu, '');
  checkCheckoutFields();
});
phoneInput.addEventListener('input', () => {
  phoneInput.value = phoneInput.value
    .replace(/[^\d+\s()\-]/g, '')
    .replace(/(?!^)\+/g, '');        // «+» лише на початку
  checkCheckoutFields();
});

function renderSuccess() {
  $('#successMessage').textContent = t('successMessage', orderName, count(), money(total()));
}

$('#checkoutForm').addEventListener('submit', event => {
  event.preventDefault();

  if (!event.currentTarget.reportValidity()) return;

  const data = new FormData(event.currentTarget);
  const name = String(data.get('name')).trim();

  orderName = name;
  renderSuccess();

  $('#checkoutForm').hidden = true;
  $('#checkoutSuccess').hidden = false;
});

$('#finishCheckout').addEventListener('click', () => {
  hideOverlay();
  $('#checkoutForm').reset();
  checkCheckoutFields();
  cart = [];
  save();
  toast(t('toastDemoDone'));
});

/* Закриття клавішею Escape */
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    hideOverlay();
    $('#nav').classList.remove('open');
  }
});

/* Рік у футері та анімація появи блоків */
$('#year').textContent = new Date().getFullYear();

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, {threshold: 0.12});

  $$('.reveal').forEach(element => observer.observe(element));
} else {
  $$('.reveal').forEach(element => element.classList.add('visible'));
}

/* Застосувати мову до всієї сторінки */
function applyLang() {
  document.documentElement.lang = lang;
  document.title = t('title');

  $$('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
  $$('[data-i18n-html]').forEach(el => { el.innerHTML = t(el.dataset.i18nHtml); });
  $$('[data-i18n-placeholder]').forEach(el => { el.placeholder = t(el.dataset.i18nPlaceholder); });

  $$('.lang [data-lang]').forEach(button => {
    const on = button.dataset.lang === lang;
    button.classList.toggle('active', on);
    button.setAttribute('aria-pressed', on);
  });

  renderProducts();
  renderCart();
  if (!$('#checkoutSuccess').hidden) renderSuccess();
  checkCheckoutFields();      // ← нова строка
}

document.addEventListener('click', event => {
  const button = event.target.closest('.lang [data-lang]');
  if (!button || button.dataset.lang === lang || !I18N[button.dataset.lang]) return;

  lang = button.dataset.lang;
  try {
    localStorage.setItem(LANG_KEY, lang);
  } catch {}
  applyLang();
});

/* Перший запуск */
applyLang();