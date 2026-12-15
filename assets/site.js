/* Groupe Savoir Plus : comportements propres au site refondu.
   1. Volet à onglets « L'ONG en bref » (clic, flèches du clavier).
   2. Liens du menu qui ouvrent directement un onglet (data-onglet).
   3. Volets du menu : aria-expanded tenu à jour, fermeture par Échap. */
(function () {
  'use strict';

  var bloc = document.querySelector('[data-onglets]');
  function choisir(onglet, focus) {
    if (!bloc || !onglet) return;
    var tous = bloc.querySelectorAll('[role="tab"]');
    Array.prototype.forEach.call(tous, function (t) {
      var actif = t === onglet;
      t.setAttribute('aria-selected', String(actif));
      t.tabIndex = actif ? 0 : -1;
      var p = document.getElementById(t.getAttribute('aria-controls'));
      if (p) p.hidden = !actif;
    });
    if (focus) onglet.focus();
  }
  if (bloc) {
    var onglets = Array.prototype.slice.call(bloc.querySelectorAll('[role="tab"]'));
    onglets.forEach(function (t, i) {
      t.addEventListener('click', function () { choisir(t); });
      t.addEventListener('keydown', function (e) {
        var n = null;
        if (e.key === 'ArrowDown' || e.key === 'ArrowRight') n = onglets[(i + 1) % onglets.length];
        if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') n = onglets[(i - 1 + onglets.length) % onglets.length];
        if (n) { e.preventDefault(); choisir(n, true); }
      });
    });
  }
  Array.prototype.forEach.call(document.querySelectorAll('[data-onglet]'), function (a) {
    a.addEventListener('click', function () { choisir(document.getElementById('o-' + a.getAttribute('data-onglet'))); });
  });

  Array.prototype.forEach.call(document.querySelectorAll('.menu__item'), function (item) {
    var b = item.querySelector('button');
    if (!b) return;
    item.addEventListener('mouseenter', function () { b.setAttribute('aria-expanded', 'true'); });
    item.addEventListener('mouseleave', function () { b.setAttribute('aria-expanded', 'false'); });
    item.addEventListener('focusin', function () { b.setAttribute('aria-expanded', 'true'); });
    item.addEventListener('focusout', function (e) { if (!item.contains(e.relatedTarget)) b.setAttribute('aria-expanded', 'false'); });
    item.addEventListener('keydown', function (e) { if (e.key === 'Escape') { b.focus(); b.blur(); } });
  });
})();

/* Bande défilante des activités : flèches et compteur « 1 / 4 ». */
(function () {
  'use strict';
  var bande = document.querySelector('[data-defile]');
  if (!bande) return;
  var items = bande.querySelectorAll('.defile__item');
  var compteur = document.querySelector('[data-defile-compteur]');
  var prec = document.querySelector('[data-defile-prec]');
  var suiv = document.querySelector('[data-defile-suiv]');
  function courant() {
    var g = bande.getBoundingClientRect().left, best = 0, d = Infinity;
    Array.prototype.forEach.call(items, function (it, i) {
      var x = Math.abs(it.getBoundingClientRect().left - g);
      if (x < d) { d = x; best = i; }
    });
    return best;
  }
  function aller(i) {
    i = Math.max(0, Math.min(items.length - 1, i));
    bande.scrollTo({ left: items[i].offsetLeft - items[0].offsetLeft, behavior: 'smooth' });
  }
  function maj() {
    var i = courant();
    if (compteur) compteur.textContent = (i + 1) + ' / ' + items.length;
    if (prec) prec.disabled = bande.scrollLeft < 4;
    if (suiv) suiv.disabled = bande.scrollLeft + bande.clientWidth >= bande.scrollWidth - 4;
  }
  if (prec) prec.addEventListener('click', function () { aller(courant() - 1); });
  if (suiv) suiv.addEventListener('click', function () { aller(courant() + 1); });
  bande.addEventListener('scroll', function () { window.requestAnimationFrame(maj); }, { passive: true });
  window.addEventListener('resize', maj);
  maj();
})();

/* Bouton « retour en haut » : visible après un écran de défilement. */
(function () {
  'use strict';
  var b = document.querySelector('[data-haut]');
  if (!b) return;
  function maj() { b.classList.toggle('est-visible', window.scrollY > window.innerHeight * 0.8); }
  window.addEventListener('scroll', function () { window.requestAnimationFrame(maj); }, { passive: true });
  maj();
})();
