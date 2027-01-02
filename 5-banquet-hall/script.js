// ===== НАСТРОЙКИ =====
const PHONE = '';   // номер WhatsApp тойханы, только цифры: '77001234567'
// Фото: id с сайта Unsplash (бесплатная лицензия) или свой файл, например 'photos/zal.jpg'
const photo = (id, w, h) => id.includes('/') ? id : `https://images.unsplash.com/photo-${id}?w=${w}&h=${h}&fit=crop&q=75&auto=format`;
// max: сколько гостей помещается, p: аренда зала за вечер
const HALLS = [
  {n:'Большой зал', max:600, p:400000, d:'Сцена, экран и танцпол в центре', img:'1768851142332-75f3d1b47452'},
  {n:'Розовый зал', max:300, p:250000, d:'Живые цветы и мягкий свет', img:'1763553113391-a659bee36e06'},
  {n:'Камерный зал', max:120, p:120000, d:'Для семейного тоя, свой вход', img:'1761110787206-2cc164e4913c'}
];
const TYPES = [['wed','Свадьба'],['uzatu','Қыз ұзату'],['sundet','Сүндет той'],['tusau','Тұсаукесер'],['jub','Юбилей']];
const MENUS = [
  {n:'Дастархан', p:9000, d:'Закуски, салаты, одно горячее, чай', img:'1678684279246-96e6afb970f2'},
  {n:'Той', p:13000, d:'Ет, второе горячее, фрукты, напитки', img:'1676300184878-02199c0d02f9'},
  {n:'Салтанат', p:18000, d:'Ет, три горячих, шашлык, десерты', img:'1676300184761-92585b329535'}
];
const EXTRAS = [
  {n:'Тамада', p:150000, d:'Ведущий на двух языках', img:'1635520356736-90cb46f73413'},
  {n:'Живая музыка', p:200000, d:'Певец и аппаратура', img:'1629327896333-7ecec1515ae5'},
  {n:'Цветы и декор', p:250000, d:'Сцена, столы и вход', img:'1712068534065-f56c36e21759'},
  {n:'Праздничный торт', p:90000, d:'Три яруса, начинка на выбор', img:'1535254973040-607b474cb50d'}
];
// Занятые даты. Сюда вписываются настоящие брони: 'ГГГГ-ММ-ДД': [номера залов с нуля]
const BOOKED = {};
const DEMO = true;   // true: часть дат занята для примера. Для настоящей тойханы поставь false

// ===== КОД =====
const $ = id => document.getElementById(id), money = n => n.toLocaleString('ru-RU')+' ₸';
const pad = n => String(n).padStart(2,'0'), iso = d => `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const day = s => {const [y,m,d]=s.split('-').map(Number); return new Date(y,m-1,d)};
const nice = s => day(s).toLocaleDateString('ru-RU',{day:'numeric',month:'long',year:'numeric',weekday:'long'});
const MON = ['Январь','Февраль','Март','Апрель','Май','Июнь','Июль','Август','Сентябрь','Октябрь','Ноябрь','Декабрь'];
const today = iso(new Date());
function busy(s,h){
  if(BOOKED[s]?.includes(h)) return true;
  if(!DEMO) return false;
  let x=h*7919+17; for(const c of s) x=(x*31+c.charCodeAt(0))%100003;
  const w=day(s).getDay(); return x%100 < ([0,6].includes(w)?58:w===5?40:12);
}
const S = {hall:1, guests:200, date:'', type:'wed', menu:1, ex:[0], theme:'blue'};
// первая свободная суббота не раньше чем через три недели
{const d=new Date(); d.setDate(d.getDate()+21); while(d.getDay()!==6||busy(iso(d),S.hall)) d.setDate(d.getDate()+1); S.date=iso(d)}
let view = new Date(day(S.date).getFullYear(), day(S.date).getMonth(), 1);
const go = id => document.getElementById(id).scrollIntoView();
const press = (box,i) => [...$(box).children].forEach((b,k)=>b.setAttribute('aria-pressed',Array.isArray(i)?i.includes(k):k===i));
const idx = (e,box) => [...$(box).children].indexOf(e.target.closest('button'));

$('hl').innerHTML = HALLS.map((h,i)=>`<article class="hall"><img src="${photo(h.img,i?700:1000,860)}" alt="${h.n}" loading="lazy"><h3>${h.n}</h3><b>до ${h.max} гостей</b><p>${h.d}</p><button type="button" class="btn line" data-h="${i}">Смотреть даты</button></article>`).join('');
$('hTabs').innerHTML = HALLS.map(h=>`<button type="button">${h.n}</button>`).join('');
$('types').innerHTML = TYPES.map(t=>`<button type="button">${t[1]}</button>`).join('');
$('menus').innerHTML = MENUS.map(m=>`<button type="button"><img src="${photo(m.img,480,320)}" alt="" loading="lazy"><div><b>${m.n}</b><strong>${money(m.p)}</strong><small>${m.d}</small></div></button>`).join('');
$('extras').innerHTML = EXTRAS.map(m=>`<button type="button"><img src="${photo(m.img,200,200)}" alt="" loading="lazy"><div><b>${m.n}</b><small>${m.d}<br>${money(m.p)}</small></div></button>`).join('');
const THEMES = [['blue','Синее'],['red','Бордовое'],['white','Белое']];
$('iTheme').innerHTML = THEMES.map(t=>`<button type="button">${t[1]}</button>`).join('');

function calendar(){
  const y=view.getFullYear(), m=view.getMonth(), n=new Date(y,m+1,0).getDate(), off=(view.getDay()+6)%7, now=new Date();
  $('mName').textContent=`${MON[m]} ${y}`; $('prev').disabled = y===now.getFullYear()&&m===now.getMonth();
  $('days').innerHTML=['Пн','Вт','Ср','Чт','Пт','Сб','Вс'].map(d=>`<span>${d}</span>`).join('')+'<i></i>'.repeat(off)+Array.from({length:n},(_,i)=>{
    const s=`${y}-${pad(m+1)}-${pad(i+1)}`, p=s<=today, b=!p&&busy(s,S.hall);
    return `<button type="button" data-d="${s}" class="${p?'past':b?'busy':''}" ${p||b?'disabled':''} aria-pressed="${s===S.date}" aria-label="${nice(s)}${b?', занято':''}">${i+1}</button>`}).join('');
  press('hTabs',S.hall);
}
function bill(){
  const h=HALLS[S.hall], m=MENUS[S.menu], rows=[[h.n,h.p],[`Меню «${m.n}», ${S.guests} × ${money(m.p)}`,m.p*S.guests],...S.ex.map(i=>[EXTRAS[i].n,EXTRAS[i].p])], t=rows.reduce((s,r)=>s+r[1],0);
  $('bTitle').textContent=TYPES.find(x=>x[0]===S.type)[1];
  $('bSub').textContent=S.date?nice(S.date):'Дата не выбрана. Отметьте день в календаре выше.';
  $('rows').innerHTML=rows.map(r=>`<div class="r"><span>${r[0]}</span><span>${money(r[1])}</span></div>`).join('');
  $('total').textContent=money(t); $('per').textContent=`Это ${money(Math.round(t/S.guests))} на гостя`;
  $('gOut').textContent=S.guests; $('guests').value=S.guests; $('guests').setAttribute('aria-valuetext',S.guests+' гостей');
  press('types',TYPES.findIndex(x=>x[0]===S.type)); press('menus',S.menu); press('extras',S.ex); $('msg').textContent='';
  return {rows,t};
}
function quick(){
  const d=$('qDate').value, n=+$('qN').value; if(!d||!n) return;
  if(d<=today){$('qRes').textContent='Выберите дату позже сегодняшней.';return}
  const ok=HALLS.map((h,i)=>({h,i})).filter(x=>x.h.max>=n&&!busy(d,x.i)).sort((a,b)=>a.h.max-b.h.max);
  $('qRes').innerHTML = ok.length ? ok.map(x=>`<button type="button" data-h="${x.i}"><span>${x.h.n}: свободен</span><span>от ${money(x.h.p+MENUS[0].p*n)}</span></button>`).join('') : n>600 ? 'Столько гостей не поместится. Самый большой зал на 600 человек.' : 'На этот день подходящие залы заняты. Посмотрите соседние даты в календаре ниже.';
}
// выбрать зал; если гостей больше, чем помещается, уменьшаем их число
function setHall(i){S.hall=i; if(S.guests>HALLS[i].max) S.guests=HALLS[i].max; if(S.date&&busy(S.date,i)) S.date=''; all()}
function all(){calendar(); bill(); invite()}

$('quick').oninput=quick; $('quick').onsubmit=e=>{e.preventDefault();quick()};
$('qRes').onclick=e=>{const b=e.target.closest('button'); if(b){S.guests=Math.max(30,Math.round(+$('qN').value/10)*10); S.date=$('qDate').value; view=new Date(day(S.date).getFullYear(),day(S.date).getMonth(),1); setHall(+b.dataset.h); go('calc')}};
$('hl').onclick=e=>{const b=e.target.closest('button'); if(b){setHall(+b.dataset.h); go('dates')}};
$('hTabs').onclick=e=>{const i=idx(e,'hTabs'); if(i>=0) setHall(i)};
$('prev').onclick=()=>{view.setMonth(view.getMonth()-1);calendar()}; $('next').onclick=()=>{view.setMonth(view.getMonth()+1);calendar()};
$('days').onclick=e=>{const d=e.target.dataset.d; if(d){S.date=d; all(); $('days').querySelector(`[data-d="${d}"]`).focus()}};
$('types').onclick=e=>{const i=idx(e,'types'); if(i>=0){S.type=TYPES[i][0];bill();invite()}};
$('menus').onclick=e=>{const i=idx(e,'menus'); if(i>=0){S.menu=i;bill()}};
$('extras').onclick=e=>{const i=idx(e,'extras'); if(i>=0){S.ex=S.ex.includes(i)?S.ex.filter(x=>x!==i):[...S.ex,i].sort();bill()}};
$('guests').oninput=e=>{S.guests=+e.target.value;
  if(S.guests>HALLS[S.hall].max){   // не помещаются: берём зал побольше, лучше свободный в эту дату
    const fit=HALLS.map((h,i)=>i).filter(i=>HALLS[i].max>=S.guests).sort((a,b)=>HALLS[a].max-HALLS[b].max);
    S.hall=fit.find(i=>S.date&&!busy(S.date,i))??fit[0]; if(S.date&&busy(S.date,S.hall)) S.date=''; calendar(); invite()}
  bill()};
$('bill').onsubmit=e=>{e.preventDefault(); const {rows,t}=bill();
  window.open(`https://wa.me/${PHONE}?text=${encodeURIComponent(`Здравствуйте! Хочу забронировать той.\nИмя: ${$('name').value}\nПраздник: ${$('bTitle').textContent}\nДата: ${S.date?nice(S.date):'ещё выбираем'}\nГостей: ${S.guests}\n\n${rows.map(r=>`${r[0]}: ${money(r[1])}`).join('\n')}\nИтого: ${money(t)}`)}`,'_blank');
  $('msg').textContent='Открыли WhatsApp. Нажмите там «Отправить», и мы подтвердим дату.'};

// ===== ПРИГЛАШЕНИЕ: данные лежат в самой ссылке после знака # =====
let link='', tm;
function invite(){
  const data={t:S.type,w:$('iWho').value.trim(),h:$('iHost').value.trim(),d:S.date||today,c:$('iTime').value||'18:00',l:$('iLang').value,s:S.theme,z:HALLS[S.hall].n,p:$('iTel').value.replace(/\D/g,'').replace(/^8(?=\d{10}$)/,'7')};
  const b=btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(data)))).replaceAll('+','-').replaceAll('/','_').replaceAll('=','');
  link=new URL('invite.html#'+b,location.href).href; $('iOpen').href=link; $('iMsg').textContent='';
  press('iTheme',THEMES.findIndex(t=>t[0]===S.theme));
  clearTimeout(tm); tm=setTimeout(()=>{const f=$('iv'); if(f.src) f.contentWindow.location.replace(link); else f.src=link},150);
}
// при смене языка меняем союз между именами: «и» / «мен»
$('iLang').onchange=e=>{const kk=e.target.value==='kk'; for(const i of ['iWho','iHost']) $(i).value=$(i).value.replace(kk?' и ':' мен ',kk?' мен ':' и '); invite()};
$('iForm').oninput=invite; $('iForm').onsubmit=e=>e.preventDefault();
$('iTheme').onclick=e=>{const i=idx(e,'iTheme'); if(i>=0){S.theme=THEMES[i][0];invite()}};
$('iCopy').onclick=async()=>{try{await navigator.clipboard.writeText(link);$('iMsg').textContent='Ссылка скопирована. Отправьте её гостям в WhatsApp.'}catch(e){$('iMsg').textContent='Не получилось скопировать. Откройте приглашение и скопируйте адрес из браузера.'}};
$('qDate').min=today; $('qDate').value=S.date; all(); quick();
