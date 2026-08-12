/* =========================================================
   Groupe Savoir Plus — ONG
   Interactions du site. Aucune dépendance externe.

   Les sections suivent l'ordre du sommaire ci-dessous :

    1. Configuration générale
    2. Navigation et menu mobile
    3. Animations
    4. Carrousels
    5. Formulaires
    6. Filtres
    7. Autres interactions

   Chaque bloc est une fonction auto-exécutée qui sort immédiatement si son
   marqueur n'existe pas dans la page : le même fichier sert donc les 7 pages.
   La page don a son propre script, assets/kkiapay.js.
   ========================================================= */
(function () {
  'use strict';

  /* =========================================================
     1. CONFIGURATION GÉNÉRALE
     ========================================================= */

  /* Respecte le réglage système « réduire les animations ». Cette variable est
     lue par les blocs de la section 3. */
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* =========================================================
     2. NAVIGATION ET MENU MOBILE
     ========================================================= */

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

    // Repasser en navigation large doit refermer le panneau mobile.
    // 761px = le seuil où le CSS réaffiche la navigation complète.
    window.matchMedia('(min-width: 761px)').addEventListener('change', function (e) {
      if (e.matches) setOpen(false);
    });
  })();

  /* ---------- Recherche ----------
     Le site est statique : il n'y a pas de serveur pour interroger une base.
     On garde donc en dur la liste des destinations du site, et on la filtre
     dans le navigateur. C'est instantané, et il n'y a rien à installer.

     Pour ajouter une entrée : compléter DESTINATIONS ci-dessous. Le champ
     `mots` sert aux synonymes, il n'est pas affiché.                        */
  var DESTINATIONS = [
    // Pages principales
    { titre: 'Accueil', ou: 'Page', url: 'index.html', mots: 'accueil page principale' },
    { titre: 'À propos de l\'ONG', ou: 'Accueil', url: 'index.html#apropos', mots: 'mission vision objectifs qui sommes-nous' },
    { titre: 'Nos domaines d\'intervention', ou: 'Accueil', url: 'index.html#services', mots: 'services prestations' },
    { titre: 'Nos activités réalisées', ou: 'Accueil', url: 'index.html#activites', mots: 'terrain projets' },
    { titre: 'Actualités LinkedIn', ou: 'Accueil', url: 'index.html#actualites', mots: 'publications news' },
    { titre: 'Nos partenaires', ou: 'Accueil', url: 'index.html#partenaires', mots: 'partenariat universites' },
    { titre: 'Nous rejoindre', ou: 'Accueil', url: 'index.html#recrutement', mots: 'recrutement emploi stage benevolat candidature' },
    { titre: 'Contact', ou: 'Accueil', url: 'index.html#contact', mots: 'email telephone whatsapp adresse ecrire' },
    { titre: 'Nous soutenir', ou: 'Page', url: 'don.html', mots: 'don donner soutien kkiapay paiement mtn moov visa' },
    { titre: 'Toutes nos activités', ou: 'Page', url: 'activites.html', mots: 'liste activites filtres' },

    // Les quatre domaines
    { titre: 'Recherche & études de terrain', ou: 'Domaine', url: 'domaine-recherche-terrain.html', mots: 'etudes diagnostics filieres redaction scientifique faisabilite' },
    { titre: 'Accompagnement & mentorat', ou: 'Domaine', url: 'domaine-accompagnement.html', mots: 'appui conseil coopératives financement structuration' },
    { titre: 'Valorisation & diffusion', ou: 'Domaine', url: 'domaine-valorisation-diffusion.html', mots: 'montage suivi evaluation ateliers webinaires sensibilisation' },
    { titre: 'Formation & renforcement des capacités', ou: 'Domaine', url: 'domaine-formation.html', mots: 'r stata spss nvivo qgis kobocollect sig methodologie entrepreneuriat' },

    // Les dix activités, vers leur carte exacte
    { titre: 'Relais universitaires GSP', ou: 'Activité', url: 'activites.html#relais-universitaires', mots: 'accompagnement echange universites' },
    { titre: 'Analyse de données qualitatives (NVivo)', ou: 'Activité', url: 'activites.html#analyse-qualitative-nvivo', mots: 'formation kobotoolbox enquetes' },
    { titre: 'Mise en place de haies vives à Sakété', ou: 'Activité', url: 'activites.html#haies-vives-sakete', mots: 'recherche terrain sakete sols' },
    { titre: 'Formation en analyse de données avec Excel', ou: 'Activité', url: 'activites.html#formation-excel', mots: 'formation excel tableur' },
    { titre: 'Formation sur la réalisation de Poster', ou: 'Activité', url: 'activites.html#formation-poster', mots: 'formation poster communication scientifique' },
    { titre: 'Réalisation de carte avec QGIS', ou: 'Activité', url: 'activites.html#carte-qgis', mots: 'formation qgis cartographie sig' },
    { titre: 'Recherche scientifique à l\'ère de l\'IA', ou: 'Activité', url: 'activites.html#recherche-ia', mots: 'intelligence artificielle methodologie' },
    { titre: 'Atelier « Fresque de la Désertification »', ou: 'Activité', url: 'activites.html#fresque-desertification', mots: 'sensibilisation desertification terres' },
    { titre: 'Ambassadeur du numérique', ou: 'Activité', url: 'activites.html#ambassadeur-numerique', mots: 'formation eleves outils numeriques' },
    { titre: 'Atelier Final GSP 2025', ou: 'Activité', url: 'activites.html#atelier-final-2025', mots: 'bilan annuel membres' },
  ];

  (function recherche() {
    var ouvrir = document.querySelector('[data-recherche-ouvrir]');
    var panneau = document.getElementById('recherche');
    if (!ouvrir || !panneau) return;

    var champ = panneau.querySelector('[data-recherche-champ]');
    var sortie = panneau.querySelector('[data-recherche-resultats]');
    var fermer = panneau.querySelector('[data-recherche-fermer]');

    /* Les pages internes sont à la racine, comme index.html : les liens de
       DESTINATIONS fonctionnent tels quels depuis n'importe quelle page. */
    function sansAccent(t) {
      return t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
    }

    /* Les résultats sont construits en créant des nœuds, jamais avec
       innerHTML : la requête vient de l'utilisateur, et l'insérer comme du
       HTML permettrait d'exécuter du code dans la page. */
    function message(texte) {
      sortie.textContent = '';
      var p = document.createElement('p');
      p.className = 'recherche__vide';
      p.textContent = texte;
      sortie.appendChild(p);
    }

    function afficher(liste, requete) {
      if (!requete) return message('Tapez un mot : une page, un domaine, une activité…');
      if (!liste.length) return message('Aucun résultat pour « ' + requete + ' ».');

      sortie.textContent = '';
      liste.slice(0, 8).forEach(function (d) {
        var a = document.createElement('a');
        a.className = 'recherche__item';
        a.href = d.url;
        a.setAttribute('role', 'option');

        var ou = document.createElement('span');
        ou.className = 'recherche__ou';
        ou.textContent = d.ou;

        var titre = document.createElement('span');
        titre.className = 'recherche__titre';
        titre.textContent = d.titre;

        a.appendChild(ou);
        a.appendChild(titre);
        sortie.appendChild(a);
      });
    }

    function chercher() {
      var q = sansAccent(champ.value.trim());
      if (!q) return afficher([], '');
      var mots = q.split(/\s+/);
      var trouves = DESTINATIONS
        .map(function (d) {
          var foin = sansAccent(d.titre + ' ' + d.ou + ' ' + d.mots);
          // Tous les mots tapés doivent apparaître : la recherche se resserre
          // au fur et à mesure de la frappe.
          if (!mots.every(function (m) { return foin.indexOf(m) !== -1; })) return null;
          // Un mot trouvé dans le titre pèse plus qu'un simple synonyme.
          var score = sansAccent(d.titre).indexOf(mots[0]) === 0 ? 0 : 1;
          return { d: d, score: score };
        })
        .filter(Boolean)
        .sort(function (a, b) { return a.score - b.score; })
        .map(function (x) { return x.d; });
      afficher(trouves, champ.value.trim());
    }

    function basculer(ouvert) {
      panneau.hidden = !ouvert;
      ouvrir.setAttribute('aria-expanded', String(ouvert));
      if (ouvert) { champ.focus(); chercher(); }
      else { champ.value = ''; }
    }

    ouvrir.addEventListener('click', function () { basculer(panneau.hidden); });
    fermer.addEventListener('click', function () { basculer(false); ouvrir.focus(); });
    champ.addEventListener('input', chercher);

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !panneau.hidden) { basculer(false); ouvrir.focus(); }
    });
    // Un clic en dehors referme, sans gêner la navigation dans les résultats.
    document.addEventListener('click', function (e) {
      if (panneau.hidden) return;
      if (panneau.contains(e.target) || ouvrir.contains(e.target)) return;
      basculer(false);
    });
  })();

  /* ---------- Lien de navigation actif au défilement ---------- */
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

  /* =========================================================
     3. ANIMATIONS
     ========================================================= */

  /* ---------- Révélation au défilement ---------- */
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

  /* ---------- Bandeau chiffré : décompte à l'apparition ----------
     Les chiffres montent de 0 à leur valeur quand le bloc entre dans
     l'écran. Sans IntersectionObserver, ils restent affichés tels quels. */
  (function compteurs() {
    var nums = document.querySelectorAll('[data-count]');
    if (!nums.length || reduceMotion || !('IntersectionObserver' in window)) return;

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

  /* =========================================================
     4. CARROUSELS
     ========================================================= */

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

  /* =========================================================
     5. FORMULAIRES
     ========================================================= */

  /* ---------- Formulaire de contact ----------
     Le message part vers Netlify Forms. On envoie nous-mêmes avec fetch
     plutôt que de laisser le navigateur soumettre la page : le visiteur
     reste sur place et voit la confirmation sous le bouton, au lieu d'être
     expédié sur la page de remerciement générique de Netlify.

     Netlify attend les données au format d'un formulaire classique, pas en
     JSON, d'où URLSearchParams et l'en-tête x-www-form-urlencoded. Le champ
     caché form-name est inclus automatiquement puisqu'il fait partie du
     formulaire.

     En local, cet envoi échoue forcément : il n'y a pas de Netlify derrière.
     Le message d'erreur le dit, pour ne pas croire à une panne du site. */
  (function form() {
    var form = document.querySelector('[data-form]');
    if (!form) return;
    var status = form.querySelector('[data-form-status]');
    var bouton = form.querySelector('button[type="submit"]');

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

      var libelle = bouton ? bouton.textContent : '';
      if (bouton) { bouton.disabled = true; bouton.textContent = 'Envoi en cours…'; }
      show('Envoi en cours…', true);

      fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(new FormData(form)).toString(),
      })
        .then(function (r) {
          if (!r.ok) throw new Error('statut ' + r.status);
          show('Merci ! Votre message a bien été envoyé. Nous vous répondons sous 48 heures ouvrées.', true);
          form.reset();
        })
        .catch(function () {
          show("L'envoi n'a pas abouti. Écrivez-nous à gsavoirplus2024@gmail.com ou sur WhatsApp au 01 40 03 03 32.", false);
        })
        .then(function () {
          if (bouton) { bouton.disabled = false; bouton.textContent = libelle; }
        });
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

  /* =========================================================
     6. FILTRES
     ========================================================= */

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

  /* =========================================================
     7. AUTRES INTERACTIONS
     ========================================================= */

  /* ---------- Année courante dans le pied de page ---------- */
  (function anneeCourante() {
    var yearEl = document.querySelector('[data-year]');
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());
  })();

})();
