// Aufgabengenerator für Gruppe 1 (Grundrechenarten) und Gruppe 2 (Potenzen & Wurzeln)

export const NUMBER_RANGES = [
  { id: 'bis_10', label: 'Bis 10', rangeText: '1-10', max: 10 },
  { id: 'bis_100', label: 'Bis 100', rangeText: '1-100', max: 100 },
  { id: 'bis_1000', label: 'Bis 1000', rangeText: '1-1000', max: 1000 },
  { id: 'bis_10000', label: 'Bis 10 000', rangeText: '1-10000', max: 10000 },
  { id: 'bis_100000', label: 'Bis 100 000', rangeText: '1-100000', max: 100000 },
  { id: 'bis_1000000', label: 'Bis 1 000 000', rangeText: '1-1000000', max: 1000000 }
];

const SUPERSCRIPTS = { 2: '²', 3: '³', 4: '⁴', 5: '⁵' };

export function gcd(a, b) {
  let x = Math.abs(Math.trunc(a));
  let y = Math.abs(Math.trunc(b));
  while (y !== 0) {
    const t = x % y;
    x = y;
    y = t;
  }
  return x || 1;
}

/**
 * Zählt die signifikanten Ziffern einer ganzen Zahl (ohne nachgestellte Nullen).
 * Beispiel: 34600 -> "346" -> 3; 214010 -> "21401" -> 5.
 */
export function countSignificantDigits(n) {
  const abs = Math.abs(Math.trunc(n));
  if (abs === 0) return 0;
  return String(abs).replace(/0+$/, '').length;
}

export function satisfiesSigFigRule(a, b) {
  if (a > 999 || b > 999) {
    return countSignificantDigits(a) + countSignificantDigits(b) <= 6;
  }
  return true;
}

function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

/**
 * Wählt eine Zahl in 1..max mit ausgewogener Verteilung über die möglichen Stellenzahlen,
 * sodass bei "Bis 1 000 000" nicht immer nur 6-stellige Zahlen vorkommen.
 */
function pickVariedNumber(max) {
  const maxDigits = String(max).length;
  if (maxDigits <= 2) return randInt(1, max);
  // Wähle eine Stellenzahl zwischen 1 und maxDigits (mit leichtem Fokus auf größere Stellen)
  const minD = Math.max(1, maxDigits - 3);
  const digits = randInt(minD, maxDigits);
  const lo = digits === 1 ? 1 : Math.pow(10, digits - 1);
  const hi = Math.min(max, Math.pow(10, digits) - 1);
  return randInt(lo, hi);
}

/**
 * Erzeugt eine Zahl <= max mit höchstens `maxSig` signifikanten Ziffern
 * (durch Anhängen von Nullen an einen signifikanten Kern).
 */
function pickNumberWithSigLimit(max, maxSig) {
  const maxDigits = String(max).length;
  const sigCount = randInt(1, Math.min(maxSig, maxDigits));
  const coreLo = sigCount === 1 ? 1 : Math.pow(10, sigCount - 1);
  const coreHi = Math.pow(10, sigCount) - 1;
  const maxZeros = Math.max(0, maxDigits - sigCount);

  for (let attempt = 0; attempt < 30; attempt++) {
    const zeros = randInt(0, maxZeros);
    const mult = Math.pow(10, zeros);
    const cappedHi = Math.min(coreHi, Math.floor(max / mult));
    if (cappedHi < coreLo) continue;
    const core = randInt(coreLo, cappedHi);
    const val = core * mult;
    if (val >= 1 && val <= max && countSignificantDigits(val) <= maxSig) {
      return val;
    }
  }
  return randInt(1, Math.min(max, 9));
}

export function formatGermanNumber(n) {
  if (Number.isInteger(n)) {
    return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '\u2009');
  }
  const rounded = Math.round(n * 10) / 10;
  const parts = String(rounded).split('.');
  parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, '\u2009');
  return parts.join(',');
}

function generateAddition(max) {
  const a = pickVariedNumber(max);
  const b = pickVariedNumber(max);
  return {
    type: 'number',
    display: `${formatGermanNumber(a)} + ${formatGermanNumber(b)}`,
    plainText: `${a} + ${b}`,
    answer: a + b
  };
}

function generateSubtraktion(max) {
  let a = pickVariedNumber(max);
  let b = pickVariedNumber(max);
  if (b > a) [a, b] = [b, a];
  return {
    type: 'number',
    display: `${formatGermanNumber(a)} − ${formatGermanNumber(b)}`,
    plainText: `${a} - ${b}`,
    answer: a - b
  };
}

function generateMultiplikation(max) {
  if (max <= 1000) {
    const a = pickVariedNumber(max);
    const b = pickVariedNumber(max);
    return {
      type: 'number',
      display: `${formatGermanNumber(a)} · ${formatGermanNumber(b)}`,
      plainText: `${a} * ${b}`,
      answer: a * b
    };
  }

  // Ab > 3 Stellen: maximal 6 signifikante Ziffern insgesamt
  for (let i = 0; i < 60; i++) {
    const sigBudgetA = randInt(1, 4);
    const sigBudgetB = Math.max(1, 6 - sigBudgetA);
    const a = pickNumberWithSigLimit(max, sigBudgetA);
    const b = pickNumberWithSigLimit(max, sigBudgetB);
    if (satisfiesSigFigRule(a, b)) {
      return {
        type: 'number',
        display: `${formatGermanNumber(a)} · ${formatGermanNumber(b)}`,
        plainText: `${a} * ${b}`,
        answer: a * b
      };
    }
  }

  // Sicherer Fallback
  const a = pickNumberWithSigLimit(max, 3);
  const b = pickNumberWithSigLimit(max, 3);
  return {
    type: 'number',
    display: `${formatGermanNumber(a)} · ${formatGermanNumber(b)}`,
    plainText: `${a} * ${b}`,
    answer: a * b
  };
}

function generateDivisionAnfaenger(max) {
  // x : y = q, y != 0, maximal 1 Nachkommastelle ((x * 10) % y === 0)
  // Ab > 3 Stellen: sig(x) + sig(y) <= 6
  const wantDecimal = Math.random() < 0.35;

  for (let attempt = 0; attempt < 120; attempt++) {
    let y;
    if (max <= 10) {
      y = randInt(1, max);
    } else if (max <= 1000) {
      y = randInt(2, Math.min(max, wantDecimal ? 20 : 100));
    } else {
      y = pickNumberWithSigLimit(Math.min(max, 10000), randInt(1, 3));
    }
    if (y === 0) continue;

    // Max möglicher 10-facher Quotient q10, sodass x = (q10 * y) / 10 <= max
    const maxQ10 = Math.floor((max * 10) / y);
    if (maxQ10 < 10) continue;

    let q10;
    if (wantDecimal && y % 2 === 0 || (wantDecimal && y % 5 === 0)) {
      // Wähle q10 nicht durch 10 teilbar, aber (q10 * y) % 10 === 0
      const step = 10 / gcd(10, y);
      const maxK = Math.floor(Math.min(maxQ10, 500) / step);
      if (maxK < 1) continue;
      const k = randInt(1, maxK);
      q10 = k * step;
      if (q10 % 10 === 0) continue;
    } else {
      // Ganzzahliger Quotient
      const maxQ = Math.floor(max / y);
      if (maxQ < 1) continue;
      const q = max > 1000 ? pickNumberWithSigLimit(maxQ, randInt(1, 3)) : randInt(1, maxQ);
      q10 = q * 10;
    }

    if ((q10 * y) % 10 !== 0) continue;
    const x = (q10 * y) / 10;
    if (x < 1 || x > max) continue;
    if (!satisfiesSigFigRule(x, y)) continue;

    const answer = q10 / 10;
    return {
      type: 'number',
      display: `${formatGermanNumber(x)} : ${formatGermanNumber(y)}`,
      plainText: `${x} : ${y}`,
      answer
    };
  }

  // Sicherer Fallback
  const y = randInt(2, Math.min(max, 10));
  const q = randInt(1, Math.max(1, Math.floor(max / y)));
  const x = q * y;
  return {
    type: 'number',
    display: `${formatGermanNumber(x)} : ${formatGermanNumber(y)}`,
    plainText: `${x} : ${y}`,
    answer: q
  };
}

function generateDivisionProfi(max) {
  // Bruch a / b zum Kürzen -> Zielbruch p / q (vollständig gekürzt, gcd(p, q) === 1, q >= 2)
  // a = p * k, b = q * k mit k >= 2, a <= max, b <= max, sig(a) + sig(b) <= 6 ab > 3 Stellen.
  for (let attempt = 0; attempt < 150; attempt++) {
    const maxQ = Math.min(Math.floor(max / 2), max <= 10 ? 5 : max <= 100 ? 15 : 25);
    if (maxQ < 2) break;

    const q = randInt(2, maxQ);
    // Meist echte Brüche (p < q), gelegentlich unechte Brüche (p > q)
    const allowImproper = max >= 20 && Math.random() < 0.2;
    const pMax = allowImproper ? Math.min(q * 2 - 1, Math.floor(max / 2)) : q - 1;
    const p = randInt(1, Math.max(1, pMax));
    if (p === q || gcd(p, q) !== 1) continue;

    const maxK = Math.floor(max / Math.max(p, q));
    if (maxK < 2) continue;

    let k;
    if (max > 1000) {
      k = pickNumberWithSigLimit(maxK, randInt(1, 2));
      if (k < 2) k = 2;
    } else {
      k = randInt(2, Math.min(maxK, 20));
    }

    const a = p * k;
    const b = q * k;
    if (a < 1 || b < 2 || a > max || b > max) continue;
    if (!satisfiesSigFigRule(a, b)) continue;

    return {
      type: 'fraction',
      numerator: a,
      denominator: b,
      answerNumerator: p,
      answerDenominator: q,
      display: `${a}/${b}`,
      plainText: `${a}/${b}`
    };
  }

  // Sicherer Fallback
  return {
    type: 'fraction',
    numerator: 4,
    denominator: 8,
    answerNumerator: 1,
    answerDenominator: 2,
    display: '4/8',
    plainText: '4/8'
  };
}

function buildPowerPool() {
  const pool = [];
  // Exponent 2: Basis 1..20 sowie runde Zehner 25, 30, 40, 50 (Basis > 10 nie über ²)
  const basesSq = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 25, 30, 40, 50];
  for (const b of basesSq) pool.push({ base: b, exp: 2, value: b * b });

  // Exponent 3: Basis 1..10 (alle <= 10)
  for (let b = 2; b <= 10; b++) pool.push({ base: b, exp: 3, value: Math.pow(b, 3) });

  // Exponent 4: Basis 2..5 und 10 (alle <= 10)
  for (const b of [2, 3, 4, 5, 10]) pool.push({ base: b, exp: 4, value: Math.pow(b, 4) });

  // Exponent 5: Basis 2..3 und 10 (alle <= 10, nie über ⁵)
  for (const b of [2, 3, 10]) pool.push({ base: b, exp: 5, value: Math.pow(b, 5) });

  return pool;
}

const POWER_POOL = buildPowerPool();

function generatePotenz(item) {
  return {
    type: 'number',
    displayHtml: `${item.base}<sup>${item.exp}</sup>`,
    display: `${item.base}${SUPERSCRIPTS[item.exp]}`,
    plainText: `${item.base}${SUPERSCRIPTS[item.exp]}`,
    answer: item.value
  };
}

function generateWurzel(item) {
  const rad = formatGermanNumber(item.value);
  const prefix = item.exp === 2 ? '' : SUPERSCRIPTS[item.exp];
  const prefixHtml = item.exp === 2 ? '' : `<sup>${item.exp}</sup>`;
  return {
    type: 'number',
    displayHtml: `${prefixHtml}√${rad}`,
    display: `${prefix}√${rad}`,
    plainText: `${prefix}√${item.value}`,
    answer: item.base
  };
}

/**
 * Generiert eine Serie von genau `count` (Standard: 10) zufälligen, möglichst eindeutigen Aufgaben.
 */
export function generateTaskSeries({ operation, subMenu = null, rangeMax = 100, count = 10 }) {
  const tasks = [];
  const seen = new Set();

  if (operation === 'potenzen' || operation === 'wurzel') {
    const shuffled = [...POWER_POOL].sort(() => Math.random() - 0.5);
    const picked = shuffled.slice(0, count);
    return picked.map((item, idx) => ({
      id: idx + 1,
      ...(operation === 'potenzen' ? generatePotenz(item) : generateWurzel(item))
    }));
  }

  let guard = 0;
  while (tasks.length < count && guard < 400) {
    guard++;
    let t;
    if (operation === 'addition') {
      t = generateAddition(rangeMax);
    } else if (operation === 'subtraktion') {
      t = generateSubtraktion(rangeMax);
    } else if (operation === 'multiplikation') {
      t = generateMultiplikation(rangeMax);
    } else if (operation === 'division' && subMenu === 'profi') {
      t = generateDivisionProfi(rangeMax);
    } else if (operation === 'division') {
      t = generateDivisionAnfaenger(rangeMax);
    } else {
      throw new Error(`Unbekannte Operation: ${operation}`);
    }

    // Duplikate vermeiden, solange genügend Variationen im Bereich existieren
    if (seen.has(t.plainText) && guard < 250) continue;
    seen.add(t.plainText);
    tasks.push({ id: tasks.length + 1, ...t });
  }

  return tasks;
}

/**
 * Prüft die Benutzereingabe gegen eine Aufgabe.
 * Gibt { correct, status, message, formattedUserAnswer } zurück.
 */
export function evaluateAnswer(task, input) {
  if (task.type === 'fraction') {
    const rawNum = String(input.numerator ?? '').trim();
    const rawDen = String(input.denominator ?? '').trim();
    if (rawNum === '' || rawDen === '') {
      return {
        correct: false,
        status: 'empty',
        message: 'Bitte gib sowohl Zähler als auch Nenner ein.',
        formattedUserAnswer: ''
      };
    }
    const num = Number(rawNum);
    const den = Number(rawDen);
    if (!Number.isInteger(num) || !Number.isInteger(den)) {
      return {
        correct: false,
        status: 'invalid',
        message: 'Bitte gib ganze Zahlen für Zähler und Nenner ein.',
        formattedUserAnswer: `${rawNum}/${rawDen}`
      };
    }
    if (den === 0) {
      return {
        correct: false,
        status: 'zero_den',
        message: 'Der Nenner darf niemals 0 sein.',
        formattedUserAnswer: `${num}/${den}`
      };
    }
    const formatted = `${num}/${den}`;
    if (num === task.answerNumerator && den === task.answerDenominator) {
      return {
        correct: true,
        status: 'correct',
        message: 'Richtig gekürzt.',
        formattedUserAnswer: formatted
      };
    }
    // Prüfen, ob wertgleich, aber noch nicht vollständig gekürzt
    if (num > 0 && den > 0 && num * task.answerDenominator === task.answerNumerator * den) {
      return {
        correct: false,
        status: 'not_simplified',
        message: 'Der Wert stimmt, aber der Bruch lässt sich noch weiter kürzen.',
        formattedUserAnswer: formatted
      };
    }
    return {
      correct: false,
      status: 'wrong',
      message: 'Das stimmt leider nicht. Diese Aufgabe kommt am Ende noch einmal.',
      formattedUserAnswer: formatted
    };
  }

  // Normale Zahl (ganz oder mit 1 Nachkommastelle, Komma oder Punkt erlaubt)
  const raw = String(input.value ?? '').trim().replace(/\s+/g, '');
  if (raw === '') {
    return {
      correct: false,
      status: 'empty',
      message: 'Bitte gib eine Zahl ein.',
      formattedUserAnswer: ''
    };
  }
  const normalized = raw.replace(',', '.');
  const parsed = Number(normalized);
  if (Number.isNaN(parsed)) {
    return {
      correct: false,
      status: 'invalid',
      message: 'Bitte gib eine gültige Zahl ein.',
      formattedUserAnswer: raw
    };
  }
  const correct = Math.abs(parsed - task.answer) < 1e-6;
  return {
    correct,
    status: correct ? 'correct' : 'wrong',
    message: correct
      ? 'Richtig.'
      : 'Das stimmt leider nicht. Diese Aufgabe kommt am Ende noch einmal.',
    formattedUserAnswer: raw
  };
}

export function getOperationDisplayName(operation, subMenu = null) {
  const map = {
    addition: 'Addition',
    subtraktion: 'Subtraktion',
    multiplikation: 'Multiplikation',
    division: subMenu === 'profi' ? 'Division (Profi – Brüche)' : 'Division (Anfänger)',
    potenzen: 'Potenzen',
    wurzel: 'Wurzeln'
  };
  return map[operation] || operation;
}
