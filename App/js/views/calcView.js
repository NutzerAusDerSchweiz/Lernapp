// Ruhiger, gut bedienbarer Taschenrechner ohne eval()

export function renderCalcView(container, app) {
  app.setHeader({
    title: 'Taschenrechner',
    subtitle: 'Zum Nachprüfen',
    showBack: false
  });

  let current = '0';
  let previous = null;
  let operator = null;
  let resetNext = false;
  let exprDisplay = '';

  const formatOut = (num) => {
    if (!Number.isFinite(num)) return 'Fehler';
    const rounded = Math.round(num * 1e10) / 1e10;
    return String(rounded).replace('.', ',');
  };

  const toNumber = (str) => Number(String(str).replace(',', '.'));

  const compute = (a, b, op) => {
    switch (op) {
      case '+': return a + b;
      case '−': return a - b;
      case '×': return a * b;
      case '÷': return b === 0 ? NaN : a / b;
      default: return b;
    }
  };

  const updateDisplay = () => {
    const exprEl = container.querySelector('#calc-expr');
    const valEl = container.querySelector('#calc-value');
    if (exprEl) exprEl.textContent = exprDisplay;
    if (valEl) valEl.textContent = current;
  };

  const handleKey = (key) => {
    if (key === 'C') {
      current = '0';
      previous = null;
      operator = null;
      resetNext = false;
      exprDisplay = '';
      updateDisplay();
      return;
    }

    if (key === 'BACK') {
      if (resetNext || current === 'Fehler') {
        current = '0';
        resetNext = false;
      } else if (current.length <= 1 || (current.length === 2 && current.startsWith('-'))) {
        current = '0';
      } else {
        current = current.slice(0, -1);
      }
      updateDisplay();
      return;
    }

    if (key === 'SIGN') {
      if (current === '0' || current === 'Fehler') return;
      current = current.startsWith('-') ? current.slice(1) : `-${current}`;
      updateDisplay();
      return;
    }

    if (key === 'SQRT') {
      const val = toNumber(current);
      exprDisplay = `√(${current})`;
      current = val < 0 ? 'Fehler' : formatOut(Math.sqrt(val));
      resetNext = true;
      updateDisplay();
      return;
    }

    if (key === 'SQ') {
      const val = toNumber(current);
      exprDisplay = `(${current})²`;
      current = formatOut(val * val);
      resetNext = true;
      updateDisplay();
      return;
    }

    if (['+', '−', '×', '÷'].includes(key)) {
      if (current === 'Fehler') return;
      const val = toNumber(current);
      if (previous !== null && operator && !resetNext) {
        const res = compute(previous, val, operator);
        previous = res;
        current = formatOut(res);
      } else {
        previous = val;
      }
      operator = key;
      exprDisplay = `${formatOut(previous)} ${operator}`;
      resetNext = true;
      updateDisplay();
      return;
    }

    if (key === '=') {
      if (previous === null || !operator) return;
      const val = toNumber(current);
      exprDisplay = `${formatOut(previous)} ${operator} ${current} =`;
      const res = compute(previous, val, operator);
      current = formatOut(res);
      previous = null;
      operator = null;
      resetNext = true;
      updateDisplay();
      return;
    }

    if (key === ',') {
      if (resetNext || current === 'Fehler') {
        current = '0,';
        resetNext = false;
      } else if (!current.includes(',')) {
        current += ',';
      }
      updateDisplay();
      return;
    }

    // Ziffern 0-9
    if (/^\d$/.test(key)) {
      if (resetNext || current === '0' || current === 'Fehler') {
        current = key;
        resetNext = false;
      } else if (current.length < 14) {
        current += key;
      }
      updateDisplay();
    }
  };

  container.innerHTML = `
    <div class="calc-wrap">
      <div class="calc-display" aria-live="polite">
        <div id="calc-expr" class="calc-expr"></div>
        <div id="calc-value" class="calc-value">0</div>
      </div>

      <div class="calc-grid">
        <button class="calc-key action" data-k="C" type="button">C</button>
        <button class="calc-key op" data-k="SQRT" type="button">√</button>
        <button class="calc-key op" data-k="SQ" type="button">x²</button>
        <button class="calc-key op" data-k="÷" type="button">÷</button>

        <button class="calc-key" data-k="7" type="button">7</button>
        <button class="calc-key" data-k="8" type="button">8</button>
        <button class="calc-key" data-k="9" type="button">9</button>
        <button class="calc-key op" data-k="×" type="button">×</button>

        <button class="calc-key" data-k="4" type="button">4</button>
        <button class="calc-key" data-k="5" type="button">5</button>
        <button class="calc-key" data-k="6" type="button">6</button>
        <button class="calc-key op" data-k="−" type="button">−</button>

        <button class="calc-key" data-k="1" type="button">1</button>
        <button class="calc-key" data-k="2" type="button">2</button>
        <button class="calc-key" data-k="3" type="button">3</button>
        <button class="calc-key op" data-k="+" type="button">+</button>

        <button class="calc-key" data-k="SIGN" type="button">±</button>
        <button class="calc-key" data-k="0" type="button">0</button>
        <button class="calc-key" data-k="," type="button">,</button>
        <button class="calc-key equals" data-k="=" type="button">=</button>

        <button class="calc-key op span-2" data-k="BACK" type="button" style="grid-column:span 4;">Letzte Ziffer löschen</button>
      </div>
    </div>
  `;

  container.querySelectorAll('.calc-key').forEach((btn) => {
    btn.addEventListener('click', () => handleKey(btn.dataset.k));
  });
}
