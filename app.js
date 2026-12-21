const products = [
  {id:1,name:'iPhone 16 Pro, 256 ГБ',category:'Смартфоны',price:129990,oldPrice:139990,label:'ХИТ',meta:'Титановый · Natural',art:'phone',tone:'',stock:'В наличии'},
  {id:2,name:'MacBook Air 13″ M3',category:'Компьютеры',price:124990,oldPrice:139990,label:'−11%',meta:'8/256 ГБ · Midnight',art:'laptop',tone:'',stock:'В наличии'},
  {id:3,name:'PlayStation 5 Slim',category:'PlayStation',price:64990,oldPrice:69990,label:'ХИТ',meta:'PS5 · 1 ТБ · дисковод',art:'console',tone:'ps5',stock:'В наличии'},
  {id:4,name:'iPhone 16, 128 ГБ',category:'Смартфоны',price:89990,oldPrice:null,label:'НОВИНКА',meta:'Ultramarine · 128 ГБ',art:'phone',tone:'blue',stock:'В наличии'},
  {id:5,name:'Игровой ПК PIXEL Core',category:'Компьютеры',price:189990,oldPrice:null,label:'PIXEL PICK',meta:'RTX 4070 · 32 ГБ RAM',art:'monitor',tone:'',stock:'В наличии'},
  {id:6,name:'DualSense Wireless',category:'Игры',price:7490,oldPrice:8990,label:'−17%',meta:'Беспроводной · Cosmic Red',art:'game',tone:'',stock:'В наличии'},
  {id:7,name:'iPhone 15, 128 ГБ',category:'Смартфоны',price:69990,oldPrice:79990,label:'ВЫГОДНО',meta:'Pink · 128 ГБ',art:'phone',tone:'pink',stock:'В наличии'},
  {id:8,name:'MacBook Pro 14″ M3',category:'Компьютеры',price:219990,oldPrice:null,label:'PRO',meta:'18/512 ГБ · Space Black',art:'laptop',tone:'blue',stock:'В наличии'},
  {id:9,name:'GTA 6',category:'Игры',price:7990,oldPrice:null,label:'НОВИНКА',meta:'Grand Theft Auto VI · PS5',art:'disc',tone:'',stock:'В наличии'},
  {id:10,name:'GTA 5',category:'Игры',price:3990,oldPrice:null,label:'ХИТ',meta:'Grand Theft Auto V · PS5',art:'game',tone:'',stock:'В наличии'},
  {id:11,name:'The Last of Us Part II',category:'Игры',price:5990,oldPrice:6990,label:'−14%',meta:'PS5 · русские субтитры',art:'disc',tone:'',stock:'В наличии'},
  {id:12,name:'iPhone 16 Pro Max, 512 ГБ',category:'Смартфоны',price:169990,oldPrice:null,label:'ТОП',meta:'Desert Titanium · 512 ГБ',art:'phone',tone:'pink',stock:'В наличии'},
  {id:13,name:'Игровой монитор PIXEL 27″',category:'Компьютеры',price:42990,oldPrice:null,label:'165 ГЦ',meta:'QHD · IPS · 1 мс',art:'monitor',tone:'blue',stock:'В наличии'},
  {id:14,name:'EA SPORTS FC 25',category:'Игры',price:4990,oldPrice:5990,label:'−17%',meta:'PS5 · русская версия',art:'disc',tone:'',stock:'В наличии'},
  {id:15,name:'PlayStation 5 Pro',category:'PlayStation',price:99990,oldPrice:null,label:'PRO',meta:'PS5 · 2 ТБ · мощная графика',art:'console',tone:'ps5pro',stock:'В наличии'},
  {id:16,name:'PlayStation 4 Slim',category:'PlayStation',price:29990,oldPrice:null,label:'КЛАССИКА',meta:'PS4 · 1 ТБ · компактная',art:'console',tone:'ps4',stock:'В наличии'},
  {id:17,name:'PlayStation 4 Pro',category:'PlayStation',price:39990,oldPrice:null,label:'4K GAMING',meta:'PS4 · 1 ТБ · 4K-разрешение',art:'console',tone:'ps4pro',stock:'В наличии'}
];
products.forEach(product => {
  product.oldPrice = product.price;
  product.price = Math.round(product.price * 0.42);
  product.label = '−58%';
});
const money = value => new Intl.NumberFormat('ru-RU').format(value) + ' ₽';
const grid = document.getElementById('productGrid');
let activeFilter = 'Все';
let searchQuery = '';
let expanded = false;
let cart = JSON.parse(localStorage.getItem('pixel-cart') || '{}');
let toastTimer;
function artMarkup(item){
  if(item.art==='phone') return `<div class="art-wrap"><div class="art-shadow"></div><div class="art-phone ${item.tone}"><span class="camera-set"><i></i><i></i><i></i></span></div></div>`;
  if(item.art==='laptop') return `<div class="art-wrap"><div class="art-shadow"></div><div class="art-laptop"><div class="art-laptop-screen ${item.tone==='blue'?'blue-screen':''}"></div><div class="art-laptop-base"></div></div></div>`;
  if(item.art==='monitor') return `<div class="art-wrap"><div class="art-shadow"></div><div class="art-monitor"><i class="stand"></i></div></div>`;
  if(item.art==='console') return `<div class="art-wrap"><div class="art-shadow"></div><div class="art-console ${item.tone}"><i></i><b></b></div></div>`;
  if(item.art==='disc') return `<div class="art-wrap"><div class="art-shadow"></div><div class="art-disc"></div></div>`;
  return `<div class="art-wrap"><div class="art-shadow"></div><div class="art-game"><i class="stick"></i><i class="game-color"></i></div></div>`;
}
function renderProducts(){
  let filtered=products.filter(p=>(activeFilter==='Все'||p.category===activeFilter)&&(!searchQuery||`${p.name} ${p.category} ${p.meta}`.toLowerCase().includes(searchQuery.toLowerCase()))).sort((a,b)=>Number(b.category==='PlayStation')-Number(a.category==='PlayStation'));
  const visible=expanded||searchQuery||activeFilter!=='Все'?filtered:filtered.slice(0,10);
  grid.innerHTML=visible.length?visible.map(item=>`<article class="product-card">
    <div class="product-visual">${artMarkup(item)}<span class="product-label ${item.label==='−58%'?'sale':''}">${item.label}</span><button class="like-btn" data-like="${item.id}" aria-label="Добавить в избранное">♡</button></div>
    <div class="product-info"><span class="product-category">${item.category}</span><h3>${item.name}</h3><div class="product-meta">${item.meta}</div><div class="product-buy"><div><span class="product-price">${money(item.price)}</span>${item.oldPrice?`<span class="product-old">${money(item.oldPrice)}</span>`:''}</div><button class="add-btn" data-add="${item.id}" aria-label="Добавить ${item.name} в корзину">+</button></div></div></article>`).join(''):`<div class="no-results"><b>Ничего не нашлось</b><p>Попробуй изменить запрос или выбрать другую категорию.</p></div>`;
  document.getElementById('showMore').style.display=(!searchQuery&&activeFilter==='Все'&&filtered.length>10)?'inline-flex':'none';
}
function cartProducts(){return Object.entries(cart).map(([id,qty])=>({item:products.find(p=>p.id===Number(id)),qty})).filter(x=>x.item)}
function saveCart(){localStorage.setItem('pixel-cart',JSON.stringify(cart));renderCart()}
function renderCart(){
  const items=cartProducts();const count=items.reduce((sum,x)=>sum+x.qty,0);const total=items.reduce((sum,x)=>sum+x.item.price*x.qty,0);
  document.getElementById('cartCount').textContent=count;document.getElementById('drawerCount').textContent=`(${count})`;
  document.getElementById('cartTotal').textContent=money(total);
  document.getElementById('cartEmpty').classList.toggle('visible',items.length===0);
  document.getElementById('cartItems').innerHTML=items.map(({item,qty})=>`<div class="cart-row"><div class="cart-thumb">${item.category==='Игры'?'✣':item.category==='Смартфоны'?'▯':item.category==='PlayStation'?'▮':'▰'}</div><div><h4>${item.name}</h4><small>${money(item.price)}</small><div class="quantity"><button data-qty="${item.id}" data-delta="-1" aria-label="Уменьшить количество">−</button><span>${qty}</span><button data-qty="${item.id}" data-delta="1" aria-label="Увеличить количество">+</button></div></div><div><strong>${money(item.price*qty)}</strong><button class="remove-item" data-remove="${item.id}" aria-label="Удалить товар">×</button></div></div>`).join('');
}
function showToast(message){const toast=document.getElementById('toast');toast.textContent=message;toast.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('show'),2200)}
function openCart(){document.getElementById('cartDrawer').classList.add('open');document.getElementById('drawerOverlay').classList.add('show');document.body.style.overflow='hidden'}
function closeCart(){document.getElementById('cartDrawer').classList.remove('open');document.getElementById('drawerOverlay').classList.remove('show');document.body.style.overflow=''}
grid.addEventListener('click',e=>{const add=e.target.closest('[data-add]');if(add){const id=add.dataset.add;cart[id]=(cart[id]||0)+1;saveCart();showToast('Добавили в корзину — отличный выбор!')}const like=e.target.closest('[data-like]');if(like){like.classList.toggle('liked');like.textContent=like.classList.contains('liked')?'♥':'♡';showToast(like.classList.contains('liked')?'Добавили в избранное':'Убрали из избранного')}});
document.querySelectorAll('.filter').forEach(button=>button.addEventListener('click',()=>{document.querySelector('.filter.active')?.classList.remove('active');button.classList.add('active');activeFilter=button.dataset.filter;expanded=true;renderProducts()}));
document.querySelectorAll('.category-card').forEach(card=>card.addEventListener('click',()=>{activeFilter=card.dataset.category;expanded=true;document.querySelectorAll('.filter').forEach(button=>button.classList.toggle('active',button.dataset.filter===activeFilter));renderProducts();document.getElementById('hits').scrollIntoView({behavior:'smooth'})}));
document.getElementById('showMore').addEventListener('click',()=>{expanded=true;renderProducts();document.getElementById('showMore').style.display='none'});
document.getElementById('openCart').addEventListener('click',openCart);document.getElementById('closeCart').addEventListener('click',closeCart);document.getElementById('drawerOverlay').addEventListener('click',closeCart);document.getElementById('continueShopping').addEventListener('click',closeCart);
document.getElementById('cartItems').addEventListener('click',e=>{const qty=e.target.closest('[data-qty]');if(qty){const id=qty.dataset.qty;cart[id]=(cart[id]||0)+Number(qty.dataset.delta);if(cart[id]<=0)delete cart[id];saveCart()}const remove=e.target.closest('[data-remove]');if(remove){delete cart[remove.dataset.remove];saveCart()}});
document.getElementById('checkoutButton').addEventListener('click',()=>{showToast('Демо-режим: заказ не создан, реальные деньги не списываются.');closeCart()});
const searchBar=document.getElementById('searchBar');document.querySelector('.search-toggle').addEventListener('click',()=>{searchBar.classList.toggle('open');if(searchBar.classList.contains('open'))document.getElementById('searchInput').focus()});document.getElementById('searchClose').addEventListener('click',()=>{searchBar.classList.remove('open');document.getElementById('searchInput').value='';searchQuery='';renderProducts()});document.getElementById('searchInput').addEventListener('input',e=>{searchQuery=e.target.value.trim();expanded=true;renderProducts();if(searchQuery)document.getElementById('hits').scrollIntoView({behavior:'smooth',block:'start'})});
document.querySelector('.account-btn').addEventListener('click',()=>showToast('Личный кабинет скоро появится ✳'));
document.querySelector('.menu-toggle').addEventListener('click',()=>document.querySelector('.main-nav').classList.toggle('open'));document.querySelectorAll('.main-nav a').forEach(a=>a.addEventListener('click',()=>document.querySelector('.main-nav').classList.remove('open')));
document.getElementById('newsletterForm').addEventListener('submit',e=>{e.preventDefault();document.getElementById('newsletterMsg').textContent='Ты в списке! Скоро будут хорошие новости ✳';e.target.reset()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeCart();searchBar.classList.remove('open');document.querySelector('.main-nav').classList.remove('open')}});
renderProducts();renderCart();
