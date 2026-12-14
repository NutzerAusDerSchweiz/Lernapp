import {
  generateTaskSeries,
  evaluateAnswer,
  getOperationDisplayName,
  formatGermanNumber
} from '../mathGenerator.js';
import {
  savePracticeSeries,
  saveExamSeries,
  markTutorialDone
} from '../storage.js';
import {
  FRACTION_TUTORIAL_STEPS,
  POWERS_TUTORIAL_STEPS,
  ROOTS_TUTORIAL_STEPS
} from '../tutorials.js';
import {
  buildPracticeAttemptSegments,
  buildExamResultSegments,
  renderPieWithLegend
} from '../charts.js';
import { ICONS } from '../icons.js';

function formatMMSS(totalSeconds) {
  const s = Math.max(0, Math.floor(totalSeconds));
  const min = Math.floor(s / 60);
  const sec = s % 60;
  return `${min}:${String(sec).padStart(2, '0')}`;
}

export function renderTutorialView(container, app, tutorialId, onComplete) {
  let steps = POWERS_TUTORIAL_STEPS;
  let title = 'Potenzen: Erklärung';
  if (tutorialId === 'division_profi') {
    steps = FRACTION_TUTORIAL_STEPS;
    title = 'Bruch-Tutorial';
  } else if (tutorialId === 'wurzel') {
    steps = ROOTS_TUTORIAL_STEPS;
    title = 'Wurzeln: Erklärung';
  }

  let stepIdx = 0;

  const render = () => {
    const step = steps[stepIdx];
    app.setHeader({
      title,
      subtitle: `Schritt ${stepIdx + 1} von ${steps.length}`,
      showBack: true,
      onBack: () => app.navigateTab('home')
    });

    container.innerHTML = `
      <div class="tutorial-card">
        <div class="tutorial-step-indicator" aria-label="Fortschritt">
          ${steps.map((_, i) => `
            <span class="step-dot ${i < stepIdx ? 'done' : i === stepIdx ? 'current' : ''}"></span>
          `).join('')}
        </div>

        <div class="card" style="display:flex;flex-direction:column;gap:14px;">
          <h2 class="tutorial-title">${step.title}</h2>
          <div class="tutorial-visual">${step.visual}</div>
          <p class="tutorial-body">${step.body}</p>
          <div class="tutorial-example">${step.example}</div>
        </div>

        <div class="btn-row">
          <button id="tut-prev" class="btn btn-secondary" type="button" ${stepIdx === 0 ? 'disabled' : ''}>
            Zurück
          </button>
          <button id="tut-next" class="btn btn-primary" type="button">
            ${stepIdx === steps.length - 1 ? 'Zu den Aufgaben' : 'Weiter'}
          </button>
        </div>
      </div>
    `;

    container.querySelector('#tut-prev').addEventListener('click', () => {
      if (stepIdx > 0) {
        stepIdx--;
        render();
      }
    });

    container.querySelector('#tut-next').addEventListener('click', () => {
      if (stepIdx < steps.length - 1) {
        stepIdx++;
        render();
      } else {
        markTutorialDone(tutorialId);
        onComplete();
      }
    });
  };

  render();
}

export function renderSessionView(container, app, config) {
  const operationLabel = getOperationDisplayName(config.operation, config.subMenu);
  const tasks = generateTaskSeries({
    operation: config.operation,
    subMenu: config.subMenu,
    rangeMax: config.rangeMax || 100,
    count: 10
  });

  if (config.mode === 'exam') {
    runExamSession(container, app, config, operationLabel, tasks);
  } else {
    runPracticeSession(container, app, config, operationLabel, tasks);
  }
}

function renderTaskPromptHtml(task, savedInput = null) {
  if (task.type === 'fraction') {
    const zVal = savedInput ? String(savedInput.numerator ?? '') : '';
    const nVal = savedInput ? String(savedInput.denominator ?? '') : '';
    return `
      <div class="fraction-equation" aria-label="Bruch ${task.numerator} durch ${task.denominator} kuerzen">
        <div class="fraction-static">
          <span>${formatGermanNumber(task.numerator)}</span>
          <span class="frac-bar"></span>
          <span>${formatGermanNumber(task.denominator)}</span>
        </div>
        <span class="fraction-eq-sign">=</span>
        <div class="fraction-input-group">
          <input
            id="input_zaehler"
            class="fraction-field"
            type="number"
            inputmode="numeric"
            autocomplete="off"
            placeholder="Zähler"
            aria-label="Zähler"
            value="${zVal.replace(/"/g, '&quot;')}"
          />
          <span class="fraction-input-bar" aria-hidden="true"></span>
          <input
            id="input_nenner"
            class="fraction-field"
            type="number"
            inputmode="numeric"
            autocomplete="off"
            placeholder="Nenner"
            aria-label="Nenner"
            value="${nVal.replace(/"/g, '&quot;')}"
          />
        </div>
      </div>
    `;
  }

  const expr = task.displayHtml || task.display;
  const inputMode = task.plainText.includes(':') ? 'decimal' : 'numeric';
  const val = savedInput ? String(savedInput.value ?? '') : '';
  return `
    <div class="task-expression">${expr}</div>
    <input
      id="answer-input"
      class="answer-input"
      type="text"
      inputmode="${inputMode}"
      autocomplete="off"
      placeholder="Ergebnis"
      aria-label="Ergebnis"
      value="${val.replace(/"/g, '&quot;')}"
    />
  `;
}

function readTaskInput(container, task) {
  if (task.type === 'fraction') {
    return {
      numerator: container.querySelector('#input_zaehler')?.value ?? '',
      denominator: container.querySelector('#input_nenner')?.value ?? ''
    };
  }
  return {
    value: container.querySelector('#answer-input')?.value ?? ''
  };
}

function focusTaskInput(container, task) {
  const el = task.type === 'fraction'
    ? container.querySelector('#input_zaehler')
    : container.querySelector('#answer-input');
  if (el) {
    setTimeout(() => el.focus({ preventScroll: true }), 40);
  }
}

// =========================================================================
// ÜBUNGSSERIE (10 Aufgaben, Wiederholung falscher Aufgaben bis gelöst)
// =========================================================================
function runPracticeSession(container, app, config, operationLabel, tasks) {
  const states = tasks.map((task) => ({
    task,
    attempts: 0,
    solved: false
  }));

  const queue = states.map((_, i) => i);
  let feedback = null; // { type: 'success'|'error'|'hint', text }
  let awaitingNext = false;
  let lastWrongInput = null;

  const render = () => {
    const solvedCount = states.filter((s) => s.solved).length;
    if (queue.length === 0) {
      const saved = savePracticeSeries({
        operationLabel,
        rangeText: config.rangeText,
        tasksWithAttempts: states.map((s) => ({
          plainText: s.task.plainText,
          attempts: s.attempts
        }))
      });
      renderPracticeSummary(container, app, config, saved.entry, states);
      return;
    }

    const currentIdx = queue[0];
    const current = states[currentIdx];
    const isRetry = awaitingNext ? current.attempts > 1 : current.attempts > 0;
    const shownAttemptNum = awaitingNext ? current.attempts : current.attempts + 1;

    app.setHeader({
      title: operationLabel,
      subtitle: config.rangeText,
      showBack: true,
      onBack: () => app.navigateTab('home')
    });

    container.innerHTML = `
      <div class="session-wrap">
        <div class="progress-bar-wrap">
          <div class="progress-meta">
            <span>Gelöst: ${solvedCount} / ${states.length}</span>
            <span>Noch offen: ${queue.length}</span>
          </div>
          <div class="progress-track">
            <div class="progress-fill" style="width:${(solvedCount / states.length) * 100}%"></div>
          </div>
        </div>

        <form id="task-form" class="task-card" novalidate>
          <span class="task-badge ${isRetry ? 'retry' : ''}">
            ${isRetry ? `Wiederholung · Versuch ${shownAttemptNum}` : `Aufgabe ${current.task.id} von 10`}
          </span>

          ${renderTaskPromptHtml(current.task, awaitingNext ? lastWrongInput : null)}

          ${feedback ? `<div class="feedback-banner ${feedback.type}">${feedback.text}</div>` : ''}

          <button id="submit-btn" class="btn btn-primary btn-full" type="submit">
            ${awaitingNext ? 'Weiter' : 'Prüfen'}
          </button>
        </form>
      </div>
    `;

    const form = container.querySelector('#task-form');
    if (awaitingNext) {
      container.querySelectorAll('input').forEach((inp) => {
        inp.disabled = true;
      });
      container.querySelector('#submit-btn').focus({ preventScroll: true });
    } else {
      focusTaskInput(container, current.task);
      const zInput = container.querySelector('#input_zaehler');
      const nInput = container.querySelector('#input_nenner');
      if (zInput && nInput) {
        zInput.addEventListener('keydown', (e) => {
          if (e.key === 'Enter') {
            e.preventDefault();
            nInput.focus();
          }
        });
      }
    }

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (awaitingNext) {
        // Erst nach Klick auf "Weiter" wird die falsche Aufgabe ans Ende verschoben und die naechste angezeigt.
        const failedIdx = queue.shift();
        queue.push(failedIdx);
        feedback = null;
        awaitingNext = false;
        lastWrongInput = null;
        render();
        return;
      }

      const input = readTaskInput(container, current.task);
      const res = evaluateAnswer(current.task, input);

      if (res.status === 'empty' || res.status === 'invalid' || res.status === 'zero_den') {
        feedback = { type: 'hint', text: res.message };
        render();
        return;
      }

      current.attempts += 1;

      if (res.correct) {
        queue.shift();
        current.solved = true;
        feedback = null;
        awaitingNext = false;
        lastWrongInput = null;
        render();
      } else {
        // Aufgabe bleibt stehen bis zum Klick auf "Weiter".
        lastWrongInput = input;
        feedback = {
          type: res.status === 'not_simplified' ? 'hint' : 'error',
          text: res.message
        };
        awaitingNext = true;
        render();
      }
    });
  };

  render();
}

function renderPracticeSummary(container, app, config, entry, states) {
  app.setHeader({
    title: 'Serie abgeschlossen',
    subtitle: `${entry.Operation} · ${entry.Zahlenbereich}`,
    showBack: true,
    onBack: () => app.navigateTab('home')
  });

  const segments = buildPracticeAttemptSegments(entry);

  container.innerHTML = `
    <section class="section">
      <div class="card">
        <h2 class="card-title">Auswertung nach Versuchen</h2>
        <p class="card-desc" style="margin-bottom:14px;">
          Alle 10 Aufgaben gelöst und im Lernpfad gespeichert.
        </p>
        <div class="chart-box">
          ${renderPieWithLegend(segments, 138)}
        </div>
      </div>
    </section>

    <section class="section">
      <h2 class="section-label">Alle 10 Aufgaben</h2>
      <div class="result-list">
        ${states.map((s) => {
          const pillClass = s.attempts === 1 ? 'pill-ok' : s.attempts === 2 ? 'pill-warn' : 'pill-err';
          const solText = s.task.type === 'fraction'
            ? `${s.task.answerNumerator}/${s.task.answerDenominator}`
            : formatGermanNumber(s.task.answer);
          return `
            <div class="result-row">
              <span class="result-task">${s.task.display} = ${solText}</span>
              <span class="pill ${pillClass}">${s.attempts} ${s.attempts === 1 ? 'Versuch' : 'Versuche'}</span>
            </div>
          `;
        }).join('')}
      </div>
    </section>

    <section class="section btn-row">
      <button id="again-btn" class="btn btn-primary" type="button">Neue Serie</button>
      <button id="home-btn" class="btn btn-secondary" type="button">Home</button>
    </section>
  `;

  container.querySelector('#again-btn').addEventListener('click', () => {
    app.startSession(config);
  });
  container.querySelector('#home-btn').addEventListener('click', () => {
    app.navigateTab('home');
  });
}

// =========================================================================
// PRÜFUNG (Zeitlich begrenzt, keine Wiederholung, Auswertung & Note am Ende)
// =========================================================================
function runExamSession(container, app, config, operationLabel, tasks) {
  const totalTimeSec = config.examSeconds;
  let remainingSec = totalTimeSec;
  let currentIdx = 0;
  let finished = false;
  const answers = tasks.map(() => ({ raw: '', correct: false }));

  const timerId = setInterval(() => {
    if (finished) return;
    remainingSec -= 1;
    const pill = document.getElementById('exam-timer-pill');
    if (pill) {
      pill.querySelector('.timer-text').textContent = formatMMSS(remainingSec);
      if (remainingSec <= 15) pill.classList.add('warning');
    }
    if (remainingSec <= 0) {
      finishExam();
    }
  }, 1000);

  // Timer aufräumen, falls der Benutzer die Ansicht verlässt
  app.registerCleanup(() => {
    finished = true;
    clearInterval(timerId);
  });

  const finishExam = () => {
    if (finished) return;
    finished = true;
    clearInterval(timerId);

    const usedSec = Math.min(totalTimeSec, Math.max(1, totalTimeSec - remainingSec));
    const score = answers.filter((a) => a.correct).length;
    // Formel aus Task.md: erreichte Punkte / maximale Punkte * 5 + 1
    const rawGrade = (score / tasks.length) * 5 + 1;
    const gradeStr = (Math.round(rawGrade * 10) / 10).toFixed(1);

    const saved = saveExamSeries({
      operationLabel,
      rangeText: config.rangeText,
      givenTimeStr: formatMMSS(totalTimeSec),
      usedTimeStr: formatMMSS(usedSec),
      score,
      gradeStr,
      taskResults: tasks.map((task, i) => ({
        plainText: task.plainText,
        userAnswer: answers[i].raw,
        correct: answers[i].correct
      }))
    });

    renderExamSummary(container, app, config, saved.entry, tasks, answers);
  };

  const render = () => {
    const task = tasks[currentIdx];

    app.setHeader({
      title: `Prüfung · ${operationLabel}`,
      subtitle: config.rangeText,
      showBack: true,
      onBack: () => {
        finished = true;
        clearInterval(timerId);
        app.navigateTab('home');
      },
      rightHtml: `
        <div id="exam-timer-pill" class="timer-pill ${remainingSec <= 15 ? 'warning' : ''}">
          ${ICONS.clock}
          <span class="timer-text">${formatMMSS(remainingSec)}</span>
        </div>
      `
    });

    container.innerHTML = `
      <div class="session-wrap">
        <div class="progress-bar-wrap">
          <div class="progress-meta">
            <span>Aufgabe ${currentIdx + 1} von ${tasks.length}</span>
            <span>Ohne Wiederholung</span>
          </div>
          <div class="progress-track">
            <div class="progress-fill" style="width:${(currentIdx / tasks.length) * 100}%"></div>
          </div>
        </div>

        <form id="exam-form" class="task-card" novalidate>
          <span class="task-badge">Prüfungsaufgabe ${currentIdx + 1}</span>
          ${renderTaskPromptHtml(task)}
          <button class="btn btn-primary btn-full" type="submit">
            ${currentIdx === tasks.length - 1 ? 'Prüfung abgeben' : 'Nächste Aufgabe'}
          </button>
        </form>
      </div>
    `;

    focusTaskInput(container, task);

    const zInput = container.querySelector('#input_zaehler');
    const nInput = container.querySelector('#input_nenner');
    if (zInput && nInput) {
      zInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          nInput.focus();
        }
      });
    }

    container.querySelector('#exam-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const input = readTaskInput(container, task);
      const res = evaluateAnswer(task, input);
      answers[currentIdx] = {
        raw: res.formattedUserAnswer,
        correct: res.correct
      };

      if (currentIdx < tasks.length - 1) {
        currentIdx += 1;
        render();
      } else {
        finishExam();
      }
    });
  };

  render();
}

function renderExamSummary(container, app, config, entry, tasks, answers) {
  app.setHeader({
    title: 'Prüfungsauswertung',
    subtitle: `${entry.Operation} · ${entry.Zahlenbereich}`,
    showBack: true,
    onBack: () => app.navigateTab('home')
  });

  const segments = buildExamResultSegments(entry);

  container.innerHTML = `
    <section class="section">
      <div class="grade-box">
        <div>
          <div style="font-size:0.8rem;font-weight:650;color:#415849;text-transform:uppercase;letter-spacing:0.05em;">Erreichte Note</div>
          <div style="font-size:0.9rem;color:#252826;margin-top:4px;">
            ${entry.ErreichtePunkte} von 10 Punkten · Zeit: ${entry.VerwendeteZeit} / ${entry.GegebeneZeit}
          </div>
        </div>
        <div class="grade-value">${entry.Note}</div>
      </div>
    </section>

    <section class="section">
      <div class="card">
        <h2 class="card-title">Ergebnisverteilung</h2>
        <div class="chart-box">
          ${renderPieWithLegend(segments, 134)}
        </div>
      </div>
    </section>

    <section class="section">
      <h2 class="section-label">Einzelauswertung</h2>
      <div class="result-list">
        ${tasks.map((t, i) => {
          const ans = answers[i];
          const solText = t.type === 'fraction'
            ? `${t.answerNumerator}/${t.answerDenominator}`
            : formatGermanNumber(t.answer);
          return `
            <div class="result-row">
              <div>
                <div class="result-task">${t.display} = ${solText}</div>
                <div style="font-size:0.78rem;color:#5B605C;">Deine Antwort: ${ans.raw || '-'}</div>
              </div>
              <span class="pill ${ans.correct ? 'pill-ok' : 'pill-err'}">${ans.correct ? 'Richtig' : 'Falsch'}</span>
            </div>
          `;
        }).join('')}
      </div>
    </section>

    <section class="section btn-row">
      <button id="exam-again" class="btn btn-primary" type="button">Neue Prüfung</button>
      <button id="exam-home" class="btn btn-secondary" type="button">Home</button>
    </section>
  `;

  container.querySelector('#exam-again').addEventListener('click', () => {
    app.startSession(config);
  });
  container.querySelector('#exam-home').addEventListener('click', () => {
    app.navigateTab('home');
  });
}
