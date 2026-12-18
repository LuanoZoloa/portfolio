/* Portfolio de propuestas
   Feeds: una sola imagen por negocio en feeds/<id>.jpg, con las 9 publicaciones
   en una grilla de 3 x 3 (cada una de 720 x 720). Así son menos archivos para subir.
   feed: 9     -> muestra el feed
   feed: null  -> ese negocio no muestra Instagram */
const WA = '5492262369862';

const PROJECTS = [
  {
    id: 'via-mare', name: 'Via Mare', kind: 'Balneario · Necochea',
    url: 'demos/via-mare/', logo: 'assets/logos/via-mare.svg', color: '#174A63',
    handle: 'balnearioviamare',
    points: [
      'Consulta de carpa o sombrilla desde el celular, con el WhatsApp ya armado',
      'Servicios, actividades, restó y ubicación en un solo lugar',
      'Estado de la playa en tiempo real'
    ],
    ig: { verified: false, stats: ['210', '5.5K', '520'], name: 'Via Mare - Balneario Necochea', cat: 'Playa',
      bio: '🏖️ Balneario familiar en Necochea · Av. 2 N° 4475\n🌊 Alquiler de carpas, sombrillas y solárium\n🏊 Piscina · Kinder · Gastronomía · Actividades\n👇 Reservas de carpas para la temporada 2026/2027',
      link: 'linktr.ee/balnearioviamare_reservas', cta: 'Reservar carpa',
      hl: ['Precios y carpas', 'Reservas', 'Servicios', 'Restaurante', 'Actividades', 'Cómo llegar'] },
    feed: 9
  },
  {
    id: 'termas', name: 'Termas del Campo', kind: 'Complejo termal · Médano Blanco',
    url: 'demos/termas/', logo: 'assets/logos/termas.svg', color: '#14304D',
    handle: 'termasdelcampo',
    points: [
      'Abierto o cerrado según el día y la hora, sin carteles que vencen',
      'Precios a la vista y compra de entradas desde la home',
      'Estado del camino en Cómo llegar'
    ],
    ig: { verified: true, stats: ['1.379', '38,7 mil', '393'], name: 'Termas del Campo · Médano Blanco', cat: '',
      bio: 'Descansá en modo natural 🌿 Conectados a la naturaleza\nTe esperan las #piscinas con #aguatermal, el #spa y la #gastronomía de campo\nParaje Médano Blanco, Necochea',
      link: 'termasdelcampo.com/entradas', cta: 'Comprar entradas',
      hl: ['Termas', 'Entradas', 'Spa & relax', 'Gastronomía', 'Escapadas', 'Cómo llegar'] },
    feed: 9
  },
  {
    id: 'monte-pasubio', name: 'Monte Pasubio', kind: 'Comunidad · Quequén',
    url: 'demos/monte-pasubio/', logo: 'assets/logos/monte-pasubio.svg', color: '#4F5D36',
    handle: 'montepasubio',
    points: [
      'El logo se dibuja al entrar',
      'Horario de recepción que cambia solo con la temporada',
      'Reserva y disponibilidad a un toque'
    ],
    ig: { verified: true, stats: ['994', '35,1 mil', '2.692'], name: 'Monte Pasubio Comunidad | Quequén', cat: '',
      bio: 'Complejo de domos y glamping de mar en las dunas de Quequén 🌊\nBalneario, carpas, piscina, restaurante y tardes de surf 🏄\nAcceso directo de los domos a la playa',
      link: 'montepasubio.com', cta: 'Reservar domo',
      hl: ['Domos', 'Carpas', 'Restaurante', 'Surf', 'La playa', 'Balneario'] },
    feed: 9
  },
  {
    id: 'las-barrancas', name: 'Las Barrancas', kind: 'Apart & Spa · Necochea',
    url: 'demos/las-barrancas/', logo: 'assets/logos/las-barrancas.svg', color: '#0E2F4F',
    handle: '',
    points: [
      'Reseñas reales de huéspedes con protagonismo',
      'Cada apart presentado con sus fotos y comodidades',
      'Promociones y reserva siempre a mano'
    ],
    ig: { verified: false, stats: ['247', '13,3 mil', '61'], name: 'Las Barrancas Apart & Spa', cat: 'Hotel',
      bio: 'Necochea | Club del Valle\nAparts de 1, 2 y 3 ambientes, con o sin parrilla\nSpa · Sauna · Pileta climatizada\nTodas las actividades · Desayuno',
      link: 'apartlasbarrancas.com', cta: 'Contacto',
      hl: ['Servicios', 'Aparts', 'Ubicación', 'Contacto', 'Reservas', 'Club del Valle'] },
    feed: 9
  },
  {
    id: 'club-del-valle', name: 'Club del Valle', kind: 'Club social y deportivo · Necochea',
    url: 'demos/club-del-valle/', logo: 'assets/logos/club-del-valle.svg', color: '#1B2560',
    handle: 'clubdelvalle.oficial',
    points: [
      'La historia del club desde 1946, primero',
      'Deportes, colonia y salón de eventos, cada uno con su contacto',
      'Hacete socio siempre visible en el celular'
    ],
    ig: { verified: false, stats: ['2.002', '9.334', '5.930'], name: 'Club Atlético del Valle', cat: 'Club deportivo',
      bio: 'Necochea', link: 'clubdelvalle.com.ar', cta: 'Contacto',
      hl: ['Colonia', 'Hockey', 'Fútbol', 'Salón', 'Barrancas', 'Tenis', 'Apart'] },
    feed: 9
  },
  {
    id: 'niken', name: 'Ñikén Hotel & Spa', kind: 'Hotel cuatro estrellas · Necochea',
    url: 'demos/niken/', logo: 'assets/logos/niken.svg', color: '#213A2C',
    handle: 'hotel.niken',
    points: [
      'Sitio completo de siete páginas',
      'Búsqueda de fechas y huéspedes que acompaña toda la navegación',
      'Spa, gastronomía y promociones con página propia'
    ],
    ig: { verified: true, stats: ['364', '8.107', '94'], name: 'Ñikén Hotel & Spa', cat: 'Hotel',
      bio: 'Hotel & Spa · Restaurante Azur\n📍 Calle 87 N° 335, Necochea\nAbierto todo el año · Habitaciones, piscina climatizada y spa',
      link: 'hotelniken.com', cta: 'WhatsApp',
      hl: ['Promociones', 'Habitaciones', 'Spa', 'Gastronomía', 'Reservas'] },
    feed: 9
  }
];

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];

/* WhatsApp */
$$('[data-wa]').forEach(a => {
  a.href = `https://wa.me/${WA}?text=${encodeURIComponent(a.dataset.wa)}`;
  a.target = '_blank'; a.rel = 'noopener';
});

/* Nav sólida al bajar */
const nav = $('[data-nav]');
const onScroll = () => nav.classList.toggle('is-solid', scrollY > 30);
addEventListener('scroll', onScroll, { passive: true }); onScroll();

/* Hero: se arma la web y el Instagram de cada proyecto, de arriba hacia abajo */
const build = $('[data-build]');
const scene = $('[data-scene]');
const HERO_PICS = {
  'via-mare': [5, 3, 7, 1], 'termas': [1, 3, 5, 7], 'monte-pasubio': [8, 1, 4, 3],
  'las-barrancas': [4, 0, 2, 6], 'club-del-valle': [1, 5, 7, 3], 'niken': [7, 1, 3, 5]
};
const CAMS = {
  web: [{ rx: 30, ry: -14, rz: -16, s: 1.45, ty: 6 }, { rx: 24, ry: -20, rz: -12, s: 1.3, ty: 2 }],
  ig: [{ rx: 26, ry: 16, rz: 14, s: 1.5, ty: 6 }, { rx: 20, ry: 22, rz: 10, s: 1.35, ty: 0 }]
};
function cam(mode, k) {
  const c = CAMS[mode][k % 2];
  scene.style.setProperty('--rx', c.rx + 'deg'); scene.style.setProperty('--ry', c.ry + 'deg');
  scene.style.setProperty('--rz', c.rz + 'deg'); scene.style.setProperty('--s', c.s);
  scene.style.setProperty('--ty', c.ty + '%');
}
function post(el, id, k) {
  el.style.backgroundImage = 'url(feeds/' + id + '.jpg)';
  el.style.backgroundPosition = (k % 3) * 50 + '% ' + Math.floor(k / 3) * 50 + '%';
}
/* Orden de aparición: de arriba hacia abajo en cada dispositivo */
const order = (root) => $$('.el', root).sort((x, y) => x.getBoundingClientRect().top - y.getBoundingClientRect().top || x.getBoundingClientRect().left - y.getBoundingClientRect().left);
function stagger() {
  [$('.b-page', build), $('.b-screen', build)].forEach(root => order(root).forEach((el, n) => { el.style.transitionDelay = (n * 0.07) + 's'; }));
}
function dress(p) {
  build.style.setProperty('--brand-b', p.color);
  const pics = HERO_PICS[p.id] || [0, 1, 2, 3];
  post($('.b-hero b', build), p.id, pics[0]);
  $$('.b-cards b', build).forEach((b, n) => post(b, p.id, pics[n + 1]));
  $$('.b-grid b', build).forEach((b, n) => post(b, p.id, n));
  [$('.b-logo b', build), $('.b-av b', build)].forEach(b => { b.style.backgroundImage = 'url(' + p.logo + ')'; b.style.backgroundSize = 'contain'; b.style.backgroundPosition = 'center'; });
  $$('.b-hl b', build).forEach((el, n) => {
    if (!p.ig) return;
    el.style.backgroundImage = 'url(feeds/' + p.id + '-destacadas.webp)';
    el.style.backgroundSize = (p.ig.hl.length * 100) + '% 100%';
    el.style.backgroundPosition = (Math.min(n, p.ig.hl.length - 1) / Math.max(1, p.ig.hl.length - 1)) * 100 + '% 0';
  });
}
const wait = ms => new Promise(r => setTimeout(r, ms));
const rnd = (a, b) => a + Math.random() * (b - a);
const pick = arr => arr[Math.floor(Math.random() * arr.length)];
const PALETTE = ['#174A63', '#2E9CC4', '#C99A2E', '#14304D', '#B48A57', '#4F5D36', '#B9703F', '#0E2F4F', '#D9A23A', '#1B2560', '#B80C1E', '#213A2C', '#94804F', '#F3EEE5'];

function bump(el) { el.classList.remove('bump'); void el.offsetWidth; el.classList.add('bump'); }

/* Web: los bloques se mueven y cambian de tamaño hasta encontrar su lugar */
function explore(root, strength) {
  $$('.el', root).forEach((el, n) => {
    el.style.transitionDelay = (n * 0.025) + 's';
    el.style.transform = `translate(${rnd(-strength, strength)}%, ${rnd(-strength * 1.6, strength * 1.6)}%) scale(${rnd(.7, 1.35).toFixed(2)}, ${rnd(.6, 1.4).toFixed(2)})`;
  });
}
function settle(root) {
  $$('.el', root).forEach((el, n) => { el.style.transitionDelay = (n * 0.03) + 's'; el.style.transform = ''; });
}

/* Instagram: rotan fotos, colores de destacadas, publicaciones y botones */
function varyIG() {
  const p = pick(PROJECTS);
  const b = pick($$('.b-grid b', build));
  post(b, pick(PROJECTS).id, Math.floor(Math.random() * 9)); bump(b.parentElement);
  const b2 = pick($$('.b-grid b', build));
  post(b2, pick(PROJECTS).id, Math.floor(Math.random() * 9)); bump(b2.parentElement);
  const hl = pick($$('.b-hl i', build));
  hl.style.backgroundColor = pick(PALETTE);
  const hb = $('b', hl), q = pick(PROJECTS);
  if (q.ig) {
    hb.style.backgroundImage = 'url(feeds/' + q.id + '-destacadas.webp)';
    hb.style.backgroundSize = (q.ig.hl.length * 100) + '% 100%';
    hb.style.backgroundPosition = (Math.floor(Math.random() * q.ig.hl.length) / Math.max(1, q.ig.hl.length - 1)) * 100 + '% 0';
  }
  bump(hl);
  build.style.setProperty('--brand-b', p.color);
  if (Math.random() < .35) { const av = $('.b-av b', build); av.style.backgroundImage = 'url(' + p.logo + ')'; bump(av.parentElement); }
}

function resetTo(mode, p, k) {
  build.classList.add('reset', 'out');
  build.classList.remove('s1', 's2', 's3', 'vary');
  build.dataset.mode = mode;
  $$('.el', build).forEach(el => { el.style.transform = ''; el.style.backgroundColor = ''; el.classList.remove('bump'); });
  dress(p); cam(mode, k);
  void build.offsetWidth;
  build.classList.remove('reset');
}

async function runBuild() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    dress(PROJECTS[0]); build.classList.add('s1', 's2', 's3'); return;
  }
  let n = 0;
  for (;;) {
    const p = PROJECTS[n % PROJECTS.length];
    const page = $('.b-page', build), screen = $('.b-screen', build);

    /* --- La web se arma */
    resetTo('web', p, 0);
    await wait(60); build.classList.remove('out');
    stagger(); build.classList.add('s1');          /* aparecen de arriba hacia abajo */
    await wait(1500); cam('web', 1);
    explore(page, 18);                              /* se desplazan y cambian de tamaño */
    await wait(900);
    build.classList.add('s2'); explore(page, 10);   /* toman forma */
    await wait(900);
    settle(page);                                   /* vuelven a su lugar con rebote */
    await wait(1100);
    build.classList.add('s3');                      /* diseño final */
    await wait(3000);
    build.classList.add('out');
    await wait(700);

    /* --- El Instagram se arma */
    resetTo('ig', p, 0);
    await wait(60); build.classList.remove('out');
    stagger(); build.classList.add('s1');
    await wait(1300); cam('ig', 1);
    build.classList.add('s2');
    await wait(500);
    build.classList.add('s3', 'vary');
    for (let t = 0; t < 12; t++) { varyIG(); await wait(230); }
    build.classList.remove('vary');
    $$('.b-hl i', build).forEach(el => { el.style.backgroundColor = ''; });
    dress(p);
    $$('.b-grid i, .b-hl i, .b-av', build).forEach((el, k) => setTimeout(() => bump(el), k * 40));
    await wait(3000);
    build.classList.add('out');
    await wait(700);
    n++;
  }
}
runBuild();

/* Pestañas */
const tabs = $('[data-tabs]');
PROJECTS.forEach((p, i) => {
  const b = document.createElement('button');
  b.className = 'tab'; b.type = 'button'; b.role = 'tab'; b.id = `tab-${p.id}`;
  b.setAttribute('aria-selected', 'false');
  const img = document.createElement('img'); img.src = p.logo; img.alt = '';
  b.setAttribute('aria-label', p.name); b.title = p.name;
  b.append(img);
  b.addEventListener('click', () => select(i, true));
  tabs.append(b);
});
tabs.addEventListener('keydown', e => {
  if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
    e.preventDefault();
    select(current + (e.key === 'ArrowRight' ? 1 : -1), true);
    $$('.tab', tabs)[current].focus();
  }
});

/* Escenario */
const info = $('.info');
const frame = $('[data-frame]');
const viewport = $('[data-viewport]');
const browser = $('[data-browser]');
const loader = $('[data-loader]');
const views = $('.views');
const grid = $('[data-grid]');
let current = -1;
let device = matchMedia('(max-width:720px)').matches ? 'mobile' : 'desktop';


function fit() {
  const virtualW = device === 'mobile' ? 390 : 1440;
  const w = viewport.clientWidth, h = viewport.clientHeight;
  const k = w / virtualW;
  frame.style.width = virtualW + 'px';
  frame.style.height = (h / k) + 'px';
  frame.style.transform = `scale(${k})`;
}
new ResizeObserver(fit).observe(viewport);

function setDevice(d) {
  device = d;
  browser.dataset.mode = d;
  $$('[data-device]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.device === d)));
  requestAnimationFrame(fit);
}
$$('[data-device]').forEach(b => b.addEventListener('click', () => setDevice(b.dataset.device)));
setDevice(device);

function showView(v) {
  views.dataset.show = v;
  $$('[data-view]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.view === v)));
  if (v === 'web') requestAnimationFrame(fit);
}
$$('[data-view]').forEach(b => b.addEventListener('click', () => showView(b.dataset.view)));
showView('web');

frame.addEventListener('load', () => loader.classList.add('is-done'));

function renderFeed(p) {
  const hasFeed = typeof p.feed === 'number';
  views.classList.toggle('no-feed', !hasFeed);
  if (!hasFeed) { showView('web'); return; }
  const ig = p.ig;
  $('[data-verified]').hidden = !ig.verified;
  $('[data-avatar]').src = p.logo;
  $('[data-avatar2]').src = p.logo;
  $$('[data-stat]').forEach(el => { el.textContent = ig.stats[el.dataset.stat]; });
  $('[data-igname]').textContent = ig.name;
  $('[data-igcat]').textContent = ig.cat;
  $('[data-bio]').textContent = ig.bio;
  $('[data-iglink]').textContent = ig.link;
  $('[data-igcta]').textContent = ig.cta;
  const hl = $('[data-hl]'); hl.replaceChildren();
  ig.hl.forEach((label, k) => {
    const d = document.createElement('div');
    const c = document.createElement('i');
    c.style.backgroundImage = 'url(feeds/' + p.id + '-destacadas.webp)';
    c.style.backgroundSize = (ig.hl.length * 100) + '% 100%';
    c.style.backgroundPosition = (ig.hl.length > 1 ? (k / (ig.hl.length - 1)) * 100 : 0) + '% 0';
    const t = document.createElement('span'); t.textContent = label;
    d.append(c, t); hl.append(d);
  });
  $('.ig-scroll').scrollTop = 0;
  grid.replaceChildren();
  for (let i = 0; i < p.feed; i++) {
    const b = document.createElement('button'); b.type = 'button';
    b.setAttribute('aria-label', `Ver publicación ${i + 1}`);
    b.className = 'post';
    tile(b, p, i);
    b.addEventListener('click', () => openLightbox(p, i));
    grid.append(b);
  }
}

/* Cada publicación es un recorte de la imagen 3 x 3 */
function tile(el, p, i) {
  el.style.backgroundImage = `url(feeds/${p.id}.jpg)`;
  el.style.backgroundPosition = `${(i % 3) * 50}% ${Math.floor(i / 3) * 50}%`;
}

function select(i, fromUser) {
  i = (i + PROJECTS.length) % PROJECTS.length;
  if (i === current) return;
  current = i;
  const p = PROJECTS[i];
  document.documentElement.style.setProperty('--brand', p.color);
  $$('.tab', tabs).forEach((t, j) => {
    t.setAttribute('aria-selected', String(j === i));
    t.tabIndex = j === i ? 0 : -1;
  });
  const tb = $$('.tab', tabs)[i];
  tabs.scrollTo({ left: tb.offsetLeft - (tabs.clientWidth - tb.offsetWidth) / 2, behavior: fromUser ? 'smooth' : 'auto' });

  info.classList.remove('is-swapping'); void info.offsetWidth; info.classList.add('is-swapping');
  $('[data-name]').textContent = p.name;
  const lg = $('[data-logo]'); lg.src = p.logo; lg.alt = p.name;
  $('[data-kind]').textContent = p.kind;
  const ul = $('[data-points]'); ul.replaceChildren();
  p.points.forEach(t => { const li = document.createElement('li'); li.textContent = t; ul.append(li); });
  const open = $('[data-open]'); open.href = p.url;

  $('[data-url]').textContent = `${location.host || 'propuestas'}/${p.url}`;
  loader.classList.remove('is-done');
  frame.src = p.url;
  renderFeed(p);
  if (fromUser) history.replaceState(null, '', `#${p.id}`);
}

$('[data-prev]').addEventListener('click', () => select(current - 1, true));
$('[data-next]').addEventListener('click', () => select(current + 1, true));

/* Links directos: /#via-mare abre esa propuesta */
function fromHash(scroll) {
  const id = location.hash.slice(1);
  const i = PROJECTS.findIndex(p => p.id === id);
  if (i < 0) return false;
  select(i, false);
  if (scroll) $('#propuestas').scrollIntoView({ behavior: 'smooth' });
  return true;
}
addEventListener('hashchange', () => fromHash(true));
if (!fromHash(true)) select(0, false);

/* Lightbox del feed */
const lb = $('[data-lightbox]'), lbImg = $('[data-lbimg]');
let lbP = null, lbI = 0, lastFocus = null;
function openLightbox(p, i) {
  lbP = p; lbI = i; lastFocus = document.activeElement;
  tile(lbImg, p, i);
  lb.hidden = false; $('[data-lbclose]').focus();
  document.body.style.overflow = 'hidden';
}
function closeLightbox() {
  lb.hidden = true; document.body.style.overflow = '';
  if (lastFocus) lastFocus.focus();
}
function stepLightbox(d) {
  lbI = (lbI + d + lbP.feed) % lbP.feed;
  tile(lbImg, lbP, lbI);
}
$('[data-lbclose]').addEventListener('click', closeLightbox);
$('[data-lbprev]').addEventListener('click', () => stepLightbox(-1));
$('[data-lbnext]').addEventListener('click', () => stepLightbox(1));
lb.addEventListener('click', e => { if (e.target === lb) closeLightbox(); });
addEventListener('keydown', e => {
  if (lb.hidden) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowRight') stepLightbox(1);
  if (e.key === 'ArrowLeft') stepLightbox(-1);
});

/* Aparición al bajar */
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
}), { threshold: .15 });
$$('.reveal').forEach(el => io.observe(el));
