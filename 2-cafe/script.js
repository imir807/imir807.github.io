// ===== НАСТРОЙКИ =====
const PHONE = '';   // номер WhatsApp кафе, только цифры: '77001234567'
// Фото: id с сайта Unsplash (бесплатная лицензия) или свой файл, например 'photos/latte.jpg'
const photo = (id, w, h) => id.includes('/') ? id : `https://images.unsplash.com/photo-${id}?w=${w}&h=${h}&fit=crop&q=75&auto=format`;
const DISHES = [
  {id:'plov', n:'Плов', d:'Мясо, рис, перепелиные яйца', p:3200, img:'1671048116858-e8ef69175b2d'},
  {id:'lag', n:'Лагман', d:'Тянутая лапша, говядина, перец', p:2600, img:'1565628308934-c731959645f2'},
  {id:'glag', n:'Лагман жареный', d:'С овощами, на сильном огне', p:2800, img:'1615750856719-9b7f225e9273'},
  {id:'shash', n:'Шашлык', d:'Три шампура и картофель', p:4500, img:'1603360946369-dc9bb6258143'},
  {id:'lula', n:'Люля-кебаб', d:'С печёным помидором и соусом', p:3400, img:'1532636875304-0c89119d9b4d'},
  {id:'samsa', n:'Самса', d:'Хрустящая, 4 штуки', p:2400, img:'1666190091090-1d312a4b04c2'},
  {id:'salat', n:'Салат из помидоров', d:'Помидоры, лук, зелень', p:1300, img:'1660991016747-b083fe0b0db4'},
  {id:'baur', n:'Баурсаки', d:'Горячие, к чаю', p:1200, img:'1767324672458-7dec3a2acffa'},
  {id:'chai', n:'Чёрный чай', d:'С кусковым сахаром', p:600, img:'1715017245474-5533582014a3'}
];
const PLACES = [
  {n:'Терраса', d:'До 12 гостей, на свежем воздухе', max:12, img:'1772645521066-fc021da69250'},
  {n:'Зал', d:'До 40 гостей, с кондиционером', max:40, img:'1770739538932-433941c1267e'},
  {n:'Весь двор', d:'До 90 гостей, тои и дни рождения', max:90, img:'1790877362701-e6c1617a0b78'}
];

// ===== РИСУНКИ =====
const $ = id => document.getElementById(id), money = n => n.toLocaleString('ru-RU') + ' ₸';
function rnd(s){return () => (s = (s*16807)%2147483647)/2147483647}      // одинаковая «случайность» при каждой загрузке
const many = (n,f) => Array.from({length:n},(_,i)=>f(i)).join('');
// тарелка с узором по краю и едой
const plate = id => `<ellipse cx="5" cy="9" rx="98" ry="97" fill="#04292c" opacity=".35"/><circle r="97" fill="#fff"/><circle r="90" fill="none" stroke="#1c59b8" stroke-width="10"/>${many(24,i=>`<path d="M0 -95L5 -90L0 -85L-5 -90Z" fill="#fff" transform="rotate(${i*15})"/>`)}<image href="${photo(DISHES.find(d=>d.id===id).img,420,420)}" x="-82" y="-82" width="164" height="164" clip-path="url(#pc)" preserveAspectRatio="xMidYMid slice"/>`;

// ===== СЦЕНА =====
const string = (x1,y1,x2,y2,sag,n) => {
  const q = (t,a,b,c) => (1-t)*(1-t)*a+2*(1-t)*t*b+t*t*c, mx=(x1+x2)/2, my=(y1+y2)/2+sag;
  return `<path d="M${x1} ${y1}Q${mx} ${my} ${x2} ${y2}" fill="none" stroke="#1b0a24" stroke-width="3"/>`+many(n,i=>{const t=(i+.5)/n,x=q(t,x1,mx,x2),y=q(t,y1,my,y2);return `<g transform="translate(${x} ${y})"><circle class="bulb" r="64" cy="20" fill="url(#gl)" style="opacity:var(--glow);animation-delay:-${i*.7}s"/><path d="M0 0V8" stroke="#1b0a24" stroke-width="4"/><path d="M-11 12Q0 2 11 12L14 28Q0 40 -14 28Z" fill="${i%3===1?'#ff7a4d':'#ffd98a'}"/><path d="M-9 9H9" stroke="#1b0a24" stroke-width="5" stroke-linecap="round"/></g>`});
};
const win = x => `<g transform="translate(${x} 560)"><path d="M0 130V44Q0 0 44 0T88 44V130Z" fill="var(--wd)"/><path d="M11 130V46Q11 12 44 12T77 46V130Z" fill="var(--win)"/><path d="M44 12V130M11 66H77M11 100H77" stroke="var(--wd)" stroke-width="5"/></g>`;
const kilim = (x,w,y,h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#cf1b40"/>`+many(Math.floor(w/46),i=>`<g transform="translate(${x+23+i*46} ${y+h/2})"><path d="M0 ${-h*.38}L17 0L0 ${h*.38}L-17 0Z" fill="#ffb65e"/><path d="M0 ${-h*.18}L8 0L0 ${h*.18}L-8 0Z" fill="#0c6a6e"/></g>`);
const sr = rnd(77);
$('scene').innerHTML = `<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice"><defs><clipPath id="pc"><circle r="82"/></clipPath>
<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop style="stop-color:var(--s1)"/><stop offset=".5" style="stop-color:var(--s2)"/><stop offset=".78" style="stop-color:var(--s3)"/></linearGradient>
<radialGradient id="gl"><stop stop-color="#ffd27a" stop-opacity=".62"/><stop offset="1" stop-color="#ffd27a" stop-opacity="0"/></radialGradient>
<linearGradient id="sam" x1="0" x2="1"><stop stop-color="#b9731c"/><stop offset=".3" stop-color="#ffe6a0"/><stop offset=".6" stop-color="#e0a23a"/><stop offset="1" stop-color="#8a4c12"/></linearGradient></defs>
<rect width="1600" height="900" fill="url(#sky)"/>
<g style="opacity:var(--glow)" fill="#fff">${many(80,()=>`<circle cx="${sr()*1600}" cy="${sr()*400}" r="${.8+sr()*1.9}" opacity="${.35+sr()*.65}"/>`)}</g>
<circle cx="1130" cy="150" r="52" style="fill:var(--moon)"/>
<path d="M0 640Q200 560 420 620T860 590 1240 620 1600 570V900H0Z" style="fill:var(--h1)"/>
<path d="M0 700Q300 640 640 690T1200 670 1600 690V900H0Z" style="fill:var(--h2)"/>
<g><path d="M0 500H470V800H0Z" style="fill:var(--wall)"/><path d="M0 476H496V508H0Z" style="fill:var(--wd)"/><path d="M0 520H470" stroke="#29b3aa" stroke-width="14" stroke-dasharray="22 10"/>${win(40)}${win(168)}<path d="M320 800V600Q320 548 372 548T424 600V800Z" fill="#0c6a6e"/><path d="M372 548V800M334 640H360M384 640H412M334 720H360M384 720H412" stroke="#29b3aa" stroke-width="5"/></g>
<path d="M0 790Q800 750 1600 790V900H0Z" style="fill:var(--gr)"/>
<g><path d="M1372 800C1392 660 1362 560 1330 450L1352 440C1380 520 1396 540 1404 560C1420 500 1450 450 1480 420L1500 436C1460 500 1440 600 1450 800Z" fill="#23102b"/>
<g style="fill:var(--leaf)"><circle cx="1300" cy="330" r="118"/><circle cx="1440" cy="250" r="150"/><circle cx="1570" cy="340" r="130"/><circle cx="1400" cy="390" r="100"/></g><g style="fill:var(--leaf2)"><circle cx="1270" cy="296" r="74"/><circle cx="1410" cy="200" r="92"/><circle cx="1540" cy="290" r="78"/></g>
<g fill="#cf1b40">${[[1240,370],[1310,410],[1372,320],[1430,390],[1490,300],[1530,410],[1340,250],[1450,210]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="13"/><circle cx="${x-4}" cy="${y-4}" r="4" fill="#ff8b8b"/>`).join('')}</g></g>
${string(480,490,1270,400,170,7)}${string(480,486,1330,300,40,6)}
<g><ellipse cx="860" cy="856" rx="430" ry="26" fill="#140619" opacity=".5"/>
<path d="M490 790H530V862H490ZM1190 790H1230V862H1190ZM840 800H880V862H840Z" fill="#5a2a1a"/>
<path d="M500 640V780M1220 640V780" stroke="#7c3d22" stroke-width="18" stroke-linecap="round"/><path d="M500 660H1220" stroke="#7c3d22" stroke-width="12"/>${many(17,i=>`<path d="M${540+i*40} 660V760" stroke="#94502f" stroke-width="8"/>`)}
${kilim(500,720,700,54)}<path d="M480 752H1240V800H480Z" fill="#94502f"/><path d="M480 752H1240V764H480Z" fill="#c77846"/>
<g><path d="M540 752Q526 690 590 690T664 752Z" fill="#29b3aa"/><path d="M560 724H644" stroke="#fff" stroke-width="5" stroke-dasharray="10 8"/><path d="M1070 752Q1060 690 1124 690T1196 752Z" fill="#ffb65e"/><path d="M1090 724H1176" stroke="#cf1b40" stroke-width="5" stroke-dasharray="10 8"/></g>
<path d="M700 716H1040V730H700ZM724 730H744V754H724ZM996 730H1016V754H996Z" fill="#43194f"/><path d="M700 712H1040V722H700Z" fill="#fff"/><path d="M700 722Q717 738 734 722T768 722 802 722 836 722 870 722 904 722 938 722 972 722 1006 722 1040 722" fill="#fff"/>
<g class="smoke" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"><path d="M858 520Q840 500 858 480T858 440"/><path d="M880 524Q898 504 880 484T880 452"/></g>
<g transform="translate(868 0)"><path d="M-30 712L-22 694H22L30 712Z" fill="#8a4c12"/><path d="M-22 696C-56 670 -56 610 -40 592H40C56 610 56 670 22 696Z" fill="url(#sam)"/><path d="M-46 592H46V582H-46Z" fill="#8a4c12"/><path d="M-26 582L-20 562H20L26 582Z" fill="url(#sam)"/><path d="M-14 562V544H14V562Z" fill="#b9731c"/><path d="M-48 622Q-76 616 -70 644M48 622Q76 616 70 644" fill="none" stroke="#8a4c12" stroke-width="8" stroke-linecap="round"/><path d="M-3 660H3V682H-3Z M-14 656H14V663H-14Z" fill="#5a2a1a"/></g>
<g><ellipse cx="764" cy="708" rx="44" ry="8" fill="#1c59b8"/><g fill="#e69a34"><circle cx="742" cy="694" r="14"/><circle cx="766" cy="692" r="15"/><circle cx="788" cy="696" r="13"/><circle cx="754" cy="676" r="13"/><circle cx="776" cy="676" r="13"/></g></g>
<g transform="translate(980 710)"><path d="M-44 0A40 40 0 0 1 36 0Z" fill="#2f8a3c"/><path d="M-36 0A32 32 0 0 1 28 0Z" fill="#ff4d5e"/><g fill="#23102b"><circle cx="-18" cy="-10" r="3"/><circle cx="-4" cy="-18" r="3"/><circle cx="10" cy="-9" r="3"/></g></g>
<g transform="translate(924 712)"><path d="M-15 -17H15Q13 0 5 0H-5Q-13 0 -15 -17Z" fill="#fff"/><path d="M-14 -11H14" stroke="#1c59b8" stroke-width="4"/></g></g></svg>`;
$('sun').onclick = () => {
  const day = document.querySelector('.hero').classList.toggle('day');
  $('sun').setAttribute('aria-pressed', day); $('sun').textContent = day ? 'Показать вечером' : 'Показать днём';
};

// ===== ДАСТАРХАН =====
const cart = {plov:1, shash:1, salat:1, lag:1, chai:1}; let guests = 4, place = 0, last = null;
$('dishes').innerHTML = DISHES.map(d=>`<button type="button" class="dish" data-id="${d.id}" aria-label="Добавить: ${d.n}, ${money(d.p)}"><span class="pl"><svg viewBox="-102 -102 208 212" aria-hidden="true">${plate(d.id)}</svg><i id="c-${d.id}"></i></span><h3>${d.n}</h3><small>${d.d}</small><b>${money(d.p)}</b></button>`).join('');
const total = () => DISHES.reduce((s,d)=>s+d.p*(cart[d.id]||0),0);
function draw(){
  const list = DISHES.filter(d=>cart[d.id]), n = list.length, s = total();
  // одно блюдо в центре, остальные по кругу; чем больше блюд, тем мельче тарелки
  const k = n<=1?1.15:n===3?.94:n<=5?.92:n<=7?.86:.7, R = n<=3?186:n<=5?178:n<=7?192:204;
  $('round').innerHTML = `<svg viewBox="-310 -310 620 620" role="group" aria-label="Ваш стол"><ellipse cx="10" cy="16" rx="294" ry="292" fill="#04292c" opacity=".4"/><circle r="292" fill="#8f4526"/><circle r="280" fill="#cf1b40"/><circle r="262" fill="none" stroke="#ffb65e" stroke-width="5"/>${many(36,i=>`<path d="M0 -276L8 -262L0 -248L-8 -262Z" fill="#ffb65e" transform="rotate(${i*10})"/>`)}<circle r="240" fill="#fff" opacity=".1"/>${n?'':'<text y="-6" text-anchor="middle" font-size="28" fill="#fff" font-weight="600">Стол пока пустой</text><text y="32" text-anchor="middle" font-size="21" fill="#fff">Выберите первое блюдо</text>'}${list.map((d,i)=>{const a=(i-1)/(n-1)*6.283-1.57,x=i?Math.cos(a)*R:0,y=i?Math.sin(a)*R:0,c=cart[d.id];return `<g transform="translate(${n===2?(i?105:-105):x} ${n===2?0:y}) scale(${k})"><g class="onT ${last===d.id?'pop':''}" data-id="${d.id}" role="button" tabindex="0" aria-label="Убрать одну порцию: ${d.n}">${plate(d.id)}${c>1?`<circle cx="68" cy="-68" r="25" fill="#2b1036"/><text x="68" y="-59" text-anchor="middle" font-size="27" font-weight="800" fill="#fff">${c}</text>`:''}</g></g>`}).join('')}</svg>`;
  DISHES.forEach(d=>$('c-'+d.id).textContent = cart[d.id]||'');
  $('g').textContent = guests; $('sum').textContent = money(s);
  $('per').textContent = n ? `по ${money(Math.ceil(s/guests))} с гостя` : '';
  $('clear').hidden = !n; $('bar').hidden = !n; $('bar').innerHTML = `<span>${money(s)}</span><span>Выбрать место</span>`;
  last = null;
}
$('dishes').onclick = e => {const b=e.target.closest('.dish'); if(b){last=b.dataset.id; cart[last]=(cart[last]||0)+1; draw()}};
const off = g => {if(g){if(!--cart[g.dataset.id]) delete cart[g.dataset.id]; draw()}};
$('round').onclick = e => off(e.target.closest('.onT'));
$('round').onkeydown = e => {if(e.key==='Enter'||e.key===' '){e.preventDefault();off(e.target.closest('.onT'))}};
$('clear').onclick = () => {for(const k in cart) delete cart[k]; draw()};
function setG(n){guests=Math.max(1,Math.min(90,n)); if(guests>PLACES[place].max) place=PLACES.findIndex(p=>p.max>=guests); draw(); drawP()}
$('minus').onclick=()=>setG(guests-1); $('plus').onclick=()=>setG(guests+1);

// ===== МЕСТА =====
function drawP(){$('plist').innerHTML = PLACES.map((p,i)=>`<button type="button" data-i="${i}" aria-pressed="${i===place}"><img src="${photo(p.img,820,560)}" alt="" loading="lazy"><div><h3>${p.n}</h3><p>${p.d}</p></div></button>`).join('')}
$('plist').onclick = e => {const b=e.target.closest('button'); if(!b) return; place=+b.dataset.i; if(guests>PLACES[place].max) guests=PLACES[place].max; draw(); drawP(); $('plist').children[place].focus()};
draw(); drawP();
const pad=n=>String(n).padStart(2,'0'), t=new Date();
$('date').value=$('date').min=`${t.getFullYear()}-${pad(t.getMonth()+1)}-${pad(t.getDate())}`;
$('form').onsubmit = e => {
  e.preventDefault();
  const list = DISHES.filter(d=>cart[d.id]).map(d=>`${d.n} × ${cart[d.id]}`).join('\n');
  const text = `Здравствуйте! Хочу забронировать: ${PLACES[place].n}\nИмя: ${$('name').value}\nДата: ${$('date').value.split('-').reverse().join('.')}, ${$('time').value}\nГостей: ${guests}`+(list?`\n\nНакройте к приходу:\n${list}\nИтого: ${money(total())}`:'');
  window.open(`https://wa.me/${PHONE}?text=${encodeURIComponent(text)}`,'_blank');
  $('msg').textContent='Открыли WhatsApp. Нажмите там «Отправить», и мы подтвердим бронь.';
};
