// ===== РАБОТЫ: порядок здесь = порядок на странице =====
const WORKS = [
  {dir:'2-cafe', n:'Cafe', t:'Сайт кафе', li:['Предзаказ блюд с расчётом суммы на гостя','Выбор места: терраса, зал или весь двор','Заказ и бронь одним сообщением в WhatsApp']},
  {dir:'5-banquet-hall', n:'Banquet Hall', t:'Сайт тойханы', li:['Календарь свободных дат по залам','Расчёт стоимости тоя по гостям и меню','Онлайн-приглашения для гостей на двух языках']},
  {dir:'1-coffee-shop', n:'Coffee Shop', t:'Сайт кофейни', li:['Состав каждого напитка на схеме','Меню с фильтрами по категориям','Бронь столика на плане зала']},
  {dir:'3-shop', n:'Shop', t:'Интернет-магазин', li:['Продажа на вес с выбором граммов','Поиск, категории и корзина','Расчёт доставки и подарочные наборы']},
  {dir:'4-donut-app', n:'Donut App', t:'Мобильное приложение', app:1, li:['Открывается по ссылке на iPhone и Android','Меню и заказ с телефона','Карта постоянного гостя','Статус заказа по этапам']}
];

const $ = id => document.getElementById(id);
const frame = (w,W,H) => `<div class="fit" data-w="${W}"><iframe src="${w.dir}/index.html" title="${w.n}: предпросмотр" width="${W}" height="${H}" loading="lazy" tabindex="-1"></iframe></div>`;
$('works').innerHTML = WORKS.map(w => `<section class="work ${w.app?'app':''}">
  <div><h2>${w.n}</h2><p class="t">${w.t}</p><ul>${w.li.map(l=>`<li>${l}</li>`).join('')}</ul>
  <div class="go"><a class="btn" href="${w.dir}/index.html">${w.app?'Открыть приложение':'Открыть сайт'}</a></div></div>
  <div class="scr">${w.app?'':`<div class="win">${frame(w,1280,780)}</div>`}<div class="tel">${frame(w,390,800)}</div><a class="cov" href="${w.dir}/index.html" tabindex="-1" aria-hidden="true"></a></div>
</section>`).join('');
// подгоняем размер живых страниц под рамки
const fits = new ResizeObserver(es => es.forEach(e => {e.target.firstElementChild.style.transform = `scale(${e.contentRect.width/e.target.dataset.w})`}));
document.querySelectorAll('.fit').forEach(f => fits.observe(f));

// ===== КОНТАКТЫ (данные берутся из config.js) =====
$('who').textContent = ME.name;
$('foot').textContent = [ME.name, ME.city].filter(Boolean).join(', ');
document.title = `${ME.name}: сайты для кафе и магазинов`;
const L = [['whatsapp','WhatsApp','https://wa.me/','+'],['telegram','Telegram','https://t.me/','@'],['instagram','Instagram','https://instagram.com/','@']].filter(l => ME[l[0]]);
$('links').innerHTML = L.map(l => `<a href="${l[2]+ME[l[0]]}" target="_blank" rel="noopener">${l[1]}: ${l[3]+ME[l[0]]}</a>`).join('');
// пока контактов нет, раздел не показываем
if(!L.length){$('cont').hidden = $('toC').hidden = true; $('contacts').classList.add('bare')}
