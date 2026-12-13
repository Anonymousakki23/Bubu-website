/* BUBU Care — shared site behaviour */
const PRODUCTS = [
  {name:'Kids Shampoo', short:'Shampoo', type:'pump', body:'#EAF6FC', pump:'#4FA8D5', label:'#2E6E9E',
   sub:'Tangle-Free & Happy Hair', labelSub:'No Tears Formula', size:'200 ml',
   chips:['200 ml','No Tears Formula','Fragrance-Free'], card:'bg-sky', friend:'Leo the Lion', img:'shampoo', cat:'Hair Care',
   benefit:'No tears, no tangles — just happy hair.',
   problem:'Tangles, tears and bath-time battles every single wash.',
   solution:'A gentle no-tears cleanse that leaves hair soft and easy to comb — no stinging eyes, no added fragrance.',
   how:'Massage into wet hair, rinse well. Daily use.'},
  {name:'Kids Conditioner', short:'Conditioner', type:'pump', body:'#F0F8E4', pump:'#6DBE45', label:'#4A7A34',
   sub:'Soft & Silky Always', labelSub:'Nourishing Care', size:'200 ml',
   chips:['200 ml','Nourishing Care','Fragrance-Free'], card:'bg-mint', friend:'Gigi the Giraffe', img:'conditioner', cat:'Hair Care',
   benefit:'Soft, silky hair that combs without a fight.',
   problem:'Dry, frizzy hair that turns combing into a daily struggle.',
   solution:'Nourishing care that softens and smooths, so the comb glides through and hair stays silky all day.',
   how:'Apply after shampoo, leave a minute, rinse.'},
  {name:'Kids Body Wash', short:'Body Wash', type:'tube', body:'#FFF3C4', pump:'#F5A623', label:'#8A5A12',
   sub:'Bubble Fun All Day', labelSub:'Gentle Cleanse', size:'200 ml',
   chips:['200 ml','Gentle Cleanse','Fragrance-Free'], card:'bg-butter', friend:'Dodo the Duck', img:'bodywash', cat:'Bath Time',
   benefit:'Bubble fun all day, gentle on little skin.',
   problem:'Harsh soaps that leave little skin dry, tight and itchy.',
   solution:'A gentle bubble cleanse that washes the day away without stripping — bath time becomes play time.',
   how:'Lather on wet skin or a soft cloth, rinse.'},
  {name:'Kids Body Lotion', short:'Body Lotion', type:'pump', body:'#F1EAFB', pump:'#9B7ED9', label:'#6B4FA1',
   sub:'All Day Moisture', labelSub:'Soft & Smooth', size:'200 ml',
   chips:['200 ml','Soft & Smooth','Fragrance-Free'], card:'bg-lavender', friend:'Bella the Bunny', img:'lotion', cat:'Skin & Sun',
   benefit:'All-day moisture for soft, smooth skin.',
   problem:'Dry patches and post-bath moisture loss, especially in winter.',
   solution:'Lightweight all-day moisture that keeps skin soft and smooth — perfect for the bedtime massage ritual.',
   how:'Massage in after bath and before bed.'},
  {name:'Kids Sunscreen', short:'Sunscreen', type:'tube', body:'#E2F4FA', pump:'#57B8D6', label:'#2E7E9E',
   sub:'Sun-safe play, tear-free days', labelSub:'SPF 50+ UVA/UVB', size:'50 ml',
   chips:['50 ml','SPF 50+','UVA/UVB'], card:'bg-aqua', friend:'Toto the Turtle', img:'sunscreen', cat:'Skin & Sun',
   benefit:'SPF 50+ protection for sunny-day adventures.',
   problem:'Worrying about sunburn every time they play outside.',
   solution:'SPF 50+ UVA/UVB protection made for little adventurers — so sunny days stay play days.',
   how:'Apply before stepping out; reapply after swimming or sweating.'},
];

let gradSeq = 0;
function bottleSVG(p){
  const id = 'g' + (++gradSeq);
  const label = `
    <ellipse cx="100" cy="${p.type==='pump'?152:112}" rx="40" ry="21" fill="#E8C39A"/>
    <text x="100" y="${p.type==='pump'?161:121}" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="900" font-size="21" fill="#fff" letter-spacing="1">BUBU</text>
    <text x="100" y="${p.type==='pump'?205:162}" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="900" font-size="19" fill="${p.label}">Kids</text>
    <text x="100" y="${p.type==='pump'?230:187}" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="900" font-size="${p.short.length>9?16:19}" fill="${p.label}">${p.short}</text>
    <text x="100" y="${p.type==='pump'?262:218}" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="700" font-size="12.5" fill="${p.label}" opacity=".8">${p.labelSub}</text>
    <text x="100" y="${p.type==='pump'?312:262}" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="800" font-size="13" fill="${p.label}" opacity=".65">${p.size}</text>
    <path d="M158 128 l3.2 6.8 7.3 1 -5.3 5.1 1.3 7.2 -6.5 -3.5 -6.5 3.5 1.3 -7.2 -5.3 -5.1 7.3 -1 z" fill="#F5C93F" opacity=".9"/>
    <circle cx="44" cy="252" r="6" fill="#fff" opacity=".55"/>
    <circle cx="56" cy="272" r="4" fill="#fff" opacity=".45"/>`;
  const grad = `<defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="0">
    <stop offset="0" stop-color="#ffffff" stop-opacity=".65"/>
    <stop offset=".28" stop-color="#ffffff" stop-opacity="0"/>
    <stop offset=".78" stop-color="#6E1F2A" stop-opacity="0"/>
    <stop offset="1" stop-color="#6E1F2A" stop-opacity=".14"/>
  </linearGradient></defs>`;
  if(p.type==='pump'){
    return `<svg class="bottle" viewBox="0 0 200 350" role="img" aria-label="BUBU ${p.name}">${grad}
      <path d="M62 18 h52 a10 10 0 0 1 10 10 v6 h-34 v22 h-28 z" fill="${p.pump}"/>
      <rect x="86" y="52" width="28" height="26" rx="5" fill="${p.pump}"/>
      <rect x="78" y="76" width="44" height="16" rx="6" fill="${p.pump}" opacity=".75"/>
      <rect x="34" y="92" width="132" height="244" rx="36" fill="${p.body}"/>
      <rect x="34" y="92" width="132" height="244" rx="36" fill="url(#${id})"/>
      <rect x="34" y="92" width="132" height="244" rx="36" fill="none" stroke="rgba(110,31,42,.14)" stroke-width="2"/>
      ${label}
    </svg>`;
  }
  return `<svg class="bottle" viewBox="0 0 200 350" role="img" aria-label="BUBU ${p.name}">${grad}
    <path d="M48 30 h104 l10 240 a14 14 0 0 1 -14 15 h-96 a14 14 0 0 1 -14 -15 z" fill="${p.body}"/>
    <path d="M48 30 h104 l10 240 a14 14 0 0 1 -14 15 h-96 a14 14 0 0 1 -14 -15 z" fill="url(#${id})"/>
    <path d="M48 30 h104 l2 26 h-108 z" fill="${p.pump}" opacity=".55"/>
    <rect x="58" y="288" width="84" height="40" rx="10" fill="${p.pump}"/>
    ${label}
  </svg>`;
}

const FACES = {
  dino:`<svg viewBox="0 0 100 100" width="92" height="92"><path d="M28 22 l7-12 6 11 8-13 6 12 9-11 5 13" fill="#F5A623"/><circle cx="50" cy="56" r="34" fill="#7CC24A"/><ellipse cx="50" cy="70" rx="19" ry="14" fill="#DFF2C8"/><circle cx="38" cy="50" r="5" fill="#33302B"/><circle cx="62" cy="50" r="5" fill="#33302B"/><circle cx="40" cy="48" r="1.8" fill="#fff"/><circle cx="64" cy="48" r="1.8" fill="#fff"/><path d="M40 68 q10 8 20 0" stroke="#4A7A34" stroke-width="3.5" fill="none" stroke-linecap="round"/><circle cx="29" cy="63" r="5" fill="#F6B8C1" opacity=".8"/><circle cx="71" cy="63" r="5" fill="#F6B8C1" opacity=".8"/></svg>`,
  duck:`<svg viewBox="0 0 100 100" width="92" height="92"><path d="M50 14 q4 10 -4 14 q12 2 14-8" fill="#F5C93F"/><circle cx="50" cy="56" r="34" fill="#FFD94D"/><ellipse cx="50" cy="66" rx="15" ry="9" fill="#F59E2C"/><path d="M35 66 h30" stroke="#D97E12" stroke-width="3" stroke-linecap="round"/><circle cx="38" cy="48" r="5" fill="#33302B"/><circle cx="62" cy="48" r="5" fill="#33302B"/><circle cx="40" cy="46" r="1.8" fill="#fff"/><circle cx="64" cy="46" r="1.8" fill="#fff"/><circle cx="28" cy="60" r="5" fill="#F6B8C1" opacity=".85"/><circle cx="72" cy="60" r="5" fill="#F6B8C1" opacity=".85"/></svg>`,
  bunny:`<svg viewBox="0 0 100 100" width="92" height="92"><ellipse cx="36" cy="24" rx="9" ry="21" fill="#C9B3EC" transform="rotate(-10 36 24)"/><ellipse cx="64" cy="24" rx="9" ry="21" fill="#C9B3EC" transform="rotate(10 64 24)"/><ellipse cx="36" cy="26" rx="4.5" ry="14" fill="#F6C6D8" transform="rotate(-10 36 26)"/><ellipse cx="64" cy="26" rx="4.5" ry="14" fill="#F6C6D8" transform="rotate(10 64 26)"/><circle cx="50" cy="62" r="31" fill="#EFE8FB"/><path d="M36 58 q4 4 8 0 M56 58 q4 4 8 0" stroke="#6B4FA1" stroke-width="3.5" fill="none" stroke-linecap="round"/><path d="M47 68 h6 l-3 4 z" fill="#E88CA5"/><path d="M50 72 q0 5 -6 5 M50 72 q0 5 6 5" stroke="#6B4FA1" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="31" cy="68" r="5" fill="#F6B8C1" opacity=".85"/><circle cx="69" cy="68" r="5" fill="#F6B8C1" opacity=".85"/></svg>`,
  penguin:`<svg viewBox="0 0 100 100" width="92" height="92"><circle cx="50" cy="54" r="35" fill="#3E5C76"/><ellipse cx="50" cy="62" rx="23" ry="25" fill="#FFFDF8"/><circle cx="39" cy="48" r="5" fill="#33302B"/><circle cx="61" cy="48" r="5" fill="#33302B"/><circle cx="41" cy="46" r="1.8" fill="#fff"/><circle cx="63" cy="46" r="1.8" fill="#fff"/><path d="M43 57 h14 l-7 8 z" fill="#F59E2C"/><circle cx="30" cy="58" r="5" fill="#F6B8C1" opacity=".8"/><circle cx="70" cy="58" r="5" fill="#F6B8C1" opacity=".8"/></svg>`,
  bear:`<svg viewBox="0 0 100 100" width="92" height="92"><circle cx="27" cy="30" r="13" fill="#B07B4F"/><circle cx="73" cy="30" r="13" fill="#B07B4F"/><circle cx="27" cy="30" r="6.5" fill="#E8C39A"/><circle cx="73" cy="30" r="6.5" fill="#E8C39A"/><circle cx="50" cy="58" r="33" fill="#C08A5A"/><ellipse cx="50" cy="70" rx="16" ry="12" fill="#F0DCC0"/><circle cx="38" cy="52" r="5" fill="#33302B"/><circle cx="62" cy="52" r="5" fill="#33302B"/><circle cx="40" cy="50" r="1.8" fill="#fff"/><circle cx="64" cy="50" r="1.8" fill="#fff"/><ellipse cx="50" cy="66" rx="5.5" ry="4" fill="#5C3A2E"/><path d="M50 70 q0 6 -7 6 M50 70 q0 6 7 6" stroke="#5C3A2E" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`,
};

/* ---------- Preloader ---------- */
(function(){
  const pre = document.getElementById('preloader');
  if(!pre) return;
  const pct = pre.querySelector('.pct');
  const shapes = ['★','●','◆','✿'];
  const colors = ['#E94E1B','#7CC24A','#9B7ED9','#57B8D6','#F5C93F'];
  for(let i=0;i<24;i++){
    const s = document.createElement('span');
    s.className = 'fall';
    s.textContent = shapes[i % shapes.length];
    s.style.left = Math.random()*100 + '%';
    s.style.color = colors[i % colors.length];
    s.style.fontSize = (16 + Math.random()*28) + 'px';
    s.style.animationDuration = (1.7 + Math.random()*1.9) + 's';
    s.style.animationDelay = (Math.random()*.5) + 's';
    pre.appendChild(s);
  }
  let n = 0;
  const iv = setInterval(()=>{
    n = Math.min(100, n + Math.ceil(Math.random()*13));
    pct.textContent = n + '%';
    if(n >= 100){ clearInterval(iv); setTimeout(()=> pre.classList.add('done'), 240); }
  }, 85);
})();

/* ---------- Menu ---------- */
(function(){
  const menu = document.getElementById('menu');
  if(!menu) return;
  const open = document.getElementById('menu-open');
  const close = document.getElementById('menu-close');
  function setMenu(v){
    menu.classList.toggle('open', v);
    menu.setAttribute('aria-hidden', String(!v));
    document.body.style.overflow = v ? 'hidden' : '';
  }
  open && open.addEventListener('click', ()=> setMenu(true));
  close && close.addEventListener('click', ()=> setMenu(false));
  document.addEventListener('keydown', e=>{ if(e.key==='Escape') setMenu(false); });
  window.__closeMenu = ()=> setMenu(false);
})();

/* ---------- Curtain page transitions ---------- */
(function(){
  const curtain = document.getElementById('curtain');
  if(!curtain) return;
  requestAnimationFrame(()=>{
    curtain.classList.add('wipe-out');
    setTimeout(()=> curtain.classList.remove('wipe-out'), 650);
  });
  document.querySelectorAll('a[href$=".html"]').forEach(a=>{
    a.addEventListener('click', e=>{
      const href = a.getAttribute('href');
      if(href === location.pathname.split('/').pop()){ e.preventDefault(); window.__closeMenu && window.__closeMenu(); return; }
      e.preventDefault();
      window.__closeMenu && window.__closeMenu();
      curtain.classList.remove('wipe-out');
      curtain.classList.add('wipe-in');
      setTimeout(()=>{ location.href = href; }, 580);
    });
  });
})();

/* ---------- Scroll reveal ---------- */
(function(){
  const io = new IntersectionObserver(entries=>{
    entries.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } });
  },{threshold:.12});
  document.querySelectorAll('.reveal').forEach(el=> io.observe(el));
  window.__observeReveals = ()=> document.querySelectorAll('.reveal:not(.in)').forEach(el=> io.observe(el));
})();

/* ---------- Hero stars ---------- */
function sprinkle(host, n){
  if(!host) return;
  for(let i=0;i<n;i++){
    const s = document.createElement('span');
    s.className = 'hero-star';
    s.textContent = '★';
    s.style.left = (3 + Math.random()*94) + '%';
    s.style.top = (6 + Math.random()*52) + '%';
    s.style.fontSize = (13 + Math.random()*22) + 'px';
    s.style.animationDelay = (Math.random()*3) + 's';
    host.appendChild(s);
  }
}

/* ---------- Waitlist pill in header + CTA band before footer ---------- */
(function(){
  const IG = 'https://www.instagram.com/bububabyindia/';
  document.querySelectorAll('header .head-side.right').forEach(side=>{
    const a = document.createElement('a');
    a.className = 'waitlist-pill';
    a.href = IG;
    a.target = '_blank';
    a.rel = 'noopener';
    a.textContent = 'Join the waitlist';
    side.insertBefore(a, side.firstChild);
  });
  const footer = document.querySelector('footer');
  if(footer){
    const band = document.createElement('section');
    band.className = 'cta-band reveal';
    band.innerHTML = `
      <h2>Be first<br><em>when BUBU drops</em></h2>
      <p>We are putting the final touches on the range. Join the waitlist on Instagram and be the first to know the launch date, the full lineup and opening offers.</p>
      <a class="btn" href="${IG}" target="_blank" rel="noopener">Join the waitlist ↗</a>
      <div class="cta-note">Launching soon ◆ Little Care ◆ Big Love</div>`;
    footer.parentNode.insertBefore(band, footer);
    window.__observeReveals && window.__observeReveals();
  }
})();

/* ---------- Header hides on scroll down (subpages, like the reference) ---------- */
(function(){
  if(document.body.classList.contains('home')) return;
  const header = document.querySelector('header');
  if(!header) return;
  let lastY = window.scrollY;
  window.addEventListener('scroll', ()=>{
    const y = window.scrollY;
    if(y > 340 && y > lastY + 4) header.classList.add('hidden');
    else if(y < lastY - 4 || y <= 340) header.classList.remove('hidden');
    lastY = y;
  }, {passive:true});
})();
