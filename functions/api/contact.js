// Formulaire de contact du site : envoi du message vers contact@groupesavoirplus.org
// par le compte Brevo de l'ONG. La clé API Brevo est un secret Cloudflare (BREVO_KEY),
// saisi dans le projet Pages, jamais écrit dans le code.

const DEST = 'contact@groupesavoirplus.org';
const EXPEDITEUR = { name: 'Site Groupe Savoir Plus', email: 'contact@groupesavoirplus.org' };

const echap = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const reponse = (ok, status = 200) => new Response(JSON.stringify({ ok }), { status, headers: { 'Content-Type': 'application/json' } });

export async function onRequestPost({ request, env }) {
  let f;
  try { f = await request.formData(); } catch { return reponse(false, 400); }

  // Champ piège : seuls les robots le remplissent. On répond « ok » sans rien envoyer.
  if ((f.get('bot-field') || '').trim()) return reponse(true);

  const nom = (f.get('nom') || '').trim().slice(0, 120);
  const contact = (f.get('contact') || '').trim().slice(0, 160);
  const sujet = (f.get('sujet') || '').trim().slice(0, 160);
  const message = (f.get('message') || '').trim().slice(0, 5000);
  if (!nom || !contact || !message) return reponse(false, 400);
  if (!env.BREVO_KEY) return reponse(false, 503);

  const estEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact);
  const html = `<p><b>Nom :</b> ${echap(nom)}<br><b>Contact :</b> ${echap(contact)}<br><b>Sujet :</b> ${echap(sujet || '(sans sujet)')}</p>`
    + `<p style="white-space:pre-wrap">${echap(message)}</p>`
    + `<p style="color:#777;font-size:12px">Message envoyé depuis le formulaire de groupesavoirplus.org.</p>`;

  const corps = {
    sender: EXPEDITEUR,
    to: [{ email: DEST, name: 'Groupe Savoir Plus' }],
    subject: `Site web : ${sujet || 'nouveau message'} (${nom})`,
    htmlContent: html,
  };
  if (estEmail) corps.replyTo = { email: contact, name: nom };

  const r = await fetch('https://api.brevo.com/v3/smtp/email', {
    method: 'POST',
    headers: { 'api-key': env.BREVO_KEY, 'Content-Type': 'application/json', accept: 'application/json' },
    body: JSON.stringify(corps),
  });
  return reponse(r.ok, r.ok ? 200 : 502);
}
