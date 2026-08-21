/* =========================================================
   ¡Oye, tú! Cafetería — interacciones
   ========================================================= */
(function () {
  'use strict';

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Año en el footer ---------- */
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  /* ---------- Nav: estado al hacer scroll ---------- */
  var nav = document.getElementById('nav');
  var lastY = -1;
  function onScroll() {
    var y = window.scrollY;
    if (y === lastY) return;
    lastY = y;
    nav.classList.toggle('is-stuck', y > 60);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Parallax suave del hero ---------- */
  var heroPhoto = document.querySelector('.hero__photo');
  if (heroPhoto && !reduce) {
    var ticking = false;
    window.addEventListener('scroll', function () {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () {
        var y = Math.min(window.scrollY, window.innerHeight);
        heroPhoto.style.transform = 'scale(1.22) translateY(' + (y * 0.16).toFixed(1) + 'px)';
        ticking = false;
      });
    }, { passive: true });
  }

  /* ---------- Menú móvil ---------- */
  var burger = document.getElementById('burger');
  var mobile = document.getElementById('mobileMenu');
  function closeMenu() {
    burger.classList.remove('is-open');
    burger.setAttribute('aria-expanded', 'false');
    mobile.classList.remove('is-open');
    document.body.classList.remove('menu-open');
    setTimeout(function () {
      if (!mobile.classList.contains('is-open')) mobile.hidden = true;
    }, 400);
  }
  function openMenu() {
    mobile.hidden = false;
    requestAnimationFrame(function () { mobile.classList.add('is-open'); });
    burger.classList.add('is-open');
    burger.setAttribute('aria-expanded', 'true');
    document.body.classList.add('menu-open');
  }
  burger.addEventListener('click', function () {
    if (mobile.classList.contains('is-open')) closeMenu(); else openMenu();
  });
  mobile.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', closeMenu);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && mobile.classList.contains('is-open')) closeMenu();
  });

  /* ---------- Horario: ¿abierto ahora? ---------- */
  // Domingo = 0 … Sábado = 6
  var HOURS = {
    0: [10 * 60, 20 * 60],
    1: [8 * 60, 20 * 60],
    2: [8 * 60, 20 * 60],
    3: [8 * 60, 20 * 60],
    4: [8 * 60, 20 * 60],
    5: [8 * 60, 20 * 60],
    6: [9 * 60, 21 * 60]
  };
  var DAYS = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];

  function fmt(mins) {
    var h = Math.floor(mins / 60), m = mins % 60;
    return (h < 10 ? '0' : '') + h + ':' + (m < 10 ? '0' : '') + m;
  }

  function updateStatus() {
    var now = new Date();
    var day = now.getDay();
    var mins = now.getHours() * 60 + now.getMinutes();
    var today = HOURS[day];
    var open = mins >= today[0] && mins < today[1];
    var text;

    if (open) {
      var left = today[1] - mins;
      text = left <= 60
        ? 'Cerramos en ' + left + ' min'
        : 'Abierto ahora · hasta las ' + fmt(today[1]);
    } else if (mins < today[0]) {
      text = 'Cerrado · abrimos hoy a las ' + fmt(today[0]);
    } else {
      var next = (day + 1) % 7;
      text = 'Cerrado · abrimos el ' + DAYS[next] + ' a las ' + fmt(HOURS[next][0]);
    }

    ['statusNav', 'statusHero', 'statusVisit'].forEach(function (id) {
      var el = document.getElementById(id);
      if (!el) return;
      el.hidden = false;
      el.classList.toggle('is-open', open);
      el.classList.toggle('is-closed', !open);
      el.querySelector('.status__txt').textContent = text;
    });

    // Marcar la fila de hoy en la tabla de horarios
    var list = document.getElementById('hoursList');
    if (list) {
      list.querySelectorAll('li').forEach(function (li) {
        var days = (li.dataset.days || '').split(',');
        li.classList.toggle('is-today', days.indexOf(String(day)) !== -1);
      });
    }
  }
  updateStatus();
  setInterval(updateStatus, 60000);

  /* ---------- Filtros de la carta ---------- */
  var filterBtns = document.querySelectorAll('.filters__btn');
  var groups = document.querySelectorAll('.menu__group');
  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var cat = btn.dataset.cat;
      filterBtns.forEach(function (b) { b.classList.toggle('is-active', b === btn); });
      groups.forEach(function (g) {
        g.classList.toggle('is-hidden', cat !== 'all' && g.dataset.cat !== cat);
      });
    });
  });

  /* ---------- Reveal on scroll ---------- */
  var reveals = document.querySelectorAll('.reveal');
  if (reduce || !('IntersectionObserver' in window)) {
    reveals.forEach(function (el) { el.classList.add('is-in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -12% 0px', threshold: 0.08 });
    reveals.forEach(function (el) { io.observe(el); });
  }

  /* ---------- Lightbox de la galería ---------- */
  var gal = document.getElementById('gal');
  var lb = document.getElementById('lb');
  var lbImg = document.getElementById('lbImg');
  var items = gal ? Array.prototype.slice.call(gal.querySelectorAll('img')) : [];
  var idx = 0;

  function show(i) {
    idx = (i + items.length) % items.length;
    lbImg.src = items[idx].src;
    lbImg.alt = items[idx].alt;
  }
  function openLb(i) {
    show(i);
    lb.hidden = false;
    requestAnimationFrame(function () { lb.classList.add('is-open'); });
    document.body.classList.add('menu-open');
  }
  function closeLb() {
    lb.classList.remove('is-open');
    document.body.classList.remove('menu-open');
    setTimeout(function () { lb.hidden = true; }, 350);
  }

  items.forEach(function (img, i) {
    img.parentElement.addEventListener('click', function () { openLb(i); });
  });
  document.getElementById('lbClose').addEventListener('click', closeLb);
  document.getElementById('lbPrev').addEventListener('click', function (e) { e.stopPropagation(); show(idx - 1); });
  document.getElementById('lbNext').addEventListener('click', function (e) { e.stopPropagation(); show(idx + 1); });
  lb.addEventListener('click', function (e) { if (e.target === lb || e.target === lbImg) closeLb(); });
  document.addEventListener('keydown', function (e) {
    if (lb.hidden) return;
    if (e.key === 'Escape') closeLb();
    if (e.key === 'ArrowLeft') show(idx - 1);
    if (e.key === 'ArrowRight') show(idx + 1);
  });

})();
