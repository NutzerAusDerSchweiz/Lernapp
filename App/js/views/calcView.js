// Erweiterter Taschenrechner mit x^y, x^2, Wurzel, Pi, Klammern, Prozent und 1/x (ohne eval).

function tokenizeExpression(expr) {
  const tokens = [];
  let i = 0;
  const s = expr.replace(/\s+/g, '');

  while (i < s.length) {
    const ch = s[i];
    if (/\d/.test(ch) || ch === ',' || ch === '.') {
      let numStr = '';
      while (i < s.length && (/\d/.test(s[i]) || s[i] === ',' || s[i] === '.')) {
        numStr += s[i] === ',' ? '.' : s[i];
        i++;
      }
      const val = Number(numStr);
      if (Number.isNaN(val)) return null;
      tokens.push({ type: 'num', value: val });
      continue;
    }
    if (ch === 'π') {
      tokens.push({ type: 'num', value: Math.PI });
      i++;
      continue;
    }
    if (['+', '−', '-', '×', '*', '÷', '/', '^', '(', ')', '√', '%'].includes(ch)) {
      const norm = ch === '−' ? '-' : ch === '×' ? '*' : ch === '÷' ? '/' : ch;
      tokens.push({ type: 'op', value: norm });
      i++;
      continue;
    }
    return null;
  }

  // Implizite Multiplikation einfuegen (z. B. 2π, 2(3+1), )(, π2)
  const out = [];
  for (let idx = 0; idx < tokens.length; idx++) {
    const curr = tokens[idx];
    const prev = out[out.length - 1];
    if (prev) {
      const prevEndsValue = prev.type === 'num' || (prev.type === 'op' && (prev.value === ')' || prev.value === '%'));
      const currStartsValue = curr.type === 'num' || (curr.type === 'op' && (curr.value === '(' || curr.value === '√'));
      if (prevEndsValue && currStartsValue) {
        out.push({ type: 'op', value: '*' });
      }
    }
    out.push(curr);
  }
  return out;
}

function evaluateExpression(expr) {
  const tokens = tokenizeExpression(expr);
  if (!tokens || tokens.length === 0) return NaN;
  let pos = 0;

  const peek = () => tokens[pos];
  const consume = () => tokens[pos++];

  function parseAddSub() {
    let left = parseMulDiv();
    while (peek() && peek().type === 'op' && (peek().value === '+' || peek().value === '-')) {
      const op = consume().value;
      const right = parseMulDiv();
      left = op === '+' ? left + right : left - right;
    }
    return left;
  }

  function parseMulDiv() {
    let left = parsePower();
    while (peek() && peek().type === 'op' && (peek().value === '*' || peek().value === '/')) {
      const op = consume().value;
      const right = parsePower();
      if (op === '/' && right === 0) return NaN;
      left = op === '*' ? left * right : left / right;
    }
    return left;
  }

  function parsePower() {
    let base = parseUnary();
    if (peek() && peek().type === 'op' && peek().value === '^') {
      consume();
      const exp = parsePower();
      return Math.pow(base, exp);
    }
    return base;
  }

  function parseUnary() {
    if (peek() && peek().type === 'op' && peek().value === '-') {
      consume();
      return -parseUnary();
    }
    if (peek() && peek().type === 'op' && peek().value === '+') {
      consume();
      return parseUnary();
    }
    if (peek() && peek().type === 'op' && peek().value === '√') {
      consume();
      const val = parseUnary();
      return val < 0 ? NaN : Math.sqrt(val);
    }
    return parsePostfix();
  }

  function parsePostfix() {
    let val = parsePrimary();
    while (peek() && peek().type === 'op' && peek().value === '%') {
      consume();
      val = val / 100;
    }
    return val;
  }

  function parsePrimary() {
    const tok = peek();
    if (!tok) return NaN;
    if (tok.type === 'num') {
      consume();
      return tok.value;
    }
    if (tok.type === 'op' && tok.value === '(') {
      consume();
      const val = parseAddSub();
      if (peek() && peek().type === 'op' && peek().value === ')') {
        consume();
      }
      return val;
    }
    return NaN;
  }

  const result = parseAddSub();
  if (pos < tokens.length) return NaN;
  return result;
}

function formatNumber(num) {
  if (!Number.isFinite(num)) return 'Fehler';
  const rounded = Math.round(num * 1e10) / 1e10;
  return String(rounded).replace('.', ',');
}

export function renderCalcView(container, app) {
  app.setHeader({
    title: 'Taschenrechner',
    subtitle: 'Zum Nachprüfen',
    showBack: false
  });

  let expression = '';
  let lastResult = '';
  let justEvaluated = false;

  const updateDisplay = () => {
    const exprEl = container.querySelector('#calc-expr');
    const valEl = container.querySelector('#calc-value');
    if (exprEl) exprEl.textContent = lastResult;
    if (valEl) valEl.textContent = expression || '0';
  };

  const append = (token) => {
    const isBinaryOp = ['+', '−', '×', '÷', '^'].includes(token);
    if (expression === 'Fehler') {
      expression = '';
      lastResult = '';
    }
    if (justEvaluated) {
      if (isBinaryOp || token === '%' || token === '^2') {
        justEvaluated = false;
      } else {
        expression = '';
        lastResult = '';
        justEvaluated = false;
      }
    }

    if (token === '^2') {
      if (!expression) expression = '0';
      expression += '^2';
      updateDisplay();
      return;
    }

    if (token === 'INV') {
      const val = evaluateExpression(expression || '0');
      lastResult = `1 ÷ (${expression || '0'}) =`;
      expression = val === 0 || Number.isNaN(val) ? 'Fehler' : formatNumber(1 / val);
      justEvaluated = true;
      updateDisplay();
      return;
    }

    if (token === 'SIGN') {
      if (!expression || expression === '0') return;
      if (expression.startsWith('−')) expression = expression.slice(1);
      else expression = `−${expression}`;
      updateDisplay();
      return;
    }

    if (token === ',') {
      const lastChunk = expression.split(/[+−×÷^()√%]/).pop() || '';
      if (lastChunk.includes(',')) return;
      expression += lastChunk === '' ? '0,' : ',';
      updateDisplay();
      return;
    }

    expression += token;
    updateDisplay();
  };

  const handleKey = (key) => {
    if (key === 'C') {
      expression = '';
      lastResult = '';
      justEvaluated = false;
      updateDisplay();
      return;
    }

    if (key === 'BACK') {
      if (justEvaluated || expression === 'Fehler') {
        expression = '';
        justEvaluated = false;
      } else {
        expression = expression.slice(0, -1);
      }
      updateDisplay();
      return;
    }

    if (key === '=') {
      if (!expression) return;
      const val = evaluateExpression(expression);
      lastResult = `${expression} =`;
      expression = formatNumber(val);
      justEvaluated = true;
      updateDisplay();
      return;
    }

    append(key);
  };

  container.innerHTML = `
    <div class="calc-wrap">
      <div class="calc-display" aria-live="polite">
        <div id="calc-expr" class="calc-expr"></div>
        <div id="calc-value" class="calc-value">0</div>
      </div>

      <div class="calc-grid">
        <button class="calc-key action" data-k="C" type="button">C</button>
        <button class="calc-key op" data-k="(" type="button">(</button>
        <button class="calc-key op" data-k=")" type="button">)</button>
        <button class="calc-key action" data-k="BACK" type="button" aria-label="Löschen">⌫</button>

        <button class="calc-key op" data-k="^2" type="button">x²</button>
        <button class="calc-key op" data-k="^" type="button">xʸ</button>
        <button class="calc-key op" data-k="√" type="button">√</button>
        <button class="calc-key op" data-k="π" type="button">π</button>

        <button class="calc-key" data-k="7" type="button">7</button>
        <button class="calc-key" data-k="8" type="button">8</button>
        <button class="calc-key" data-k="9" type="button">9</button>
        <button class="calc-key op" data-k="÷" type="button">÷</button>

        <button class="calc-key" data-k="4" type="button">4</button>
        <button class="calc-key" data-k="5" type="button">5</button>
        <button class="calc-key" data-k="6" type="button">6</button>
        <button class="calc-key op" data-k="×" type="button">×</button>

        <button class="calc-key" data-k="1" type="button">1</button>
        <button class="calc-key" data-k="2" type="button">2</button>
        <button class="calc-key" data-k="3" type="button">3</button>
        <button class="calc-key op" data-k="−" type="button">−</button>

        <button class="calc-key" data-k="SIGN" type="button">±</button>
        <button class="calc-key" data-k="0" type="button">0</button>
        <button class="calc-key" data-k="," type="button">,</button>
        <button class="calc-key op" data-k="+" type="button">+</button>

        <button class="calc-key op" data-k="%" type="button">%</button>
        <button class="calc-key op" data-k="INV" type="button">1/x</button>
        <button class="calc-key equals span-2" data-k="=" type="button">=</button>
      </div>
    </div>
  `;

  container.querySelectorAll('.calc-key').forEach((btn) => {
    btn.addEventListener('click', () => handleKey(btn.dataset.k));
  });
}
