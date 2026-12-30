// ===== НАСТРОЙКИ =====
const PHONE = '';          // номер WhatsApp магазина, только цифры: '77001234567'
const FREE = 10000;        // от какой суммы доставка бесплатная
const SHIP = 1000;         // цена доставки
// Фото: id с сайта Unsplash (бесплатная лицензия) или свой файл, например 'photos/honey.jpg'
const photo = (id, w, h) => id.includes('/') ? id : `https://images.unsplash.com/photo-${id}?w=${w}&h=${h}&fit=crop&q=75&auto=format`;
// p: цена за 100 грамм
const GOODS = [
  {id:'pist', n:'Фисташки', d:'Жареные, с солью', p:1200, c:'Орехи', img:'1704079662049-d00890d21a69'},
  {id:'kur', n:'Курага', d:'Сушёная на солнце', p:450, c:'Сухофрукты', img:'1595412017587-b7f3117dff54'},
  {id:'mind', n:'Миндаль', d:'Сырой, крупный', p:650, c:'Орехи', img:'1631815333332-e3ffb24e2bf8'},
  {id:'fin', n:'Финики', d:'Мягкие, с косточкой', p:400, c:'Сухофрукты', img:'1691657917109-c6e027eac44a'},
  {id:'kesh', n:'Кешью', d:'Обжаренный, без соли', p:700, c:'Орехи', img:'1726771517475-e7acdd34cd8a'},
  {id:'luk', n:'Рахат-лукум', d:'Апельсиновый, в пудре', p:500, c:'Сладости и чай', img:'1635847457796-c6d78fa0fbc9'},
  {id:'gre', n:'Грецкий орех', d:'Очищенные половинки', p:550, c:'Орехи', img:'1524593656068-fbac72624bb0'},
  {id:'chai', n:'Чёрный чай', d:'Крупный лист', p:500, c:'Сладости и чай', img:'1433891248364-3ce993ff0e92'},
  {id:'izum', n:'Изюм', d:'Светлый, без косточек', p:300, c:'Сухофрукты', img:'1642102903918-b97c37955bbf'},
  {id:'klu', n:'Вяленая клюква', d:'Кисло-сладкая', p:600, c:'Сухофрукты', img:'1772986831535-2589e7261d9d'},
  {id:'pah', n:'Пахлава', d:'С фисташкой, на меду', p:800, c:'Сладости и чай', img:'1676014959543-81df1079b423'},
  {id:'med', n:'Мёд', d:'Цветочный, на разлив', p:450, c:'Сладости и чай', img:'1587049352851-8d4e89133924'}
];

// ===== КОД =====
const $ = id => document.getElementById(id), money = n => n.toLocaleString('ru-RU')+' ₸', G = id => GOODS.find(g=>g.id===id);
const gr = n => n>=1000 ? (n/1000).toLocaleString('ru-RU')+' кг' : n+' г';
let cart = {}, boxes = [], box = [], cat = 'Всё', w = {};
try{const s=JSON.parse(localStorage.getItem('shop')); if(s){cart=s.cart||{};boxes=s.boxes||[]}}catch(e){}
const save = () => {try{localStorage.setItem('shop',JSON.stringify({cart,boxes}))}catch(e){}};
let tm; function toast(t){$('toast').textContent=t;$('toast').classList.add('on');clearTimeout(tm);tm=setTimeout(()=>$('toast').classList.remove('on'),2200)}
function add(id,g){cart[id]=(cart[id]||0)+g;upd();toast(`${G(id).n}, ${gr(g)}: в корзине`)}

$('rows').innerHTML = GOODS.slice(0,8).map(g=>`<button type="button" data-id="${g.id}" aria-label="Добавить 100 г: ${g.n}"><img src="${photo(g.img,700,1100)}" alt=""><span>${g.n}<small>${money(g.p)}</small></span></button>`).join('');
$('rows').onclick = e => {const b=e.target.closest('button'); if(b) add(b.dataset.id,100)};

$('cats').innerHTML = ['Всё',...new Set(GOODS.map(g=>g.c))].map(c=>`<button type="button">${c}</button>`).join('');
$('cats').onclick = e => {if(e.target.matches('button')){cat=e.target.textContent;show()}};
$('q').oninput = $('sort').onchange = show;
function show(){
  const q=$('q').value.trim().toLowerCase().replaceAll('ё','е'), s=+$('sort').value;
  let l=GOODS.filter(g=>(cat==='Всё'||g.c===cat)&&(g.n+' '+g.d).toLowerCase().replaceAll('ё','е').includes(q));
  if(s) l=[...l].sort((a,b)=>s===1?a.p-b.p:b.p-a.p);
  $('grid').innerHTML=l.map(g=>{const k=w[g.id]||200;return `<article class="p" data-id="${g.id}"><div class="im"><img src="${photo(g.img,600,600)}" alt="${g.n}" loading="lazy"></div><h3>${g.n}</h3><p>${g.d}</p><div class="w"><button type="button" data-w="-100" aria-label="Меньше">−</button><b>${gr(k)}</b><button type="button" data-w="100" aria-label="Больше">+</button></div><button type="button" class="add"><span>В корзину</span><span>${money(g.p*k/100)}</span></button></article>`}).join('')||'<p class="none">Такого пока нет. Попробуйте другое слово.</p>';
  [...$('cats').children].forEach(b=>b.setAttribute('aria-pressed',b.textContent===cat));
}
$('grid').onclick = e => {
  const c=e.target.closest('.p'), b=e.target.closest('button'); if(!b) return; const id=c.dataset.id, k=w[id]||200;
  if(b.dataset.w){w[id]=Math.min(3000,Math.max(100,k+ +b.dataset.w)); c.querySelector('.w b').textContent=gr(w[id]); c.querySelector('.add span:last-child').textContent=money(G(id).p*w[id]/100)} else add(id,k);
};

// подарочный набор
box = ['pist','kur','luk','kesh',null,null];
$('bpick').innerHTML = GOODS.map(g=>`<button type="button" data-id="${g.id}"><img src="${photo(g.img,200,200)}" alt="" loading="lazy">${g.n}</button>`).join('');
const sum = b => b.reduce((s,i)=>s+(i?G(i).p:0),0);
const cell = i => box[i] ? `<img src="${photo(G(box[i]).img,420,420)}" alt="${G(box[i]).n}">` : 'Пусто';
function tray(only){
  if(only===undefined) $('tray').innerHTML = box.map((x,i)=>`<button type="button" data-i="${i}" aria-label="Отделение ${i+1}">${cell(i)}</button>`).join('');
  else $('tray').children[only].innerHTML = cell(only);
  $('bp').textContent=money(sum(box)); const left=box.filter(x=>!x).length; $('badd').disabled=!!left; $('badd').textContent=left?`Осталось заполнить: ${left}`:'Положить набор в корзину';
}
$('bpick').onclick = e => {const b=e.target.closest('button'); if(!b) return; const i=box.indexOf(null); if(i<0) return toast('Все отделения заняты'); box[i]=b.dataset.id; tray(i)};
$('tray').onclick = e => {const b=e.target.closest('button'); if(b&&box[b.dataset.i]){box[b.dataset.i]=null; tray(+b.dataset.i)}};
$('badd').onclick = () => {boxes.push([...box]); box=box.map(()=>null); tray(); upd(); toast('Набор в корзине')};

// корзина
function upd(){
  save();
  const ids=Object.keys(cart), goods=ids.reduce((s,i)=>s+G(i).p*cart[i]/100,0)+boxes.reduce((s,b)=>s+sum(b),0), n=ids.length+boxes.length, ship=goods>=FREE?0:SHIP;
  $('cnt').textContent=n;
  $('list').innerHTML = n ? ids.map(i=>`<div class="li" data-id="${i}"><img src="${photo(G(i).img,160,160)}" alt=""><div><b>${G(i).n}</b><div class="s"><button type="button" data-g="-100" aria-label="Меньше">−</button>${gr(cart[i])}<button type="button" data-g="100" aria-label="Больше">+</button></div></div><b>${money(G(i).p*cart[i]/100)}</b></div>`).join('')+boxes.map((b,k)=>`<div class="li" data-b="${k}"><img src="${photo(G(b[0]).img,160,160)}" alt=""><div><b>Подарочный набор</b><div class="s">${b.map(i=>G(i).n).join(', ')}</div><div class="s"><button type="button" data-x aria-label="Убрать набор">×</button></div></div><b>${money(sum(b))}</b></div>`).join('') : '<p>Здесь пока пусто. Добавьте что-нибудь из каталога.</p>';
  $('form').hidden=!n; $('form').style.display=n?'':'none';
  $('tot').innerHTML=`<div><span>Товары</span><span>${money(goods)}</span></div><div><span>Доставка</span><span>${ship?money(ship):'бесплатно'}</span></div>${ship?`<div><span>До бесплатной доставки ещё</span><span>${money(FREE-goods)}</span></div>`:''}<div class="b"><span>Итого</span><span>${money(goods+ship)}</span></div>`;
  return goods+ship;
}
$('list').onclick = e => {const b=e.target.closest('button'); if(!b) return; const r=b.closest('.li'); if(b.dataset.g){const i=r.dataset.id; cart[i]+= +b.dataset.g; if(cart[i]<=0) delete cart[i]} else boxes.splice(+r.dataset.b,1); upd()};
$('open').onclick = () => $('cart').showModal(); $('close').onclick = () => $('cart').close();
$('cart').onclick = e => {if(e.target===$('cart')) $('cart').close()};
$('form').onsubmit = e => {
  e.preventDefault();
  const l=Object.keys(cart).map(i=>`${G(i).n}, ${gr(cart[i])}`).concat(boxes.map(b=>`Набор: ${b.map(i=>G(i).n).join(', ')}`)).join('\n');
  window.open(`https://wa.me/${PHONE}?text=${encodeURIComponent(`Здравствуйте! Хочу заказать:\n${l}\n\nИтого с доставкой: ${money(upd())}\nИмя: ${$('name').value}\nАдрес: ${$('addr').value}`)}`,'_blank');
  $('msg').textContent='Открыли WhatsApp. Нажмите там «Отправить», и мы подтвердим заказ.';
};
show(); tray(); upd();
