// ===== НАСТРОЙКИ =====
// Фото: id с сайта Unsplash (бесплатная лицензия) или свой файл, например 'photos/pink.jpg'
const photo = (id, w, h) => id.includes('/') ? id : `https://images.unsplash.com/photo-${id}?w=${w}&h=${h}&fit=crop&q=75&auto=format`;
const ITEMS = [
  {id:'pink', c:'d', n:'Клубничный', d:'Розовая глазурь и сахарная посыпка', p:650, img:'1626094309830-abbb0c99da4a'},
  {id:'choc', c:'d', n:'Шоколадный', d:'Тёмный шоколад и цветная посыпка', p:700, img:'1657318415919-3beff167f849'},
  {id:'mint', c:'d', n:'Мятный', d:'Бирюзовая глазурь, лёгкая мята', p:700, img:'1631397833242-fc6213046352'},
  {id:'rain', c:'d', n:'Радуга', d:'Ваниль и очень много посыпки', p:750, img:'1624277904878-120554c46c2d'},
  {id:'cook', c:'d', n:'Печенье и крем', d:'Белая глазурь, крошка шоколадного печенья', p:800, img:'1533136872-c5d7b7b800ae'},
  {id:'sug', c:'d', n:'Классика', d:'Тонкая сахарная глазурь', p:500, img:'1597419765826-5b03fa018c18'},
  {id:'cap', c:'k', n:'Капучино', d:'Двойной эспрессо и плотная пенка', p:1100, img:'1506372023823-741c83b836fe'},
  {id:'ice', c:'k', n:'Айс-латте', d:'Холодное молоко, эспрессо, лёд', p:1300, img:'1461023058943-07fcbe16d735'}
];
const EXTRA = {d:[['Больше глазури',100],['Орехи',150]], k:[['Карамельный сироп',200],['Овсяное молоко',300]]};
const STEPS = ['Заказ принят','Глазируем','Упаковываем','Готово, забирайте'];
const STEP_SEC = 6;   // сколько секунд длится шаг в демо

// ===== КОД =====
const $ = id => document.getElementById(id), I = id => ITEMS.find(x=>x.id===id), money = n => n.toLocaleString('ru-RU')+' ₸';
let S = {tab:'home', cat:'d', cart:[], stamps:3, gifts:0, gift:false, order:null};
try{S={...S,...JSON.parse(localStorage.getItem('donut-app')||'{}'),tab:'home'}}catch(e){}
const save = () => {try{localStorage.setItem('donut-app',JSON.stringify(S))}catch(e){}};
const ICON = {home:'<path d="M4 11L12 4l8 7v9h-5v-6H9v6H4Z"/>', cart:'<path d="M5 8h14l-1 12H6ZM9 8a3 3 0 0 1 6 0"/>', card:'<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="3"/>', order:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7v5l3 2"/>'};
const TABS = [['home','Меню'],['cart','Корзина'],['card','Карта'],['order','Заказ']];
const price = l => (I(l.id).p + l.ex.reduce((s,i)=>s+EXTRA[I(l.id).c][i][1],0));
const count = () => S.cart.reduce((s,l)=>s+l.q,0);
// подарок: бесплатно самый дешёвый пончик в корзине
const giftOff = () => {const d=S.cart.filter(l=>I(l.id).c==='d').map(price); return S.gift&&S.gifts&&d.length ? Math.min(...d) : 0};
const total = () => S.cart.reduce((s,l)=>s+price(l)*l.q,0)-giftOff();
const img = (x,w,h,a='') => `<img src="${photo(x.img,w,h)}" alt="${a}">`;

const V = {
 home:()=>`<div class="top"><div class="r"><div class="logo">Donut App</div><button class="mini" data-tab="card">${S.gifts?'Есть подарок':`${S.stamps} из 5 до подарка`}</button></div><h2>Какой пончик сегодня?</h2></div>
  <div class="feat">${['pink','mint','cook','choc'].map(i=>`<button data-it="${i}">${img(I(i),640,560)}<span>${I(i).n}<b>${money(I(i).p)}</b></span></button>`).join('')}</div>
  ${inst()}<div class="chips">${[['d','Пончики'],['k','Кофе']].map(c=>`<button data-cat="${c[0]}" aria-pressed="${S.cat===c[0]}">${c[1]}</button>`).join('')}</div>
  <div class="grid">${ITEMS.filter(x=>x.c===S.cat).map(x=>`<button class="it" data-it="${x.id}">${img(x,400,400)}<b>${x.n}</b><span>${money(x.p)}</span></button>`).join('')}</div>`,
 cart:()=>!S.cart.length?`<h2 class="h">Корзина</h2><div class="empty">${img(I('sug'),420,420)}<p>Пока пусто. Начните с классики, её берут к любому кофе.</p><button class="go" data-tab="home">Открыть меню</button></div>`:
  `<h2 class="h">Корзина</h2>${S.cart.map((l,i)=>`<div class="li">${img(I(l.id),160,160)}<div><b>${I(l.id).n}</b><small>${l.ex.map(k=>EXTRA[I(l.id).c][k][0]).join(', ')}</small>${money(price(l)*l.q)}</div><div class="q"><button data-dq="${i},-1" aria-label="Меньше">−</button>${l.q}<button data-dq="${i},1" aria-label="Больше">+</button></div></div>`).join('')}
  <div class="sum">${S.gifts?`<label class="gift"><input type="checkbox" id="gift" ${S.gift?'checked':''}>Использовать подарочный пончик</label>`:''}${giftOff()?`<div><span>Подарок</span><span>−${money(giftOff())}</span></div>`:''}<div class="t"><span>Итого</span><span>${money(total())}</span></div></div>
  <div class="pad"><button class="go" data-pay>Заказать, оплата при получении</button></div><div class="note"></div>`,
 card:()=>`<h2 class="h">Карта подарков</h2><div class="card"><h3>${S.gifts?`Подарочных пончиков: ${S.gifts}`:`Ещё ${5-S.stamps}, и шестой бесплатно`}</h3><div class="st">${[0,1,2,3,4].map(i=>i<S.stamps?`<div class="on">${img(I(['pink','choc','mint','rain','cook'][i]),200,200)}</div>`:`<div>${i+1}</div>`).join('')}<div class="g">Подарок</div></div></div>
  <div class="note"><p>За каждый купленный пончик мы ставим одну отметку. Пять отметок превращаются в бесплатный пончик.</p>${S.gifts?'<button class="go" data-tab="home">Выбрать подарочный пончик</button>':''}</div>`,
 order:()=>{if(!S.order) return `<h2 class="h">Заказ</h2><div class="empty">${img(I('choc'),420,420)}<p>Сейчас заказов нет. Когда закажете, здесь будет видно, на каком он этапе.</p><button class="go" data-tab="home">Открыть меню</button></div>`;
  const k=step();return `<div class="big">Номер заказа<b>${S.order.no}</b>${k<3?'Назовите его на кассе':'Можно забирать'}</div><div class="steps">${STEPS.map((s,i)=>`<div class="${i<k||k===3?'ok':i===k?'ok now':''}"><i>${i<k||k===3?'✓':''}</i>${s}</div>`).join('')}</div><div class="pad">${k===3?'<button class="go" data-done>Заказ получен</button>':''}</div>`}
};
const step = () => Math.min(3,Math.floor((Date.now()-S.order.t)/1000/STEP_SEC));

// ===== УСТАНОВКА НА ТЕЛЕФОН =====
// Видна только когда приложение открыто по ссылке (https) и ещё не установлено
let ask = null, hideInst = false;   // ask: системное окно установки на Android
try{hideInst = !!localStorage.getItem('donut-install-off')}catch(e){}
const isIOS = /iPhone|iPad|iPod/.test(navigator.userAgent) || (/Mac/.test(navigator.userAgent) && navigator.maxTouchPoints>1);
const installed = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
const online = isSecureContext && location.protocol.startsWith('http') && self===top;
const inst = () => {
  if(installed || hideInst || !online) return '';
  const x = '<button class="ix" data-ix aria-label="Скрыть">×</button>';
  if(ask) return `<div class="inst"><p><b>Приложение на экран телефона</b></p><button class="go" data-inst>Установить</button>${x}</div>`;
  if(isIOS) return `<div class="inst"><p><b>Приложение на экран iPhone</b>Нажмите «Поделиться», затем «На экран „Домой“»</p>${x}</div>`;
  return '';
};
addEventListener('beforeinstallprompt', e => {e.preventDefault(); ask=e; if(S.tab==='home') draw()});
addEventListener('appinstalled', () => {ask=null; hideInst=true; draw()});

let last;
function draw(){
  const v=$('view'), y=v.scrollTop, f=v.querySelector('.feat')?.scrollLeft||0, same=last===S.tab; last=S.tab;
  v.innerHTML=V[S.tab](); v.scrollTop=same?y:0; if(same&&v.querySelector('.feat')) v.querySelector('.feat').scrollLeft=f;
  $('tabs').innerHTML=TABS.map(t=>`<button data-tab="${t[0]}" ${S.tab===t[0]?'aria-current="page"':''}><svg viewBox="0 0 24 24" aria-hidden="true">${ICON[t[0]]}</svg>${t[1]}${t[0]==='cart'&&count()?`<i>${count()}</i>`:''}</button>`).join('');
  save();
}
let cur=null;
function openIt(id){cur={id,q:1,ex:[]}; const x=I(id);
  $('sheet').innerHTML=`${img(x,820,760,x.n)}<button class="x" data-x aria-label="Закрыть">×</button><div class="b"><h2>${x.n}</h2><p>${x.d}</p>${EXTRA[x.c].map((e,i)=>`<label class="opt"><input type="checkbox" data-ex="${i}">${e[0]}<span>+${money(e[1])}</span></label>`).join('')}</div><div class="foot"><div class="q"><button data-q="-1" aria-label="Меньше">−</button><span id="sq">1</span><button data-q="1" aria-label="Больше">+</button></div><button class="go" data-add><span>Добавить</span><b id="sp"></b></button></div>`;
  $('sheet').hidden=false; sp(); $('sheet').querySelector('.x').focus({preventScroll:true})}
const sp = () => {$('sq').textContent=cur.q; $('sp').textContent=money(price(cur)*cur.q)};
document.querySelector('.app').addEventListener('click',e=>{
  const b=e.target.closest('button'); if(!b) return; const d=b.dataset;
  if(d.tab){S.tab=d.tab;draw()} else if(d.cat){S.cat=d.cat;draw()} else if(d.it) openIt(d.it);
  else if('ix' in d){hideInst=true; try{localStorage.setItem('donut-install-off','1')}catch(e){} draw()}
  else if('inst' in d){ask.prompt(); ask=null; draw()}
  else if('x' in d) $('sheet').hidden=true;
  else if(d.q){cur.q=Math.max(1,cur.q+ +d.q);sp()}
  else if('add' in d){const s=S.cart.find(l=>l.id===cur.id&&l.ex.join()===cur.ex.join()); s?s.q+=cur.q:S.cart.push(cur); $('sheet').hidden=true; draw()}
  else if(d.dq){const [i,n]=d.dq.split(',').map(Number); S.cart[i].q+=n; if(S.cart[i].q<1) S.cart.splice(i,1); draw()}
  else if('pay' in d){
    if(giftOff()) {S.gifts--; S.stamps--}       // за подарочный пончик отметка не ставится
    S.gift=false; S.stamps+=S.cart.filter(l=>I(l.id).c==='d').reduce((s,l)=>s+l.q,0);
    while(S.stamps>=5){S.stamps-=5;S.gifts++}
    S.stamps=Math.max(0,S.stamps); S.order={no:100+Math.floor(Math.random()*900),t:Date.now()}; S.cart=[]; S.tab='order'; draw()}
  else if('done' in d){S.order=null;S.tab='card';draw()}
});
document.querySelector('.app').addEventListener('change',e=>{
  if(e.target.id==='gift'){S.gift=e.target.checked;draw()}
  else if(e.target.dataset.ex!==undefined){cur.ex=[...$('sheet').querySelectorAll('[data-ex]:checked')].map(x=>+x.dataset.ex);sp()}
});
document.addEventListener('keydown',e=>{if(e.key==='Escape') $('sheet').hidden=true});
// кнопка «Назад» на Android: закрыть карточку, потом вернуться в меню, потом выйти
window.appBack = () => {
  if(!$('sheet').hidden){$('sheet').hidden=true; return true}
  if(S.tab!=='home'){S.tab='home'; draw(); return true}
  return false;
};
let was=-1; setInterval(()=>{if(S.order&&S.tab==='order'){const k=step(); if(k!==was){was=k;draw()}}},500);
draw();
// когда приложение лежит на хостинге (https), его можно установить на телефон
if('serviceWorker' in navigator && isSecureContext && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js');
