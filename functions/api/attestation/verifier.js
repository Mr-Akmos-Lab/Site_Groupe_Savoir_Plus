// GET /api/attestation/verifier?c=… : vérification publique d'une attestation de Groupe Savoir Plus.
//
// LECTURE SEULE : cette fonction ne fait que des SELECT sur la base D1 commune avec GSP Lab (liaison DB).
// Elle ne crée ni table ni colonne ; la structure de la base appartient au site de GSP Lab.
// Seules les attestations de l'organisateur « ong » sont consultées. Téléphone, e-mail et code
// personnel du participant ne sont jamais lus.
//
// Numéro accepté : celui qui est imprimé sur l'attestation et dans son code QR, au même format que GSP Lab
// (GSP-ATT-EXC26-7K2QX9MA4T), avec ou sans tirets et espaces. Il est impossible à deviner.

const CHAMPS = `prenom, nom, formation_titre, format, date_debut, date_fin, attestation_le, maj_le, mention,
  statut, montant_confirme, paye, competences, attestation_statut`;

const json = (corps, status = 200) => new Response(JSON.stringify(corps), {
  status,
  headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex' },
});

/* numéro saisi → numéro tel qu'il est enregistré, ou '' s'il n'a pas la forme d'un numéro d'attestation */
export function lireNumero(saisie) {
  const m = String(saisie || '').slice(0, 80).toUpperCase().replace(/[^A-Z0-9]/g, '').match(/^GSPATT([A-Z0-9]{2,7})([A-Z0-9]{10})$/);
  if (!m) return '';
  /* les lettres O, I et L n'existent pas dans le code : ce sont des chiffres mal lus */
  const code = m[2].replace(/O/g, '0').replace(/[IL]/g, '1');
  return /U/.test(code) ? '' : `GSP-ATT-${m[1]}-${code}`;
}

/* même règle que etat() de GSP Lab (lib/inscriptions.js) : inscription active, montant confirmé et réglé, formation validée */
export function etape(i) {
  if (i.statut === 'annulee' || i.montant_confirme == null) return 'absente';
  if (i.montant_confirme - (i.paye || 0) > 0 || !i.competences) return 'absente';
  return i.attestation_statut === 'annulee' ? 'retiree' : 'valide';
}

const mention = (i) => (i.format === 'Webinaire' ? 'participation' : i.mention === 'reussite' ? 'reussite' : 'formation');

export async function onRequestGet({ request, env }) {
  const n = lireNumero(new URL(request.url).searchParams.get('c'));
  if (!n) return json({ valide: false, motif: 'format' });
  if (!env.DB) return json({ valide: false, motif: 'indisponible' }, 424);

  let i;
  try {
    i = await env.DB.prepare(`SELECT ${CHAMPS} FROM inscriptions WHERE verif = ? AND organisateur = 'ong' AND COALESCE(type, '') <> 'prestation'`)
      .bind(n).first();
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
    titulaire: `${i.prenom || ''} ${i.nom || ''}`.trim(),
    formation: i.formation_titre || '',
    debut: i.date_debut || '',
    fin: i.date_fin || '',
    delivree_le: i.attestation_le || String(i.maj_le || '').slice(0, 10),
    numero: n,
  });
}
