/* Club del Valle · demo */
(function () {
  // WhatsApp general: teléfono del club (confirmar que tenga WhatsApp).
  // Cada área puede usar su propio número con data-num (fogones, colonia, salón).
  var WA = "5492262515630";
  var DEFAULT_MSG = "Hola, quería hacer una consulta sobre el Club del Valle.";

  function waLink(msg, num) {
    return "https://wa.me/" + (num || WA) + "?text=" + encodeURIComponent(msg || DEFAULT_MSG);
  }

  // Enlaces de WhatsApp con mensaje armado según el botón
  document.querySelectorAll("[data-wa]").forEach(function (el) {
    el.setAttribute("href", waLink(el.getAttribute("data-wa"), el.getAttribute("data-num")));
    el.setAttribute("target", "_blank");
    el.setAttribute("rel", "noopener");
  });

  // Fotos: si falta el archivo, queda el degradé de respaldo
  document.querySelectorAll(".ph img").forEach(function (img) {
    function fail() { img.classList.add("missing"); img.parentElement.classList.add("empty"); }
    if (img.complete && img.naturalWidth === 0) fail();
    img.addEventListener("error", fail);
  });


  function nowAR() { var d = new Date(); return new Date(d.getTime() + (d.getTimezoneOffset() - 180) * 60000); }

  // Header sólido al hacer scroll y barra móvil
  var header = document.querySelector(".site-header");
  var bar = document.querySelector(".mobile-bar");
  var hero = document.querySelector(".hero");
  var waf = document.querySelector(".wa-float");
  function onScroll() {
    var y = window.scrollY;
    header.classList.toggle("solid", y > 40);
    if (bar && hero) bar.classList.toggle("show", y > hero.offsetHeight * 0.6);
    if (waf && hero) waf.classList.toggle("show", y > hero.offsetHeight * 0.5);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();


  // Menú móvil
  var drawer = document.querySelector(".drawer");
  document.querySelectorAll("[data-menu]").forEach(function (b) {
    b.addEventListener("click", function () {
      var open = drawer.classList.toggle("open");
      document.body.style.overflow = open ? "hidden" : "";
    });
  });
  drawer.querySelectorAll("a").forEach(function (a) {
    a.addEventListener("click", function () { drawer.classList.remove("open"); document.body.style.overflow = ""; });
  });


  // Secciones internas: se muestran en el sitio completo
  var toast = document.querySelector(".toast"), tt;
  document.querySelectorAll("[data-page]").forEach(function (a) {
    a.addEventListener("click", function (e) {
      e.preventDefault();
      if (drawer.classList.contains("open")) { drawer.classList.remove("open"); document.body.style.overflow = ""; }
      toast.textContent = "Sección disponible en el sitio completo";
      toast.classList.add("show");
      clearTimeout(tt);
      tt = setTimeout(function () { toast.classList.remove("show"); }, 2600);
    });
  });

  // Pestañas
  var tabs = Array.prototype.slice.call(document.querySelectorAll(".tab"));
  function select(tab) {
    tabs.forEach(function (t) {
      var on = t === tab;
      t.setAttribute("aria-selected", on);
      t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute("aria-controls")).hidden = !on;
    });
  }
  tabs.forEach(function (t, i) {
    t.addEventListener("click", function () { select(t); });
    t.addEventListener("keydown", function (e) {
      var d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
      if (!d) return;
      var n = tabs[(i + d + tabs.length) % tabs.length];
      select(n); n.focus();
    });
  });


  // Actividades en el celular: flechas que aparecen y se van al deslizar
  var actsWrap = document.querySelector(".acts-wrap");
  if (actsWrap) {
    var acts = actsWrap.querySelector(".acts,.pools");
    actsWrap.classList.add("at-start");
    var showArrows = function () {
      if (actsWrap.classList.contains("ready")) return;
      setTimeout(function () { actsWrap.classList.add("ready"); }, 1300); // después de la ola
    };
    if ("IntersectionObserver" in window) {
      var aio = new IntersectionObserver(function (en) { if (en[0].isIntersecting) { showArrows(); aio.disconnect(); } }, { threshold: 0.5 });
      aio.observe(acts);
    } else { showArrows(); }
    var startX = acts.scrollLeft;
    acts.addEventListener("scroll", function () {
      actsWrap.classList.toggle("at-start", acts.scrollLeft < 8);
      if (Math.abs(acts.scrollLeft - startX) > 24) actsWrap.classList.add("swiped");
    }, { passive: true });
    actsWrap.querySelectorAll("[data-acts]").forEach(function (b) {
      b.addEventListener("click", function () {
        var card = acts.querySelector(".act,.pool");
        acts.scrollBy({ left: (+b.dataset.acts) * (card ? card.offsetWidth + 16 : 280), behavior: "smooth" });
      });
    });
  }

  // Barra de reserva: fechas de llegada y salida, huéspedes
  var form = document.querySelector(".book");
  if (form) {
    var fin = form.querySelector("#b-in"), fout = form.querySelector("#b-out");
    var iso = function (d) { return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); };
    var t0 = nowAR(), d1 = new Date(t0.getFullYear(), t0.getMonth(), t0.getDate() + 1), d2 = new Date(d1.getFullYear(), d1.getMonth(), d1.getDate() + 3);
    fin.min = iso(t0); fin.value = iso(d1); fout.min = iso(d1); fout.value = iso(d2);
    fin.addEventListener("change", function () {
      var a = new Date(fin.value + "T12:00"), nx = new Date(a.getFullYear(), a.getMonth(), a.getDate() + 1);
      fout.min = iso(nx); if (!fout.value || fout.value <= fin.value) fout.value = iso(nx);
    });
    var out = form.querySelector("output");
    form.querySelectorAll("[data-d]").forEach(function (b) {
      b.addEventListener("click", function () {
        var v = Math.min(12, Math.max(1, +out.value + +b.dataset.d));
        out.value = v; out.textContent = v;
      });
    });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      window.open("https://a9v2jxaj.forms.app/formulario-de-reserva", "_blank", "noopener");
    });
  }

  // Animación de entrada
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -8% 0px" });
    document.querySelectorAll(".reveal,.stagger").forEach(function (el) { io.observe(el); });
  } else {
    document.querySelectorAll(".reveal,.stagger").forEach(function (el) { el.classList.add("in"); });
  }

  var y = document.querySelector("[data-year]");
  if (y) y.textContent = new Date().getFullYear();
})();
