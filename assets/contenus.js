/* Groupe Savoir Plus : sessions ouvertes, actualités et équipe, tenues à jour par l'équipe.
   Tant que la réponse n'est pas arrivée (ou si elle n'arrive pas), la page garde son contenu d'origine.
   L'affichage est construit nœud par nœud, jamais avec innerHTML. */
(function () {
  'use strict';
  var actus = document.querySelector('[data-actualites]'), sessions = document.querySelector('[data-sessions]'), equipe = document.querySelector('[data-equipe]');
  if (!actus && !sessions && !equipe) return;
  var SVG = 'http://www.w3.org/2000/svg';
  var COEUR = 'M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z';
  var BULLE = 'M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z', FLECHE = 'M5 12h14M13 6l6 6-6 6';
  var MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];

  function el(nom, classe, texte) { var e = document.createElement(nom); if (classe) e.className = classe; if (texte != null) e.textContent = texte; return e; }
  function icone(trace, taille, trait, classe) {
    var s = document.createElementNS(SVG, 'svg'), p = document.createElementNS(SVG, 'path');
    [['width', taille], ['height', taille], ['viewBox', '0 0 24 24'], ['fill', 'none'], ['stroke', 'currentColor'], ['stroke-width', trait], ['stroke-linecap', 'round'], ['stroke-linejoin', 'round'], ['aria-hidden', 'true']].forEach(function (a) { s.setAttribute(a[0], a[1]); });
    if (classe) s.setAttribute('class', classe);
    p.setAttribute('d', trace); s.appendChild(p); return s;
  }
  function image(src) { var i = el('img'); i.src = src; i.alt = ''; i.loading = 'lazy'; i.decoding = 'async'; return i; }
  function jour(d, an) { var t = d.split('-'); return (Number(t[2]) === 1 ? '1er' : Number(t[2])) + ' ' + MOIS[t[1] - 1] + (an === false ? '' : ' ' + t[0]); }
  function dates(s) {
    if (!s.fin || s.fin === s.debut) return 'Le ' + jour(s.debut);
    if (s.debut.slice(0, 7) === s.fin.slice(0, 7)) return 'Du ' + jour(s.debut, false).split(' ')[0] + ' au ' + jour(s.fin);
    return 'Du ' + jour(s.debut, s.debut.slice(0, 4) !== s.fin.slice(0, 4)) + ' au ' + jour(s.fin);
  }
  function heure(h) { var t = h.split(':'); return Number(t[0]) + '\u00a0h' + (t[1] === '00' ? '' : '\u00a0' + t[1]); }
  function francs(n) { return n.toLocaleString('fr-FR') + ' FCFA'; }

  function actualite(a) {
    var li = el('li'), n = el(a.lien ? 'a' : 'div', 'nouvelle'), t = el('span', 'nouvelle__texte');
    if (a.lien) { n.href = a.lien; n.target = '_blank'; n.rel = 'noopener'; }
    if (a.image) { var p = el('span', 'nouvelle__photo'); p.appendChild(image(a.image)); n.appendChild(p); }
    if (a.date) { var d = el('time', null, a.date.split('-').reverse().join('/')); d.dateTime = a.date; t.appendChild(d); }
    t.appendChild(el('span', 'nouvelle__titre', a.titre));
    if (a.etiquettes.length) { var e = el('span', 'etiquettes'); a.etiquettes.forEach(function (x) { e.appendChild(el('span', null, x)); }); t.appendChild(e); }
    var m = el('span', 'nouvelle__meta');
    [[a.jaime, COEUR], [a.commentaires, BULLE]].forEach(function (x) { if (!a.jaime && !a.commentaires) return; var s = el('span'); s.appendChild(icone(x[1], 15, 1.7)); s.appendChild(document.createTextNode(' ' + x[0])); m.appendChild(s); });
    if (a.lien) { var v = el('span', 'nouvelle__voir', (/linkedin\.com/.test(a.lien) ? 'Voir sur LinkedIn ' : 'Lire la suite ')); v.appendChild(icone(FLECHE, 18, 1.8, 'fleche')); m.appendChild(v); }
    if (m.childNodes.length) t.appendChild(m);
    n.appendChild(t); li.appendChild(n); return li;
  }
  function session(s) {
    var li = el('li', 'session'), t = el('div'), a = el('a', 'btn btn--nuit', 'S\'inscrire');
    t.appendChild(el('p', 'session__date', dates(s) + (s.h1 ? ', ' + heure(s.h1) + (s.h2 ? ' à ' + heure(s.h2) : '') : '')));
    t.appendChild(el('h3', null, s.titre));
    t.appendChild(el('p', 'session__info', [s.format, s.lieu, !s.cout ? 'Gratuit' : francs(s.cout) + (s.etudiant != null ? ' (étudiants : ' + (s.etudiant ? francs(s.etudiant) : 'gratuit') + ')' : '')].filter(Boolean).join(', ')));
    a.href = s.lien; a.setAttribute('aria-label', 'S\'inscrire : ' + s.titre);
    li.appendChild(t); li.appendChild(a); return li;
  }
  function membre(m) {
    var li = el('li', 'membre'), p = el('span', 'membre__photo');
    if (m.image) p.appendChild(image(m.image)); else { p.textContent = m.nom.split(/\s+/).slice(0, 2).map(function (x) { return x.charAt(0); }).join('').toUpperCase(); p.setAttribute('aria-hidden', 'true'); }
    li.appendChild(p); li.appendChild(el('h3', null, m.nom));
    if (m.poste) li.appendChild(el('p', 'membre__poste', m.poste));
    if (m.texte) li.appendChild(el('p', null, m.texte));
    return li;
  }
  function remplir(section, liste, faire) {
    if (!section) return;
    section.hidden = !liste.length;
    if (liste.length) section.querySelector('ul').replaceChildren.apply(section.querySelector('ul'), liste.map(faire));
  }

  fetch('/api/contenus').then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }).then(function (d) {
    var auj = new Date(Date.now() + 3600e3).toISOString().slice(0, 10);   // heure du Bénin
    remplir(sessions, d.sessions.filter(function (s) { return (s.fin || s.debut) >= auj; }).sort(function (a, b) { return a.debut < b.debut ? -1 : 1; }), session);
    remplir(equipe, d.equipe, membre);
    if (actus) { if (d.actualites.length) actus.replaceChildren.apply(actus, d.actualites.map(actualite)); else actus.replaceChildren(el('li', null, 'Aucune publication pour l\'instant.')); }
  }).catch(function () { /* la page garde son contenu d'origine */ });
})();
