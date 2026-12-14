// Lokale Persistenz (localStorage) mit exaktem Schema aus Aufgabeneintrag.json und Prüfung.json

const KEYS = {
  PROFILE: 'kopfrechnen_profile_v1',
  DAILY_PRACTICE: 'kopfrechnen_daily_practice_v1',
  DAILY_EXAMS: 'kopfrechnen_daily_exams_v1',
  TUTORIALS: 'kopfrechnen_tutorials_v1',
  PENDING_EMAILS: 'kopfrechnen_pending_emails_v1'
};

export function getTodayKey(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function formatTimestamp(date = new Date()) {
  return date.toISOString();
}

export function formatDateGerman(dateKey) {
  const [y, m, d] = dateKey.split('-');
  return `${d}.${m}.${y}`;
}

function readJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

function writeJson(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

// --- Profil (Konto Menü) ---
export function getProfile() {
  const saved = readJson(KEYS.PROFILE, {});
  return {
    userName: saved.userName || '',
    userEmail: saved.userEmail || '',
    parentName: saved.parentName || '',
    parentEmail: saved.parentEmail || '',
    mailProvider: saved.mailProvider || 'resend',
    mailFrom: saved.mailFrom || '',
    mailApiKey: saved.mailApiKey || ''
  };
}

export function saveProfile(profile) {
  writeJson(KEYS.PROFILE, {
    userName: (profile.userName || '').trim(),
    userEmail: (profile.userEmail || '').trim(),
    parentName: (profile.parentName || '').trim(),
    parentEmail: (profile.parentEmail || '').trim(),
    mailProvider: profile.mailProvider === 'brevo' ? 'brevo' : 'resend',
    mailFrom: (profile.mailFrom || '').trim(),
    mailApiKey: (profile.mailApiKey || '').trim()
  });
}

// --- Tutorial-Status ---
export function getTutorialStatus() {
  const saved = readJson(KEYS.TUTORIALS, {});
  return {
    division_profi: Boolean(saved.division_profi),
    potenzen: Boolean(saved.potenzen),
    wurzel: Boolean(saved.wurzel)
  };
}

export function markTutorialDone(id) {
  const current = getTutorialStatus();
  current[id] = true;
  writeJson(KEYS.TUTORIALS, current);
}

// --- Tages-Einträge: Aufgabenserien (Schema wie Aufgabeneintrag.json) ---
// Gespeichert als Map { "YYYY-MM-DD": [ Aufgabeneintrag, ... ] }
export function getDailyPracticeMap() {
  return readJson(KEYS.DAILY_PRACTICE, {});
}

export function savePracticeSeries({ operationLabel, rangeText, tasksWithAttempts }) {
  const now = new Date();
  const dayKey = getTodayKey(now);
  const map = getDailyPracticeMap();
  if (!Array.isArray(map[dayKey])) {
    map[dayKey] = [];
  }

  const entry = {
    Operation: operationLabel,
    Zeit: formatTimestamp(now),
    Zahlenbereich: rangeText
  };

  tasksWithAttempts.forEach((item, idx) => {
    entry[`Aufgabe${idx + 1}`] = {
      Aufgabe: item.plainText,
      Versuche: item.attempts
    };
  });

  entry.Eltern_Gezeigt = 'False';

  map[dayKey].push(entry);
  writeJson(KEYS.DAILY_PRACTICE, map);
  return { dayKey, entry };
}

export function deletePracticeEntry(dayKey, idx) {
  const map = getDailyPracticeMap();
  if (!Array.isArray(map[dayKey]) || idx < 0 || idx >= map[dayKey].length) return;
  map[dayKey].splice(idx, 1);
  if (map[dayKey].length === 0) {
    delete map[dayKey];
  }
  writeJson(KEYS.DAILY_PRACTICE, map);
}

// --- Tages-Einträge: Prüfungen (Schema wie Prüfung.json) ---
// Gespeichert als Map { "YYYY-MM-DD": [ Prüfungseintrag, ... ] }
export function getDailyExamsMap() {
  return readJson(KEYS.DAILY_EXAMS, {});
}

export function saveExamSeries({
  operationLabel,
  rangeText,
  givenTimeStr,
  usedTimeStr,
  score,
  gradeStr,
  taskResults
}) {
  const now = new Date();
  const dayKey = getTodayKey(now);
  const map = getDailyExamsMap();
  if (!Array.isArray(map[dayKey])) {
    map[dayKey] = [];
  }

  const entry = {
    Operation: operationLabel,
    Zeit: formatTimestamp(now),
    Zahlenbereich: rangeText,
    GegebeneZeit: givenTimeStr,
    VerwendeteZeit: usedTimeStr,
    ErreichtePunkte: String(score),
    Note: String(gradeStr)
  };

  taskResults.forEach((item, idx) => {
    entry[`Aufgabe${idx + 1}`] = {
      Aufgabe: item.plainText,
      Ergebnis: item.userAnswer === '' ? '-' : String(item.userAnswer),
      Korrekt: item.correct ? 'Richtig' : 'Falsch'
    };
  });

  entry.Eltern_Gezeigt = 'False';

  map[dayKey].push(entry);
  writeJson(KEYS.DAILY_EXAMS, map);
  return { dayKey, entry };
}

export function deleteExamEntry(dayKey, idx) {
  const map = getDailyExamsMap();
  if (!Array.isArray(map[dayKey]) || idx < 0 || idx >= map[dayKey].length) return;
  map[dayKey].splice(idx, 1);
  if (map[dayKey].length === 0) {
    delete map[dayKey];
  }
  writeJson(KEYS.DAILY_EXAMS, map);
}

// --- Offline-Warteschlange fuer automatischen Mailversand ---
export function getPendingEmails() {
  return readJson(KEYS.PENDING_EMAILS, []);
}

export function queuePendingEmail(payload) {
  const list = getPendingEmails();
  list.push({ id: `${Date.now()}_${Math.random().toString(36).slice(2, 8)}`, payload });
  writeJson(KEYS.PENDING_EMAILS, list);
}

export function removePendingEmail(id) {
  const list = getPendingEmails().filter((item) => item.id !== id);
  writeJson(KEYS.PENDING_EMAILS, list);
}

// --- Ungezeigte Einträge für "Fortschritt zeigen" ---
export function getUnshownEntries() {
  const practiceMap = getDailyPracticeMap();
  const examMap = getDailyExamsMap();

  const practice = [];
  for (const [dayKey, list] of Object.entries(practiceMap)) {
    list.forEach((entry, idx) => {
      if (entry.Eltern_Gezeigt !== 'True') {
        practice.push({ dayKey, idx, entry });
      }
    });
  }

  const exams = [];
  for (const [dayKey, list] of Object.entries(examMap)) {
    list.forEach((entry, idx) => {
      if (entry.Eltern_Gezeigt !== 'True') {
        exams.push({ dayKey, idx, entry });
      }
    });
  }

  return { practice, exams };
}

export function markAllUnshownAsShown() {
  const practiceMap = getDailyPracticeMap();
  let changed = false;
  for (const list of Object.values(practiceMap)) {
    for (const entry of list) {
      if (entry.Eltern_Gezeigt !== 'True') {
        entry.Eltern_Gezeigt = 'True';
        changed = true;
      }
    }
  }
  if (changed) writeJson(KEYS.DAILY_PRACTICE, practiceMap);

  const examMap = getDailyExamsMap();
  let examChanged = false;
  for (const list of Object.values(examMap)) {
    for (const entry of list) {
      if (entry.Eltern_Gezeigt !== 'True') {
        entry.Eltern_Gezeigt = 'True';
        examChanged = true;
      }
    }
  }
  if (examChanged) writeJson(KEYS.DAILY_EXAMS, examMap);
}

/**
 * Aggregiert gelöste Aufgaben pro Tag (Übungen + Prüfungen) für das Tagesdiagramm.
 */
export function getDailyTaskCounts(maxDays = 10) {
  const practiceMap = getDailyPracticeMap();
  const examMap = getDailyExamsMap();
  const counts = {};

  for (const [day, list] of Object.entries(practiceMap)) {
    counts[day] = (counts[day] || 0) + list.length * 10;
  }
  for (const [day, list] of Object.entries(examMap)) {
    counts[day] = (counts[day] || 0) + list.length * 10;
  }

  const sortedDays = Object.keys(counts).sort();
  const slice = sortedDays.slice(-maxDays);
  return slice.map((day) => ({
    dayKey: day,
    shortLabel: `${day.slice(8, 10)}.${day.slice(5, 7)}.`,
    count: counts[day]
  }));
}

export function exportAllDataAsJson() {
  return JSON.stringify(
    {
      exportedAt: new Date().toISOString(),
      Aufgabeneintraege: getDailyPracticeMap(),
      Pruefungen: getDailyExamsMap()
    },
    null,
    2
  );
}
