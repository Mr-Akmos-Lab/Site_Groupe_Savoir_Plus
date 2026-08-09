/* =========================================================
   Groupe Savoir Plus — ONG
   Page don : branchement du widget de paiement KkiaPay.

   Le widget est chargé depuis https://cdn.kkiapay.me/k.js (voir don.html).
   Ce fichier ne fait que la configuration et le câblage des boutons.
   ========================================================= */

/* ---------------------------------------------------------
   CONFIGURATION — les deux seules lignes à modifier
   --------------------------------------------------------- */

/* Clé PUBLIQUE KkiaPay (tableau de bord KkiaPay > Paramètres > API keys).
   Ne jamais mettre ici la clé privée ni le secret : ce fichier est public. */
var KKIAPAY_PUBLIC_KEY = '';

/* true  = mode bac à sable, aucun argent réel n'est débité (pour tester)
   false = mode production, les paiements sont réels */
var KKIAPAY_SANDBOX = true;

/* --------------------------------------------------------- */

(function () {
  'use strict';

  var payBtn = document.querySelector('[data-don-pay]');
  if (!payBtn) return;

  var chips = document.querySelectorAll('[data-don-amounts] .pay__chip');
  var custom = document.querySelector('[data-don-custom]');
  var status = document.querySelector('[data-don-status]');

  var MIN = 100;
  var amount = 5000; // valeur par défaut, alignée sur la puce active du HTML

  function show(message, kind) {
    if (!status) return;
    status.textContent = message;
    status.hidden = false;
    status.setAttribute('data-kind', kind);
  }

  function clear() {
    if (!status) return;
    status.hidden = true;
    status.textContent = '';
  }

  /* ---------- Choix du montant ---------- */

  Array.prototype.forEach.call(chips, function (chip) {
    chip.addEventListener('click', function () {
      Array.prototype.forEach.call(chips, function (c) { c.classList.remove('is-active'); });
      chip.classList.add('is-active');
      amount = Number(chip.getAttribute('data-amount'));
      if (custom) custom.value = '';
      clear();
    });
  });

  if (custom) {
    custom.addEventListener('input', function () {
      var v = Number(custom.value);
      if (!custom.value.trim()) return;
      Array.prototype.forEach.call(chips, function (c) { c.classList.remove('is-active'); });
      amount = v;
      clear();
    });
  }

  /* ---------- Ouverture du widget ---------- */

  payBtn.addEventListener('click', function () {
    if (!KKIAPAY_PUBLIC_KEY) {
      show(
        'Le paiement en ligne n’est pas encore activé. Vous pouvez nous écrire à gsavoirplus2024@gmail.com ou faire un don directement sur le +229 01 69 72 74 63 (AKOMEDI Moudjibou)',
        'warn'
      );
      return;
    }

    if (!amount || amount < MIN) {
      show('Le montant minimum est de ' + MIN + ' FCFA.', 'error');
      if (custom) custom.focus();
      return;
    }

    if (typeof window.openKkiapayWidget !== 'function') {
      show('Le module de paiement n’a pas pu se charger. Vérifiez votre connexion, puis réessayez.', 'error');
      return;
    }

    clear();
    window.openKkiapayWidget({
      amount: amount,
      api_key: KKIAPAY_PUBLIC_KEY,
      sandbox: KKIAPAY_SANDBOX,
      position: 'center',
      theme: '#1e2b54',
      name: 'Don — Groupe Savoir Plus',
      description: 'Don de soutien à l’ONG Groupe Savoir Plus'
    });
  });

  /* ---------- Retours du widget ---------- */

  if (typeof window.addSuccessListener === 'function') {
    window.addSuccessListener(function (response) {
      var ref = response && (response.transactionId || response.transaction_id);
      show(
        'Merci pour votre don ✅' + (ref ? ' Référence : ' + ref : ''),
        'ok'
      );
    });
  }

  if (typeof window.addFailedListener === 'function') {
    window.addFailedListener(function () {
      show('Le paiement n’a pas abouti. Vous pouvez réessayer.', 'error');
    });
  }
})();
