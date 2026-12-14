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
