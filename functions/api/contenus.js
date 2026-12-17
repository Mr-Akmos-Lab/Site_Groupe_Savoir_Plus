// GET /api/contenus : sessions ouvertes, actualités et équipe de Groupe Savoir Plus, saisies dans l'espace équipe (GSP ONG).
// Lues dans un fichier public, gardées une minute. Si la source ne répond pas, la page garde son contenu d'origine.
const SOURCE = 'https://gsplab.org';
const t = (v, n) => String(v == null ? '' : v).trim().slice(0, n);
const lien = v => (/^https:\/\/\S+$/.test(String(v || '')) ? String(v).slice(0, 500) : '');
const date = v => (/^\d{4}-\d{2}-\d{2}$/.test(String(v || '')) ? v : '');
const nombre = v => Math.max(0, Math.round(Number(v)) || 0);

export async function onRequestGet({ env }) {
  const base = env.CONTENUS_SOURCE || SOURCE, image = v => (/^\/assets\/img\/[\w\-./]+$/.test(String(v || '')) ? base + v : '');
  const rep = (o, s) => new Response(JSON.stringify(o), { status: s, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': s === 200 ? 'public, max-age=60' : 'no-store' } });
  try {
    const r = await fetch(base + '/assets/data/ong.json', { cf: { cacheTtl: 60, cacheEverything: true } });
    if (!r.ok) return rep({ erreur: 'indisponible' }, 502);
    const d = await r.json(), L = k => { if (!Array.isArray(d[k])) throw new Error(k); return d[k]; };
    return rep({
      sessions: L('sessions').slice(0, 20).filter(s => /^ong-[a-z0-9-]+$/.test(s.id) && date(s.debut)).map(s => ({ lien: base + '/s/' + s.id, titre: t(s.titre, 160), debut: s.debut, fin: date(s.fin), h1: t(s.h1, 5), h2: t(s.h2, 5), format: t(s.format, 30), lieu: t(s.lieu, 60),
        cout: nombre(s.cout) + nombre(s.frais), etudiant: s.tarif_statut ? nombre(s.cout_etudiant) + nombre(s.frais) : null })),
      actualites: L('actualites').slice(0, 4).filter(a => t(a.titre, 1)).map(a => ({ lien: lien(a.lien), date: date(a.date), titre: t(a.titre, 300), image: image(a.image), etiquettes: (Array.isArray(a.etiquettes) ? a.etiquettes : []).slice(0, 3).map(e => t(e, 30)), jaime: nombre(a.jaime), commentaires: nombre(a.commentaires) })),
      equipe: L('equipe').slice(0, 40).filter(m => t(m.nom, 1)).map(m => ({ nom: t(m.nom, 80), poste: t(m.poste, 90), texte: t(m.texte, 400), image: image(m.image) })),
    }, 200);
  } catch (e) { return rep({ erreur: 'indisponible' }, 502); }
}
