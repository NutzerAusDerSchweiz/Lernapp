import { NUMBER_RANGES, getOperationDisplayName } from '../mathGenerator.js';
import { getTutorialStatus } from '../storage.js';
import { ICONS } from '../icons.js';

const GROUP1_OPS = [
  { id: 'addition', label: 'Addition', symbol: '+', meta: 'Zusammenzählen' },
  { id: 'subtraktion', label: 'Subtraktion', symbol: '−', meta: 'Abziehen' },
  { id: 'multiplikation', label: 'Multiplikation', symbol: '·', meta: 'Malnehmen' },
  { id: 'division', label: 'Division', symbol: ':', meta: 'Anfänger & Brüche' }
];

const GROUP2_OPS = [
  { id: 'wurzel', label: 'Wurzel', symbol: '√', meta: 'Erklärung & Aufgaben' },
  { id: 'potenzen', label: 'Potenzen', symbol: 'xⁿ', meta: 'Erklärung & Aufgaben' }
];

export function renderHomeOverview(container, app) {
  app.setHeader({ title: 'Kopfrechnen', subtitle: 'Wähle eine Kategorie', showBack: false });

  container.innerHTML = `
    <section class="section">
      <h2 class="section-label">Grundrechenarten</h2>
      <div class="op-grid">
        ${GROUP1_OPS.map((op) => `
          <button class="op-card" data-op="${op.id}" type="button">
            <span class="op-symbol">${op.symbol}</span>
            <div>
              <div class="op-name">${op.label}</div>
              <div class="op-meta">${op.meta}</div>
            </div>
          </button>
        `).join('')}
      </div>
    </section>

    <section class="section">
      <h2 class="section-label">Potenzen und Wurzeln</h2>
      <div class="op-grid">
        ${GROUP2_OPS.map((op) => `
          <button class="op-card secondary" data-op="${op.id}" type="button">
            <span class="op-symbol">${op.symbol}</span>
            <div>
              <div class="op-name">${op.label}</div>
              <div class="op-meta">${op.meta}</div>
            </div>
          </button>
        `).join('')}
      </div>
    </section>
  `;

  container.querySelectorAll('.op-card').forEach((btn) => {
    btn.addEventListener('click', () => {
      const opId = btn.dataset.op;
      app.openCategorySetup(opId);
    });
  });
}

export function renderCategorySetup(container, app, config) {
  const { operation } = config;
  const isGroup2 = operation === 'potenzen' || operation === 'wurzel';
  const isDivision = operation === 'division';
  const tutStatus = getTutorialStatus();

  const state = {
    subMenu: config.subMenu || (isDivision ? 'anfaenger' : null),
    rangeId: config.rangeId || 'bis_100',
    mode: config.mode || 'practice', // 'practice' | 'exam'
    examMinutes: config.examMinutes ?? 2,
    examSeconds: config.examSeconds ?? 0
  };

  const render = () => {
    const opLabel = getOperationDisplayName(operation, state.subMenu);
    app.setHeader({
      title: isDivision ? 'Division' : opLabel,
      subtitle: isGroup2 ? 'Erklärung & 10 Aufgaben' : '10 zufällige Aufgaben',
      showBack: true,
      onBack: () => app.navigateTab('home')
    });

    const needsFractionTutorial = isDivision && state.subMenu === 'profi' && !tutStatus.division_profi;
    const needsGroup2Tutorial = isGroup2 && !tutStatus[operation];
    const group2TutLabel = operation === 'potenzen' ? 'Potenzen' : 'Wurzeln';

    container.innerHTML = `
      ${isDivision ? `
        <section class="section">
          <h2 class="section-label">Stufe wählen</h2>
          <div class="range-grid">
            <button class="choice-btn ${state.subMenu === 'anfaenger' ? 'selected' : ''}" data-submenu="anfaenger" type="button">
              <span class="choice-btn-title">Anfänger</span>
              <span class="choice-btn-sub">x : y = (max. 1 Nachkommastelle)</span>
            </button>
            <button class="choice-btn ${state.subMenu === 'profi' ? 'selected' : ''}" data-submenu="profi" type="button">
              <span class="choice-btn-title">Profi</span>
              <span class="choice-btn-sub">Brüche kürzen (mit Tutorial)</span>
            </button>
          </div>
        </section>
      ` : ''}

      ${!isGroup2 ? `
        <section class="section">
          <h2 class="section-label">Zahlenbereich</h2>
          <div class="range-grid">
            ${NUMBER_RANGES.map((r) => `
              <button class="choice-btn ${state.rangeId === r.id ? 'selected' : ''}" data-range="${r.id}" type="button">
                <span class="choice-btn-title">${r.label}</span>
                <span class="choice-btn-sub">${r.rangeText}</span>
              </button>
            `).join('')}
          </div>
        </section>
      ` : `
        <section class="section">
          <div class="card">
            <h3 class="card-title">Schritt 1: ${group2TutLabel}-Erklärung (5 Schritte)</h3>
            <p class="card-desc">
              Lerne in 5 kurzen Schritten mit Grafiken, wie ${group2TutLabel} funktionieren und wie du sie im Kopf berechnest.
            </p>
            <div style="margin-top:12px;">
              <button id="open-group2-tut" class="btn btn-secondary btn-full" type="button">
                ${ICONS.book}
                <span>${tutStatus[operation] ? 'Erklärung noch einmal ansehen' : 'Erklärung starten'}</span>
              </button>
            </div>
          </div>
        </section>
      `}

      ${isDivision && state.subMenu === 'profi' ? `
        <section class="section">
          <div class="card">
            <h3 class="card-title">Bruch-Tutorial (5 Schritte)</h3>
            <p class="card-desc">
              Verstehe zuerst in 5 Schritten, wie Brüche funktionieren und wie man sie vollständig kürzt.
            </p>
            <div style="margin-top:12px;">
              <button id="open-frac-tut" class="btn btn-secondary btn-full" type="button">
                ${ICONS.book}
                <span>${tutStatus.division_profi ? 'Tutorial noch einmal ansehen' : 'Tutorial starten'}</span>
              </button>
            </div>
          </div>
        </section>
      ` : ''}

      <section class="section">
        <h2 class="section-label">Modus</h2>
        <div class="segmented" role="tablist">
          <button class="segmented-btn ${state.mode === 'practice' ? 'active' : ''}" data-mode="practice" type="button">
            Übungsserie
          </button>
          <button class="segmented-btn ${state.mode === 'exam' ? 'active' : ''}" data-mode="exam" type="button">
            Prüfung
          </button>
        </div>

        <div class="card" style="margin-top:10px;">
          ${state.mode === 'practice' ? `
            <p class="card-desc">
              10 zufällige Aufgaben. Falsche Aufgaben werden gemerkt und am Ende wiederholt, bis alle richtig gelöst sind.
            </p>
          ` : `
            <p class="card-desc" style="margin-bottom:12px;">
              10 Aufgaben auf Zeit ohne Wiederholung. Auswertung und Note (1 bis 6) am Ende.
            </p>
            <div class="field">
              <label class="field-label">Zeitlimit einstellen (Minuten : Sekunden)</label>
              <div class="time-inputs">
                <input id="exam-min" class="input" type="number" inputmode="numeric" min="0" max="60" value="${state.examMinutes}" aria-label="Minuten" />
                <span class="time-sep">:</span>
                <input id="exam-sec" class="input" type="number" inputmode="numeric" min="0" max="59" value="${String(state.examSeconds).padStart(2, '0')}" aria-label="Sekunden" />
              </div>
            </div>
          `}
        </div>
      </section>

      <section class="section">
        <button id="start-session-btn" class="btn btn-primary btn-full" type="button">
          ${needsFractionTutorial
            ? 'Zuerst Bruch-Tutorial starten'
            : needsGroup2Tutorial
              ? 'Zuerst Erklärung starten'
              : state.mode === 'exam'
                ? 'Prüfung starten'
                : 'Aufgabenserie starten'}
        </button>
      </section>
    `;

    // Bindings
    container.querySelectorAll('[data-submenu]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.subMenu = btn.dataset.submenu;
        render();
      });
    });

    container.querySelectorAll('[data-range]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.rangeId = btn.dataset.range;
        render();
      });
    });

    container.querySelectorAll('[data-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.mode = btn.dataset.mode;
        render();
      });
    });

    const minEl = container.querySelector('#exam-min');
    const secEl = container.querySelector('#exam-sec');
    if (minEl) {
      minEl.addEventListener('input', () => {
        state.examMinutes = Math.max(0, Math.min(60, parseInt(minEl.value, 10) || 0));
      });
    }
    if (secEl) {
      secEl.addEventListener('input', () => {
        state.examSeconds = Math.max(0, Math.min(59, parseInt(secEl.value, 10) || 0));
      });
    }

    const launchSeries = () => {
      const rangeObj = NUMBER_RANGES.find((r) => r.id === state.rangeId) || NUMBER_RANGES[1];
      const totalSeconds = state.examMinutes * 60 + state.examSeconds;
      if (state.mode === 'exam' && totalSeconds < 10) {
        app.showToast('Bitte stelle mindestens 10 Sekunden Prüfungszeit ein.');
        return;
      }
      app.startSession({
        operation,
        subMenu: state.subMenu,
        rangeMax: isGroup2 ? null : rangeObj.max,
        rangeText: isGroup2 ? 'Einfach' : rangeObj.rangeText,
        mode: state.mode,
        examSeconds: totalSeconds
      });
    };

    const fracTutBtn = container.querySelector('#open-frac-tut');
    if (fracTutBtn) {
      fracTutBtn.addEventListener('click', () => {
        app.openTutorial('division_profi', () => launchSeries());
      });
    }

    const g2TutBtn = container.querySelector('#open-group2-tut');
    if (g2TutBtn) {
      g2TutBtn.addEventListener('click', () => {
        app.openTutorial(operation, () => launchSeries());
      });
    }

    container.querySelector('#start-session-btn').addEventListener('click', () => {
      if (needsFractionTutorial) {
        app.openTutorial('division_profi', () => launchSeries());
        return;
      }
      if (needsGroup2Tutorial) {
        app.openTutorial(operation, () => launchSeries());
        return;
      }
      launchSeries();
    });
  };

  render();
}
