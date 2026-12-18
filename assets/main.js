/* Portfolio de propuestas
   Para sumar el feed de un negocio: copiá las imágenes en feeds/<id>/ y
   listá los nombres de archivo en "feed" (en el orden del feed, la primera es la más nueva).
   feed: null  -> ese negocio no muestra Instagram
   feed: []    -> muestra el teléfono con casillas vacías (solo para revisar, no mandar así) */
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
    feed: []
  },
  {
    id: 'termas', name: 'Termas del Campo', kind: 'Complejo termal · Médano Blanco',
    url: 'demos/termas/', logo: 'assets/logos/termas.png', color: '#14304D',
    handle: 'termasdelcampo',
    points: [
      'Abierto o cerrado según el día y la hora, sin carteles que vencen',
      'Precios a la vista y compra de entradas desde la home',
      'Estado del camino en Cómo llegar'
    ],
    feed: []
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
    feed: []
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
    feed: null
  },
  {
    id: 'club-del-valle', name: 'Club del Valle', kind: 'Club social y deportivo · Necochea',
    url: 'demos/club-del-valle/', logo: 'assets/logos/club-del-valle.svg', color: '#1B2560',
    handle: '',
    points: [
      'La historia del club desde 1946, primero',
      'Deportes, colonia y salón de eventos, cada uno con su contacto',
      'Hacete socio siempre visible en el celular'
    ],
    feed: null
  },
  {
    id: 'niken', name: 'Ñikén Hotel & Spa', kind: 'Hotel cuatro estrellas · Necochea',
    url: 'demos/niken/', logo: 'assets/logos/niken.png', color: '#213A2C',
    handle: '',
    points: [
      'Sitio completo de siete páginas',
      'Búsqueda de fechas y huéspedes que acompaña toda la navegación',
      'Spa, gastronomía y promociones con página propia'
    ],
    feed: null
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

/* Cinta de logos (duplicada para el loop) */
const track = $('[data-marquee]');
const logoLink = p => {
  const a = document.createElement('a');
  a.href = `#${p.id}`; a.setAttribute('aria-label', p.name);
  const img = document.createElement('img'); img.src = p.logo; img.alt = ''; img.loading = 'lazy';
  a.append(img); return a;
};
[...PROJECTS, ...PROJECTS].forEach((p, i) => {
  const a = logoLink(p);
  if (i >= PROJECTS.length) { a.setAttribute('aria-hidden', 'true'); a.tabIndex = -1; }
  track.append(a);
});

/* Pestañas */
const tabs = $('[data-tabs]');
PROJECTS.forEach((p, i) => {
  const b = document.createElement('button');
  b.className = 'tab'; b.type = 'button'; b.role = 'tab'; b.id = `tab-${p.id}`;
  b.setAttribute('aria-selected', 'false');
  const img = document.createElement('img'); img.src = p.logo; img.alt = '';
  const s = document.createElement('span'); s.textContent = p.name;
  b.append(img, s);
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

$('[data-total]').textContent = String(PROJECTS.length).padStart(2, '0');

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
  const hasFeed = Array.isArray(p.feed);
  views.classList.toggle('no-feed', !hasFeed);
  if (!hasFeed) { showView('web'); return; }
  $('[data-handle]').textContent = p.handle || p.id;
  $('[data-igname]').textContent = p.name;
  $('[data-avatar]').src = p.logo;
  $('[data-posts]').textContent = p.feed.length;
  grid.replaceChildren();
  if (!p.feed.length) {
    for (let i = 0; i < 9; i++) {
      const d = document.createElement('div');
      d.className = 'ph';
      d.style.aspectRatio = '4/5';
      d.style.background = `color-mix(in srgb, ${p.color} ${30 + (i % 4) * 15}%, #fff)`;
      grid.append(d);
    }
    const n = document.createElement('p'); n.className = 'ig-empty';
    n.textContent = 'Feed en preparación';
    grid.append(n);
    return;
  }
  p.feed.forEach((file, i) => {
    const b = document.createElement('button'); b.type = 'button';
    b.setAttribute('aria-label', `Ver publicación ${i + 1}`);
    const img = document.createElement('img');
    img.src = `feeds/${p.id}/${file}`; img.alt = ''; img.loading = 'lazy';
    b.append(img);
    b.addEventListener('click', () => openLightbox(p, i));
    grid.append(b);
  });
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
  $$('.tab', tabs)[i].scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: fromUser ? 'smooth' : 'auto' });

  info.classList.remove('is-swapping'); void info.offsetWidth; info.classList.add('is-swapping');
  $('[data-count]').textContent = String(i + 1).padStart(2, '0');
  $('[data-name]').textContent = p.name;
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
  lbImg.src = `feeds/${p.id}/${p.feed[i]}`;
  lb.hidden = false; $('[data-lbclose]').focus();
  document.body.style.overflow = 'hidden';
}
function closeLightbox() {
  lb.hidden = true; document.body.style.overflow = '';
  if (lastFocus) lastFocus.focus();
}
function stepLightbox(d) {
  lbI = (lbI + d + lbP.feed.length) % lbP.feed.length;
  lbImg.src = `feeds/${lbP.id}/${lbP.feed[lbI]}`;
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
