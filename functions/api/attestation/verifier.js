// GET /api/attestation/verifier?c=… : vérification publique d'une attestation de Groupe Savoir Plus.
//
// LECTURE SEULE : cette fonction ne fait que des SELECT sur la base D1 commune avec GSP Lab (liaison DB).
// Elle ne crée ni table ni colonne ; la structure de la base appartient au site de GSP Lab.
// Seules les attestations de l'organisateur « ong » sont consultées. Téléphone, e-mail et code
// personnel du participant ne sont jamais lus.
//
// Deux numéros sont acceptés, avec ou sans tirets, espaces ou barres :
//  - GSP-ATT-EXC26-7K2QX9MA4T, imprimé sur l'attestation et dans son code QR (impossible à deviner) :
//    le nom complet est affiché ;
//  - GSP/ATT/2026/217, numéro d'ordre de l'ONG : ces numéros se suivent, donc seules les initiales sont
//    renvoyées, pour que personne ne puisse relever la liste des participants en les essayant un à un.

const CHAMPS = `prenom, nom, formation_titre, format, date_debut, date_fin, attestation_le, maj_le, numero, mention,
  statut, montant_confirme, paye, competences, attestation_statut`;

const json = (corps, status = 200) => new Response(JSON.stringify(corps), {
  status,
  headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex' },
});

/* numéro saisi → { colonne, valeur, parOrdre }, ou null s'il n'a pas la forme d'un numéro d'attestation */
export function lireNumero(saisie) {
  const c = String(saisie || '').slice(0, 80).toUpperCase().replace(/[^A-Z0-9]/g, '');
  const ordre = c.match(/^GSPATT(20\d{2})(\d{1,5})$/);
  if (ordre) return { colonne: 'numero', valeur: `GSP/ATT/${ordre[1]}/${String(Number(ordre[2])).padStart(3, '0')}`, parOrdre: true };
  const imprime = c.match(/^GSPATT([A-Z0-9]{2,7})([A-Z0-9]{10})$/);
  if (!imprime) return null;
  /* les lettres O, I et L n'existent pas dans le code : ce sont des chiffres mal lus */
  const code = imprime[2].replace(/O/g, '0').replace(/[IL]/g, '1');
  return /U/.test(code) ? null : { colonne: 'verif', valeur: `GSP-ATT-${imprime[1]}-${code}`, parOrdre: false };
}

/* même règle que etat() de GSP Lab (lib/inscriptions.js) : inscription active, montant confirmé et réglé, formation validée */
export function etape(i) {
  if (i.statut === 'annulee' || i.montant_confirme == null) return 'absente';
  if (i.montant_confirme - (i.paye || 0) > 0 || !i.competences) return 'absente';
  return i.attestation_statut === 'annulee' ? 'retiree' : 'valide';
}

const mention = (i) => (i.format === 'Webinaire' ? 'participation' : i.mention === 'reussite' ? 'reussite' : 'formation');
const initiales = (t) => String(t || '').trim().split(/[\s-]+/).filter(Boolean).map((m) => m[0].toUpperCase() + '.').join(' ');

export async function onRequestGet({ request, env }) {
  const n = lireNumero(new URL(request.url).searchParams.get('c'));
  if (!n) return json({ valide: false, motif: 'format' });
  if (!env.DB) return json({ valide: false, motif: 'indisponible' }, 424);

  let i;
  try {
    i = await env.DB.prepare(`SELECT ${CHAMPS} FROM inscriptions WHERE ${n.colonne} = ? AND organisateur = 'ong' AND COALESCE(type, '') <> 'prestation'`)
      .bind(n.valeur).first();
  } catch (e) {
    console.error('verifier', e && e.message);
    return json({ valide: false, motif: 'indisponible' }, 424);
  }

  const et = i ? etape(i) : 'absente';
  if (et === 'retiree') return json({ valide: false, motif: 'retiree' });
  if (et !== 'valide') return json({ valide: false, motif: 'absente' });
  return json({
    valide: true,
    mention: mention(i),
    titulaire: n.parOrdre ? `${initiales(i.prenom)} ${initiales(i.nom)}`.trim() : `${i.prenom || ''} ${i.nom || ''}`.trim(),
    initiales: n.parOrdre,
    formation: i.formation_titre || '',
    debut: i.date_debut || '',
    fin: i.date_fin || '',
    delivree_le: i.attestation_le || String(i.maj_le || '').slice(0, 10),
    numero: i.numero || '',
  });
}
