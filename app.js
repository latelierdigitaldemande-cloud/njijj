/* ═══════════════════════════════════════════════════
   CONFIG
═══════════════════════════════════════════════════ */
const WHATSAPP_NUMBER = '213782777560';

/* ═══════════════════════════════════════════════════
   CATALOGUE
═══════════════════════════════════════════════════ */
const CATALOGUE = {
  burgers: [
    { id:'b1', emoji:'🍔', name:'Simple Cheese',  price:250, cat:'burgers', photo:'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&q=80', desc:'Pain maison, steak haché, cheddar fondu, sauce secrète maison.' },
    { id:'b2', emoji:'🍔', name:'Double Cheese',  price:350, cat:'burgers', photo:'https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=400&q=80', desc:'Double steak, double cheddar, cornichons et sauce barbecue fumée.' },
    { id:'b3', emoji:'🐔', name:'Chicken',        price:400, cat:'burgers', photo:'https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=400&q=80', desc:'Filet de poulet croustillant, salade fraîche, mayo citron.' },
    { id:'b4', emoji:'🐟', name:'Fish',           price:600, cat:'burgers', photo:'https://images.unsplash.com/photo-1619881590738-a111d176d906?w=400&q=80', desc:'Poisson pané maison, sauce tartare, laitue croquante.' },
    { id:'b5', emoji:'🏔️', name:'Montagnard',    price:600, cat:'burgers', photo:'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?w=400&q=80', desc:'Fromage fondu, lardons, oignons caramélisés, sauce moutarde.' },
    { id:'b6', emoji:'👑', name:'Giant',          price:650, cat:'burgers', photo:'https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=400&q=80', desc:'Triple steak, fromage raclette, légumes frais, sauce géante.' },
    { id:'b7', emoji:'🥩', name:'Beef',           price:800, cat:'burgers', photo:'https://images.unsplash.com/photo-1520072959219-c595dc870360?w=400&q=80', desc:'Viande sélectionnée, garnitures premium, sauce chef signature.' },
  ],
  chickens: [
    { id:'c1', emoji:'🍗', name:'8 Pièces',            price:400,  cat:'chickens', photo:'https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?w=400&q=80', desc:'8 pièces de poulet rôti façon artisanale, croustillant dehors, tendre dedans.' },
    { id:'c2', emoji:'🍗', name:'Chicken Party Medium', price:2000, cat:'chickens', photo:'https://images.unsplash.com/photo-1562967914-608f82629710?w=400&q=80', desc:'5 Wings + 5 Tenders + 7 Nuggets + 2 Frites + 1 Bouteille 1L.' },
    { id:'c3', emoji:'🍗', name:'Chicken Party XXL',    price:3500, cat:'chickens', photo:'https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=400&q=80', desc:'10 Wings + 10 Tenders + 14 Nuggets + 4 Frites + 1 Bouteille 1L.' },
  ],
  tacos: [
    { id:'t1', emoji:'🌮', name:'Classique',           priceSizes:{L:600,XL:850},  cat:'tacos', photo:'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400&q=80', desc:'Viande de bœuf, sauce fromagère, frites, légumes.' },
    { id:'t2', emoji:'🌮', name:'Raclette',            priceSizes:{L:700,XL:1150}, cat:'tacos', photo:'https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=400&q=80', desc:'Viande, raclette fondante, pommes de terre, sauce fromagère.' },
    { id:'t3', emoji:'🌮', name:'Boursin',             priceSizes:{L:700,XL:950},  cat:'tacos', photo:'https://images.unsplash.com/photo-1584208124888-29be5c5b19de?w=400&q=80', desc:'Poulet, boursin crémeux, champignons, sauce maison.' },
    { id:'t4', emoji:'🌮', name:'Forestier',           priceSizes:{L:850,XL:1300}, cat:'tacos', photo:'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&q=80', desc:'Poulet fumé, champignons, poivrons, sauce forestière.' },
    { id:'t5', emoji:'🌮', name:'Chicken Beef',        priceSizes:{L:900,XL:1350}, cat:'tacos', photo:'https://images.unsplash.com/photo-1552332386-f8dd00dc2f85?w=400&q=80', desc:'Mix poulet et bœuf, double sauce, légumes croquants.' },
    { id:'t6', emoji:'🌮', name:'Double Beef Raclette',priceSizes:{L:900,XL:1350}, cat:'tacos', photo:'https://images.unsplash.com/photo-1600891964092-4316c288032e?w=400&q=80', desc:'Double viande de bœuf, raclette généreuse.' },
  ],
  naans: [
    { id:'n1', emoji:'🫓', name:'Classique', price:550, cat:'naans', photo:'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=400&q=80', desc:'Pain naan maison, viande, fromage, sauce tomate.' },
    { id:'n2', emoji:'🫓', name:'Thaï',      price:600, cat:'naans', photo:'https://images.unsplash.com/photo-1585032226651-759b368d7246?w=400&q=80', desc:'Pain naan, poulet, sauce thaï aux cacahuètes, légumes.' },
    { id:'n3', emoji:'🫓', name:'Forestier', price:650, cat:'naans', photo:'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&q=80', desc:'Naan, poulet fumé, champignons, crème fraîche, olives.' },
    { id:'n4', emoji:'🫓', name:'Boursin',   price:650, cat:'naans', photo:'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&q=80', desc:'Naan, poulet, fromage boursin fondant, olives.' },
    { id:'n5', emoji:'🫓', name:'Oriental',  price:700, cat:'naans', photo:'https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?w=400&q=80', desc:'Naan, merguez grillée, poivrons, sauce harissa maison.' },
    { id:'n6', emoji:'🫓', name:'Raclette',  price:800, cat:'naans', photo:'https://images.unsplash.com/photo-1548369937-47519962c11a?w=400&q=80', desc:'Naan, viande, raclette fondante, pommes de terre.' },
    { id:'n7', emoji:'🫓', name:'Crousty',   price:750, cat:'naans', photo:'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=400&q=80', desc:'Naan croustillant, poulet pané, sauce crémeuse.' },
  ],
  pizzas: [
    { id:'p1', emoji:'🍕', name:'Marguerita',    priceSizes:{L:450, XL:800},  cat:'pizzas', photo:'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&q=80', desc:'Base tomate, fromage, olives. La classique indémodable.' },
    { id:'p2', emoji:'🍕', name:'Oriental',      priceSizes:{L:650, XL:1200}, cat:'pizzas', photo:'https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?w=400&q=80', desc:'Base tomate, merguez, poivrons, olives, sauce fromagère.' },
    { id:'p3', emoji:'🍕', name:'BBQ',           priceSizes:{L:700, XL:1300}, cat:'pizzas', photo:'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&q=80', desc:'Base tomate, viande hachée, œufs, poivrons, sauce BBQ.' },
    { id:'p4', emoji:'🍕', name:'3 Fromages',    priceSizes:{L:750, XL:1400}, cat:'pizzas', photo:'https://images.unsplash.com/photo-1548369937-47519962c11a?w=400&q=80', desc:'Mozzarella, gruyère, boursin — le paradis du fromage.' },
    { id:'p5', emoji:'🍕', name:'Forestière',    priceSizes:{L:750, XL:1400}, cat:'pizzas', photo:'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=400&q=80', desc:'Base crème, poulet fumé, champignons, oignons, olives.' },
    { id:'p6', emoji:'🍕', name:"L'Artisanale",  priceSizes:{L:900, XL:1700}, cat:'pizzas', photo:'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&q=80', desc:'Notre signature: viande hachée, poulet fumé, boursin, olives.' },
    { id:'p7', emoji:'🍕', name:'Saumon',        priceSizes:{L:1100,XL:2100}, cat:'pizzas', photo:'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400&q=80', desc:'Base crème, saumon frais, oignons, boursin. L\'élégance.' },
  ],
  desserts: [],
  promos: [],
};

/* Signatures (best-sellers pour la section horizontale) */
const SIGNATURES = [
  { id:'b7', emoji:'🥩', name:'Beef Burger',       price:'800 DA', desc:'Notre burger signature, viande premium', cat:'burgers' },
  { id:'p6', emoji:'🍕', name:"Pizza L'Artisanale", price:'900 DA', desc:'Viande hachée, poulet fumé, boursin',    cat:'pizzas'  },
  { id:'t5', emoji:'🌮', name:'Chicken Beef Tacos', price:'900 DA', desc:'Mix bœuf & poulet, double sauce',        cat:'tacos'   },
  { id:'c2', emoji:'🍗', name:'Chicken Party Med',  price:'2000 DA',desc:'5 Wings + 5 Tenders + 7 Nuggets',       cat:'chickens'},
  { id:'n5', emoji:'🫓', name:'Naan Oriental',      price:'700 DA', desc:'Merguez, poivrons, harissa maison',      cat:'naans'   },
];

const CAT_GRADIENTS = {
  burgers: 'linear-gradient(135deg,#FDE8EC 0%,#F9C8D0 100%)',
  chickens:'linear-gradient(135deg,#FFF0D8 0%,#FFD9A8 100%)',
  tacos:   'linear-gradient(135deg,#EAD8FF 0%,#C8A8F0 100%)',
  naans:   'linear-gradient(135deg,#D8F0FF 0%,#A8DAFF 100%)',
  pizzas:  'linear-gradient(135deg,#D8FFE8 0%,#A8E6C0 100%)',
};

const CAT_LABELS = {
  burgers:'Burgers', chickens:'Chicken', tacos:'Tacos', naans:'Naans', pizzas:'Pizzas', desserts:'Desserts', promos:'Promos'
};
const CAT_EMOJI = {
  burgers:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" width="18" height="18"><path d="M4 8h16M4 12h16M4 16h16"/><path d="M5 8C5 5.8 8.1 4 12 4s7 1.8 7 4"/><path d="M19 16c0 2.2-3.1 4-7 4s-7-1.8-7-4"/></svg>',
  chickens:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" width="18" height="18"><path d="M12 3c-2.5 0-4 1.5-4 4v4c0 2.8 2.2 5 5 5h1c2.8 0 5-2.2 5-5V7c0-2.5-1.5-4-4-4h-3z"/><path d="M10 16v4M14 16v4M8 20h8"/></svg>',
  tacos:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" width="18" height="18"><path d="M4 14C4 9 7.6 5 12 5s8 4 8 9"/><path d="M4 14c0 3 3.6 5 8 5s8-2 8-5"/></svg>',
  naans:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" width="18" height="18"><path d="M5 12c0-4 2.8-8 7-8s7 4 7 8-2.8 6-7 6-7-2-7-6z"/><path d="M9 11c1 2 4 3 6 2"/></svg>',
  pizzas:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" width="18" height="18"><path d="M12 3L3 21h18L12 3z"/><circle cx="12" cy="14" r="1.4" fill="currentColor"/></svg>',
  desserts:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" width="18" height="18"><path d="M7 17h10v2a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1v-2z"/><path d="M5 17c0-4 3-7 7-7s7 3 7 7"/><path d="M12 10V5M9 5h6"/></svg>',
  promos:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" width="18" height="18"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><circle cx="7" cy="7" r="1.5" fill="currentColor"/></svg>'
};

/* ═══════════════════════════════════════════════════
   CART
═══════════════════════════════════════════════════ */
let cart = JSON.parse(sessionStorage.getItem('cart') || '[]');

function saveCart(){
  sessionStorage.setItem('cart', JSON.stringify(cart));
}

function cartCount(){ return cart.reduce((s,i)=>s+i.qty,0); }
function cartTotal(){ return cart.reduce((s,i)=>s+i.price*i.qty,0); }

function updateBadges(){
  const n = cartCount();
  ['homeBadge','detailBadge','menuBadge','productsBadge'].forEach(id=>{
    const el = document.getElementById(id);
    if(!el) return;
    el.textContent = n;
    el.style.display = n>0 ? 'flex' : 'none';
  });
}

/* ═══════════════════════════════════════════════════
   NAVIGATION
═══════════════════════════════════════════════════ */
const path = window.location.pathname;
let currentScreen = path.includes('products.html') ? 'screenProducts'
                  : path.includes('splash.html')   ? 'screenSplash'
                  : 'screenHome';

/* Screens où la bottom nav doit être visible */
const SCREENS_WITH_NAV = ['screenHome', 'screenMenu', 'screenProducts'];

function showScreen(id){
  const prev = document.getElementById(currentScreen);
  const next = document.getElementById(id);
  if(!next || id===currentScreen) return;

  const nav = document.getElementById('bottomNav');
  if(nav){
    if(SCREENS_WITH_NAV.includes(id)){
      nav.classList.remove('hidden');
    } else {
      nav.classList.add('hidden');
    }
  }

  if(prev){ prev.classList.remove('active'); prev.classList.add('slide-out'); setTimeout(()=>prev.classList.remove('slide-out'), 420); }
  next.classList.add('active');
  next.scrollTop = 0;
  currentScreen = id;
  if(id==='screenCart') renderCart();
  if(id==='screenMenu') initMenuScreen();
  if(id==='screenProducts') initProductsScreen();
}

function bottomNavGo(screenId, btnId){
  showScreen(screenId);
  document.querySelectorAll('.bnav-btn').forEach(b=>b.classList.remove('active'));
  document.getElementById(btnId)?.classList.add('active');
}

/* ═══════════════════════════════════════════════════
   SPLASH
═══════════════════════════════════════════════════ */
function initSplash(){
  const iconPaths = [
    `<svg width="34" height="34" viewBox="0 0 24 24"><line x1="3" y1="8" x2="21" y2="8"/><line x1="3" y1="16" x2="21" y2="16"/><path d="M3 8c0-2.2 4-4 9-4s9 1.8 9 4"/><path d="M21 16c0 2.2-4 4-9 4s-9-1.8-9-4"/></svg>`,
    `<svg width="32" height="32" viewBox="0 0 24 24"><path d="M12 2a10 10 0 0 1 10 10"/><path d="M12 2v20L2 12a10 10 0 0 1 10-10z"/></svg>`,
    `<svg width="30" height="30" viewBox="0 0 24 24"><path d="M18 8h1a4 4 0 0 1 0 8h-1"/><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"/></svg>`,
    `<svg width="34" height="34" viewBox="0 0 24 24"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/></svg>`,
    `<svg width="28" height="28" viewBox="0 0 24 24"><path d="M9 2v2.5L5 9v13a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9l-4-4.5V2"/></svg>`,
  ];
  const positions = [[.06,.06],[.82,.04],[.18,.55],[.70,.48],[.44,.10],[.55,.62],[.88,.28],[.08,.78],[.32,.30],[.65,.18]];
  const pat = document.getElementById('splashPattern');
  if(pat){
    positions.forEach(([xr,yr],i)=>{
      const span = document.createElement('span');
      span.style.cssText = `left:${xr*100}%;top:${yr*100}%;transform:rotate(${Math.round(Math.random()*60-30)}deg);animation-delay:${i*80}ms;`;
      span.innerHTML = iconPaths[i%iconPaths.length];
      pat.appendChild(span);
    });
  }
  setTimeout(()=>document.getElementById('splashIllo')?.classList.add('floaty'), 800);
}

function chooseMode(mode){
  sessionStorage.setItem('orderMode', mode);
  sessionStorage.setItem('splashSeen', '1');
  if(mode === 'livraison'){
    window.location.href = 'https://yassir.com';
  } else {
    window.location.href = 'products.html';
  }
}

function showBottomNav(){
  document.getElementById('bottomNav')?.classList.remove('hidden');
}

/* ═══════════════════════════════════════════════════
   HOME
═══════════════════════════════════════════════════ */
let currentCat = 'burgers';


function initReviews(){
  const cards = document.querySelectorAll('#reviewsTrack .review-card');
  const dots  = document.querySelectorAll('#reviewsDots .dot');
  if(!cards.length) return;

  // Setup: stack all cards
  const track = document.getElementById('reviewsTrack');
  let height = 0;
  cards.forEach((c,i)=>{
    if(i===0){ height = c.offsetHeight; return; }
    c.style.transform = 'translateX(100%)';
    c.style.opacity = '0';
  });
  track.style.height = (height||140)+'px';

  let cur = 0;
  function goTo(next){
    cards[cur].style.transform = 'translateX(-100%)';
    cards[cur].style.opacity = '0';
    cards[next].style.transform = 'translateX(0)';
    cards[next].style.opacity = '1';
    dots.forEach(d=>d.classList.remove('active'));
    dots[next]?.classList.add('active');
    cur = next;
  }
  // reset first card
  cards[0].style.transform = 'translateX(0)';
  cards[0].style.opacity = '1';

  setInterval(()=>goTo((cur+1)%cards.length), 3500);
}

function initHome(){
  document.getElementById('searchInput')?.addEventListener('input',e=>{
    const q = e.target.value.trim().toLowerCase();
    if(!q){ renderProducts(currentCat); return; }
    searchProducts(q);
  });
}

function renderSignatures(){
  const scroll = document.getElementById('signaturesScroll');
  if(!scroll) return;
  scroll.innerHTML = '';
  SIGNATURES.forEach((s,n)=>{
    const item = findItemById(s.id);
    const card = document.createElement('div');
    card.className = 'sig-card';
    card.style.animationDelay = (n*.07)+'s';
    card.innerHTML = `
      <div class="sig-img-wrap">
        <img src="${item?.photo || ''}" alt="${s.name}" class="sig-photo" loading="lazy"/>
      </div>
      <div class="sig-info">
        <div class="sig-name">${s.name}</div>
        <div class="sig-desc">${s.desc}</div>
        <div class="sig-price">${s.price}</div>
      </div>`;
    card.addEventListener('click',()=>{ if(item) openDetail(item); });
    scroll.appendChild(card);
  });
}

function findItemById(id){
  for(const cat of Object.values(CATALOGUE)){
    const found = cat.find(i=>i.id===id);
    if(found) return found;
  }
  return null;
}

function renderProducts(cat){
  const items = CATALOGUE[cat]||[];
  const grid = document.getElementById('productsGrid');
  if(!grid) return;
  grid.innerHTML = '';
  if(!items.length){
    grid.innerHTML=`<div style="grid-column:1/-1;padding:40px 0;text-align:center">
      <div style="font-size:48px;margin-bottom:12px">${CAT_EMOJI[cat]||'🍽️'}</div>
      <p style="font-size:16px;font-weight:800;color:#1A1A1A;margin-bottom:6px">Bientôt disponible</p>
      <p style="font-size:13px;font-weight:600;color:#AAAAAA">Cette catégorie arrive prochainement</p>
    </div>`;
    return;
  }
  items.forEach((item,n)=>{
    const price = item.priceSizes ? item.priceSizes.L : item.price;
    const card = document.createElement('div');
    card.className = 'product-card';
    card.style.animationDelay = (n*.06)+'s';
    card.innerHTML = `
      <div class="card-img">
        <img src="${item.photo}" alt="${item.name}" class="card-photo" loading="lazy"/>
        <div class="card-price-badge">${price} DA</div>
      </div>
      <div class="card-body">
        <div class="card-title">${item.name}</div>
        <div class="card-meta">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" width="12" height="12"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15 15"/></svg>
          15–20 min
          <div class="dot-sep"></div>
          <svg viewBox="0 0 24 24" fill="#FFB800" width="12" height="12"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
          4.8
        </div>
      </div>`;
    card.addEventListener('click',()=>openDetail(item));
    grid.appendChild(card);
  });
}

function searchProducts(q){
  const all = Object.values(CATALOGUE).flat();
  const results = all.filter(i=>i.name.toLowerCase().includes(q)||i.desc.toLowerCase().includes(q));
  const grid = document.getElementById('productsGrid');
  if(!grid) return;
  grid.innerHTML = '';
  if(!results.length){
    grid.innerHTML='<p style="padding:20px;color:#AAA;font-size:14px;text-align:center;grid-column:1/-1">Aucun résultat.</p>';
    return;
  }
  results.forEach((item,n)=>{
    const price = item.priceSizes ? item.priceSizes.L : item.price;
    const card = document.createElement('div');
    card.className = 'product-card';
    card.style.animationDelay = (n*.05)+'s';
    card.innerHTML = `
      <div class="card-img">
        <img src="${item.photo}" alt="${item.name}" class="card-photo" loading="lazy"/>
        <div class="card-price-badge">${price} DA</div>
      </div>
      <div class="card-body">
        <div class="card-title">${item.name}</div>
        <div class="card-meta">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" width="12" height="12"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15 15"/></svg>
          15–20 min
          <div class="dot-sep"></div>
          <svg viewBox="0 0 24 24" fill="#FFB800" width="12" height="12"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
          4.8
        </div>
      </div>`;
    card.addEventListener('click',()=>openDetail(item));
    grid.appendChild(card);
  });
}

/* ═══════════════════════════════════════════════════
   FULL MENU
═══════════════════════════════════════════════════ */
function goToMenuCat(cat){
  currentCat = cat;
  bottomNavGo('screenMenu','bnavMenu');
}

let productsScreenInited = false;
let currentProductsCat = 'all';

function renderProductsPage(cat){
  const items = cat === 'all'
    ? Object.values(CATALOGUE).flat()
    : (CATALOGUE[cat] || []);
  const grid = document.getElementById('productsPageGrid');
  if(!grid) return;
  grid.innerHTML = '';
  if(!items.length){
    grid.innerHTML = `<div style="grid-column:1/-1;padding:40px 0;text-align:center">
      <div style="font-size:48px;margin-bottom:12px">${CAT_EMOJI[cat]||'🍽️'}</div>
      <p style="font-size:16px;font-weight:800;color:#1A1A1A;margin-bottom:6px">Bientôt disponible</p>
      <p style="font-size:13px;font-weight:600;color:#AAAAAA">Cette catégorie arrive prochainement</p>
    </div>`;
    return;
  }
  items.forEach((item, n) => {
    const price = item.priceSizes
      ? `À partir de ${Math.min(...Object.values(item.priceSizes))} DA`
      : `${item.price} DA`;
    const priceDisplay = item.priceSizes
      ? `${item.priceSizes.L} DA`
      : `${item.price} DA`;
    const card = document.createElement('div');
    card.className = 'product-card';
    card.style.animationDelay = (n * .06) + 's';
    card.innerHTML = `
      <div class="card-img">
        <img src="${item.photo}" alt="${item.name}" class="card-photo" loading="lazy"/>
        <div class="card-price-badge">${priceDisplay}</div>
      </div>
      <div class="card-body">
        <div class="card-title">${item.name}</div>
        <div class="card-meta" style="display:flex;align-items:center;justify-content:space-between;margin-top:6px">
          <span>${CAT_LABELS[item.cat]}</span>
          <button class="card-add-btn" onclick="event.stopPropagation();quickAddItem('${item.id}')" style="width:30px;height:30px;border-radius:50%;background:var(--brand);border:none;color:#fff;font-size:20px;cursor:pointer;display:flex;align-items:center;justify-content:center;flex-shrink:0;box-shadow:0 2px 8px rgba(0,0,0,0.15)">+</button>
        </div>
      </div>`;
    card.addEventListener('click', () => openDetail(item));
    grid.appendChild(card);
  });
}

function initProductsScreen(){
  if(!productsScreenInited){
    productsScreenInited = true;
    document.getElementById('productsCatScroll')?.querySelectorAll('.cat-chip').forEach(chip=>{
      chip.addEventListener('click',()=>{
        document.querySelectorAll('#productsCatScroll .cat-chip').forEach(c=>c.classList.remove('selected'));
        chip.classList.add('selected');
        currentProductsCat = chip.dataset.cat;
        renderProductsPage(currentProductsCat);
      });
    });
    document.getElementById('productsSearchInput')?.addEventListener('input',e=>{
      const q = e.target.value.trim().toLowerCase();
      if(!q){ renderProductsPage(currentProductsCat); return; }
      const grid = document.getElementById('productsPageGrid');
      if(!grid) return;
      grid.innerHTML = '';
      Object.values(CATALOGUE).flat().filter(item=>
        item.name.toLowerCase().includes(q) || item.desc.toLowerCase().includes(q)
      ).forEach((item,n)=>{
        const priceDisplay = item.priceSizes ? `${item.priceSizes.L} DA` : `${item.price} DA`;
        const card = document.createElement('div');
        card.className = 'product-card';
        card.style.animationDelay = (n*.06)+'s';
        card.innerHTML = `
          <div class="card-img">
            <img src="${item.photo}" alt="${item.name}" class="card-photo" loading="lazy"/>
            <div class="card-price-badge">${priceDisplay}</div>
          </div>
          <div class="card-body">
            <div class="card-title">${item.name}</div>
            <div class="card-meta"><span>${CAT_LABELS[item.cat]}</span></div>
          </div>`;
        card.addEventListener('click',()=>openDetail(item));
        grid.appendChild(card);
      });
    });
  }
  // Activer le bon chip visuellement
  document.querySelectorAll('#productsCatScroll .cat-chip').forEach(c=>{
    c.classList.toggle('selected', c.dataset.cat === currentProductsCat);
  });
  renderProductsPage(currentProductsCat);
}

function goToProductsCat(cat){
  window.location.href = 'products.html?cat=' + (cat || 'burgers');
}

/* ═══════════════════════════════════════════════════
   INIT PRODUCTS PAGE (products.html uniquement)
═══════════════════════════════════════════════════ */
function initProductsPage(){
  const params = new URLSearchParams(window.location.search);
  const cat = params.get('cat') || 'all';
  currentProductsCat = cat;

  document.querySelectorAll('#productsCatScroll .cat-chip').forEach(chip => {
    chip.classList.toggle('selected', chip.dataset.cat === cat);
  });

  document.querySelectorAll('#productsCatScroll .cat-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      document.querySelectorAll('#productsCatScroll .cat-chip').forEach(c => c.classList.remove('selected'));
      chip.classList.add('selected');
      currentProductsCat = chip.dataset.cat;
      history.replaceState(null, '', 'products.html?cat=' + currentProductsCat);
      renderProductsPage(currentProductsCat);
    });
  });

  document.getElementById('productsSearchInput')?.addEventListener('input', e => {
    const q = e.target.value.trim().toLowerCase();
    if(!q){ renderProductsPage(currentProductsCat); return; }
    const grid = document.getElementById('productsPageGrid');
    if(!grid) return;
    grid.innerHTML = '';
    Object.values(CATALOGUE).flat().filter(item =>
      item.name.toLowerCase().includes(q) || item.desc.toLowerCase().includes(q)
    ).forEach((item, n) => {
      const priceDisplay = item.priceSizes ? `${item.priceSizes.L} DA` : `${item.price} DA`;
      const card = document.createElement('div');
      card.className = 'product-card';
      card.style.animationDelay = (n * .06) + 's';
      card.innerHTML = `
        <div class="card-img">
          <img src="${item.photo}" alt="${item.name}" class="card-photo" loading="lazy"/>
          <div class="card-price-badge">${priceDisplay}</div>
        </div>
        <div class="card-body">
          <div class="card-title">${item.name}</div>
          <div class="card-meta"><span>${CAT_LABELS[item.cat]}</span></div>
        </div>`;
      card.addEventListener('click', () => openDetail(item));
      grid.appendChild(card);
    });
  });

  document.getElementById('screenProducts')?.classList.add('active');
  document.getElementById('bottomNav')?.classList.remove('hidden');
  renderProductsPage(currentProductsCat);
  initDetail();
  initCart();
  updateBadges();
}

let menuScreenInited = false;

function initMenuScreen(){
  initBanner();
  if(!menuScreenInited){
    menuScreenInited = true;
    // Bind cat chips une seule fois
    document.getElementById('catScroll')?.querySelectorAll('.cat-chip').forEach(chip=>{
      chip.addEventListener('click',()=>{
        document.querySelectorAll('#catScroll .cat-chip').forEach(c=>c.classList.remove('selected'));
        chip.classList.add('selected');
        currentCat = chip.dataset.cat;
        renderProducts(currentCat);
      });
    });
    // Search dans le menu une seule fois
    document.getElementById('menuSearchInput')?.addEventListener('input',e=>{
      const q = e.target.value.trim().toLowerCase();
      if(!q){ renderProducts(currentCat); return; }
      searchProducts(q);
    });
  }
  renderProducts(currentCat);
  renderSignatures();
}

/* ═══════════════════════════════════════════════════
   BANNER
═══════════════════════════════════════════════════ */
function initBannerById(trackId, dotsId){
  const track  = document.getElementById(trackId);
  const banners = track?.querySelectorAll('.banner');
  const dotEls  = document.querySelectorAll('#'+dotsId+' .dot');
  if(!track||!banners.length) return;
  let current=0, autoTimer;

  banners.forEach((b,idx)=>{
    b.style.transition='transform 420ms cubic-bezier(.4,0,.2,1)';
    b.style.transform=`translateX(${idx*100}%)`;
    b.style.position='absolute';
    b.style.top='0';b.style.left='0';b.style.width='100%';
  });

  function goTo(i){
    banners.forEach((b,idx)=>b.style.transform=`translateX(${(idx-i)*100}%)`);
    dotEls.forEach(d=>d.classList.remove('active'));
    if(dotEls[i]) dotEls[i].classList.add('active');
    current=i;
  }
  goTo(0);
  dotEls.forEach(d=>d.addEventListener('click',()=>{ clearInterval(autoTimer); goTo(+d.dataset.i); startAuto(); }));
  function startAuto(){ autoTimer=setInterval(()=>goTo((current+1)%banners.length),3500); }
  startAuto();

  let startX=0;
  track.addEventListener('touchstart',e=>{startX=e.touches[0].clientX;},{passive:true});
  track.addEventListener('touchend',e=>{
    const dx=e.changedTouches[0].clientX-startX;
    if(Math.abs(dx)>40){ clearInterval(autoTimer); goTo(dx<0?Math.min(current+1,banners.length-1):Math.max(current-1,0)); startAuto(); }
  });
}

function initBanner(){
  initBannerById('bannerTrack','bannerDots');
}

/* ═══════════════════════════════════════════════════
   DETAIL
═══════════════════════════════════════════════════ */
let currentItem=null, currentQty=1, currentSize='L';
const likedItems=new Set();

function openDetail(item){
  currentItem=item; currentQty=1; currentSize='L';

  // detailEmoji hidden — photo used instead
  const heroBg = document.getElementById('detailHeroBg');
  heroBg.style.background = `url('${item.photo}') center/cover no-repeat`;
  heroBg.style.filter = 'brightness(0.88)';

  // re-trigger anim
  const em=document.getElementById('detailEmoji');
  em.style.animation='none'; void em.offsetWidth; em.style.animation='';

  document.getElementById('detailTitle').textContent=item.name;
  document.getElementById('detailDesc').textContent=item.desc;

  const sizeEl=document.getElementById('sizeSelector');
  if(item.priceSizes){
    sizeEl.style.display='block';
    document.getElementById('sizePriceNote').textContent=`L: ${item.priceSizes.L} DA  ·  XL: ${item.priceSizes.XL} DA`;
    document.getElementById('sizeBtnL').classList.add('active');
    document.getElementById('sizeBtnXL').classList.remove('active');
    document.getElementById('detailPrice').textContent=item.priceSizes.L+' DA';
  } else {
    sizeEl.style.display='none';
    document.getElementById('detailPrice').textContent=item.price+' DA';
  }

  document.getElementById('stepVal').textContent='1';
  updateDetailTotal();

  const hb=document.getElementById('heartBtn');
  hb.className='heart-btn'+(likedItems.has(item.id)?' liked':'');

  renderRelated(item);
  showScreen('screenDetail');
}

function renderRelated(item){
  const scroll=document.getElementById('relatedScroll');
  if(!scroll) return;
  const siblings=(CATALOGUE[item.cat]||[]).filter(i=>i.id!==item.id).slice(0,5);
  scroll.innerHTML='';
  siblings.forEach(s=>{
    const price=s.priceSizes?s.priceSizes.L:s.price;
    const card=document.createElement('div');
    card.className='related-card';
    card.innerHTML=`
      <div class="related-img-wrap">
        <img src="${s.photo}" alt="${s.name}" class="related-photo" loading="lazy"/>
      </div>
      <span class="related-name">${s.name}</span>
      <span class="related-price">${price} DA</span>`;
    card.addEventListener('click',()=>openDetail(s));
    scroll.appendChild(card);
  });
}

function getDetailPrice(){
  if(!currentItem) return 0;
  if(currentItem.priceSizes) return currentItem.priceSizes[currentSize]||currentItem.priceSizes.L;
  return currentItem.price;
}
function updateDetailTotal(){
  document.getElementById('totalVal').textContent=getDetailPrice()*currentQty+' DA';
}

function initDetail(){
  document.getElementById('incBtn')?.addEventListener('click',()=>{
    currentQty=Math.min(currentQty+1,20);
    const sv=document.getElementById('stepVal');
    sv.textContent=currentQty;
    sv.classList.remove('pulse'); void sv.offsetWidth; sv.classList.add('pulse');
    updateDetailTotal();
  });
  document.getElementById('decBtn')?.addEventListener('click',()=>{
    if(currentQty<=1) return;
    currentQty--;
    const sv=document.getElementById('stepVal');
    sv.textContent=currentQty;
    sv.classList.remove('pulse'); void sv.offsetWidth; sv.classList.add('pulse');
    updateDetailTotal();
  });
  document.getElementById('sizeBtnL')?.addEventListener('click',()=>{
    currentSize='L';
    document.getElementById('sizeBtnL').classList.add('active');
    document.getElementById('sizeBtnXL').classList.remove('active');
    if(currentItem?.priceSizes) document.getElementById('detailPrice').textContent=currentItem.priceSizes.L+' DA';
    updateDetailTotal();
  });
  document.getElementById('sizeBtnXL')?.addEventListener('click',()=>{
    currentSize='XL';
    document.getElementById('sizeBtnXL').classList.add('active');
    document.getElementById('sizeBtnL').classList.remove('active');
    if(currentItem?.priceSizes) document.getElementById('detailPrice').textContent=currentItem.priceSizes.XL+' DA';
    updateDetailTotal();
  });
  document.getElementById('heartBtn')?.addEventListener('click',()=>{
    if(!currentItem) return;
    const hb=document.getElementById('heartBtn');
    likedItems.has(currentItem.id) ? likedItems.delete(currentItem.id) : likedItems.add(currentItem.id);
    hb.className='heart-btn'+(likedItems.has(currentItem.id)?' liked':'');
  });
  document.getElementById('addCartBtn')?.addEventListener('click',()=>{
    if(!currentItem) return;
    const price=getDetailPrice();
    const sizeLabel=currentItem.priceSizes?` (${currentSize})`:'';
    const cartId=currentItem.id+(currentItem.priceSizes?'_'+currentSize:'');
    const existing=cart.find(i=>i.cartId===cartId);
    if(existing){ existing.qty+=currentQty; }
    else { cart.push({cartId,id:currentItem.id,name:currentItem.name+sizeLabel,emoji:currentItem.emoji,price,qty:currentQty}); }
    saveCart();
    updateBadges();
    const btn=document.getElementById('addCartBtn');
    btn.classList.remove('bounce'); void btn.offsetWidth; btn.classList.add('bounce');
    showToast(`✓ ${currentItem.name} ajouté au panier`);
  });
}

/* ═══════════════════════════════════════════════════
   CART
═══════════════════════════════════════════════════ */
function renderCart(){
  const body=document.getElementById('cartBody');
  const totalEl=document.getElementById('cartTotalVal');
  const wpBtn=document.getElementById('whatsappBtn');
  if(!body) return;
  body.innerHTML='';

  if(!cart.length){
    body.innerHTML=`<div class="cart-empty"><div class="cart-empty-icon">🛒</div><div class="cart-empty-txt">Votre panier est vide</div><div class="cart-empty-sub">Ajoutez des articles depuis le menu</div></div>`;
    if(totalEl) totalEl.textContent='0 DA';
    if(wpBtn) wpBtn.disabled=true;
    return;
  }
  if(wpBtn) wpBtn.disabled=false;

  cart.forEach((item,idx)=>{
    const row=document.createElement('div');
    row.className='cart-item';
    row.style.animationDelay=(idx*.05)+'s';
    row.innerHTML=`
      <span class="cart-item-emoji" style="font-size:28px;flex-shrink:0">${CAT_EMOJI[item.cat]||''}</span>
      <div class="cart-item-info">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-price">${item.price*item.qty} DA</div>
      </div>
      <div class="cart-item-ctrl">
        <button class="ci-btn" data-action="dec" data-cartid="${item.cartId}">−</button>
        <span class="ci-qty">${item.qty}</span>
        <button class="ci-btn" data-action="inc" data-cartid="${item.cartId}">+</button>
      </div>`;
    body.appendChild(row);
  });
  if(totalEl) totalEl.textContent=cartTotal()+' DA';

  body.querySelectorAll('.ci-btn').forEach(btn=>{
    btn.addEventListener('click',()=>{
      const cid=btn.dataset.cartid, act=btn.dataset.action;
      const idx=cart.findIndex(i=>i.cartId===cid);
      if(idx===-1) return;
      act==='inc' ? cart[idx].qty++ : cart[idx].qty--;
      if(cart[idx].qty<=0) cart.splice(idx,1);
      saveCart();
      updateBadges();
      renderCart();
    });
  });
}

function quickAddItem(id){
  const found = findItemById(id);
  if(!found) return;
  const price = found.priceSizes ? found.priceSizes.L : found.price;
  const cartId = found.id + (found.priceSizes ? '_L' : '');
  const existing = cart.find(i=>i.cartId===cartId);
  if(existing){ existing.qty++; }
  else { cart.push({cartId, id:found.id, name:found.name, emoji:found.emoji, price, qty:1}); }
  saveCart();
  updateBadges();
  showToast(`${found.name} ajouté ✓`);
}

function initCart(){
  document.getElementById('clearCartBtn')?.addEventListener('click',()=>{ cart=[]; saveCart(); updateBadges(); renderCart(); });
  document.getElementById('whatsappBtn')?.addEventListener('click',sendWhatsApp);
}

function sendWhatsApp(){
  if(!cart.length) return;
  const mode = sessionStorage.getItem('orderMode') || 'sur-place';
  const modeLabel = mode === 'sur-place' ? '🍽️ Sur place' : '🥡 À emporter';
  let msg=`🍔 *Commande — L'Artisanale FastFood*\n`;
  msg+=`📍 ${modeLabel}\n`;
  msg+='─────────────────────\n';
  cart.forEach(item=>{ msg+=`• ${item.name} x${item.qty} → ${item.price*item.qty} DA\n`; });
  msg+='─────────────────────\n';
  msg+=`*Total : ${cartTotal()} DA*\n\nMerci de confirmer ma commande 🙏`;
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`,'_blank');
}

/* ═══════════════════════════════════════════════════
   TOAST
═══════════════════════════════════════════════════ */
let toastTimer;
function showToast(msg){
  let t=document.getElementById('globalToast');
  if(!t){ t=document.createElement('div'); t.className='toast'; t.id='globalToast'; document.body.appendChild(t); }
  t.textContent=msg; t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer=setTimeout(()=>t.classList.remove('show'),2200);
}

/* ═══════════════════════════════════════════════════
   INIT
═══════════════════════════════════════════════════ */
document.addEventListener('DOMContentLoaded',()=>{
  const path = window.location.pathname;
  const isSplash   = path.includes('splash.html') || path === '/' || path.endsWith('/');
  const isProducts = path.includes('products.html');

  if(isSplash){
    // Effacer le flag de session à chaque chargement du splash
    sessionStorage.removeItem('splashSeen');
    initSplash();
    document.getElementById('screenSplash')?.classList.add('active');

  } else if(isProducts){
    // Si le splash n'a pas été vu, rediriger vers splash
    if(!sessionStorage.getItem('splashSeen')){
      window.location.replace('splash.html');
      return;
    }
    initProductsPage();

  } else {
    // index.html — si splash pas vu, rediriger
    if(!sessionStorage.getItem('splashSeen')){
      window.location.replace('splash.html');
      return;
    }
    initHome();
    initDetail();
    initCart();
    initReviews();
    document.getElementById('screenHome')?.classList.add('active');
    document.getElementById('bottomNav')?.classList.remove('hidden');
    updateBadges();
    setTimeout(()=>initBannerById('homeBannerTrack','homeBannerDots'), 100);
  }
});
