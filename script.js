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
    'kit.c11': 'File viçi me rizoto', 'kit.c12': 'Linguine me karkaleca',
    'vid.eyebrow': 'Përjetoni', 'vid.title': "Panier D'Or<br><em>nga afër</em>",
    'vid.p': 'Hidhni një sy brenda botës sonë — atmosfera, pjatat dhe momentet që e bëjnë çdo vizitë të veçantë.',
    'vid.hint': 'Prekni videon për ta dëgjuar me zë.',
    'menu.eyebrow': 'Menyja', 'menu.title': 'Menyja <em>jonë</em>',
    'menu.t1': 'Mëngjesi', 'menu.t2': 'Antipasta', 'menu.t3': 'Pjatat kryesore', 'menu.t4': 'Ëmbëlsirat', 'menu.t5': 'Pijet & Koktejet',
    'menu.soon': 'Së shpejti', 'menu.soonP': 'Menyja e plotë po përgatitet me kujdes dhe do të publikohet këtu së shpejti.',
    'loc.eyebrow': 'Vendndodhja', 'loc.title': 'Na <em>vizitoni</em>',
    'loc.addr': 'Adresa', 'loc.res': 'Rezervime', 'loc.city': 'Ferizaj, Kosovë',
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
    'kit.c11': 'Beef fillet with risotto', 'kit.c12': 'Linguine with shrimp',
    'vid.eyebrow': 'Experience', 'vid.title': "Panier D'Or<br><em>up close</em>",
    'vid.p': 'Take a look inside our world — the atmosphere, the dishes and the moments that make every visit special.',
    'vid.hint': 'Tap a video to hear it with sound.',
    'menu.eyebrow': 'Menu', 'menu.title': 'Our <em>menu</em>',
    'menu.t1': 'Breakfast', 'menu.t2': 'Starters', 'menu.t3': 'Main courses', 'menu.t4': 'Desserts', 'menu.t5': 'Drinks & Cocktails',
    'menu.soon': 'Coming soon', 'menu.soonP': 'Our full menu is being carefully prepared and will be published here soon.',
    'loc.eyebrow': 'Location', 'loc.title': 'Come <em>visit us</em>',
    'loc.addr': 'Address', 'loc.res': 'Reservations', 'loc.city': 'Ferizaj, Kosovo',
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
  renderMenu(lang);
  try { localStorage.setItem('panier-lang', lang); } catch (e) {}
}
document.querySelectorAll('.lang__btn').forEach(b =>
  b.addEventListener('click', () => setLang(b.dataset.lang))
);
let savedLang = 'sq';
try { savedLang = localStorage.getItem('panier-lang') || 'sq'; } catch (e) {}

// ===================== MENU / MENYJA =====================
// Each dish: [name SQ, name EN, price, description SQ, description EN]
// To change a price, just edit the number. To add a dish, copy one line.
const menuData = [
  {
    id: 'mengjesi', label: { sq: 'Mëngjesi', en: 'Breakfast' },
    groups: [
      {
        title: { sq: 'Mëngjesi', en: 'Breakfast' },
        note: { sq: 'Mëngjesi servohet nga ora 08:00 deri në 11:00', en: 'Breakfast is served from 08:00 to 11:00' },
        items: [
          ["Mëngjesi PANIER D'Or", "PANIER D'Or Breakfast", 11.00, 'Për dy persona', 'For two people'],
          ['Omlet', 'Omelette', 4.00],
          ['Omlet me përshutë', 'Omelette with prosciutto', 5.00],
          ['Llokuma', 'Llokuma (fried dough)', 4.00],
        ],
      },
    ],
  },
  {
    id: 'sallata', label: { sq: 'Supë & Sallata', en: 'Soups & Salads' },
    groups: [
      {
        title: { sq: 'Supë', en: 'Soups' },
        items: [
          ['Supë domate', 'Tomato soup', 2.50],
          ['Supë peshku', 'Fish soup', 4.00],
          ['Supë shtëpie', 'House soup', 2.50],
        ],
      },
      {
        title: { sq: 'Sallata', en: 'Salads' },
        items: [
          ["Sallatë PANIER D'Or", "PANIER D'Or Salad", 6.50],
          ['Sallatë burrata', 'Burrata salad', 6.00],
          ['Sallatë mix', 'Mixed salad', 5.50,
            'Tranguj, domate, qepë, ullinj, parmezan, sallatë e gjelbër, kubeta, djathë, salcë',
            'Cucumber, tomato, onion, olives, parmesan, greens, croutons, cheese, dressing'],
          ['Sallatë mozzarella', 'Mozzarella salad', 5.00,
            'Domate, sallatë e gjelbër, mozzarella, balsamiko',
            'Tomato, greens, mozzarella, balsamic'],
          ['Sallatë Cezar', 'Caesar salad', 6.00,
            'Mish i bardhë, kubeta, salcë Cezar', 'Chicken, croutons, Caesar dressing'],
          ['Sallatë greke', 'Greek salad', 5.50,
            'Domate, qepë, tranguj, djathë, ullinj', 'Tomato, onion, cucumber, cheese, olives'],
        ],
      },
    ],
  },
  {
    id: 'antipasta', label: { sq: 'Antipasta', en: 'Starters' },
    groups: [
      {
        title: { sq: 'Antipasta të ftohta', en: 'Cold starters' },
        items: [
          ['Midhje (porcion)', 'Mussels (portion)', 8.00],
          ['Carpaccio ton', 'Tuna carpaccio', 6.50],
          ['Carpaccio viçi', 'Beef carpaccio', 6.50],
          ["Bruschetta PANIER D'Or", "PANIER D'Or Bruschetta", 4.00],
          ['Crudo mix', 'Mixed crudo', 10.00],
          ['Kërpudha të fërguara', 'Fried mushrooms', 4.00],
          ['Meze e ftohtë', 'Cold mezze platter', 10.00],
        ],
      },
    ],
  },
  {
    id: 'pasta', label: { sq: 'Pasta & Rizoto', en: 'Pasta & Risotto' },
    groups: [
      {
        title: { sq: 'Pasta', en: 'Pasta' },
        items: [
          ['Makarona Bolognese', 'Penne Bolognese', 5.00],
          ['Makarona Arrabbiata', 'Penne Arrabbiata', 5.00],
          ['Makarona me karkaleca', 'Penne with shrimp', 9.00],
          ["Makarona PANIER D'Or", "PANIER D'Or Penne", 6.00],
          ['Makarona në furrë', 'Baked pasta', 6.00],
          ['Shpageti Aglio Olio', 'Spaghetti Aglio e Olio', 4.00],
          ['Shpageti Bolognese', 'Spaghetti Bolognese', 5.00],
          ['Shpageti me fruta deti', 'Seafood spaghetti', 8.50],
          ['Shpageti me vongole', 'Spaghetti alle vongole', 7.00],
          ['Tagliatelle me karkaleca', 'Tagliatelle with shrimp', 8.50],
          ['Tagliatelle me biftek', 'Tagliatelle with steak', 8.00],
          ['Linguine me krem tartufi', 'Linguine with truffle cream', 7.50],
          ['Linguine me karkaleca', 'Linguine with shrimp', 9.00],
        ],
      },
      {
        title: { sq: 'Rizoto', en: 'Risotto' },
        items: [
          ['Rizoto me perime', 'Vegetable risotto', 6.00],
          ['Rizoto me mish pule', 'Chicken risotto', 6.00],
          ['Rizoto me mish viçi', 'Beef risotto', 7.00],
          ['Rizoto me copëza peshku mix', 'Mixed seafood risotto', 8.00],
        ],
      },
    ],
  },
  {
    id: 'pizza', label: { sq: 'Pizza & Sandwich', en: 'Pizza & Sandwiches' },
    groups: [
      {
        title: { sq: 'Pizza', en: 'Pizza' },
        items: [
          ['Pizza Margherita', 'Pizza Margherita', 5.00],
          ['Pizza Tuna', 'Tuna pizza', 7.00],
          ['Pizza me proshutë të tymosur', 'Smoked ham pizza', 8.00],
          ['Pizza me mish të bardhë', 'Chicken pizza', 6.50],
          ['Pizza Prosciutto', 'Prosciutto pizza', 7.50],
          ["Pizza PANIER D'Or", "PANIER D'Or Pizza", 9.00],
          ['Pizza me karkaleca', 'Shrimp pizza', 9.00],
          ['Pizza Salmon', 'Salmon pizza', 8.50],
          ['Pizza Pepperoni', 'Pepperoni pizza', 7.00],
          ['Pizza Burrata', 'Burrata pizza', 8.00],
        ],
      },
      {
        title: { sq: 'Sandwich', en: 'Sandwiches' },
        items: [
          ['Sandwich viçi', 'Beef sandwich', 4.00],
          ['Sandwich pule', 'Chicken sandwich', 3.50],
          ['Sandwich me salmon të tymosur', 'Smoked salmon sandwich', 6.00],
          ['Sandwich tuna', 'Tuna sandwich', 4.00],
          ['Sandwich mozzarella', 'Mozzarella sandwich', 4.00],
          ['Tortilla viçi', 'Beef tortilla wrap', 4.00],
          ['Tortilla pule', 'Chicken tortilla wrap', 3.50],
        ],
      },
    ],
  },
  {
    id: 'mish', label: { sq: 'Mishërat', en: 'Meat' },
    groups: [
      {
        title: { sq: 'Mishërat', en: 'Meat dishes' },
        items: [
          ['Meze e nxehtë', 'Hot mezze platter', 10.00],
          ['Biftek natyral në skarë', 'Grilled steak', 18.50],
          ["Biftek PANIER D'Or", "PANIER D'Or Steak", 19.00],
          ['Biftek në tavë', 'Steak in a clay pot', 19.50],
          ['Ramstek natyral', 'Rump steak', 13.50],
          ['Ramstek me kërpudha', 'Rump steak with mushrooms', 14.50],
          ['Tagliata', 'Tagliata', 17.50],
          ['File viçi', 'Beef fillet', 8.50],
          ['File pule', 'Chicken fillet', 7.00],
          ['Mish viçi në furrë', 'Oven-baked beef', 9.50],
          ['Brinjë viçi të tymosura', 'Smoked beef ribs', 14.50],
          ['File viçi me mozzarella', 'Beef fillet with mozzarella', 15.00],
          ['File pule me mozzarella', 'Chicken fillet with mozzarella', 9.00],
        ],
      },
    ],
  },
  {
    id: 'peshk', label: { sq: 'Peshk', en: 'Fish' },
    groups: [
      {
        title: { sq: 'Peshk & fruta deti', en: 'Fish & seafood' },
        items: [
          ['Salmon', 'Salmon', 14.00],
          ['Fileto peshku mix', 'Mixed fish fillets', 14.50],
          ["Karkaleca PANIER D'Or", "PANIER D'Or Shrimp", 13.50],
          ['Karkaleca në skarë', 'Grilled shrimp', 12.50],
          ['Karkaleca në tavë', 'Shrimp in a clay pot', 14.50],
          ['Levrek', 'Sea bass', 11.00],
          ['Koc', 'Sea bream', 11.00],
          ['Tuna e freskët', 'Fresh tuna', 15.00],
        ],
      },
    ],
  },
  {
    id: 'desert', label: { sq: 'Ëmbëlsirat', en: 'Desserts' },
    groups: [
      {
        title: { sq: 'Ëmbëlsirat', en: 'Desserts' },
        items: [
          ['Sufle çokollate', 'Chocolate soufflé', 3.00],
          ['Tiramisu', 'Tiramisu', 2.50],
          ['Panna cotta', 'Panna cotta', 3.00],
          ['Parfe me bajame', 'Almond parfait', 3.00],
          ['Crème brûlée', 'Crème brûlée', 4.00],
        ],
      },
    ],
  },
];

const menuTabs = document.getElementById('menuTabs');
const menuPanels = document.getElementById('menuPanels');
let activeMenuTab = menuData[0].id;
const price = n => n.toFixed(2) + ' €';

function renderMenu(lang) {
  const L = lang === 'en' ? 'en' : 'sq';
  menuTabs.innerHTML = menuData.map(cat =>
    `<button class="menu__tab${cat.id === activeMenuTab ? ' is-active' : ''}" data-tab="${cat.id}" role="tab"
      aria-selected="${cat.id === activeMenuTab}">${cat.label[L]}</button>`
  ).join('');
  menuPanels.innerHTML = menuData.map(cat => `
    <div class="menu__panel${cat.id === activeMenuTab ? ' is-active' : ''}" data-panel="${cat.id}" role="tabpanel">
      ${cat.groups.map(g => `
        <div class="menu-group">
          <h3 class="menu-group__title">${g.title[L]}</h3>
          ${g.note ? `<p class="menu-group__note">${g.note[L]}</p>` : ''}
          <div class="menu-group__items">
            ${g.items.map(([sq, en, p, dSq, dEn]) => `
              <div class="menu-item">
                <div class="menu-item__row">
                  <h4>${L === 'en' ? en : sq}</h4><span class="menu-item__dots"></span><span class="menu-item__price">${price(p)}</span>
                </div>
                ${(L === 'en' ? dEn : dSq) ? `<p>${L === 'en' ? dEn : dSq}</p>` : ''}
              </div>`).join('')}
          </div>
        </div>`).join('')}
    </div>`).join('');
}

menuTabs.addEventListener('click', e => {
  const tab = e.target.closest('.menu__tab');
  if (!tab) return;
  activeMenuTab = tab.dataset.tab;
  menuTabs.querySelectorAll('.menu__tab').forEach(t => {
    const on = t === tab;
    t.classList.toggle('is-active', on);
    t.setAttribute('aria-selected', on);
  });
  menuPanels.querySelectorAll('.menu__panel').forEach(p =>
    p.classList.toggle('is-active', p.dataset.panel === activeMenuTab)
  );
  tab.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
});

setLang(savedLang);
