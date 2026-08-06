/* =========================================================
   Groupe Savoir Plus — ONG
   Interactions, converties depuis Accueil.dc.html (Claude Design)
   Aucune dépendance externe.
   ========================================================= */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Année courante ---------- */
  var yearEl = document.querySelector('[data-year]');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ---------- Menu mobile ---------- */
  (function burger() {
    var btn = document.querySelector('[data-burger]');
    var menu = document.getElementById('menu-mobile');
    if (!btn || !menu) return;

    function setOpen(open) {
      menu.hidden = !open;
      btn.setAttribute('aria-expanded', String(open));
      btn.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
      btn.textContent = open ? '✕' : '☰';
    }

    btn.addEventListener('click', function () { setOpen(menu.hidden); });
    menu.addEventListener('click', function (e) { if (e.target.closest('a')) setOpen(false); });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !menu.hidden) { setOpen(false); btn.focus(); }
    });

    window.matchMedia('(min-width: 961px)').addEventListener('change', function (e) {
      if (e.matches) setOpen(false);
    });
  })();

  /* ---------- Navigation active au scroll ---------- */
  (function activeSection() {
    var links = Array.prototype.slice.call(document.querySelectorAll('.nav__link[href^="#"]'));
    if (!links.length || !('IntersectionObserver' in window)) return;

    var byId = {};
    var sections = [];
    links.forEach(function (a) {
      var el = document.getElementById(a.getAttribute('href').slice(1));
      if (el) { byId[el.id] = a; sections.push(el); }
    });

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        links.forEach(function (a) { a.classList.remove('is-current'); a.removeAttribute('aria-current'); });
        var active = byId[entry.target.id];
        if (active) { active.classList.add('is-current'); active.setAttribute('aria-current', 'true'); }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });

    sections.forEach(function (s) { io.observe(s); });
  })();

  /* ---------- Révélation au scroll ---------- */
  (function reveal() {
    var items = document.querySelectorAll('.reveal');
    if (!items.length) return;

    if (reduceMotion || !('IntersectionObserver' in window)) {
      Array.prototype.forEach.call(items, function (el) { el.classList.add('is-visible'); });
      return;
    }

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -5% 0px' });

    Array.prototype.forEach.call(items, function (el) { io.observe(el); });
  })();

  /* ---------- Duplication des rails défilants ----------
     L'animation translate de -50% suppose que la piste contient
     exactement deux fois le même contenu. On clone donc les
     éléments d'origine dans le conteneur miroir, masqué aux
     lecteurs d'écran.                                             */
  (function marquee() {
    var slots = document.querySelectorAll('[data-news-clone], [data-partners-clone]');
    Array.prototype.forEach.call(slots, function (slot) {
      var track = slot.parentElement;
      if (!track) return;
      Array.prototype.slice.call(track.children).forEach(function (child) {
        if (child === slot) return;
        var copy = child.cloneNode(true);
        // Les copies ne doivent pas être atteignables au clavier :
        // ce serait un doublon invisible dans l'ordre de tabulation.
        copy.setAttribute('aria-hidden', 'true');
        Array.prototype.forEach.call(copy.querySelectorAll('a, button, input'), function (f) {
          f.setAttribute('tabindex', '-1');
        });
        if (copy.tagName === 'A') copy.setAttribute('tabindex', '-1');
        slot.appendChild(copy);
      });
    });
  })();

  /* ---------- Effet de bascule sur les tuiles Activités ----------
     Réservé au pointeur fin (souris). Sur écran tactile, la bascule
     resterait figée après le tap, faute d'événement de sortie.      */
  (function tilt() {
    if (reduceMotion) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    var tiles = document.querySelectorAll('[data-tilt]');
    Array.prototype.forEach.call(tiles, function (el) {
      var img = el.querySelector('[data-tiltimg]');
      var cap = el.querySelector('[data-tiltcap]');

      el.addEventListener('pointermove', function (e) {
        var r = el.getBoundingClientRect();
        var px = (e.clientX - r.left) / r.width - 0.5;
        var py = (e.clientY - r.top) / r.height - 0.5;
        el.style.transform = 'perspective(700px) rotateY(' + (px * 10) + 'deg) rotateX(' + (-py * 10) + 'deg) scale(1.04)';
        el.style.boxShadow = '0 30px 60px rgba(30,43,84,0.32)';
        if (img) img.style.transform = 'translate(' + (-px * 16) + 'px,' + (-py * 16) + 'px) scale(1.12)';
        if (cap) cap.style.transform = 'translateY(-6px)';
      });

      el.addEventListener('pointerleave', function () {
        el.style.transform = '';
        el.style.boxShadow = '0 10px 26px rgba(30,43,84,0.12)';
        if (img) img.style.transform = '';
        if (cap) cap.style.transform = '';
      });
    });
  })();

  /* ---------- Formulaire de contact (démonstration) ---------- */
  (function form() {
    var form = document.querySelector('[data-form]');
    if (!form) return;
    var status = form.querySelector('[data-form-status]');

    form.addEventListener('submit', function (e) {
      e.preventDefault();

      var nom = form.querySelector('#f-nom');
      var contact = form.querySelector('#f-contact');
      var message = form.querySelector('#f-message');

      var missing = [nom, contact, message].filter(function (f) { return !f.value.trim(); });
      if (missing.length) {
        show('Merci de renseigner votre nom, un moyen de vous joindre et votre message.', false);
        missing[0].focus();
        return;
      }

      // Aucun back-end n'est branché : la page se contente de confirmer.
      // Pour la mise en production, ajouter l'attribut `netlify` au <form>
      // (Netlify Forms) ou pointer l'action vers Formspree.
      show('Merci ! Votre message a bien été pris en compte. (Démonstration, rien n\'est encore envoyé.)', true);
      form.reset();
    });

    function show(message, ok) {
      if (!status) return;
      status.textContent = message;
      status.hidden = false;
      status.style.background = ok ? '#f1e7cf' : '#fdecec';
      status.style.borderColor = ok ? '#e6d3a3' : '#f2c9c9';
      status.style.color = ok ? '#8a6d1f' : '#a33';
    }
  })();

  /* ---------- Page activités : filtres par catégorie ---------- */
  (function activityFilters() {
    var buttons = document.querySelectorAll('[data-filter]');
    var cards = document.querySelectorAll('.act[data-tag]');
    var empty = document.querySelector('[data-acts-empty]');
    if (!buttons.length || !cards.length) return;

    function apply(cat) {
      var visible = 0;
      Array.prototype.forEach.call(cards, function (card) {
        var match = cat === 'Toutes' || card.getAttribute('data-tag') === cat;
        card.hidden = !match;
        if (match) visible++;
      });
      if (empty) empty.hidden = visible > 0;

      Array.prototype.forEach.call(buttons, function (b) {
        b.setAttribute('aria-pressed', String(b.getAttribute('data-filter') === cat));
      });
    }

    Array.prototype.forEach.call(buttons, function (b) {
      b.addEventListener('click', function () { apply(b.getAttribute('data-filter')); });
    });
  })();

  /* ---------- Bandeau chiffré : décompte à l'apparition ----------
     Les chiffres montent de 0 à leur valeur quand le bloc entre dans
     l'écran. Sans IntersectionObserver, ils restent affichés tels quels. */
  (function compteurs() {
    var nums = document.querySelectorAll('[data-count]');
    if (!nums.length || !('IntersectionObserver' in window)) return;

    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        io.unobserve(e.target);
        anime(e.target);
      });
    }, { threshold: 0.4 });

    Array.prototype.forEach.call(nums, function (n) { io.observe(n); });

    function anime(el) {
      var cible = Number(el.getAttribute('data-count')) || 0;
      var prefixe = el.getAttribute('data-prefix') || '';
      var debut = null;
      var duree = 1200;

      function pas(t) {
        if (debut === null) debut = t;
        var p = Math.min((t - debut) / duree, 1);
        // Décélération : rapide au début, doux à l'arrivée.
        var val = Math.round(cible * (1 - Math.pow(1 - p, 3)));
        el.textContent = prefixe + val;
        if (p < 1) requestAnimationFrame(pas);
      }
      requestAnimationFrame(pas);
    }
  })();

  /* La page don est gérée par assets/kkiapay.js (widget de paiement). */

})();
