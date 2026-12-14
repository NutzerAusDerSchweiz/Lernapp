import {
  renderPieChartSvg,
  buildPracticeAttemptSegments,
  buildExamResultSegments
} from './charts.js';
import {
  formatDateGerman,
  getTodayKey,
  queuePendingEmail,
  getPendingEmails,
  removePendingEmail
} from './storage.js';

const SEND_ENDPOINT = '/.netlify/functions/send-progress';

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function formatTimeFromIso(iso) {
  try {
    const d = new Date(iso);
    return d.toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' });
  } catch {
    return '';
  }
}

function renderLegendHtml(segments) {
  const total = segments.reduce((s, x) => s + x.value, 0) || 1;
  return segments
    .map((s) => {
      const pct = Math.round((s.value / total) * 100);
      return `<div style="display:flex;align-items:center;gap:8px;margin-bottom:5px;font-size:13px;">
        <span style="display:inline-block;width:11px;height:11px;border-radius:3px;background:${s.color};flex-shrink:0;"></span>
        <span>${escapeHtml(s.label)}: <strong>${pct}%</strong> (${s.value})</span>
      </div>`;
    })
    .join('');
}

export function buildProgressHtmlReport({ profile, customMessage, unshownPractice, unshownExams }) {
  const childName = profile.userName || 'Mein Lernfortschritt';
  const parentName = profile.parentName || 'Eltern';
  const todayStr = formatDateGerman(getTodayKey());

  const practiceCards = unshownPractice.map(({ dayKey, entry }) => {
    const attemptSegs = buildPracticeAttemptSegments(entry);
    const directRight = attemptSegs[0].value;
    const neededRetry = attemptSegs[1].value + attemptSegs[2].value;
    const summarySegs = [
      { label: 'Direkt richtig (1. Versuch)', value: directRight, color: '#526E5C' },
      { label: 'Mit Fehlversuch(en)', value: neededRetry, color: '#AE5648' }
    ];

    const rows = [];
    for (let i = 1; i <= 10; i++) {
      const a = entry[`Aufgabe${i}`];
      if (!a) continue;
      rows.push(`
        <tr>
          <td style="padding:6px 8px;border-bottom:1px solid #E5DFD3;">${i}.</td>
          <td style="padding:6px 8px;border-bottom:1px solid #E5DFD3;font-weight:600;">${escapeHtml(a.Aufgabe)}</td>
          <td style="padding:6px 8px;border-bottom:1px solid #E5DFD3;text-align:right;">${a.Versuche} ${a.Versuche === 1 ? 'Versuch' : 'Versuche'}</td>
        </tr>
      `);
    }

    return `
      <div class="card">
        <div class="card-head">
          <div>
            <h3>${escapeHtml(entry.Operation)}</h3>
            <div class="meta">Aufgabenserie, Bereich ${escapeHtml(entry.Zahlenbereich)}, ${formatDateGerman(dayKey)}, ${formatTimeFromIso(entry.Zeit)} Uhr</div>
          </div>
          <span class="tag">${directRight}/10 im 1. Versuch</span>
        </div>
        <div class="pie-row">
          ${renderPieChartSvg(summarySegs, 118)}
          <div>${renderLegendHtml(summarySegs)}</div>
        </div>
        <table>
          <thead>
            <tr><th style="width:36px;">#</th><th>Aufgabe</th><th style="text-align:right;">Versuche</th></tr>
          </thead>
          <tbody>${rows.join('')}</tbody>
        </table>
      </div>
    `;
  }).join('');

  const examCards = unshownExams.map(({ dayKey, entry }) => {
    const segs = buildExamResultSegments(entry);
    const rows = [];
    for (let i = 1; i <= 10; i++) {
      const a = entry[`Aufgabe${i}`];
      if (!a) continue;
      const ok = a.Korrekt === 'Richtig';
      rows.push(`
        <tr>
          <td style="padding:6px 8px;border-bottom:1px solid #E5DFD3;">${i}.</td>
          <td style="padding:6px 8px;border-bottom:1px solid #E5DFD3;font-weight:600;">${escapeHtml(a.Aufgabe)}</td>
          <td style="padding:6px 8px;border-bottom:1px solid #E5DFD3;">${escapeHtml(a.Ergebnis)}</td>
          <td style="padding:6px 8px;border-bottom:1px solid #E5DFD3;text-align:right;color:${ok ? '#415849' : '#AE5648'};font-weight:600;">${escapeHtml(a.Korrekt)}</td>
        </tr>
      `);
    }

    return `
      <div class="card">
        <div class="card-head">
          <div>
            <h3>Prüfung: ${escapeHtml(entry.Operation)}</h3>
            <div class="meta">Bereich ${escapeHtml(entry.Zahlenbereich)}, Zeit ${escapeHtml(entry.VerwendeteZeit)} / ${escapeHtml(entry.GegebeneZeit)}, ${formatDateGerman(dayKey)}</div>
          </div>
          <span class="tag grade">Note ${escapeHtml(entry.Note)} (${escapeHtml(entry.ErreichtePunkte)}/10)</span>
        </div>
        <div class="pie-row">
          ${renderPieChartSvg(segs, 118)}
          <div>${renderLegendHtml(segs)}</div>
        </div>
        <table>
          <thead>
            <tr><th style="width:36px;">#</th><th>Aufgabe</th><th>Antwort</th><th style="text-align:right;">Status</th></tr>
          </thead>
          <tbody>${rows.join('')}</tbody>
        </table>
      </div>
    `;
  }).join('');

  return `<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Lernfortschritt von ${escapeHtml(childName)} (${todayStr})</title>
  <style>
    body { margin:0; padding:24px 16px; background:#F5F3EE; color:#252826; font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Arial,sans-serif; line-height:1.5; }
    .wrap { max-width:680px; margin:0 auto; }
    .header { background:#FCFBF8; border:1px solid #DFD9CC; border-radius:14px; padding:20px; margin-bottom:18px; }
    h1 { margin:0 0 6px; font-size:22px; color:#252826; }
    h2 { font-size:13px; text-transform:uppercase; letter-spacing:0.06em; color:#767B77; margin:22px 0 10px; }
    h3 { margin:0; font-size:16px; }
    .meta { font-size:13px; color:#5B605C; margin-top:2px; }
    .note-box { margin-top:14px; padding:12px 14px; background:#E6EEE8; border-left:3px solid #526E5C; border-radius:0 8px 8px 0; font-size:14px; white-space:pre-wrap; }
    .card { background:#FCFBF8; border:1px solid #DFD9CC; border-radius:12px; padding:16px; margin-bottom:14px; }
    .card-head { display:flex; justify-content:space-between; align-items:flex-start; gap:10px; flex-wrap:wrap; margin-bottom:12px; }
    .tag { display:inline-block; padding:4px 10px; border-radius:999px; background:#E6EEE8; color:#415849; font-size:12px; font-weight:700; }
    .tag.grade { background:#F3EBDE; color:#8A6434; }
    .pie-row { display:flex; align-items:center; gap:18px; flex-wrap:wrap; margin:10px 0 14px; }
    table { width:100%; border-collapse:collapse; font-size:13px; }
    th { text-align:left; font-size:11px; text-transform:uppercase; letter-spacing:0.04em; color:#767B77; padding:6px 8px; border-bottom:1.5px solid #DFD9CC; }
    footer { text-align:center; font-size:12px; color:#767B77; margin-top:24px; }
  </style>
</head>
<body>
  <div class="wrap">
    <div class="header">
      <h1>Lernfortschritt von ${escapeHtml(childName)}</h1>
      <div class="meta">Für ${escapeHtml(parentName)}, erstellt am ${todayStr} (${unshownPractice.length} Aufgabenserien, ${unshownExams.length} Prüfungen)</div>
      ${customMessage && customMessage.trim() ? `<div class="note-box">${escapeHtml(customMessage.trim())}</div>` : ''}
    </div>

    ${unshownPractice.length ? `<h2>Aufgabenserien</h2>${practiceCards}` : ''}
    ${unshownExams.length ? `<h2>Prüfungen</h2>${examCards}` : ''}

    <footer>Erstellt mit der Kopfrechnen-Lernapp</footer>
  </div>
</body>
</html>`;
}

export function downloadHtmlFile(htmlContent, filename) {
  const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}

async function postEmailPayload(payload) {
  const resp = await fetch(SEND_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  let data = {};
  try {
    data = await resp.json();
  } catch {
    data = {};
  }
  if (!resp.ok || !data.ok) {
    throw new Error(data.error || `Server-Antwort ${resp.status}`);
  }
  return data;
}

/**
 * Sendet die E-Mail direkt ueber die Netlify Function ohne eine Mail-App zu oeffnen.
 * Im Offline-Modus wird der Bericht zwischengespeichert und bei Verbindung automatisch gesendet.
 */
export async function sendProgressToParent({ profile, customMessage, unshownPractice, unshownExams }) {
  if (!profile.parentEmail) {
    return {
      ok: false,
      status: 'missing_email',
      error: 'Bitte trage zuerst die Eltern-E-Mail im Konto-Menü ein.'
    };
  }

  const htmlReport = buildProgressHtmlReport({ profile, customMessage, unshownPractice, unshownExams });
  const today = getTodayKey();
  const safeName = (profile.userName || 'Lernfortschritt').replace(/[^a-zA-Z0-9äöüÄÖÜ_-]/g, '_');
  const filename = `Lernfortschritt_${safeName}_${today}.html`;
  const subject = `Lernfortschritt von ${profile.userName || 'mir'} (${formatDateGerman(today)})`;

  const payload = {
    to: profile.parentEmail,
    from: profile.mailFrom || profile.userEmail || undefined,
    fromName: profile.userName || 'Kopfrechnen Lernapp',
    replyTo: profile.userEmail || undefined,
    provider: profile.mailProvider || 'resend',
    apiKey: profile.mailApiKey || undefined,
    subject,
    htmlReport,
    filename
  };

  if (!navigator.onLine) {
    queuePendingEmail(payload);
    return { ok: true, status: 'queued', filename };
  }

  try {
    await postEmailPayload(payload);
    return { ok: true, status: 'sent', filename };
  } catch (err) {
    return { ok: false, status: 'error', error: err.message, filename, htmlReport };
  }
}

export async function flushPendingEmails() {
  if (!navigator.onLine) return 0;
  const pending = getPendingEmails();
  if (!pending.length) return 0;

  let sentCount = 0;
  for (const item of pending) {
    try {
      await postEmailPayload(item.payload);
      removePendingEmail(item.id);
      sentCount++;
    } catch {
      // Bleibt in der Warteschlange fuer den naechsten Online-Versuch
    }
  }
  return sentCount;
}
