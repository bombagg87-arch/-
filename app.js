'use strict';
/* ============================================================
   LootPay — маркетплейс игровых товаров (демо-приложение)
   Данные и состояние хранятся в localStorage браузера.
   ============================================================ */

/* ---------------- Справочники ---------------- */
const GAMES = [
  { id:'cs2',     name:'Counter-Strike 2',   icon:'🔫', hue:'#f97316' },
  { id:'wow',     name:'World of Warcraft',  icon:'🐉', hue:'#3b82f6' },
  { id:'dota2',   name:'Dota 2',             icon:'⚔️', hue:'#ef4444' },
  { id:'genshin', name:'Genshin Impact',     icon:'🌟', hue:'#14b8a6' },
  { id:'valorant',name:'VALORANT',           icon:'🎯', hue:'#e11d48' },
  { id:'roblox',  name:'Roblox',             icon:'🧱', hue:'#2563eb' },
  { id:'fortnite',name:'Fortnite',           icon:'🌪️', hue:'#8b5cf6' },
  { id:'rust',    name:'Rust',               icon:'🧨', hue:'#a16207' },
  { id:'pubg',    name:'PUBG: Battlegrounds',icon:'🪖', hue:'#4d7c0f' },
  { id:'lostark', name:'Lost Ark',           icon:'⚜️', hue:'#6366f1' },
  { id:'d4',      name:'Diablo IV',          icon:'👹', hue:'#b91c1c' },
  { id:'rl',      name:'Rocket League',      icon:'🚗', hue:'#0891b2' },
];
const CATS = { currency:'Валюта', items:'Предметы', services:'Услуги', account:'Аккаунты' };

const SELLERS = [
  { id:'s1',  name:'GoldenFarm',   color:'#f59e0b', rating:4.9, trades:5412, online:true,  since:2019, verified:true,  speed:'1–2 мин' },
  { id:'s2',  name:'SkyTrade',     color:'#2f7cf6', rating:4.8, trades:3108, online:true,  since:2020, verified:true,  speed:'2–5 мин' },
  { id:'s3',  name:'BoostMaster',  color:'#8b5cf6', rating:5.0, trades:1240, online:true,  since:2021, verified:true,  speed:'10–20 мин' },
  { id:'s4',  name:'SkinKing',     color:'#e11d48', rating:4.7, trades:8754, online:false, since:2018, verified:true,  speed:'1–3 мин' },
  { id:'s5',  name:'GachaPro',     color:'#14b8a6', rating:4.9, trades:2033, online:true,  since:2020, verified:false, speed:'2–5 мин' },
  { id:'s6',  name:'NovaCoins',    color:'#0ea5e9', rating:4.6, trades:987,  online:true,  since:2022, verified:false, speed:'3–7 мин' },
  { id:'s7',  name:'CyberDealer',  color:'#6366f1', rating:4.8, trades:4521, online:false, since:2019, verified:true,  speed:'1–2 мин' },
  { id:'s8',  name:'ZeroRisk',     color:'#16b364', rating:5.0, trades:654,  online:true,  since:2023, verified:false, speed:'5–10 мин' },
  { id:'s9',  name:'PlayFort',     color:'#f97316', rating:4.5, trades:1544, online:true,  since:2021, verified:false, speed:'2–6 мин' },
  { id:'s10', name:'EpicLoot',     color:'#0f172a', rating:4.9, trades:6120, online:false, since:2017, verified:true,  speed:'1–3 мин' },
];

const LOTS = [
  // Counter-Strike 2
  { id:'l1',  g:'cs2',     title:'Скин AK-47 | Asiimov (FT)',        desc:'Оружие мгновенно попадает в инвентарь Steam',        server:'Любой регион', cat:'items',    price:1450,  qty:3,   delivery:'auto',   seller:'s4' },
  { id:'l2',  g:'cs2',     title:'1 000 ₽ на счёт Faceit',            desc:'Пополнение кошелька Faceit, моментально',            server:'',            cat:'currency', price:990,   qty:25,  delivery:'auto',   seller:'s1' },
  { id:'l3',  g:'cs2',     title:'Буст до Faceit Level 10',           desc:'Прокачка рейтинга с гарантией результата',            server:'Premier',     cat:'services', price:2900,  qty:2,   delivery:'manual',  seller:'s3' },
  { id:'l4',  g:'cs2',     title:'Аккаунт CS2 с инвентарём 50к+',     desc:'Полный доступ, почта переписывается на покупателя',   server:'EU',          cat:'account',  price:8900,  qty:1,   delivery:'manual',  seller:'s7' },
  { id:'l5',  g:'cs2',     title:'10 ключей от кейса',                desc:'Ключи приходят в инвентарь сразу после оплаты',      server:'',            cat:'items',    price:1750,  qty:12,  delivery:'auto',   seller:'s4' },
  // World of Warcraft
  { id:'l6',  g:'wow',     title:'100 000 золота — Silvermoon',       desc:'Безопасная передача через аукцион, 5 минут',         server:'Silvermoon',  cat:'currency', price:1150,  qty:40,  delivery:'manual',  seller:'s2' },
  { id:'l7',  g:'wow',     title:'50 000 золота — Дренор',            desc:'Передача золота на вашем сервере',                   server:'Дренор',      cat:'currency', price:620,   qty:60,  delivery:'manual',  seller:'s6' },
  { id:'l8',  g:'wow',     title:'Аккаунт Warlock 80 илвл',           desc:'Шмот 2.4k резист, все леталки открыты',               server:'Азерот',      cat:'account',  price:12500, qty:1,   delivery:'manual',  seller:'s10' },
  { id:'l9',  g:'wow',     title:'Мифик+ 15 с вашим ключом',          desc:'Пройдём в составе, весь лут остаётся вам',            server:'Silvermoon',  cat:'services', price:850,   qty:15,  delivery:'manual',  seller:'s3' },
  // Dota 2
  { id:'l10', g:'dota2',   title:'Аркана Phantom Assassin',           desc:'Моментальный обмен через Steam-предложение',          server:'',            cat:'items',    price:2450,  qty:4,   delivery:'auto',   seller:'s4' },
  { id:'l11', g:'dota2',   title:'Буст MMR +1000',                    desc:'Играем вдвоём, безопасно и без бустеров-контактов',   server:'EU West',     cat:'services', price:3400,  qty:3,   delivery:'manual',  seller:'s3' },
  { id:'l12', g:'dota2',   title:'Набор редких предметов Dota 2',     desc:'Коллекция на 5 000 ₽ по актуальной цене',            server:'',            cat:'items',    price:4650,  qty:2,   delivery:'manual',  seller:'s7' },
  { id:'l13', g:'dota2',   title:'50 сундуков и наборов',             desc:'Открываются сразу, передача через обмен',             server:'',            cat:'items',    price:1300,  qty:9,   delivery:'auto',   seller:'s9' },
  // Genshin Impact
  { id:'l14', g:'genshin', title:'1 600 кристаллов (Asia)',           desc:'Пополнение через аккаунт покупателя',                server:'Asia',        cat:'currency', price:1690,  qty:30,  delivery:'auto',   seller:'s5' },
  { id:'l15', g:'genshin', title:'Аккаунт AR55, 8 × 5★',             desc:'Почта переписывается, готов к игре',                  server:'America',     cat:'account',  price:24900, qty:1,   delivery:'manual',  seller:'s10' },
  { id:'l16', g:'genshin', title:'Фарм доменов, 40 рангов',           desc:'Прокачка и фарм ресурсов под ключ',                   server:'EU',          cat:'services', price:700,   qty:10,  delivery:'manual',  seller:'s8' },
  { id:'l17', g:'genshin', title:'3 000 примогемов (EU)',             desc:'Моментальное зачисление, чек в чат',                  server:'EU',          cat:'currency', price:3100,  qty:18,  delivery:'auto',   seller:'s5' },
  // VALORANT
  { id:'l18', g:'valorant',title:'1 000 VP на аккаунт',               desc:'Зачисление VP на ваш аккаунт Riot',                   server:'',            cat:'currency', price:950,   qty:22,  delivery:'auto',   seller:'s6' },
  { id:'l19', g:'valorant',title:'Буст до Immortal',                  desc:'Играем вместе, аккаунт остаётся у вас',               server:'EU',          cat:'services', price:4500,  qty:2,   delivery:'manual',  seller:'s3' },
  { id:'l20', g:'valorant',title:'Аккаунт: 30+ скинов',               desc:'Полный доступ, смена почты и пароля',                 server:'',            cat:'account',  price:15900, qty:1,   delivery:'manual',  seller:'s7' },
  // Roblox
  { id:'l21', g:'roblox',  title:'1 000 Robux (через подарок)',       desc:'Доставка в течение 5 минут',                         server:'',            cat:'currency', price:890,   qty:50,  delivery:'auto',   seller:'s9' },
  { id:'l22', g:'roblox',  title:'Приватный сервер на 30 дней',       desc:'Ссылка-приглашение сразу после оплаты',               server:'',            cat:'services', price:250,   qty:100, delivery:'auto',   seller:'s9' },
  { id:'l23', g:'roblox',  title:'Аккаунт с Limited-предметами',      desc:'Редкие предметы, чистая история',                     server:'',            cat:'account',  price:6700,  qty:1,   delivery:'manual',  seller:'s10' },
  // Fortnite
  { id:'l24', g:'fortnite',title:'2 800 V-Bucks',                     desc:'Зачисление на ваш Epic-аккаунт',                      server:'',            cat:'currency', price:2150,  qty:14,  delivery:'auto',   seller:'s6' },
  { id:'l25', g:'fortnite',title:'Аккаунт с 100+ скинами',            desc:'OG-скины, полная замена почты',                       server:'',            cat:'account',  price:7400,  qty:1,   delivery:'manual',  seller:'s7' },
  { id:'l26', g:'fortnite',title:'Буст +100 уровней боевого пропуска',desc:'Выполняем вместе с вами, чек в чат',                  server:'',            cat:'services', price:1200,  qty:8,   delivery:'manual',  seller:'s8' },
  // Rust
  { id:'l27', g:'rust',    title:'100 000 скрапа',                    desc:'Передача на официальном сервере',                     server:'Facepunch EU',cat:'currency',price:1450,  qty:20,  delivery:'manual',  seller:'s2' },
  { id:'l28', g:'rust',    title:'Аккаунт Rust с DLC и скинами',      desc:'Steam Guard снимается, всё чисто',                    server:'',            cat:'account',  price:5600,  qty:1,   delivery:'manual',  seller:'s9' },
  { id:'l29', g:'rust',    title:'Фарм ресурсов под ключ',            desc:'Накопим металл, дерево и серу для вашей базы',        server:'Facepunch NA',cat:'services',price:900,   qty:12,  delivery:'manual',  seller:'s8' },
  // PUBG
  { id:'l30', g:'pubg',    title:'1 000 G-Coin',                      desc:'Зачисление на аккаунт PUBG',                          server:'',            cat:'currency', price:870,   qty:25,  delivery:'auto',   seller:'s6' },
  { id:'l31', g:'pubg',    title:'Аккаунт с редкими скинами',         desc:'Костюмы событий, чистая история',                     server:'',            cat:'account',  price:9800,  qty:1,   delivery:'manual',  seller:'s10' },
  // Lost Ark
  { id:'l32', g:'lostark', title:'10 000 золота (EU)',                desc:'Передача через аукцион за 5–10 минут',               server:'EU Central',  cat:'currency', price:1350,  qty:30,  delivery:'manual',  seller:'s2' },
  { id:'l33', g:'lostark', title:'Буст до 1490 илвл',                 desc:'Рейды и гарнизоны с вашим участием',                  server:'EU West',     cat:'services', price:5900,  qty:2,   delivery:'manual',  seller:'s3' },
  // Diablo IV
  { id:'l34', g:'d4',      title:'100 млн золота Diablo IV',          desc:'Передача в городе, быстро и безопасно',               server:'Season',      cat:'currency', price:1250,  qty:25,  delivery:'manual',  seller:'s6' },
  { id:'l35', g:'d4',      title:'Прокачка до 100 уровня',            desc:'Сезонная персонаж, вся экипировка ваша',               server:'Season',      cat:'services', price:4200,  qty:3,   delivery:'manual',  seller:'s8' },
  // Rocket League
  { id:'l36', g:'rl',      title:'10 000 кредитов',                   desc:'Обмен в игре, инструкция в чате',                     server:'',            cat:'currency', price:1650,  qty:12,  delivery:'manual',  seller:'s4' },
  { id:'l37', g:'rl',      title:'Набор легендарных предметов',       desc:'Колеса, дымы и кузова по выгодной цене',              server:'',            cat:'items',    price:3900,  qty:2,   delivery:'manual',  seller:'s4' },
];

const R_TEXTS = [
  'Всё быстро и по делам, товар получил за минуту. Рекомендую!',
  'Отличный продавец, в чат отвечает моментально. Обращусь ещё.',
  'Заказывал не раз — стабильно качество, обманов нет.',
  'Помог с выбором и прислал инструкцию. Спасибо, всё работает!',
  'Доставили чуть дольше обещанного, но в целом всё ок.',
  'Товар полностью соответствует описанию, всё честно.',
  'Быстрая сделка, деньги удержали до получения — было спокойно.',
  'Продавец на связи даже поздно вечером. Уважение!',
];
const R_AUTHORS = ['Максим','Алина','Дмитрий','Ольга','Игорь','Светлана','Nikita_97','VladK','play_beast','Kira'];

/* ---------------- Утилиты ---------------- */
const $ = (s, r) => (r || document).querySelector(s);
const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c]));
const fmt = (n) => Math.round(n).toLocaleString('ru-RU') + ' ₽';
const fmtNum = (n) => Number(n).toLocaleString('ru-RU');
const pick = (a) => a[Math.floor(Math.random() * a.length)];
const game = (id) => GAMES.find((g) => g.id === id);
const sellerById = (id) => (id === 'me' ? mySeller() : SELLERS.find((s) => s.id === id));
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

function mySeller() {
  return {
    id:'me', name:(ST.user && ST.user.name) || 'Я', color:'#2f7cf6', rating:5,
    trades:0, online:true, since:new Date().getFullYear(), verified:false, speed:'—', mine:true,
  };
}

/* ---------------- Состояние ---------------- */
const LS_KEY = 'lootpay_v1';
function defState() {
  return { user:null, balance:0, bonus:false, orders:[], myLots:[], chats:{}, unread:{}, userReviews:{}, reviewed:{} };
}
let ST = defState();
try {
  const raw = localStorage.getItem(LS_KEY);
  if (raw) ST = Object.assign(defState(), JSON.parse(raw));
} catch (e) { /* повреждённые данные — начинаем заново */ }
function save() {
  try { localStorage.setItem(LS_KEY, JSON.stringify(ST)); } catch (e) { /* ignore */ }
}

function allLots() { return LOTS.concat(ST.myLots); }
function findLot(id) { return allLots().find((l) => l.id === id); }
function lotGame(l) { return game(l.g) || { name:'Неизвестно', icon:'❔', hue:'#94a3b8', id:'' }; }
function lotSeller(l) { return sellerById(l.seller) || SELLERS[0]; }
function lotAbout(l) {
  const way = l.delivery === 'auto'
    ? 'Товар выдаётся автоматически сразу после оплаты — инструкция приходит в чат.'
    : 'Товар передаётся вручную: продавец свяжется в чате в течение 5–15 минут.';
  const srv = l.server ? ' Сервер/регион: ' + esc(l.server) + '.' : '';
  return esc(l.desc) + '. ' + way + srv +
    '\n\nВсе сделки проходят через безопасную оплату: деньги удерживаются, пока вы не подтвердите получение товара. Вопросы можно задать продавцу в чате прямо со страницы лота.';
}

/* ---------------- Чаты ---------------- */
function getChat(sid) {
  if (!ST.chats[sid]) ST.chats[sid] = [];
  return ST.chats[sid];
}
function pushMsg(sid, msg) {
  const c = getChat(sid);
  c.push(msg);
  if (c.length > 60) c.splice(0, c.length - 60);
}
function botReply(text) {
  const t = String(text || '').toLowerCase();
  if (/цена|сколько|стоим|тариф|дорог/.test(t)) return 'Цена актуальна, как на странице лота. Оформляйте заказ — начну выполнение сразу после оплаты.';
  if (/как|где|когда|получ|достав|время|срок/.test(t)) return 'Доставка обычно занимает 1–5 минут после оплаты. Если нужен ручной способ — напишу сюда, как начну.';
  if (/привет|здрав|добр|хай/.test(t)) return 'Здравствуйте! На связи, помогу с заказом и отвечу на любые вопросы 🙂';
  if (/скидк|дешев|торг|уменьш/.test(t)) return 'Могу дать скидку при заказе от 1 000 ₽ — пишите, обсудим!';
  if (/отзыв|репутац|рейтинг/.test(t)) return 'Спасибо! После сделки оцените, пожалуйста, — это помогает моему профилю 🙂';
  if (/спасибо|благодар|крут|супер|ок/.test(t)) return 'Рад помочь! Если будут вопросы — пишите в любое время.';
  return pick([
    'Здравствуйте! Чем могу помочь?',
    'Всё в наличии, можно оформлять заказ.',
    'Пишите, если что-то непонятно — подскажу.',
    'Сейчас на связи, отвечаю быстро.',
  ]);
}
let typingFor = null;

/* ---------------- Заказы ---------------- */
function scheduleOrder(o) {
  setTimeout(() => advance(o.id, 'shipped'), 6000);
  setTimeout(() => advance(o.id, 'done'), 15000);
}
function advance(id, status) {
  const o = ST.orders.find((x) => x.id === id);
  if (!o) return;
  if (status === 'shipped' && o.status === 'paid') { o.status = 'shipped'; afterStatus(o); }
  if (status === 'done' && o.status !== 'done') { o.status = 'done'; o.finTs = Date.now(); afterStatus(o); }
}
function afterStatus(o) {
  if (o.status === 'shipped') {
    pushMsg(o.sellerId, { from:'them', text:'Заказ ' + o.id + ' передан! Проверьте, пожалуйста, и подтвердите получение 🙂', ts:Date.now() });
    bumpUnread(o.sellerId);
  }
  if (o.status === 'done' && !ST.reviewed['msg:' + o.id]) {
    ST.reviewed['msg:' + o.id] = true;
    pushMsg(o.sellerId, { from:'them', text:'Сделка завершена. Спасибо за покупку, буду благодарен за отзыв!', ts:Date.now() });
    bumpUnread(o.sellerId);
  }
  save(); syncHeader();
  if (['orders','profile'].includes(CUR.parts[0])) render();
}
function bumpUnread(sid) {
  if (!(CUR.parts[0] === 'chats' && CUR.parts[1] === sid)) ST.unread[sid] = (ST.unread[sid] || 0) + 1;
}
function tickOrders() {
  const now = Date.now();
  let changed = false;
  ST.orders.forEach((o) => {
    if (o.status === 'paid' && now - o.ts > 6000) { o.status = 'shipped'; afterStatus(o); changed = true; }
    else if (o.status === 'shipped' && now - o.ts > 15000) { o.status = 'done'; o.finTs = now; afterStatus(o); changed = true; }
  });
  if (changed) save();
}

/* ---------------- Шапка ---------------- */
function syncHeader() {
  $('#balanceValue').textContent = fmtNum(ST.balance);
  const totalUnread = Object.values(ST.unread).reduce((a, b) => a + b, 0);
  const badge = $('#msgBadge');
  badge.hidden = totalUnread === 0;
  badge.textContent = totalUnread > 99 ? '99+' : totalUnread;
  const ava = $('#userAva'), label = $('#userLabel');
  if (ST.user) {
    ava.textContent = ST.user.name.charAt(0).toUpperCase();
    ava.style.background = '#2f7cf6';
    label.textContent = ST.user.name;
    $('#userBtn').title = 'Профиль: ' + ST.user.name;
  } else {
    ava.textContent = '?';
    ava.style.background = '#94a3b8';
    label.textContent = 'Войти';
    $('#userBtn').title = 'Войти';
  }
}

/* ---------------- Роутер ---------------- */
let CUR = { parts:[], q:new URLSearchParams(), path:'/' };
let GF = { game:'', server:'', sort:'default', instant:false };
let MF = { game:'', cat:'', sort:'default', instant:false };
let PROF_TAB = 'orders';
let revCtx = { sid:null, stars:5 };
let QTY = { lot:'', val:1 };
function syncQty(l) {
  if (QTY.lot !== l.id) QTY = { lot:l.id, val:1 };
  return clamp(QTY.val, 1, l.qty);
}

function route() {
  const raw = location.hash.slice(1) || '/';
  const qi = raw.indexOf('?');
  const path = qi >= 0 ? raw.slice(0, qi) : raw;
  const qs = qi >= 0 ? raw.slice(qi + 1) : '';
  CUR = { parts:path.split('/').filter(Boolean), q:new URLSearchParams(qs), path };
  render();
  window.scrollTo(0, 0);
}

function render() {
  const view = $('#view');
  const p = CUR.parts;
  let html = '';
  if (p.length === 0) html = viewHome();
  else if (p[0] === 'market') html = viewMarket();
  else if (p[0] === 'game') html = viewGame(p[1]);
  else if (p[0] === 'lot') html = viewLot(p[1]);
  else if (p[0] === 'seller') html = viewSeller(p[1]);
  else if (p[0] === 'search') html = viewSearch(CUR.q.get('q') || '');
  else if (p[0] === 'sell') html = viewSell();
  else if (p[0] === 'orders') html = gate(viewOrders, 'Чтобы видеть заказы, войдите в аккаунт');
  else if (p[0] === 'chats') html = gate(() => viewChats(p[1]), 'Чаты доступны после входа');
  else if (p[0] === 'profile') html = gate(viewProfile, 'Профиль доступен после входа');
  else html = view404();
  view.innerHTML = html;

  if (p[0] === 'chats' && p[1] && ST.unread[p[1]]) {
    ST.unread[p[1]] = 0;
    save();
  }

  renderSidebar();
  syncChrome();
  syncHeader();

  const msgs = $('#msgs');
  if (msgs) msgs.scrollTop = msgs.scrollHeight;
  const sellForm = $('#sellForm');
  if (sellForm) sellForm.addEventListener('submit', onSellSubmit);
}
function gate(fn, msg) {
  if (ST.user) return fn();
  return `<section class="section gate">
    <span class="em">🔐</span>
    <h3>Нужен аккаунт</h3>
    <p>${esc(msg)}</p>
    <button class="btn-primary" data-act="openauth">Войти или зарегистрироваться</button>
  </section>`;
}
function syncChrome() {
  const p = CUR.parts[0] || '';
  document.querySelectorAll('.topnav a').forEach((a) => {
    const n = a.dataset.nav;
    const active = (n === 'market' && ['', 'market','game','lot','seller','search'].includes(p))
      || (n === 'sell' && p === 'sell') || (n === 'orders' && p === 'orders');
    a.classList.toggle('active', active);
  });
}

/* ---------------- Сайдбар ---------------- */
function renderSidebar() {
  const counts = {};
  allLots().forEach((l) => { counts[l.g] = (counts[l.g] || 0) + 1; });
  const p = CUR.parts;
  const activeGame = p[0] === 'game' ? p[1] : (p[0] === 'lot' && findLot(p[1]) ? findLot(p[1]).g : '');
  const allActive = ['market','search'].includes(p[0]) || p[0] === '' || (p[0] === 'lot' && !findLot(p[1]));
  $('#sidebar').innerHTML =
    `<div class="side-head">Категории</div>
     <a class="side-link ${allActive ? 'active' : ''}" href="#/market">
       <span class="side-ico" style="background:#eaf2ff">🛒</span>
       <span class="side-name">Все лоты</span><span class="side-count">${allLots().length}</span></a>` +
    GAMES.map((g) => `
     <a class="side-link ${activeGame === g.id ? 'active' : ''}" href="#/game/${g.id}">
       <span class="side-ico" style="background:${g.hue}1f">${g.icon}</span>
       <span class="side-name">${esc(g.name)}</span><span class="side-count">${counts[g.id] || 0}</span></a>`).join('');
}

/* ---------------- Компоненты ---------------- */
function rateLine(s) {
  return `<span class="rate"><b>${s.rating.toFixed(1)}</b> ★</span> · ${fmtNum(s.trades)} сделок`;
}
function lotRow(l) {
  const g = lotGame(l), s = lotSeller(l);
  return `<a class="lot-row" href="#/lot/${l.id}">
    <div class="cell seller">
      <span class="ava" style="background:${s.color}">${esc(s.name.charAt(0))}</span>
      <span class="seller-meta">
        <b>${esc(s.name)}${s.verified ? '<i class="vf" title="Проверенный продавец">✓</i>' : ''}</b>
        <small>${rateLine(s)}</small>
      </span>
      <span class="dot ${s.online ? 'on' : ''}" title="${s.online ? 'онлайн' : 'не в сети'}"></span>
    </div>
    <div class="cell info">
      <span class="lot-title">${esc(l.title)}</span>
      <span class="lot-sub">${esc(l.desc)}</span>
      <span class="tags">
        <span class="tag">${g.icon} ${esc(g.name)}</span>
        <span class="tag">${CATS[l.cat] || ''}</span>
        ${l.server ? `<span class="tag">${esc(l.server)}</span>` : ''}
        <span class="tag ${l.delivery}">${l.delivery === 'auto' ? '⚡ Мгновенно' : '⏰ Ручная'}</span>
      </span>
    </div>
    <div class="cell price"><b>${fmt(l.price)}</b><small>в наличии ${fmtNum(l.qty)} шт.</small></div>
    <div class="cell act"><span class="btn-buy">Купить</span></div>
  </a>`;
}
function lotTable(list, flat) {
  if (!list.length) {
    return `<div class="section empty"><span class="em">🔍</span><b>Лоты не найдены</b><span>Попробуйте изменить фильтры или поисковый запрос.</span></div>`;
  }
  return `<div class="lot-table ${flat ? 'flat' : ''}">${list.map(lotRow).join('')}</div>`;
}
function sellerCard(s) {
  return `<a class="cat-card" href="#/seller/${s.id}">
    <span class="ava" style="background:${s.color};width:44px;height:44px">${esc(s.name.charAt(0))}</span>
    <span class="cat-meta">
      <b>${esc(s.name)}${s.verified ? ' <i class="vf">✓</i>' : ''}</b>
      <small><span class="rate">${s.rating.toFixed(1)} ★</span> · ${fmtNum(s.trades)} сделок · ${s.online ? '<span style="color:#16b364">онлайн</span>' : 'не в сети'}</small>
    </span>
    <span class="arr">→</span>
  </a>`;
}
function crumbs(items) {
  return `<nav class="crumbs">${items.map((it, i) =>
    (i ? '<span class="sep">/</span>' : '') +
    (it.href ? `<a href="${it.href}">${esc(it.label)}</a>` : `<b>${esc(it.label)}</b>`)
  ).join('')}</nav>`;
}
function reviewList(sid) {
  const seeded = (function () {
    const s = sellerById(sid);
    const idx = SELLERS.findIndex((x) => x.id === sid);
    if (idx < 0) return [];
    const ratings = [5, 5, 4, 5, 3];
    return [0, 1, 2].map((j) => ({
      author: R_AUTHORS[(idx * 3 + j) % R_AUTHORS.length],
      rating: clamp(s.rating + (ratings[(idx + j) % ratings.length] === 4 ? -0.5 : 0.5), 1, 5),
      text: R_TEXTS[(idx * 3 + j) % R_TEXTS.length],
      ts: Date.now() - ((idx * 3 + j + 1) * 86400000 * 6),
      done: true,
    }));
  })();
  const extra = (ST.userReviews[sid] || []);
  return extra.concat(seeded);
}
function reviewsBlock(sid) {
  const list = reviewList(sid);
  const s = sellerById(sid);
  const avg = list.length ? list.reduce((a, r) => a + r.rating, 0) / list.length : s.rating;
  const bars = [5, 4, 3, 2, 1].map((star) => {
    const n = list.filter((r) => Math.round(r.rating) === star).length;
    const pct = list.length ? Math.round((n / list.length) * 100) : 0;
    return `<div class="rate-bar"><span>${star} ★</span><span class="track"><span class="fill" style="width:${pct}%"></span></span><span>${n}</span></div>`;
  }).join('');
  return `<div class="rate-summary">
      <div><div class="num">${avg.toFixed(1)}</div><div class="stars">${'★'.repeat(Math.round(avg))}${'☆'.repeat(5 - Math.round(avg))}</div></div>
      <small>${fmtNum(s.trades + extraCount(sid))} оценок</small>
      <div class="rate-bars">${bars}</div>
    </div>
    ${list.map((r) => `<div class="review">
      <span class="ava" style="background:#94a3b8">${esc(r.author.charAt(0).toUpperCase())}</span>
      <div class="rev-body">
        <div class="rev-head"><b>${esc(r.author)}</b><span class="st">${'★'.repeat(Math.round(r.rating))}</span>
        ${r.done ? '<span class="badge-done">Сделка подтверждена</span>' : ''}
        <time>${new Date(r.ts).toLocaleDateString('ru-RU', { day:'numeric', month:'long' })}</time></div>
        <p>${esc(r.text)}</p>
      </div></div>`).join('')}`;
}
function extraCount(sid) { return (ST.userReviews[sid] || []).length; }

/* ---------------- Вьюхи ---------------- */
function viewHome() {
  const popular = [LOTS[0], LOTS[5], LOTS[9], LOTS[13], LOTS[17], LOTS[26]];
  const top = SELLERS.slice().sort((a, b) => b.trades - a.trades).slice(0, 6);
  return `
  <section class="hero">
    <div class="hero-copy">
      <span class="pill">🛡 Безопасные сделки</span>
      <h1>Игровые товары<br>по честной цене</h1>
      <p>Валюта, скины, предметы, аккаунты и буст — тысячи лотов от проверенных продавцов. Деньги удерживаются, пока вы не получите товар.</p>
      <div class="hero-actions">
        <a class="btn-primary" href="#/market">Смотреть лоты</a>
        <a class="btn-ghost" href="#/sell">Разместить лот</a>
      </div>
      <div class="hero-stats">
        <div><b>${fmtNum(allLots().length * 342)}</b><small>активных лотов</small></div>
        <div><b>${fmtNum(SELLERS.length * 321)}</b><small>продавцов</small></div>
        <div><b>4.9 ★</b><small>средний рейтинг</small></div>
      </div>
    </div>
    <div class="hero-art" aria-hidden="true">
      <div class="float-card fc1"><span class="em">⚡</span><span>Мгновенная доставка<small>от 30 секунд</small></span></div>
      <div class="float-card fc2"><span class="em">🛡</span><span>Безопасная сделка<small>деньги под защитой</small></span></div>
      <div class="float-card fc3"><span class="em">💬</span><span>Чат с продавцом<small>ответ за минуту</small></span></div>
    </div>
  </section>

  <section class="section">
    <div class="section-head"><h2>Категории игр<span class="sub">Выбирайте игру и смотрите лоты</span></h2>
      <a class="link-more" href="#/market">Все лоты →</a></div>
    <div class="cat-cards">
      ${GAMES.map((g) => {
        const n = allLots().filter((l) => l.g === g.id).length;
        return `<a class="cat-card" href="#/game/${g.id}">
          <span class="cat-ico" style="background:${g.hue}1f">${g.icon}</span>
          <span class="cat-meta"><b>${esc(g.name)}</b><small>${fmtNum(n)} лотов</small></span>
          <span class="arr">→</span></a>`;
      }).join('')}
    </div>
  </section>

  <section class="section">
    <div class="section-head"><h2>Популярные лоты<span class="sub">Часто покупают на этой неделе</span></h2>
      <a class="link-more" href="#/market">Весь маркет →</a></div>
    <div class="lot-table">${popular.map(lotRow).join('')}</div>
  </section>

  <section class="section">
    <div class="section-head"><h2>Топ продавцов<span class="sub">По количеству сделок и рейтингу</span></h2></div>
    <div class="cat-cards">${top.map(sellerCard).join('')}</div>
  </section>

  <section class="section">
    <div class="section-head"><h2>Как это работает</h2></div>
    <div class="cat-cards">
      <div class="cat-card"><span class="cat-ico" style="background:#eaf2ff">1️⃣</span><span class="cat-meta"><b>Выберите лот</b><small>Фильтры по игре, серверу и цене</small></span></div>
      <div class="cat-card"><span class="cat-ico" style="background:#fff4e0">2️⃣</span><span class="cat-meta"><b>Оплатите</b><small>Средства удерживаются на безопасной сделке</small></span></div>
      <div class="cat-card"><span class="cat-ico" style="background:#e7f8ef">3️⃣</span><span class="cat-meta"><b>Получите товар</b><small>Подтвердите получение — и оцените продавца</small></span></div>
    </div>
  </section>`;
}

function filterBar(scope) {
  const isGame = scope === 'game';
  const F = isGame ? GF : MF;
  const p = CUR.parts;
  let servers = [];
  let gamesSel = '', catsSel = '';
  if (isGame) {
    servers = [...new Set(allLots().filter((l) => l.g === p[1] && l.server).map((l) => l.server))];
  } else {
    gamesSel = `<select data-filter="game"><option value="">Все игры</option>${GAMES.map((g) => `<option value="${g.id}" ${F.game === g.id ? 'selected' : ''}>${esc(g.name)}</option>`).join('')}</select>`;
    catsSel = `<select data-filter="cat"><option value="">Все категории</option>${Object.entries(CATS).map(([k, v]) => `<option value="${k}" ${F.cat === k ? 'selected' : ''}>${v}</option>`).join('')}</select>`;
  }
  const serverSel = isGame
    ? `<select data-filter="server"><option value="">Все серверы</option>${servers.map((s) => `<option value="${esc(s)}" ${F.server === s ? 'selected' : ''}>${esc(s)}</option>`).join('')}</select>`
    : '';
  return `<div class="filters">
    ${gamesSel}${catsSel}${serverSel}
    <select data-filter="sort">
      <option value="default" ${F.sort === 'default' ? 'selected' : ''}>По умолчанию</option>
      <option value="cheap" ${F.sort === 'cheap' ? 'selected' : ''}>Сначала дешевле</option>
      <option value="expensive" ${F.sort === 'expensive' ? 'selected' : ''}>Сначала дороже</option>
      <option value="rating" ${F.sort === 'rating' ? 'selected' : ''}>По рейтингу</option>
    </select>
    <label class="check ${F.instant ? 'on' : ''}"><input type="checkbox" data-filter="instant" ${F.instant ? 'checked' : ''}>⚡ Только мгновенные</label>
    <span class="spacer"></span>
    <span class="found" id="foundCount"></span>
  </div>`;
}
function applyFilters(list, F) {
  let out = list.slice();
  if (F.game) out = out.filter((l) => l.g === F.game);
  if (F.cat) out = out.filter((l) => l.cat === F.cat);
  if (F.server) out = out.filter((l) => l.server === F.server);
  if (F.instant) out = out.filter((l) => l.delivery === 'auto');
  if (F.sort === 'cheap') out.sort((a, b) => a.price - b.price);
  if (F.sort === 'expensive') out.sort((a, b) => b.price - a.price);
  if (F.sort === 'rating') out.sort((a, b) => lotSeller(b).rating - lotSeller(a).rating);
  return out;
}

function viewMarket() {
  const list = applyFilters(allLots(), MF);
  return `
  ${crumbs([{ label:'LootPay', href:'#/' }, { label:'Маркет' }])}
  <div class="game-head">
    <span class="game-ico" style="background:#eaf2ff">🛒</span>
    <div><h1 class="game-title">Все лоты</h1><span class="game-sub">Игры, категории, серверы — всё в одном месте</span></div>
  </div>
  ${filterBar('market')}
  ${lotTable(list)}`;
}

function viewGame(id) {
  const g = game(id);
  if (!g) return view404();
  if (GF.game !== id) GF = { game:id, server:'', sort:'default', instant:false };
  const list = applyFilters(allLots().filter((l) => l.g === id), GF);
  const sellersN = new Set(allLots().filter((l) => l.g === id).map((l) => l.seller)).size;
  return `
  ${crumbs([{ label:'LootPay', href:'#/' }, { label:'Маркет', href:'#/market' }, { label:g.name }])}
  <div class="game-head">
    <span class="game-ico" style="background:${g.hue}1f">${g.icon}</span>
    <div><h1 class="game-title">${esc(g.name)}</h1><span class="game-sub">${fmtNum(list.length)} лотов · ${sellersN} продавцов</span></div>
  </div>
  ${filterBar('game')}
  ${lotTable(list)}`;
}

function viewSearch(q) {
  const query = q.trim().toLowerCase();
  // грубый стемминг: «золото» находит «золота», «скины» — «скин»
  const stem = query.length > 4 ? query.slice(0, 4) : query;
  const list = allLots().filter((l) => {
    const s = lotSeller(l), g = lotGame(l);
    const hay = [l.title, l.desc, l.server, g.name, g.id, s.name, CATS[l.cat]].join(' ').toLowerCase();
    return !query || hay.includes(stem);
  });
  return `
  ${crumbs([{ label:'LootPay', href:'#/' }, { label:'Поиск' }])}
  <div class="game-head">
    <span class="game-ico" style="background:#eaf2ff">🔎</span>
    <div><h1 class="game-title">Поиск</h1><span class="game-sub">${q ? `«${esc(q)}» · найдено ${fmtNum(list.length)}` : 'Введите запрос в строке поиска сверху'}</span></div>
  </div>
  ${lotTable(list)}`;
}

function viewLot(id) {
  const l = findLot(id);
  if (!l) return view404();
  const g = lotGame(l), s = lotSeller(l);
  const mine = l.seller === 'me';
  const q0 = syncQty(l);
  const safeTotal = l.price * q0;
  return `
  ${crumbs([
    { label:'LootPay', href:'#/' },
    { label:g.name, href:'#/game/' + g.id },
    { label:CATS[l.cat] || 'Лот', href:'#/game/' + g.id },
    { label:l.title },
  ])}
  <div class="lot-layout">
    <div class="stack">
      <section class="panel">
        ${mine ? `<div class="my-lot-note"><span>📌 Это ваш лот — вы его продавец</span><button data-act="delot" data-id="${l.id}">Снять с публикации</button></div>` : ''}
        <h1 class="lot-h1">${esc(l.title)}</h1>
        <div class="lot-tags">
          <span class="tag">${g.icon} ${esc(g.name)}</span>
          <span class="tag">${CATS[l.cat] || ''}</span>
          ${l.server ? `<span class="tag">🖥 ${esc(l.server)}</span>` : ''}
          <span class="tag ${l.delivery}">${l.delivery === 'auto' ? '⚡ Автоматическая доставка' : '⏰ Ручная доставка'}</span>
        </div>
        <div class="seller-strip">
          <a href="#/seller/${s.id}"><span class="ava" style="background:${s.color}">${esc(s.name.charAt(0))}</span></a>
          <span class="s-meta">
            <b><a href="#/seller/${s.id}">${esc(s.name)}</a>${s.verified ? '<i class="vf" title="Проверенный продавец">✓</i>' : ''}</b>
            <small><span class="rate">${s.rating.toFixed(1)} ★</span><span>${fmtNum(s.trades)} сделок</span><span>с ${s.since} г.</span>
            <span class="${s.online ? 'online-l' : 'offline-l'}">${s.online ? '● онлайн' : '○ не в сети'}</span></small>
          </span>
          ${mine ? '' : `<button class="btn-ghost btn-small" data-act="write" data-sid="${s.id}">💬 Написать</button>`}
        </div>
        <div class="block-title">Описание лота</div>
        <div class="about">${lotAbout(l)}</div>
      </section>

      <section class="panel">
        <div class="section-head"><h2>Отзывы о продавце<span class="sub">${esc(s.name)}</span></h2>
          <button class="link-more" data-act="review" data-sid="${s.id}">Оставить отзыв →</button></div>
        ${reviewsBlock(s.id)}
      </section>
    </div>

    <aside class="buy-card">
      <div class="price-line"><b class="big">${fmt(l.price)}</b><span>за единицу</span></div>
      <div class="qty-row">
        <button data-act="qminus" aria-label="Меньше">−</button>
        <input id="buyQty" type="number" min="1" max="${l.qty}" value="${q0}" aria-label="Количество">
        <button data-act="qplus" aria-label="Больше">+</button>
        <span class="stock">в наличии<br><b>${fmtNum(l.qty)} шт.</b></span>
      </div>
      <label class="radio"><input type="radio" name="deliv" checked>
        <span><b>${l.delivery === 'auto' ? '⚡ Автоматическая доставка' : '⏰ Ручная доставка'}</b>
        <small>${l.delivery === 'auto' ? 'Инструкция сразу после оплаты' : 'Продавец в чате, 5–15 минут'}</small></span></label>
      <label class="radio"><input type="radio" name="deliv">
        <span><b>🛡 Безопасная сделка</b><small>Деньги удерживаются до подтверждения</small></span></label>
      <div class="total-row"><span>Итого</span><b id="buyTotal">${fmt(safeTotal)}</b></div>
      ${mine
        ? `<button class="btn-ghost wide" data-act="editnoop">Ваш собственный лот</button>`
        : `<button class="btn-primary wide" data-act="buy" data-id="${l.id}">Купить</button>`}
      <p class="safe">Оплата списывается с баланса LootPay.<br>При проблемах — спор и возврат средств.</p>
    </aside>
  </div>`;
}

function viewSeller(id) {
  const s = sellerById(id);
  if (!s) return view404();
  const lots = allLots().filter((l) => l.seller === id);
  const online = s.online;
  return `
  ${crumbs([{ label:'LootPay', href:'#/' }, { label:'Продавцы' }, { label:s.name }])}
  <section class="panel">
    <div class="seller-hero">
      <span class="ava" style="background:${s.color}">${esc(s.name.charAt(0))}</span>
      <div>
        <h1>${esc(s.name)}${s.verified ? '<i class="vf" title="Проверенный продавец">✓</i>' : ''}
          <span class="dot ${online ? 'on' : ''}" style="margin:0"></span></h1>
        <div class="meta">
          <span>Рейтинг <b class="rate">${s.rating.toFixed(1)} ★</b></span>
          <span>Сделок <b>${fmtNum(s.trades)}</b></span>
          <span>На площадке <b>с ${s.since}</b></span>
          <span>Скорость ответа <b>${esc(s.speed)}</b></span>
          <span>${online ? '<b style="color:#16b364">● Онлайн</b>' : '○ Не в сети'}</span>
        </div>
      </div>
      <div class="acts">
        ${s.mine ? '' : `<button class="btn-ghost" data-act="write" data-sid="${s.id}">💬 Написать</button>
        <button class="btn-primary" data-act="review" data-sid="${s.id}">Оставить отзыв</button>`}
      </div>
    </div>
  </section>
  <section class="section">
    <div class="section-head"><h2>Лоты продавца<span class="sub">${fmtNum(lots.length)} активных лотов</span></h2></div>
    ${lotTable(lots)}
  </section>
  <section class="section">
    <div class="section-head"><h2>Отзывы</h2></div>
    ${reviewsBlock(s.id)}
  </section>`;
}

function viewSell() {
  return `
  ${crumbs([{ label:'LootPay', href:'#/' }, { label:'Продать' }])}
  <section class="panel form-card">
    <h1>Разместить лот</h1>
    <p class="lead">Заполните карточку товара — лот сразу появится на маркетплейсе.</p>
    <form id="sellForm" novalidate>
      <div class="grid-2">
        <label class="field"><span>Игра *</span>
          <select name="g" required>${GAMES.map((g) => `<option value="${g.id}">${g.icon} ${esc(g.name)}</option>`).join('')}</select>
        </label>
        <label class="field"><span>Категория *</span>
          <select name="cat" required>${Object.entries(CATS).map(([k, v]) => `<option value="${k}">${v}</option>`).join('')}</select>
        </label>
      </div>
      <label class="field"><span>Название лота *</span>
        <input name="title" required maxlength="90" placeholder="Например: 100 000 золота — Silvermoon">
      </label>
      <label class="field"><span>Описание *</span>
        <textarea name="desc" required maxlength="300" placeholder="Что входит в товар, как передаётся, условия"></textarea>
        <span class="hint">Опишите товар честно — это повышает доверие покупателей.</span>
      </label>
      <div class="grid-2">
        <label class="field"><span>Сервер / регион</span>
          <input name="server" maxlength="40" placeholder="Например: EU, Silvermoon">
        </label>
        <label class="field"><span>Количество *</span>
          <input name="qty" type="number" min="1" max="99999" value="1" required>
        </label>
      </div>
      <label class="field"><span>Цена за единицу, ₽ *</span>
        <input name="price" type="number" min="1" max="9999999" placeholder="Например: 1150" required>
      </label>
      <div class="field"><span>Способ доставки *</span>
        <div class="choice-row">
          <label class="choice"><input type="radio" name="delivery" value="auto" checked>
            <b>⚡ Автоматическая</b><small>Инструкция уходит покупателю сразу</small></label>
          <label class="choice"><input type="radio" name="delivery" value="manual">
            <b>⏰ Ручная</b><small>Вы отвечаете в чате и передаёте сами</small></label>
        </div>
      </div>
      <button class="btn-primary wide" type="submit">Опубликовать лот</button>
      <p class="modal-note">Комиссия площадки — 5% с продажи. Демо-режим: лот сохраняется в вашем браузере.</p>
    </form>
  </section>`;
}

function orderCard(o) {
  const s = sellerById(o.sellerId) || { name:'Продавец', color:'#94a3b8', id:'' };
  const st = o.status;
  const stLabel = st === 'paid' ? 'Оплачен' : st === 'shipped' ? 'В доставке' : 'Завершён';
  const canReview = st === 'done' && !ST.reviewed['rev:' + o.id];
  return `<div class="order-card">
    <div class="order-top">
      <span class="oid">${esc(o.id)}</span>
      <span class="order-title"><a href="#/lot/${o.lotId}">${esc(o.title)}</a></span>
      <span class="status ${st}">${stLabel}</span>
    </div>
    <div class="order-grid">
      <div><small>Продавец</small><b>${esc(s.name)}</b></div>
      <div><small>Количество</small><b>${fmtNum(o.qty)} шт.</b></div>
      <div><small>Цена</small><b>${fmt(o.price)}</b></div>
      <div><small>Итого</small><b>${fmt(o.total)}</b></div>
      <div><small>Дата</small><b>${new Date(o.ts).toLocaleDateString('ru-RU', { day:'numeric', month:'short' })}</b></div>
    </div>
    <p class="order-note">${st === 'paid' ? 'Оплата получена — <b>ожидайте доставку</b>, продавец уже уведомлён.' :
      st === 'shipped' ? 'Товар передан. Если всё получилось — <b>подтвердите получение</b>.' :
      'Сделка завершена. Спасибо за покупку!'}</p>
    <div class="order-actions">
      <button class="btn-ghost" data-act="write" data-sid="${o.sellerId}">💬 Открыть чат</button>
      ${st === 'shipped' ? `<button class="btn-primary" data-act="confirm" data-id="${o.id}">Подтвердить получение</button>` : ''}
      ${canReview ? `<button class="btn-primary" data-act="review" data-sid="${o.sellerId}" data-oid="${o.id}">Оставить отзыв</button>` : ''}
    </div>
  </div>`;
}

function viewOrders() {
  const list = ST.orders;
  return `
  ${crumbs([{ label:'LootPay', href:'#/' }, { label:'Мои заказы' }])}
  <div class="game-head">
    <span class="game-ico" style="background:#eaf2ff">📦</span>
    <div><h1 class="game-title">Мои заказы</h1><span class="game-sub">${list.length ? fmtNum(list.length) + ' заказов' : 'История покупок'}</span></div>
  </div>
  ${list.length ? `<div class="stack">${list.map(orderCard).join('')}</div>` :
    `<section class="section empty"><span class="em">🛒</span><b>Заказов пока нет</b><span>Выберите лот на маркетплее — и здесь появится история сделок.</span><br><br>
     <a class="btn-primary" href="#/market">Перейти на маркет</a></section>`}`;
}

function chatListHtml(activeSid) {
  const ids = Object.keys(ST.chats).filter((id) => (ST.chats[id] || []).length);
  ids.sort((a, b) => {
    const la = ST.chats[a][ST.chats[a].length - 1]?.ts || 0;
    const lb = ST.chats[b][ST.chats[b].length - 1]?.ts || 0;
    return lb - la;
  });
  if (!ids.length) {
    return `<div class="chat-empty" style="min-height:200px"><div><span class="em">💬</span><b>Диалогов пока нет</b><br><small>Напишите продавцу со страницы любого лота.</small></div></div>`;
  }
  return `<div class="chat-list">${ids.map((id) => {
    const s = sellerById(id) || { name:'Продавец', color:'#94a3b8' };
    const msgs = ST.chats[id];
    const last = msgs[msgs.length - 1];
    const un = ST.unread[id] || 0;
    return `<button class="chat-item ${activeSid === id ? 'active' : ''}" data-act="openchat" data-sid="${id}">
      <span class="ava" style="background:${s.color}">${esc(s.name.charAt(0))}</span>
      <span class="ci-meta"><b>${esc(s.name)}${s.online ? ' <i class="vf">✓</i>' : ''}</b>
        <span class="last">${esc(last.from === 'me' ? 'Вы: ' : '') + esc(last.text)}</span></span>
      <span class="ci-right"><time>${new Date(last.ts).toLocaleTimeString('ru-RU', { hour:'2-digit', minute:'2-digit' })}</time>
        ${un ? `<span class="ci-unread">${un}</span>` : ''}</span>
    </button>`;
  }).join('')}</div>`;
}

function viewChats(sid) {
  const ids = Object.keys(ST.chats).filter((id) => (ST.chats[id] || []).length);
  const active = sid && ST.chats[sid] ? sid : null;
  let win;
  if (active) {
    const s = sellerById(active) || { name:'Продавец', color:'#94a3b8', online:false };
    win = `<div class="chat-win">
      <div class="chat-head">
        <a href="#/seller/${active}"><span class="ava" style="background:${s.color}">${esc(s.name.charAt(0))}</span></a>
        <div><b><a href="#/seller/${active}">${esc(s.name)}</a></b>
          <small>${s.online ? '<span style="color:#16b364">● онлайн</span>' : '○ не в сети'} · отвечает ${esc(s.speed || 'быстро')}</small></div>
      </div>
      <div class="msgs" id="msgs">
        ${ST.chats[active].map((m) => `<div class="msg ${m.from === 'me' ? 'me' : 'them'}">${esc(m.text)}
          <time>${new Date(m.ts).toLocaleTimeString('ru-RU', { hour:'2-digit', minute:'2-digit' })}</time></div>`).join('')}
        ${typingFor === active ? '<div class="typing"><i></i><i></i><i></i></div>' : ''}
      </div>
      <form class="chat-form" id="chatForm" data-sid="${active}">
        <input name="text" placeholder="Сообщение продавцу…" autocomplete="off" maxlength="500" required>
        <button type="submit" aria-label="Отправить">➤</button>
      </form>
    </div>`;
  } else {
    win = `<div class="chat-win"><div class="chat-empty"><div>
      <span class="em">💬</span><b>${ids.length ? 'Выберите диалог' : 'Начните общение'}</b><br>
      <small>${ids.length ? 'Слева — список ваших диалогов с продавцами.' : 'Откройте лот и нажмите «Написать», чтобы связаться с продавцом.'}</small>
      <br><br><a class="btn-primary" href="#/market">Найти лот</a></div></div></div>`;
  }
  return `<section class="chat-layout">
    <div class="chat-side"><h3>Сообщения</h3>${chatListHtml(active)}</div>
    ${win}
  </section>`;
}

function viewProfile() {
  const u = ST.user;
  const tabs = [['orders','Мои заказы'], ['lots','Мои лоты'], ['reviews','Мои отзывы'], ['balance','Баланс']];
  let body = '';
  if (PROF_TAB === 'orders') {
    body = ST.orders.length ? `<div class="stack">${ST.orders.map(orderCard).join('')}</div>` :
      `<section class="section empty"><span class="em">📦</span><b>Заказов пока нет</b><span>Совершите первую покупку на маркетплее.</span></section>`;
  } else if (PROF_TAB === 'lots') {
    const mine = ST.myLots;
    body = mine.length ? lotTable(mine, true) :
      `<section class="section empty"><span class="em">🏷</span><b>Вы ещё ничего не продавали</b><span>Разместите первый лот — это займёт минуту.</span><br><br>
       <a class="btn-primary" href="#/sell">Разместить лот</a></section>`;
  } else if (PROF_TAB === 'reviews') {
    const rows = [];
    Object.entries(ST.userReviews).forEach(([sid, arr]) => arr.forEach((r) => rows.push({ sid, r })));
    body = rows.length ? `<section class="panel">${rows.map(({ sid, r }) => {
      const s = sellerById(sid) || { name:'Продавец' };
      return `<div class="review"><span class="ava" style="background:#94a3b8">${esc(s.name.charAt(0))}</span>
        <div class="rev-body"><div class="rev-head"><b>${esc(s.name)}</b><span class="st">${'★'.repeat(r.rating)}</span>
        <time>${new Date(r.ts).toLocaleDateString('ru-RU', { day:'numeric', month:'long' })}</time></div>
        <p>${esc(r.text)}</p></div></div>`;
    }).join('')}</section>` :
      `<section class="section empty"><span class="em">⭐</span><b>Отзывов пока нет</b><span>Оцените продавца после завершения сделки.</span></section>`;
  } else {
    body = `<section class="panel" style="max-width:520px">
      <div class="balance-card">
        <div><small>Текущий баланс</small><div class="num">${fmt(ST.balance)}</div></div>
        <button class="btn-primary" data-act="topup">Пополнить</button>
      </div>
      <p class="order-note" style="margin-top:14px">Баланс списывается при покупке лотов. Средства по заказам удерживаются на безопасной сделке до подтверждения получения товара. Пополнение в демо-режиме бесплатное и не требует карты.</p>
    </section>`;
  }
  const myDeals = ST.orders.length;
  return `
  ${crumbs([{ label:'LootPay', href:'#/' }, { label:'Профиль' }])}
  <section class="panel">
    <div class="profile-head">
      <span class="ava" style="background:#2f7cf6">${esc(u.name.charAt(0).toUpperCase())}</span>
      <div>
        <h1>${esc(u.name)}</h1>
        <div class="meta">На площадке с ${new Date(u.since || Date.now()).toLocaleDateString('ru-RU', { month:'long', year:'numeric' })} · Сделок: ${myDeals} · Рейтинг: <span class="rate">—</span></div>
      </div>
      <div class="acts">
        <button class="btn-ghost" data-act="topup">Пополнить баланс</button>
        <button class="btn-ghost" data-act="logout">Выйти</button>
      </div>
    </div>
    <div class="balance-card" style="margin-top:16px">
      <div><small>Баланс LootPay</small><div class="num">${fmt(ST.balance)}</div></div>
      <button class="btn-primary" data-act="topup">+ Пополнить</button>
    </div>
  </section>
  <div class="tabs-bar">${tabs.map(([k, label]) => `<button class="tab ${PROF_TAB === k ? 'active' : ''}" data-act="ptab" data-tab="${k}">${label}</button>`).join('')}</div>
  ${body}`;
}

function view404() {
  return `<section class="section empty"><span class="em">🧭</span><b>Страница не найдена</b>
    <span>Возможно, лот снят с продажи или ссылка устарела.</span><br><br>
    <a class="btn-primary" href="#/">На главную</a></section>`;
}

/* ---------------- Модалки / тост ---------------- */
let openModalId = null;
function openModal(id) {
  closeModal();
  openModalId = id;
  $('#overlay').hidden = false;
  $('#' + id).hidden = false;
  document.body.style.overflow = 'hidden';
}
function closeModal() {
  if (openModalId) $('#' + openModalId).hidden = true;
  openModalId = null;
  $('#overlay').hidden = true;
  document.body.style.overflow = '';
}
function openAuth(reason) {
  $('#authTitle').textContent = reason || 'Вход в аккаунт';
  openModal('authModal');
  setTimeout(() => { const n = $('#authForm [name=nick]'); if (n) n.focus(); }, 50);
}
function openTopup() {
  if (!ST.user) return openAuth('Пополнение баланса доступно после входа');
  document.querySelectorAll('#topupGrid button').forEach((b) => b.classList.remove('sel'));
  $('#topupCustom').value = '';
  openModal('topupModal');
}
function openReview(sid, oid) {
  if (!ST.user) return openAuth('Отзывы можно оставлять после входа');
  revCtx = { sid, oid:oid || null, stars:5 };
  const s = sellerById(sid) || { name:'Продавец' };
  $('#reviewWho').textContent = 'Продавец: ' + s.name;
  $('#reviewText').value = '';
  document.querySelectorAll('#starPicker button').forEach((b, i) => b.classList.toggle('on', i < 5));
  openModal('reviewModal');
}
let toastTimer = null;
function toast(msg) {
  const t = $('#toast');
  t.textContent = msg;
  t.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { t.hidden = true; }, 3200);
}

/* ---------------- Действия ---------------- */
function login(name) {
  const isNew = !ST.user || ST.user.name !== name;
  ST.user = { name:name.trim().slice(0, 20) || 'Игрок', since:(ST.user && ST.user.since) || Date.now() };
  if (!ST.bonus) {
    ST.bonus = true;
    ST.balance += 500;
    toast('Добро пожаловать! На демо-баланс начислено 500 ₽');
  } else if (isNew) toast('Вы вошли как «' + ST.user.name + '»');
  save(); closeModal(); syncHeader(); render();
}
function logout() {
  ST.user = null;
  save(); syncHeader();
  toast('Вы вышли из аккаунта');
  location.hash = '#/';
  render();
}
function updateBuyTotal() {
  const input = $('#buyQty');
  if (!input) return;
  const l = findLot(CUR.parts[1]);
  if (!l) return;
  const q = clamp(parseInt(input.value, 10) || 1, 1, l.qty);
  input.value = q;
  QTY = { lot:l.id, val:q };
  const total = $('#buyTotal');
  if (total) total.textContent = fmt(l.price * q);
}
function buy(id) {
  const l = findLot(id);
  if (!l) return;
  if (!ST.user) return openAuth('Чтобы купить лот, войдите в аккаунт');
  if (l.seller === 'me') return toast('Это ваш собственный лот 🙂');
  const input = $('#buyQty');
  const q = clamp(parseInt(input && input.value, 10) || 1, 1, l.qty);
  const total = l.price * q;
  if (ST.balance < total) {
    openTopup();
    toast('Недостаточно средств: нужно ' + fmt(total));
    return;
  }
  ST.balance -= total;
  const order = {
    id:'LP-' + Date.now().toString(36).toUpperCase(),
    lotId:l.id, title:l.title, sellerId:l.seller,
    qty:q, price:l.price, total, status:'paid', ts:Date.now(),
  };
  ST.orders.unshift(order);
  pushMsg(l.seller, { from:'them', text:'Здравствуйте! Заказ ' + order.id + ' оплачен, начинаю выполнение. Напишите, если есть вопросы 🙂', ts:Date.now() });
  bumpUnread(l.seller);
  save(); syncHeader();
  scheduleOrder(order);
  toast('Заказ оформлен: ' + order.id);
  location.hash = '#/orders';
}
function confirmOrder(id) {
  const o = ST.orders.find((x) => x.id === id);
  if (!o || o.status === 'done') return;
  o.status = 'done';
  o.finTs = Date.now();
  afterStatus(o);
  toast('Получение подтверждено — спасибо!');
  render();
}
function sendChat(sid, text) {
  const t = text.trim();
  if (!t) return;
  if (!ST.user) return openAuth('Чат доступен после входа');
  pushMsg(sid, { from:'me', text:t, ts:Date.now() });
  ST.unread[sid] = 0;
  save();
  typingFor = sid;
  render();
  setTimeout(() => {
    pushMsg(sid, { from:'them', text:botReply(t), ts:Date.now() });
    typingFor = null;
    if (!(CUR.parts[0] === 'chats' && CUR.parts[1] === sid)) ST.unread[sid] = (ST.unread[sid] || 0) + 1;
    save(); syncHeader();
    if (CUR.parts[0] === 'chats') render();
  }, 900 + Math.random() * 900);
}
function onSellSubmit(e) {
  e.preventDefault();
  if (!ST.user) return openAuth('Чтобы разместить лот, войдите в аккаунт');
  const f = e.target;
  const data = Object.fromEntries(new FormData(f).entries());
  const title = (data.title || '').trim();
  const desc = (data.desc || '').trim();
  const price = parseInt(data.price, 10);
  const qty = parseInt(data.qty, 10);
  if (!title || !desc || !price || !qty) return toast('Заполните обязательные поля');
  const lot = {
    id:'my-' + Date.now().toString(36),
    g:data.g, cat:data.cat, title:title.slice(0, 90), desc:desc.slice(0, 300),
    server:(data.server || '').trim().slice(0, 40),
    price:clamp(price, 1, 9999999), qty:clamp(qty, 1, 99999),
    delivery:data.delivery === 'manual' ? 'manual' : 'auto',
    seller:'me',
  };
  ST.myLots.unshift(lot);
  save();
  toast('Лот опубликован!');
  location.hash = '#/lot/' + lot.id;
}

/* ---------------- Делегирование событий ---------------- */
document.addEventListener('click', (e) => {
  const close = e.target.closest('[data-close]');
  if (close) return closeModal();
  if (e.target.id === 'overlay') return closeModal();

  const tab = e.target.closest('#authTabs [data-tab]');
  if (tab) {
    document.querySelectorAll('#authTabs button').forEach((b) => b.classList.toggle('active', b === tab));
    const reg = tab.dataset.tab === 'register';
    $('#authTitle').textContent = reg ? 'Создание аккаунта' : 'Вход в аккаунт';
    $('#authSubmit').textContent = reg ? 'Зарегистрироваться' : 'Войти';
    return;
  }
  const star = e.target.closest('#starPicker [data-star]');
  if (star) {
    revCtx.stars = +star.dataset.star;
    document.querySelectorAll('#starPicker button').forEach((b) => b.classList.toggle('on', +b.dataset.star <= revCtx.stars));
    return;
  }
  const amt = e.target.closest('#topupGrid [data-amt]');
  if (amt) {
    document.querySelectorAll('#topupGrid button').forEach((b) => b.classList.toggle('sel', b === amt));
    $('#topupCustom').value = '';
    return;
  }

  const act = e.target.closest('[data-act]');
  if (!act) return;
  const a = act.dataset.act;
  const stop = () => { e.preventDefault(); };

  switch (a) {
    case 'openauth': stop(); openAuth(); break;
    case 'logout': stop(); logout(); break;
    case 'topup': stop(); openTopup(); break;
    case 'buy': stop(); buy(act.dataset.id); break;
    case 'qminus': case 'qplus': {
      stop();
      const input = $('#buyQty');
      const l = findLot(CUR.parts[1]);
      if (input && l) {
        const d = a === 'qplus' ? 1 : -1;
        input.value = clamp((parseInt(input.value, 10) || 1) + d, 1, l.qty);
        QTY = { lot:l.id, val:+input.value };
        updateBuyTotal();
      }
      break;
    }
    case 'write': {
      stop();
      if (!ST.user) return openAuth('Чат с продавцом доступен после входа');
      const sid = act.dataset.sid;
      getChat(sid);
      ST.unread[sid] = 0;
      save(); syncHeader();
      location.hash = '#/chats/' + sid;
      break;
    }
    case 'openchat': {
      stop();
      const sid = act.dataset.sid;
      ST.unread[sid] = 0;
      save(); syncHeader();
      location.hash = '#/chats/' + sid;
      break;
    }
    case 'review': stop(); openReview(act.dataset.sid, act.dataset.oid); break;
    case 'ptab': stop(); PROF_TAB = act.dataset.tab; render(); break;
    case 'confirm': stop(); confirmOrder(act.dataset.id); break;
    case 'delot': {
      stop();
      const id = act.dataset.id;
      ST.myLots = ST.myLots.filter((l) => l.id !== id);
      save();
      toast('Лот снят с публикации');
      location.hash = '#/profile';
      PROF_TAB = 'lots';
      break;
    }
    case 'editnoop': stop(); toast('Это ваш лот — управляйте им в профиле'); break;
    default: break;
  }
});

document.addEventListener('submit', (e) => {
  if (e.target.id === 'searchForm') {
    e.preventDefault();
    const q = $('#searchInput').value.trim();
    location.hash = q ? '#/search?q=' + encodeURIComponent(q) : '#/market';
    return;
  }
  if (e.target.id === 'authForm') {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.target).entries());
    if (!data.nick || (data.pass || '').length < 4) return toast('Проверьте никнейм и пароль (от 4 символов)');
    login(data.nick);
    e.target.reset();
    return;
  }
  if (e.target.id === 'chatForm') {
    e.preventDefault();
    const input = e.target.querySelector('input');
    sendChat(e.target.dataset.sid, input.value);
    input.value = '';
    return;
  }
});

document.addEventListener('change', (e) => {
  const f = e.target.closest('[data-filter]');
  if (!f) return;
  const key = F_key(f.dataset.filter);
  if (!key) return;
  const isGameRoute = CUR.parts[0] === 'game';
  const F = isGameRoute ? GF : MF;
  if (f.dataset.filter === 'instant') F.instant = f.checked;
  else F[key] = f.value;
  render();
});
document.addEventListener('input', (e) => {
  if (e.target.id === 'buyQty') updateBuyTotal();
});
function F_key(name) {
  return ({ server:'server', sort:'sort', game:'game', cat:'cat', instant:'instant' })[name];
}

$('#balanceBtn').addEventListener('click', openTopup);
$('#msgsBtn').addEventListener('click', () => { location.hash = '#/chats'; });
$('#userBtn').addEventListener('click', () => {
  if (ST.user) { PROF_TAB = 'orders'; location.hash = '#/profile'; }
  else openAuth();
});
$('#demoLogin').addEventListener('click', () => login('Игрок2026'));
$('#topupGo').addEventListener('click', () => {
  const custom = parseInt($('#topupCustom').value, 10);
  const sel = document.querySelector('#topupGrid button.sel');
  const amt = custom || (sel ? +sel.dataset.amt : 0);
  if (!amt || amt < 10) return toast('Укажите сумму от 10 ₽');
  ST.balance += clamp(amt, 10, 100000);
  save(); syncHeader(); closeModal();
  toast('Баланс пополнен на ' + fmt(amt));
  if (CUR.parts[0] === 'profile') render();
});
$('#reviewGo').addEventListener('click', () => {
  const text = $('#reviewText').value.trim();
  if (!text) return toast('Напишите пару слов о сделке');
  const sid = revCtx.sid;
  if (!ST.userReviews[sid]) ST.userReviews[sid] = [];
  ST.userReviews[sid].unshift({ author:ST.user.name, rating:revCtx.stars, text:text.slice(0, 400), ts:Date.now() });
  if (revCtx.oid) ST.reviewed['rev:' + revCtx.oid] = true;
  save(); closeModal();
  toast('Спасибо за отзыв!');
  render();
});
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });

/* ---------------- Запуск ---------------- */
window.addEventListener('hashchange', route);
route();
setInterval(tickOrders, 2500);
syncHeader();
