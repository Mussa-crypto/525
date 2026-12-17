'use strict';
/* ---------- Menu data (prices in IQD, from the official 525 menu) ---------- */
// item: [English, Arabic, M price, L price, flags]  flags: d = Dark or White, n = New
const MENU = [
 {id:'cold',en:'Cold Drinks',ar:'مشروبات باردة',items:[
  ['Ice Tiramisu','ايس ترامسيو',6000,7000],
  ['Ice Mocha','ايس موكا',4500,5500,'d'],
  ['Ice Spanish Latte','ايس سبانش لاتيه',4500,5500],
  ['Ice Pistachio','ايس بستاشيو',5000,6000],
  ['Ice Caramel Latte','ايس كراميل لاتيه',4500,5500],
  ['Ice Latte','ايس لاتيه',4000,5000],
  ['Ice Salted Caramel','ايس كراميل مملح',5500,6500],
  ['Ice Caramel Macchiato','ايس كراميل ماكياتو',5000,6000],
  ['Ice Americano','ايس امريكانو',4000,null]]},
 {id:'matcha',en:'Matcha',ar:'ماتشا',items:[
  ['Matcha Latte','ماتشا لاتيه',6000,7000],
  ['Ice Matcha Latte','ايس ماتشا لاتيه',6000,7000],
  ['Ice Matcha','ايس ماتشا',6000,7000,'d'],
  ['Ice Strawberry Matcha','ايس ماتشا فراولة',6000,7000],
  ['Ice Lemon Matcha','ايس ماتشا بالليمون',6000,7000,'n']]},
 {id:'smoothie',en:'Smoothie',ar:'سموذي',single:true,items:[
  ['Strawberry Smoothie','سموذي فراولة',5000],
  ['Mango Smoothie','سموذي منجا',5500],
  ['Pineapple Smoothie','سموذي اناناس',5000],
  ['Passion Fruits Smoothie','سموذي باشن فروت',5000],
  ['Mixed Berries Smoothie','سموذي مكس بيري',5000]]},
 {id:'mojito',en:'Mojito',ar:'موهيتو',single:true,items:[
  ['Viola Mojito','موهيتو فيولا',4000],
  ['Lychee Mojito','موهيتو ليتشي',4000],
  ['Strawberry Mojito','موهيتو فراولة',4000],
  ['Blue Berry Mojito','موهيتو بلوبيري',4000],
  ['Kiwi Mojito','موهيتو كيوي',4000]]},
 {id:'hot',en:'Hot Drinks',ar:'المشروبات الحارة',items:[
  ['Double Espresso','إسبريسو دبل',3000,null],
  ['Americano','أمريكانو',4000,null],
  ['Cortado','كورتادو',4000,null],
  ['Flat White','فلات وايت',4500,null],
  ['Cafe Latte','كافيه لاتيه',4000,5000],
  ['Pistachio Latte','بستاشيو لاتيه',5000,6000],
  ['Spanish Latte','سبانش لاتيه',4000,5000],
  ['Caramel Macchiato','كراميل ماكياتو',4500,5500],
  ['Caramel Latte','لاتيه كراميل',4500,5500],
  ['Salted Caramel Latte','لاتيه كراميل مملح',4500,5500],
  ['Mocha','موكا',4500,5000,'d'],
  ['Hot Chocolate','هوت شوكليت',4000,5000],
  ['Turkish Coffee','قهوة تركية',3000,5000]]},
 {id:'specialty',en:'Speciality Coffee',ar:'القهوة المختصة',noteEn:'Single origin',noteAr:'تصنع بحبوب القهوة المختصة',items:[
  ['V60','V60','Filter coffee brewed with the V60 dripper.','قهوة مقطرة باستخدام اداة ال V60'],
  ['Chemex','كيمكس','Coffee prepared with the Chemex.','تحضير القهوة باستخدام اداة الكيمكس'],
  ['Cold Brew','كولد برو','Coffee steeped for 24 hours.','قهوة مخمرة لمدة 24 ساعة']]},
 {id:'frappe',en:'Frappuccino',ar:'الفرابتشينو',items:[
  ['Mocha Frappe','موكا فرابيه',5000,6000,'d'],
  ['Caramel Frappe','كراميل فرابيه',5000,6000],
  ['Pistachio Frappe','بستاشيو فرابيه',5000,6000],
  ['Salted Caramel Frappe','كراميل مملح فرابيه',5000,6000]]},
 {id:'juice',en:'Fresh Juice',ar:'عصائر طبيعية',single:true,items:[
  ['Orange Juice','عصير برتقال',4500],
  ['Lemon Juice','عصير ليمون',4500]]}
];

/* ---------- Translations ---------- */
const I18N = {
 en:{nav_home:'Home',nav_menu:'Menu',nav_about:'About Us',nav_spec:'Our Specialties',nav_contact:'Contact',
  hero_title:"More Than Coffee, It's an Experience.",
  hero_text:'Specialty coffee, matcha and cold drinks, prepared with care and served with calm. Welcome to 525.',
  hero_menu:'Explore Our Menu',hero_ig:'Instagram',
  menu_title:'Our Menu',menu_sub:'All prices are in Iraqi dinars (IQD). M = Medium, L = Large.',
  all:'All',dw:'Dark or White',nw:'New',iqd:'IQD',
  extra_shot:'Extra Shot',alt_milk:'Alternative Milk',hot_addons:'Hot drink add-ons',
  about_title:'About Us',
  about_p1:'525 is a specialty coffee shop built around one idea: a good cup deserves attention at every step, from the beans to the first sip.',
  about_p2:'We pour single origin coffee, whisk matcha, blend fruit and shake mojitos with the same care, so every drink feels considered and never rushed.',
  about_p3:'Come for the coffee, stay for the quiet moment that comes with it.',
  spec_title:'Our Specialties',
  spec1_t:'Specialty Coffee',spec1_d:'Single origin beans brewed as V60, Chemex or 24-hour cold brew.',
  spec2_t:'Matcha',spec2_d:'Hot or iced, plain, strawberry or lemon.',
  spec3_t:'Signature Cold Drinks',spec3_d:'Iced tiramisu, pistachio, salted caramel and more.',
  spec4_t:'Frappuccino',spec4_d:'Mocha, caramel, pistachio and salted caramel, blended cold.',
  ig_title:'On Instagram',ig_sub:'@525.coffee.iraq',ig_follow:'Follow Us',
  wifi_title:'Wi-Fi',wifi_name:'Network name',wifi_pass:'Password',copy_btn:'Copy',copied:'Copied',copy:'© {y} 525 Specialty Coffee. All rights reserved.',langBtn:'العربية',top:'Back to top'},
 ar:{nav_home:'الرئيسية',nav_menu:'القائمة',nav_about:'من نحن',nav_spec:'تخصصاتنا',nav_contact:'تواصل معنا',
  hero_title:'أكثر من قهوة، إنها تجربة.',
  hero_text:'قهوة مختصة وماتشا ومشروبات باردة، تُحضَّر بعناية وتُقدَّم بهدوء. أهلاً بك في 525.',
  hero_menu:'استكشف القائمة',hero_ig:'انستغرام',
  menu_title:'قائمتنا',menu_sub:'جميع الأسعار بالدينار العراقي. M = وسط، L = كبير.',
  all:'الكل',dw:'دارك أو وايت',nw:'جديد',iqd:'دينار',
  extra_shot:'اكسترا شوت',alt_milk:'حليب بديل',hot_addons:'إضافات المشروبات الحارة',
  about_title:'من نحن',
  about_p1:'525 مقهى للقهوة المختصة، قائم على فكرة واحدة: الكوب الجيد يستحق الاهتمام في كل خطوة، من الحبوب حتى الرشفة الأولى.',
  about_p2:'نحضّر القهوة أحادية المصدر، ونخفق الماتشا، ونمزج الفواكه، ونعدّ الموهيتو بالعناية نفسها، ليبدو كل مشروب مدروساً وغير متعجَّل.',
  about_p3:'تعال من أجل القهوة، وابقَ من أجل اللحظة الهادئة التي تأتي معها.',
  spec_title:'تخصصاتنا',
  spec1_t:'القهوة المختصة',spec1_d:'حبوب أحادية المصدر تُحضَّر بطريقة V60 أو الكيمكس أو كولد برو لمدة 24 ساعة.',
  spec2_t:'ماتشا',spec2_d:'ساخنة أو مثلجة، سادة أو بالفراولة أو بالليمون.',
  spec3_t:'مشروباتنا الباردة المميزة',spec3_d:'ايس ترامسيو وبستاشيو وكراميل مملح وغيرها.',
  spec4_t:'الفرابتشينو',spec4_d:'موكا وكراميل وبستاشيو وكراميل مملح، مخفوقة باردة.',
  ig_title:'على انستغرام',ig_sub:'@525.coffee.iraq',ig_follow:'تابعنا',
  wifi_title:'الإنترنت',wifi_name:'اسم الشبكة',wifi_pass:'رمز الإنترنت',copy_btn:'نسخ',copied:'تم النسخ',copy:'© {y} 525 Specialty Coffee. جميع الحقوق محفوظة.',langBtn:'English',top:'العودة للأعلى'}
};

/* ---------- State & helpers ---------- */
const $ = (s, r=document) => r.querySelector(s);
const $$ = (s, r=document) => [...r.querySelectorAll(s)];
let lang = 'en', cat = 'all';
try { const s = localStorage.getItem('525-lang'); if (s === 'ar' || s === 'en') lang = s; } catch(e) {}
const t = k => I18N[lang][k];
const num = n => n.toLocaleString('en-US');

/* ---------- Menu rendering ---------- */
function priceHTML(c, it) {
  if (c.single) return `<div class="price"><b>${num(it[2])}<i>${t('iqd')}</i></b></div>`;
  let h = `<div class="price"><span>M</span><b>${num(it[2])}</b></div>`;
  if (it[3]) h += `<div class="price"><span>L</span><b>${num(it[3])}</b></div>`;
  return h;
}
function cardHTML(c, it, i) {
  if (c.id === 'specialty') {
    return `<article class="card card--desc" style="--i:${i}"><div class="card__names"><span class="card__en">${it[0]}</span><span class="card__ar">${it[1]}</span></div><p class="card__desc">${lang==='ar'?it[3]:it[2]}</p></article>`;
  }
  const tags = (it[4]||'').includes('d') || (it[4]||'').includes('n')
    ? `<div class="tags">${it[4].includes('d')?`<span class="tag">${t('dw')}</span>`:''}${it[4].includes('n')?`<span class="tag tag--new">${t('nw')}</span>`:''}</div>` : '';
  return `<article class="card" style="--i:${i}"><div class="card__names"><span class="card__en">${it[0]}</span><span class="card__ar">${it[1]}</span></div>${tags}<div class="prices">${priceHTML(c, it)}</div></article>`;
}
function renderChips() {
  const all = [{id:'all'}, ...MENU];
  $('#chips').innerHTML = all.map(c =>
    `<button class="chip" role="tab" data-cat="${c.id}" aria-selected="${c.id===cat}">${c.id==='all'?t('all'):(lang==='ar'?c.ar:c.en)}</button>`).join('');
}
function renderMenu() {
  const list = cat === 'all' ? MENU : MENU.filter(c => c.id === cat);
  $('#menuGrid').innerHTML = list.map(c => {
    const note = c.noteEn ? `<p class="cat__note">${lang==='ar'?c.noteAr:c.noteEn}</p>` : '';
    const title = lang === 'ar' ? `${c.ar}<small>${c.en}</small>` : `${c.en}<small>${c.ar}</small>`;
    return `<section class="cat"><h3>${title}</h3>${note}<div class="cards">${c.items.map((it,i)=>cardHTML(c,it,i)).join('')}</div></section>`;
  }).join('');
  const showAdd = cat === 'all' || cat === 'hot';
  $('#addons').innerHTML = showAdd
    ? `<span class="addon">${t('extra_shot')}<b>750 ${t('iqd')}</b></span><span class="addon">${t('alt_milk')}<b>1,250 ${t('iqd')}</b></span>` : '';
  $('#addons').setAttribute('aria-label', t('hot_addons'));
}

/* ---------- Language ---------- */
function applyLang() {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  $$('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
  $('#langBtn').textContent = t('langBtn');
  $('#toTop').setAttribute('aria-label', t('top'));
  $('#copy').textContent = t('copy').replace('{y}', new Date().getFullYear());
  renderChips(); renderMenu();
}
function setLang(l) {
  lang = l;
  try { localStorage.setItem('525-lang', l); } catch(e) {}
  applyLang();
}

/* ---------- Events ---------- */
$('#langBtn').addEventListener('click', () => setLang(lang === 'en' ? 'ar' : 'en'));
$('#chips').addEventListener('click', e => {
  const b = e.target.closest('.chip'); if (!b) return;
  cat = b.dataset.cat; renderChips(); renderMenu();
  const g = $('#menuGrid'); const top = $('#chips').getBoundingClientRect().top + scrollY - 90;
  if (scrollY > top + 200) scrollTo({top, behavior:'smooth'});
});

const burger = $('#burger'), links = $('#navLinks');
const closeNav = () => { links.classList.remove('open'); burger.classList.remove('open'); burger.setAttribute('aria-expanded','false'); };
burger.addEventListener('click', () => {
  const o = links.classList.toggle('open'); burger.classList.toggle('open', o); burger.setAttribute('aria-expanded', o);
});
$$('a', links).forEach(a => a.addEventListener('click', closeNav));
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeNav(); });

const nav = $('#nav'), toTop = $('#toTop');
function onScroll() {
  nav.classList.toggle('solid', scrollY > 40 || links.classList.contains('open'));
  toTop.classList.toggle('show', scrollY > 700);
}
addEventListener('scroll', onScroll, {passive:true});
burger.addEventListener('click', onScroll);
toTop.addEventListener('click', () => scrollTo({top:0, behavior:'smooth'}));

/* Wi-Fi copy buttons */
$$('.wifi__copy').forEach(b => b.addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(b.dataset.copy); } catch(e) {
    const r = document.createRange(); r.selectNodeContents(b.previousElementSibling); const g = getSelection(); g.removeAllRanges(); g.addRange(r);
    try { document.execCommand('copy'); } catch(_) {}
  }
  b.textContent = t('copied'); setTimeout(() => { b.textContent = t('copy_btn'); }, 1500);
}));

/* Active link highlight */
const secs = ['home','menu','about','specialties','contact'].map(id => document.getElementById(id));
const spy = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) $$('.nav__links a').forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id));
}), {rootMargin:'-45% 0px -50% 0px'});
secs.forEach(s => s && spy.observe(s));

/* Scroll reveal */
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), {threshold:.12});
$$('.reveal').forEach(el => io.observe(el));

/* Loader */
addEventListener('load', () => setTimeout(() => $('#loader').classList.add('done'), 500));
setTimeout(() => $('#loader').classList.add('done'), 2500);

applyLang(); onScroll();
