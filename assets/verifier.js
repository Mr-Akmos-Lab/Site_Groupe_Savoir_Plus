/* Groupe Savoir Plus : page « Vérifier une attestation ».
   Le numéro est saisi, ou lu dans l'adresse ouverte par le code QR (verifier.html?c=…).
   L'affichage est construit nœud par nœud, jamais avec innerHTML. */
(function () {
  'use strict';
  var form = document.querySelector('[data-verif]');
  var sortie = document.querySelector('[data-verif-resultat]');
  if (!form || !sortie) return;
  var champ = form.querySelector('input');
  var bouton = form.querySelector('button');
  var demande = 0;

  var TYPES = { reussite: 'Attestation de réussite', formation: 'Attestation de formation', participation: 'Attestation de participation' };
  var AVIS = {
    vide: ['Numéro à saisir', ['Recopiez le numéro inscrit en haut à droite de l\'attestation.']],
    format: ['Numéro incomplet ou mal saisi', ['Recopiez-le tel qu\'il figure sur l\'attestation, par exemple GSP-ATT-EXC26-7K2QX9MA4T.']],
    absente: ['Aucune attestation trouvée', ['Aucune attestation de Groupe Savoir Plus ne correspond à ce numéro. Vérifiez la saisie.',
      'Les attestations remises avant l\'ouverture de ce service ne figurent pas dans le registre en ligne. Dans ce cas, écrivez-nous.']],
    retiree: ['Attestation retirée', ['Cette attestation a été retirée et n\'est plus valable.']],
    indisponible: ['Vérification momentanément indisponible', ['Réessayez dans un instant, ou écrivez-nous à contact@groupesavoirplus.org.']]
  };

  function el(nom, texte, classe) {
    var e = document.createElement(nom);
    if (texte != null) e.textContent = texte;
    if (classe) e.className = classe;
    return e;
  }
  function jour(d) { return String(d || '').slice(0, 10).split('-').reverse().join('/'); }

  function avis(motif) {
    var a = AVIS[motif] || AVIS.indisponible, boite = el('div', null, 'verif__avis');
    boite.appendChild(el('h2', a[0]));
    a[1].forEach(function (t) { boite.appendChild(el('p', t)); });
    sortie.replaceChildren(boite);
  }

  function attestation(v) {
    var dl = el('dl');
    [['Type', TYPES[v.mention]],
      ['Titulaire', v.titulaire],
      ['Formation', v.formation],
      [v.fin && v.fin !== v.debut ? 'Période' : 'Date', v.debut ? (v.fin && v.fin !== v.debut ? 'du ' + jour(v.debut) + ' au ' + jour(v.fin) : jour(v.debut)) : ''],
      ['Délivrée le', jour(v.delivree_le)],
      ['Numéro d\'ordre', v.numero]
    ].forEach(function (l) {
      if (!l[1]) return;
      var d = el('div');
      d.appendChild(el('dt', l[0]));
      d.appendChild(el('dd', l[1]));
      dl.appendChild(d);
    });
    var suite = [el('h2', 'Attestation authentique'), dl];
    if (v.initiales) suite.push(el('p', 'Avec le numéro d\'ordre, seules les initiales sont affichées. Le numéro complet, en haut à droite de l\'attestation, donne le nom.'));
    sortie.replaceChildren.apply(sortie, suite);
  }

  function verifier() {
    var c = champ.value.trim(), moi = ++demande;
    if (!c) { avis('vide'); champ.focus(); return; }
    bouton.disabled = true;
    fetch('/api/attestation/verifier?c=' + encodeURIComponent(c), { cache: 'no-store' })
      .then(function (r) { return r.json(); })
      .then(function (v) { if (moi === demande) { if (v.valide) attestation(v); else avis(v.motif); } })
      .catch(function () { if (moi === demande) avis('indisponible'); })
      .then(function () { if (moi === demande) bouton.disabled = false; });
  }

  form.addEventListener('submit', function (e) { e.preventDefault(); verifier(); });

  var c = new URLSearchParams(window.location.search).get('c');
  if (c) { champ.value = c.slice(0, 60).toUpperCase(); verifier(); }
})();
