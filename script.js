// ===================== Panier D'Or =====================

// Nav: background on scroll
const nav = document.getElementById('nav');
const onScroll = () => nav.classList.toggle('is-scrolled', window.scrollY > 40);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Mobile menu
const toggle = document.getElementById('navToggle');
toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('is-open');
  toggle.setAttribute('aria-expanded', open);
  document.body.style.overflow = open ? 'hidden' : '';
});
document.querySelectorAll('#navLinks a').forEach(a =>
  a.addEventListener('click', () => {
    nav.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  })
);

// Reveal on scroll
const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('is-visible'); io.unobserve(e.target); }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
document.querySelectorAll('.reveal').forEach((el, i) => {
  el.style.transitionDelay = `${(i % 4) * 0.08}s`;
  io.observe(el);
});

// Videos: play when visible, tap to toggle sound
const cards = document.querySelectorAll('.video-card');
const vio = new IntersectionObserver(entries => {
  entries.forEach(e => {
    const v = e.target.querySelector('video');
    if (e.isIntersecting) v.play().catch(() => {}); else v.pause();
  });
}, { threshold: 0.35 });
cards.forEach(card => {
  vio.observe(card);
  card.addEventListener('click', () => {
    const v = card.querySelector('video');
    const icon = card.querySelector('.video-card__sound');
    const willUnmute = v.muted;
    // mute all others
    cards.forEach(c => {
      c.querySelector('video').muted = true;
      c.querySelector('.video-card__sound').textContent = '🔇';
    });
    v.muted = !willUnmute;
    icon.textContent = willUnmute ? '🔊' : '🔇';
    v.play().catch(() => {});
  });
});

// Menu tabs
const tabs = document.querySelectorAll('.menu__tab');
const panels = document.querySelectorAll('.menu__panel');
tabs.forEach(tab => tab.addEventListener('click', () => {
  tabs.forEach(t => t.classList.toggle('is-active', t === tab));
  panels.forEach(p => p.classList.toggle('is-active', p.dataset.panel === tab.dataset.tab));
}));

// Lightbox
const lb = document.getElementById('lightbox');
const lbImg = lb.querySelector('img');
const imgs = [...document.querySelectorAll('.g-item img, .m-item img')];
let idx = 0;
const show = i => {
  idx = (i + imgs.length) % imgs.length;
  lbImg.src = imgs[idx].src;
  lbImg.alt = imgs[idx].alt;
};
imgs.forEach((img, i) => img.parentElement.addEventListener('click', () => {
  show(i);
  lb.classList.add('is-open');
  lb.setAttribute('aria-hidden', 'false');
}));
const close = () => { lb.classList.remove('is-open'); lb.setAttribute('aria-hidden', 'true'); };
lb.querySelector('.lightbox__close').addEventListener('click', close);
lb.querySelector('.lightbox__prev').addEventListener('click', e => { e.stopPropagation(); show(idx - 1); });
lb.querySelector('.lightbox__next').addEventListener('click', e => { e.stopPropagation(); show(idx + 1); });
lb.addEventListener('click', e => { if (e.target === lb) close(); });
document.addEventListener('keydown', e => {
  if (!lb.classList.contains('is-open')) return;
  if (e.key === 'Escape') close();
  if (e.key === 'ArrowLeft') show(idx - 1);
  if (e.key === 'ArrowRight') show(idx + 1);
});

// Year
document.getElementById('year').textContent = new Date().getFullYear();

// ===================== LANGUAGE / GJUHA =====================
const translations = {
  sq: {
    'meta.title': "Panier D'Or — Restorant",
    'nav.about': 'Rreth nesh', 'nav.ambience': 'Ambienti', 'nav.kitchen': 'Kuzhina',
    'nav.menu': 'Menyja', 'nav.location': 'Vendndodhja', 'nav.cta': 'Na vizitoni',
    'hero.eyebrow': 'Restorant · Kafe · Koktej',
    'hero.title': 'Shija e artë<br><em>e çdo momenti</em>',
    'hero.btnMenu': 'Shiko menynë', 'hero.btnFind': 'Na gjeni',
    'about.eyebrow': 'Mirë se vini',
    'about.title': 'Ku eleganca<br>takon <em>shijen</em>',
    'about.p1': "Panier D'Or është një vend ku çdo vizitë kthehet në një përvojë të veçantë. Nga mëngjeset e pasura e deri te darkat e ngrohta, çdo pjatë përgatitet me kujdes, me përbërës të freskët dhe me pasion për detajin.",
    'about.p2': 'Në një ambient të ngrohtë e modern, ju mirëpresim për një kafe në mëngjes, një drekë me miqtë apo një darkë të paharrueshme me një gotë verë të zgjedhur.',
    'about.f1t': 'Mëngjes', 'about.f1p': 'Pjata të bollshme për të nisur ditën bukur.',
    'about.f2t': 'Drekë & Darkë', 'about.f2p': 'Mish, peshk dhe pasta të përgatitura me mjeshtëri.',
    'about.f3t': 'Koktej & Verëra', 'about.f3p': 'Koktej të veçantë dhe verëra të përzgjedhura.',
    'amb.eyebrow': 'Ambienti', 'amb.title': 'Një hapësirë e ngrohtë<br>dhe <em>elegante</em>',
    'kit.eyebrow': 'Kuzhina', 'kit.title': 'Nga kuzhina <em>jonë</em>',
    'kit.lead': 'Pjata që flasin vetë — të përgatitura me dashuri dhe të servirura me stil.',
    'kit.c1': 'Tomahawk', 'kit.c2': 'Mëngjesi', 'kit.c3': 'Koktej', 'kit.c4': 'Pasta', 'kit.c5': 'Fruta deti',
    'kit.c6': 'Bruschetta', 'kit.c7': 'Peshk & sallatë', 'kit.c8': 'Për ta ndarë', 'kit.c9': 'Mbrëmje në tarracë', 'kit.c10': 'Meze',
    'vid.eyebrow': 'Përjetoni', 'vid.title': "Panier D'Or<br><em>nga afër</em>",
    'vid.p': 'Hidhni një sy brenda botës sonë — atmosfera, pjatat dhe momentet që e bëjnë çdo vizitë të veçantë.',
    'vid.hint': 'Prekni videon për ta dëgjuar me zë.',
    'menu.eyebrow': 'Menyja', 'menu.title': 'Menyja <em>jonë</em>',
    'menu.t1': 'Mëngjesi', 'menu.t2': 'Antipasta', 'menu.t3': 'Pjatat kryesore', 'menu.t4': 'Ëmbëlsirat', 'menu.t5': 'Pijet & Koktejet',
    'menu.soon': 'Së shpejti', 'menu.soonP': 'Menyja e plotë po përgatitet me kujdes dhe do të publikohet këtu së shpejti.',
    'loc.eyebrow': 'Vendndodhja', 'loc.title': 'Na <em>vizitoni</em>',
    'loc.addr': 'Adresa', 'loc.res': 'Rezervime',
    'loc.resP': 'Ju mirëpresim çdo ditë — për rezervime na kontaktoni ose na vizitoni drejtpërdrejt.',
    'loc.btn': 'Merr udhëzimet',
    'footer.rights': 'Të gjitha të drejtat e rezervuara.',
  },
  en: {
    'meta.title': "Panier D'Or — Restaurant",
    'nav.about': 'About', 'nav.ambience': 'Ambience', 'nav.kitchen': 'Cuisine',
    'nav.menu': 'Menu', 'nav.location': 'Location', 'nav.cta': 'Visit us',
    'hero.eyebrow': 'Restaurant · Café · Cocktails',
    'hero.title': 'A golden taste<br><em>in every moment</em>',
    'hero.btnMenu': 'View the menu', 'hero.btnFind': 'Find us',
    'about.eyebrow': 'Welcome',
    'about.title': 'Where elegance<br>meets <em>flavour</em>',
    'about.p1': "Panier D'Or is a place where every visit becomes a special experience. From generous breakfasts to warm evening dinners, every dish is prepared with care, fresh ingredients and a passion for detail.",
    'about.p2': 'In a warm, modern setting, we welcome you for a morning coffee, lunch with friends or an unforgettable dinner with a glass of fine wine.',
    'about.f1t': 'Breakfast', 'about.f1p': 'Generous plates to start the day right.',
    'about.f2t': 'Lunch & Dinner', 'about.f2p': 'Meat, fish and pasta crafted with skill.',
    'about.f3t': 'Cocktails & Wine', 'about.f3p': 'Signature cocktails and a curated wine list.',
    'amb.eyebrow': 'Ambience', 'amb.title': 'A warm and<br><em>elegant</em> space',
    'kit.eyebrow': 'Cuisine', 'kit.title': 'From our <em>kitchen</em>',
    'kit.lead': 'Dishes that speak for themselves — made with love and served with style.',
    'kit.c1': 'Tomahawk', 'kit.c2': 'Breakfast', 'kit.c3': 'Cocktails', 'kit.c4': 'Pasta', 'kit.c5': 'Seafood',
    'kit.c6': 'Bruschetta', 'kit.c7': 'Fish & salad', 'kit.c8': 'To share', 'kit.c9': 'Evenings on the terrace', 'kit.c10': 'Mezze',
    'vid.eyebrow': 'Experience', 'vid.title': "Panier D'Or<br><em>up close</em>",
    'vid.p': 'Take a look inside our world — the atmosphere, the dishes and the moments that make every visit special.',
    'vid.hint': 'Tap a video to hear it with sound.',
    'menu.eyebrow': 'Menu', 'menu.title': 'Our <em>menu</em>',
    'menu.t1': 'Breakfast', 'menu.t2': 'Starters', 'menu.t3': 'Main courses', 'menu.t4': 'Desserts', 'menu.t5': 'Drinks & Cocktails',
    'menu.soon': 'Coming soon', 'menu.soonP': 'Our full menu is being carefully prepared and will be published here soon.',
    'loc.eyebrow': 'Location', 'loc.title': 'Come <em>visit us</em>',
    'loc.addr': 'Address', 'loc.res': 'Reservations',
    'loc.resP': 'We welcome you every day — contact us or simply stop by to reserve a table.',
    'loc.btn': 'Get directions',
    'footer.rights': 'All rights reserved.',
  },
};

function setLang(lang) {
  const t = translations[lang] || translations.sq;
  document.documentElement.lang = lang;
  document.title = t['meta.title'];
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const v = t[el.dataset.i18n]; if (v !== undefined) el.textContent = v;
  });
  document.querySelectorAll('[data-i18n-html]').forEach(el => {
    const v = t[el.dataset.i18nHtml]; if (v !== undefined) el.innerHTML = v;
  });
  document.querySelectorAll('.lang__btn').forEach(b => {
    const on = b.dataset.lang === lang;
    b.classList.toggle('is-active', on);
    b.setAttribute('aria-pressed', on);
  });
  try { localStorage.setItem('panier-lang', lang); } catch (e) {}
}
document.querySelectorAll('.lang__btn').forEach(b =>
  b.addEventListener('click', () => setLang(b.dataset.lang))
);
let savedLang = 'sq';
try { savedLang = localStorage.getItem('panier-lang') || 'sq'; } catch (e) {}
if (savedLang !== 'sq') setLang(savedLang);
