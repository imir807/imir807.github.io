// ===== НАСТРОЙКИ =====
// Номер WhatsApp кафе: только цифры, например '77001234567'.
// Пока пусто: WhatsApp сам спросит, кому отправить сообщение.
const PHONE = '';

// Фото: id с сайта Unsplash (бесплатная лицензия) или свой файл, например 'photos/latte.jpg'
const photo = (id, w, h) => id.includes('/') ? id : `https://images.unsplash.com/photo-${id}?w=${w}&h=${h}&fit=crop&q=75&auto=format`;

// Слои напитка снизу вверх: [название, цвет, доля стакана в %]
const ESP = '#4a1c10', MILK = '#fff3df', FOAM = '#ffffff', MIX = '#c98a5b';
const MENU = [
  {n:'Латте', img:'1758205080201-b1abf57e96af', p:1300, t:'hot', d:'Мягкий, молочный', l:[['Молоко',MILK,48],['Эспрессо',MIX,26],['Пенка',FOAM,18]]},
  {n:'Капучино', img:'1506372023823-741c83b836fe', p:1200, t:'hot', d:'Плотная пенка, ярче вкус кофе', l:[['Эспрессо',ESP,28],['Молоко',MIX,28],['Пенка',FOAM,32]]},
  {n:'Раф с халвой', img:'1772519597624-cd5284f318c4', p:1600, t:'hot', d:'Сливки, халва, эспрессо', l:[['Халва','#d9a65a',16],['Сливки',MILK,38],['Эспрессо',MIX,22],['Пенка',FOAM,14]]},
  {n:'Мокко', img:'1618576230663-9714aecfb99a', p:1500, t:'hot', d:'Тёмный шоколад и молоко', l:[['Шоколад','#2a0d08',22],['Эспрессо','#6b2f1c',22],['Молоко','#d9a883',28],['Сливки',FOAM,18]]},
  {n:'Айс-латте', img:'1461023058943-07fcbe16d735', p:1500, t:'ice', d:'Холодное молоко и двойной эспрессо', l:[['Молоко',MILK,52],['Эспрессо','#7a3a20',34]]},
  {n:'Айс-капучино с корицей', img:'1761673930163-8d3d6d73cd7a', p:1600, t:'ice', d:'Холодный кофе, пенка, корица', l:[['Молоко',MILK,30],['Эспрессо',MIX,42],['Пенка',FOAM,14]]},
  {n:'Малиновый лимонад', img:'1665344893410-d1f8efef69d4', p:1400, t:'no', ice:1, d:'Малина, лимон, газировка', l:[['Малина','#c80f45',26],['Лимон','#ff6f8f',32],['Газировка','#ffd3dc',28]]},
  {n:'Матча-клубника', img:'1751033390130-cdc5a6082089', p:1700, t:'no', ice:1, d:'Клубничное пюре, молоко, матча', l:[['Клубника','#ef3d5b',24],['Молоко',MILK,32],['Матча','#86a83a',30]]},
  {n:'Круассан', img:'1623334044303-241021148842', p:900, t:'eat', d:'Слоёный, на сливочном масле'},
  {n:'Чизкейк', img:'1676300185983-d5f242babe34', p:1600, t:'eat', d:'Запечённый, с малиновым соусом'},
  {n:'Печенье с шоколадом', img:'1719384980808-0f3b833a2468', p:600, t:'eat', d:'Мягкая середина, крупный шоколад'},
  {n:'Медовик', img:'1624000961428-eeece184988b', p:1500, t:'eat', d:'Восемь коржей, сметанный крем'}
];
const FILTERS = [['all','Всё'],['hot','Горячий кофе'],['ice','Холодный кофе'],['no','Без кофе'],['eat','К кофе']];
const BEANS = [
  {n:'Эфиопия', s:'Ягоды и жасмин', img:'1447933601403-0c6688de566e', v:[['Кислотность',85],['Сладость',60],['Плотность',35]]},
  {n:'Колумбия', s:'Карамель и яблоко', img:'1675306408031-a9aad9f23308', v:[['Кислотность',55],['Сладость',80],['Плотность',60]]},
  {n:'Бразилия', s:'Орех и шоколад', img:'1785288661906-9c71358c5785', v:[['Кислотность',25],['Сладость',65],['Плотность',90]]}
];
// Столы: x, y, мест, занят ли
const TABLES = [[110,110,2,0],[250,110,2,1],[390,110,2,0],[130,236,4,0],[320,236,4,0],[130,374,4,1],[330,374,6,0]];

// ===== ДАЛЬШЕ КОД =====
const $ = id => document.getElementById(id);
const money = n => n.toLocaleString('ru-RU') + ' ₸';
const cold = d => d.t === 'ice' || d.ice;
const TOP = 92, BOT = 494;                       // верх и низ стакана на рисунке
const CUP = 'M64 44H336L304 476Q302 500 278 500H122Q98 500 96 476Z';
const WAVE = 'M0 0Q50 -9 100 0T200 0T300 0T400 0V520H0Z';

// считает, на какой высоте начинается каждый слой
function tops(d){let y = BOT; return d.l.map(l => y -= l[2]/100*(BOT-TOP))}
const ICE = [[120,150,14],[205,128,-12],[262,176,20],[150,236,-18],[232,262,9]];
const iceSvg = ICE.map(([x,y,r]) => `<g transform="translate(${x} ${y}) rotate(${r})"><rect width="58" height="58" rx="12" fill="#fff" opacity=".42"/><path d="M10 40V18Q10 10 18 10H36" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".85"/></g>`).join('');
const shine = `<path d="M92 74L116 452" stroke="#fff" stroke-width="13" stroke-linecap="round" opacity=".5"/><path d="M308 80L292 300" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".45"/>`;
const wall = `<path d="${CUP}" fill="none" stroke="#33130d" stroke-width="8" stroke-linejoin="round"/>`;

// --- большой стакан на первом экране ---
const drinks = MENU.filter(d => d.l);
$('glass').innerHTML = `<img id="shot" alt=""><svg viewBox="30 -20 520 550" role="img" aria-labelledby="nName"><clipPath id="big"><path d="${CUP}"/></clipPath>
 <path d="M96 500H304L470 530H60Z" fill="#33130d" opacity=".16"/>
 <g id="steam" class="steam fade" fill="none" stroke="#fff" stroke-width="13" stroke-linecap="round"><path d="M150 24C120 -2 180 -22 150 -56"/><path d="M206 20C176 -10 236 -30 206 -66"/><path d="M260 24C230 -2 290 -22 260 -56"/></g>
 <path id="straw" class="fade" d="M230 320L276 -40" stroke="#e5184f" stroke-width="17" stroke-linecap="round"/>
 <path d="${CUP}" fill="#fff" opacity=".4"/>
 <g clip-path="url(#big)">${[3,2,1,0].map(i=>`<path class="lay" id="L${i}" d="${WAVE}"/>`).join('')}<g id="ice" class="fade">${iceSvg}</g></g>${shine}${wall}
 ${[0,1,2,3].map(i=>`<g class="lab" id="T${i}"><path d="M330 0H384" stroke="#33130d" stroke-width="3"/><circle cx="328" r="6" fill="#33130d"/><text x="394" y="6" fill="#33130d"></text></g>`).join('')}</svg>`;

function pour(d){
  const y = tops(d);
  for(let i=0;i<4;i++){
    const l = d.l[i], L = $('L'+i), T = $('T'+i);
    L.style.transform = `translateY(${l ? y[i] : 520}px)`;
    if(l) L.style.fill = l[1];
    T.style.opacity = l ? 1 : 0;
    if(l){const ty = y[i] + l[2]/200*(BOT-TOP); T.style.transform = `translate(${-32*(ty-44)/432 + 8}px,${ty}px)`; T.querySelector('text').textContent = l[0]}
  }
  $('ice').style.opacity = $('straw').style.opacity = cold(d) ? 1 : 0;
  $('steam').style.opacity = cold(d) ? 0 : 1;
  $('shot').src = photo(d.img, 900, 1000); $('shot').alt = d.n;
  $('nName').textContent = d.n; $('nInfo').textContent = d.d; $('nPrice').textContent = money(d.p);
  [...$('pick').children].forEach((b,i) => b.setAttribute('aria-pressed', drinks[i] === d));
}
$('pick').innerHTML = drinks.map(d => `<button type="button">${d.n}</button>`).join('');
$('pick').onclick = e => {const i = [...$('pick').children].indexOf(e.target); if(i >= 0) pour(drinks[i])};
pour(drinks[4]);

// --- меню и фильтры ---
function show(f){
  $('cards').innerHTML = MENU.map((d,i) => f==='all'||d.t===f ? `<article class="card"><img src="${photo(d.img,560,560)}" alt="${d.n}" loading="lazy"><h3>${d.n}</h3><p>${d.d}</p><b>${money(d.p)}</b></article>` : '').join('');
  [...$('filters').children].forEach(b => b.setAttribute('aria-pressed', b.dataset.f === f));
}
$('filters').innerHTML = FILTERS.map(f => `<button type="button" data-f="${f[0]}">${f[1]}</button>`).join('');
$('filters').onclick = e => e.target.dataset.f && show(e.target.dataset.f);
show('all');

// --- зёрна ---
$('beanList').innerHTML = BEANS.map(b => `<article><img src="${photo(b.img,700,420)}" alt="Зёрна: ${b.n}" loading="lazy"><h3>${b.n}</h3><div>${b.s}</div>${b.v.map(v => `<div class="bar"><span>${v[0]}</span><i style="--v:${v[1]}%"></i></div>`).join('')}</article>`).join('');

// --- план зала и бронь ---
let table = null;
$('plan').innerHTML = `<rect x="6" y="6" width="628" height="448" rx="26" fill="#ffe9c4" stroke="#33130d" stroke-width="8"/>
 <path d="M60 6H440" stroke="#8fd0f0" stroke-width="10"/><text x="250" y="42" text-anchor="middle" font-size="17" fill="#33130d">Окна</text>
 <path d="M500 70H596V390H500Z" fill="#33130d"/><text transform="translate(556 230) rotate(90)" text-anchor="middle" font-size="22" font-weight="700" fill="#ffcf3f">Бар</text>
 <path d="M460 454H560" stroke="#e5184f" stroke-width="12"/><text x="510" y="436" text-anchor="middle" font-size="17" fill="#33130d">Вход</text>` +
 TABLES.map(([x,y,n,busy],i) => {
  const w = n===2?52:n===4?74:116, h = n===2?52:66;
  const ch = n===2 ? [[-44,0],[44,0]] : n===4 ? [[-20,-49],[20,-49],[-20,49],[20,49]] : [[-38,-49],[0,-49],[38,-49],[-38,49],[0,49],[38,49]];
  return `<g class="tb ${busy?'busy':''}" data-i="${i}" transform="translate(${x} ${y})" role="button" ${busy?'aria-disabled="true"':'tabindex="0"'} aria-pressed="false" aria-label="Стол ${i+1}, мест ${n}${busy?', занят':''}">${ch.map(c=>`<circle class="c" cx="${c[0]}" cy="${c[1]}" r="14" fill="#b5532c"/>`).join('')}<rect class="t" x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="${n===2?26:16}" stroke="#33130d" stroke-width="3"/><text y="6" text-anchor="middle" font-size="${busy?14:20}" font-weight="700" fill="#33130d">${busy?'занят':i+1}</text></g>`}).join('');
function choose(g){
  if(!g || g.classList.contains('busy')) return;
  table = +g.dataset.i; const n = TABLES[table][2];
  document.querySelectorAll('.tb').forEach(t => t.setAttribute('aria-pressed', t === g));
  $('chosen').textContent = `Стол ${table+1}, до ${n} гостей`; $('msg').textContent = '';
  $('fN').innerHTML = Array.from({length:n},(_,i)=>`<option ${i===n-1?'selected':''}>${i+1}</option>`).join('');
}
$('plan').onclick = e => choose(e.target.closest('.tb'));
$('plan').onkeydown = e => {if(e.key==='Enter'||e.key===' '){e.preventDefault(); choose(e.target.closest('.tb'))}};
choose(document.querySelector('.tb[data-i="4"]'));
const pad = n => String(n).padStart(2,'0'), now = new Date();
$('fDate').value = $('fDate').min = `${now.getFullYear()}-${pad(now.getMonth()+1)}-${pad(now.getDate())}`;
$('form').onsubmit = e => {
  e.preventDefault();
  const text = `Здравствуйте! Хочу забронировать стол ${table+1}.\nИмя: ${$('fName').value}\nДата: ${$('fDate').value.split('-').reverse().join('.')}, ${$('fTime').value}\nГостей: ${$('fN').value}`;
  window.open(`https://wa.me/${PHONE}?text=${encodeURIComponent(text)}`, '_blank');
  $('msg').textContent = 'Открыли WhatsApp. Нажмите там «Отправить», и мы подтвердим бронь.';
};

// --- открыто сейчас или нет ---
const we = [0,6].includes(now.getDay()), from = we?9:8, to = we?23:22, h = now.getHours();
$('open').textContent = h>=from && h<to ? `Открыто до ${to}:00` : `Закрыто, откроемся в ${h<from ? from : ([5,6].includes(now.getDay())?9:8)}:00`;
