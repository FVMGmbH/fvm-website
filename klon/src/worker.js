// Nimmt Kontakt-, Schaden- und Rückrufformular entgegen und schickt sie per E-Mail. Es wird nichts gespeichert.
const TITEL = { 1: 'Kontaktanfrage', 2: 'Schadenmeldung', 3: 'Rückruf' };
const ERLAUBT = ['png', 'jpg', 'jpeg', 'tif', 'tiff', 'bmp', 'zip', 'pdf', 'doc', 'docx'];
const MAX_BYTES = 15 * 1024 * 1024;
const MAX_DATEIEN = 30;

const antwort = (status, daten) => Response.json(daten, { status, headers: { 'Cache-Control': 'no-store' } });
const fehler = (status, text) => antwort(status, { ok: false, fehler: text });
const zeile = (s, max) => s.replace(/[\u0000-\u001f\u007f]+/g, ' ').trim().slice(0, max);

function textAus(titel, angaben) {
  const name = {};
  let text = `${titel} über die Website fvm-versicherung.de\n`;
  for (const a of angaben) {
    if (typeof a?.section === 'string') {
      text += `\n== ${zeile(a.section, 200)} ==\n`;
    } else if (typeof a?.label === 'string' && typeof a?.value === 'string') {
      const label = zeile(a.label, 200);
      text += `${label}: ${a.value.replace(/\r/g, '').slice(0, 10000)}\n`;
      if (label === 'Vorname' || label === 'Nachname' || label === 'Name') name[label] ??= zeile(a.value, 60);
    }
  }
  const wer = [name.Vorname, name.Nachname].filter(Boolean).join(' ') || name.Name;
  return { text, betreff: wer ? `${titel}: ${wer}` : titel };
}

async function senden(request, env) {
  if (request.method !== 'POST') return fehler(405, 'Nicht erlaubt.');
  const herkunft = request.headers.get('Origin');
  if (herkunft && herkunft !== new URL(request.url).origin) return fehler(403, 'Nicht erlaubt.');
  if (Number(request.headers.get('Content-Length')) > MAX_BYTES + 1024 * 1024) {
    return fehler(413, 'Die Dateien sind zusammen zu groß (höchstens 15 MB).');
  }

  let form, angaben;
  try {
    form = await request.formData();
    angaben = JSON.parse(form.get('angaben'));
  } catch {
    return fehler(400, 'Die Angaben sind unvollständig.');
  }
  if (form.get('website')) return antwort(200, { ok: true }); // Spam-Falle
  const titel = TITEL[form.get('formular')];
  if (!titel || !Array.isArray(angaben) || !angaben.length || angaben.length > 150) {
    return fehler(400, 'Die Angaben sind unvollständig.');
  }

  const dateien = form.getAll('dateien[]').filter((d) => typeof d !== 'string');
  if (dateien.length > MAX_DATEIEN) return fehler(400, `Bitte höchstens ${MAX_DATEIEN} Dateien anhängen.`);
  if (dateien.reduce((s, d) => s + d.size, 0) > MAX_BYTES) {
    return fehler(413, 'Die Dateien sind zusammen zu groß (höchstens 15 MB).');
  }
  const attachments = [];
  for (const d of dateien) {
    const filename = zeile(d.name, 150).replace(/["\\/]/g, '_');
    if (!ERLAUBT.includes(filename.split('.').pop().toLowerCase())) {
      return fehler(400, `Der Dateityp von ${filename} ist nicht erlaubt.`);
    }
    attachments.push({ filename, type: 'application/octet-stream', disposition: 'attachment', content: await d.arrayBuffer() });
  }

  const { text, betreff } = textAus(titel, angaben);
  const mail = { from: { email: env.ABSENDER, name: 'FVM Website' }, to: env.EMPFAENGER, subject: betreff, text };
  const antwortAn = (form.get('antwort_an') || '').trim();
  if (/^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;"]+$/.test(antwortAn)) mail.replyTo = antwortAn;
  if (attachments.length) mail.attachments = attachments;

  try {
    await env.EMAIL.send(mail);
  } catch (e) {
    console.error('Formularversand fehlgeschlagen', e.code, e.message);
    return fehler(500, 'Das Formular konnte nicht gesendet werden.');
  }
  return antwort(200, { ok: true });
}

export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url);
    if (pathname === '/formular/senden') return senden(request, env);
    // Der Cookie-Banner meldet Einwilligungen an diese frühere WordPress-Adresse
    if (pathname.startsWith('/wp-json/borlabs-cookie/')) return antwort(200, { success: true });
    return env.ASSETS.fetch(request);
  },
};
