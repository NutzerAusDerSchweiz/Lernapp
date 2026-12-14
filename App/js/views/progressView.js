import {
  getDailyPracticeMap,
  getDailyExamsMap,
  getDailyTaskCounts,
  getUnshownEntries,
  markAllUnshownAsShown,
  deletePracticeEntry,
  deleteExamEntry,
  getPendingEmails,
  getProfile,
  getTodayKey,
  formatDateGerman
} from '../storage.js';
import {
  renderDailyBarChartSvg,
  buildPracticeAttemptSegments,
  buildExamResultSegments,
  renderPieWithLegend
} from '../charts.js';
import { sendProgressToParent, downloadHtmlFile, buildProgressHtmlReport } from '../reportGenerator.js';
import { ICONS } from '../icons.js';

function formatTime(iso) {
  try {
    return new Date(iso).toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' });
  } catch {
    return '';
  }
}

export function renderProgressView(container, app) {
  let activeSubTab = 'practice'; // 'practice' | 'exams'
  const expandedKeys = new Set();

  const render = () => {
    app.setHeader({
      title: 'Lernpfad',
      subtitle: 'Täglicher Fortschritt und Auswertungen',
      showBack: false
    });

    const practiceMap = getDailyPracticeMap();
    const examMap = getDailyExamsMap();
    const dailyCounts = getDailyTaskCounts(10);
    const unshown = getUnshownEntries();
    const unshownTotal = unshown.practice.length + unshown.exams.length;
    const pendingCount = getPendingEmails().length;

    const todayKey = getTodayKey();
    const todaySolved = ((practiceMap[todayKey]?.length || 0) + (examMap[todayKey]?.length || 0)) * 10;
    const totalSolved =
      Object.values(practiceMap).reduce((s, list) => s + list.length * 10, 0) +
      Object.values(examMap).reduce((s, list) => s + list.length * 10, 0);

    const activeMap = activeSubTab === 'practice' ? practiceMap : examMap;
    const sortedDays = Object.keys(activeMap).sort().reverse();

    container.innerHTML = `
      <section class="section">
        <div class="stats-strip">
          <div class="stat-tile">
            <div class="stat-num">${todaySolved}</div>
            <div class="stat-lbl">Heute gelöst</div>
          </div>
          <div class="stat-tile">
            <div class="stat-num">${totalSolved}</div>
            <div class="stat-lbl">Gesamt gelöst</div>
          </div>
          <div class="stat-tile">
            <div class="stat-num">${unshownTotal}</div>
            <div class="stat-lbl">Neu für Eltern</div>
          </div>
        </div>
      </section>

      <section class="section">
        <div class="card">
          <h2 class="card-title">Gelöste Aufgaben pro Tag</h2>
          <p class="card-desc" style="margin-bottom:10px;">Übungsserien und Prüfungen zusammen</p>
          ${renderDailyBarChartSvg(dailyCounts)}
        </div>
      </section>

      <section class="section">
        <button id="show-progress-btn" class="btn btn-primary btn-full" type="button" ${unshownTotal === 0 ? 'disabled' : ''}>
          ${ICONS.mail}
          <span>${unshownTotal > 0 ? `Fortschritt zeigen (${unshownTotal} neu)` : 'Alles bereits gezeigt'}</span>
        </button>
        ${pendingCount > 0 ? `
          <div class="feedback-banner hint" style="margin-top:10px;">
            ${pendingCount} Bericht(e) warten auf Internetverbindung und werden dann automatisch gesendet.
          </div>
        ` : ''}
      </section>

      <section class="section">
        <div class="segmented" style="margin-bottom:14px;">
          <button class="segmented-btn ${activeSubTab === 'practice' ? 'active' : ''}" data-subtab="practice" type="button">
            Aufgabenserien
          </button>
          <button class="segmented-btn ${activeSubTab === 'exams' ? 'active' : ''}" data-subtab="exams" type="button">
            Prüfungen
          </button>
        </div>

        ${sortedDays.length === 0 ? `
          <div class="card empty-state">
            <p>${activeSubTab === 'practice'
              ? 'Noch keine Aufgabenserien abgeschlossen. Starte eine Serie auf der Home-Seite.'
              : 'Noch keine Prüfungen absolviert.'}</p>
          </div>
        ` : sortedDays.map((dayKey) => {
          const list = activeMap[dayKey] || [];
          return `
            <div class="day-group">
              <div class="day-header">
                <span class="day-title">${dayKey === todayKey ? `Heute (${formatDateGerman(dayKey)})` : formatDateGerman(dayKey)}</span>
                <span class="day-count">${list.length * 10} Aufgaben</span>
              </div>
              ${list.slice().reverse().map((entry, revIdx) => {
                const realIdx = list.length - 1 - revIdx;
                const key = `${activeSubTab}_${dayKey}_${realIdx}`;
                const isOpen = expandedKeys.has(key);
                const shown = entry.Eltern_Gezeigt === 'True';
                return renderEntryCard(activeSubTab, dayKey, realIdx, entry, key, isOpen, shown);
              }).join('')}
            </div>
          `;
        }).join('')}
      </section>
    `;

    container.querySelectorAll('[data-subtab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeSubTab = btn.dataset.subtab;
        render();
      });
    });

    container.querySelectorAll('[data-toggle-entry]').forEach((card) => {
      card.addEventListener('click', () => {
        const key = card.dataset.toggleEntry;
        if (expandedKeys.has(key)) expandedKeys.delete(key);
        else expandedKeys.add(key);
        render();
      });
    });

    container.querySelectorAll('[data-delete-entry]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const type = btn.dataset.deleteType;
        const dayKey = btn.dataset.deleteDay;
        const idx = Number(btn.dataset.deleteIdx);
        const label = btn.dataset.deleteLabel;
        openDeleteConfirmModal(app, { type, dayKey, idx, label }, () => render());
      });
    });

    const sendBtn = container.querySelector('#show-progress-btn');
    if (sendBtn && unshownTotal > 0) {
      sendBtn.addEventListener('click', () => {
        openSendProgressModal(app, unshown, () => render());
      });
    }
  };

  render();
}

function renderEntryCard(type, dayKey, realIdx, entry, key, isOpen, shown) {
  const badgeHtml = shown
    ? `<span class="pill pill-muted">Gezeigt</span>`
    : `<span class="pill pill-ok">Neu</span>`;

  let subtitle = `${entry.Zahlenbereich}, ${formatTime(entry.Zeit)} Uhr`;
  if (type === 'exams') {
    subtitle = `Note ${entry.Note} (${entry.ErreichtePunkte}/10), ${entry.VerwendeteZeit} / ${entry.GegebeneZeit}`;
  }

  let detailsHtml = '';
  if (isOpen) {
    const segments = type === 'practice'
      ? buildPracticeAttemptSegments(entry)
      : buildExamResultSegments(entry);

    const rows = [];
    for (let i = 1; i <= 10; i++) {
      const t = entry[`Aufgabe${i}`];
      if (!t) continue;
      if (type === 'practice') {
        const cls = t.Versuche === 1 ? 'pill-ok' : t.Versuche === 2 ? 'pill-warn' : 'pill-err';
        rows.push(`
          <div class="result-row">
            <span class="result-task">${t.Aufgabe}</span>
            <span class="pill ${cls}">${t.Versuche} ${t.Versuche === 1 ? 'Versuch' : 'Versuche'}</span>
          </div>
        `);
      } else {
        const ok = t.Korrekt === 'Richtig';
        rows.push(`
          <div class="result-row">
            <div>
              <div class="result-task">${t.Aufgabe}</div>
              <div style="font-size:0.82rem;color:#5B605C;">Antwort: ${t.Ergebnis}</div>
            </div>
            <span class="pill ${ok ? 'pill-ok' : 'pill-err'}">${t.Korrekt}</span>
          </div>
        `);
      }
    }

    detailsHtml = `
      <div class="entry-details">
        <div class="chart-box" style="margin-bottom:12px;">
          ${renderPieWithLegend(segments, 118)}
        </div>
        <div class="result-list">${rows.join('')}</div>
      </div>
    `;
  }

  const safeLabel = `${entry.Operation} (${formatDateGerman(dayKey)})`.replace(/"/g, '&quot;');

  return `
    <div class="entry-card" data-toggle-entry="${key}" style="cursor:pointer;">
      <div class="entry-top">
        <div style="min-width:0;flex:1;">
          <div class="entry-title">${entry.Operation}</div>
          <div class="entry-sub">${subtitle}</div>
        </div>
        <div style="display:flex;align-items:center;gap:8px;flex-shrink:0;">
          ${badgeHtml}
          <button
            class="btn-icon-danger"
            type="button"
            aria-label="Eintrag löschen"
            data-delete-entry="true"
            data-delete-type="${type}"
            data-delete-day="${dayKey}"
            data-delete-idx="${realIdx}"
            data-delete-label="${safeLabel}"
          >${ICONS.trash}</button>
        </div>
      </div>
      ${detailsHtml}
    </div>
  `;
}

function openDeleteConfirmModal(app, target, onDeleted) {
  app.openModal(`
    <div class="modal-header">
      <h2 class="modal-title">Eintrag löschen?</h2>
      <button id="modal-close" class="icon-btn" type="button" aria-label="Schliessen">${ICONS.close}</button>
    </div>

    <p class="card-desc" style="margin-bottom:16px;">
      Willst du diesen Eintrag wirklich löschen?
      <br />
      <strong>${target.label}</strong>
    </p>

    <div class="btn-row">
      <button id="cancel-delete" class="btn btn-secondary" type="button">Abbrechen</button>
      <button id="confirm-delete" class="btn btn-danger" type="button">Wirklich löschen</button>
    </div>
  `, (modalEl) => {
    modalEl.querySelector('#modal-close').addEventListener('click', () => app.closeModal());
    modalEl.querySelector('#cancel-delete').addEventListener('click', () => app.closeModal());
    modalEl.querySelector('#confirm-delete').addEventListener('click', () => {
      if (target.type === 'practice') {
        deletePracticeEntry(target.dayKey, target.idx);
      } else {
        deleteExamEntry(target.dayKey, target.idx);
      }
      app.closeModal();
      app.showToast('Eintrag wurde gelöscht.');
      onDeleted();
    });
  });
}

function openSendProgressModal(app, unshown, onSent) {
  const profile = getProfile();
  const hasParentEmail = Boolean(profile.parentEmail);

  app.openModal(`
    <div class="modal-header">
      <h2 class="modal-title">Fortschritt automatisch senden</h2>
      <button id="modal-close" class="icon-btn" type="button" aria-label="Schliessen">${ICONS.close}</button>
    </div>

    <p class="card-desc" style="margin-bottom:12px;">
      Enthält <strong>${unshown.practice.length}</strong> neue Aufgabenserie(n) und
      <strong>${unshown.exams.length}</strong> neue Prüfung(en) als HTML-Bericht mit Kuchendiagrammen.
    </p>

    ${!hasParentEmail ? `
      <div class="feedback-banner error" style="margin-bottom:12px;text-align:left;">
        Im Konto-Menü ist noch keine Eltern-E-Mail hinterlegt. Trage sie zuerst dort ein.
      </div>
    ` : `
      <div style="font-size:0.9rem;color:#5B605C;margin-bottom:12px;">
        Empfänger: <strong>${profile.parentName ? `${profile.parentName} (${profile.parentEmail})` : profile.parentEmail}</strong>
      </div>
    `}

    <div class="field">
      <label class="field-label" for="parent-msg">Nachricht in der E-Mail (optional)</label>
      <textarea id="parent-msg" class="textarea" placeholder="Hallo Mama oder Papa, hier ist mein aktueller Lernstand."></textarea>
    </div>

    <div id="send-error-box" class="feedback-banner error hidden" style="margin-top:10px;text-align:left;"></div>

    <div style="display:flex;flex-direction:column;gap:10px;margin-top:14px;">
      <button id="confirm-send-mail" class="btn btn-primary btn-full" type="button" ${!hasParentEmail ? 'disabled' : ''}>
        ${ICONS.mail}
        <span>Jetzt automatisch senden</span>
      </button>
      <button id="preview-download-html" class="btn btn-secondary btn-full" type="button">
        ${ICONS.download}
        <span>HTML-Vorschau herunterladen</span>
      </button>
    </div>

    <p style="font-size:0.82rem;color:#767B77;margin:12px 0 0;">
      Die Mail wird direkt im Hintergrund versendet. Nach dem Versand werden diese Einträge als "Gezeigt" markiert.
    </p>
  `, (modalEl) => {
    modalEl.querySelector('#modal-close').addEventListener('click', () => app.closeModal());

    modalEl.querySelector('#preview-download-html').addEventListener('click', () => {
      const customMessage = modalEl.querySelector('#parent-msg').value;
      const html = buildProgressHtmlReport({
        profile,
        customMessage,
        unshownPractice: unshown.practice,
        unshownExams: unshown.exams
      });
      downloadHtmlFile(html, `Lernfortschritt_Vorschau_${getTodayKey()}.html`);
      app.showToast('HTML-Vorschau heruntergeladen.');
    });

    const sendBtn = modalEl.querySelector('#confirm-send-mail');
    const errBox = modalEl.querySelector('#send-error-box');

    sendBtn.addEventListener('click', async () => {
      const customMessage = modalEl.querySelector('#parent-msg').value;
      sendBtn.disabled = true;
      sendBtn.textContent = 'Wird gesendet...';
      errBox.classList.add('hidden');

      const result = await sendProgressToParent({
        profile,
        customMessage,
        unshownPractice: unshown.practice,
        unshownExams: unshown.exams
      });

      if (result.ok) {
        markAllUnshownAsShown();
        app.closeModal();
        app.showToast(
          result.status === 'queued'
            ? 'Offline: Bericht gespeichert. Wird bei Internet automatisch gesendet.'
            : 'E-Mail wurde automatisch an die Eltern gesendet.'
        );
        onSent();
        return;
      }

      sendBtn.disabled = false;
      sendBtn.innerHTML = `${ICONS.mail}<span>Erneut versuchen</span>`;
      errBox.textContent = result.error || 'Senden fehlgeschlagen.';
      errBox.classList.remove('hidden');
    });
  });
}
