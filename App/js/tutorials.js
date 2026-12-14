// Tutorials:
// 1. 5-stufiges Bruch-Tutorial für Division (Profi)
// 2. 10-teiliges Tutorial für Potenzen und Wurzeln

export const FRACTION_TUTORIAL_STEPS = [
  {
    title: 'Was ist ein Bruch?',
    body: 'Ein Bruch beschreibt einen Teil von einem Ganzen. Wenn du eine Tafel Schokolade in 4 gleich große Stücke teilst und 1 Stück nimmst, hast du ein Viertel (1/4).',
    example: '1 von 4 gleich großen Teilen schreibt man als 1 über dem Bruchstrich und 4 darunter.',
    visual: `
      <svg width="220" height="58" viewBox="0 0 220 58" aria-hidden="true">
        <rect x="6" y="10" width="50" height="38" rx="4" fill="#526E5C" stroke="#252826" stroke-width="1.5"/>
        <rect x="60" y="10" width="50" height="38" rx="4" fill="#FCFBF8" stroke="#252826" stroke-width="1.5"/>
        <rect x="114" y="10" width="50" height="38" rx="4" fill="#FCFBF8" stroke="#252826" stroke-width="1.5"/>
        <rect x="168" y="10" width="46" height="38" rx="4" fill="#FCFBF8" stroke="#252826" stroke-width="1.5"/>
      </svg>
      <div style="font-size:0.85rem;color:#5B605C;">1 von 4 Teilen ist markiert = <strong>1/4</strong></div>
    `
  },
  {
    title: 'Zähler, Bruchstrich und Nenner',
    body: 'Jeder Bruch besteht aus drei Teilen: Oben steht der Zähler (wie viele Teile du hast). In der Mitte liegt der Bruchstrich (er bedeutet „geteilt durch“). Unten steht der Nenner (in wie viele Teile das Ganze geteilt wurde).',
    example: 'Bei 3/4 ist 3 der Zähler und 4 der Nenner. Wichtig: Der Nenner darf niemals 0 sein.',
    visual: `
      <div style="display:flex;align-items:center;gap:22px;">
        <div class="fraction-static" style="font-size:1.7rem;">
          <span>3</span>
          <span class="frac-bar"></span>
          <span>4</span>
        </div>
        <div style="text-align:left;font-size:0.86rem;color:#5B605C;line-height:1.8;">
          <div><strong style="color:#526E5C;">Zähler</strong> (oben)</div>
          <div><strong style="color:#252826;">Bruchstrich</strong> (geteilt durch)</div>
          <div><strong style="color:#4F6678;">Nenner</strong> (unten)</div>
        </div>
      </div>
    `
  },
  {
    title: 'Gleichwertige Brüche',
    body: 'Zwei Brüche können verschieden aussehen und trotzdem genau die gleiche Menge beschreiben. Zwei Viertel (2/4) sind genauso viel wie ein Halbes (1/2).',
    example: 'Ob du eine Pizza in 2 Stücke teilst und 1 isst, oder in 4 Stücke teilst und 2 isst – du isst genau gleich viel.',
    visual: `
      <svg width="230" height="84" viewBox="0 0 230 84" aria-hidden="true">
        <rect x="10" y="6" width="100" height="28" rx="4" fill="#526E5C" stroke="#252826" stroke-width="1.5"/>
        <rect x="114" y="6" width="100" height="28" rx="4" fill="#FCFBF8" stroke="#252826" stroke-width="1.5"/>
        <rect x="10" y="46" width="48" height="28" rx="4" fill="#526E5C" stroke="#252826" stroke-width="1.5"/>
        <rect x="62" y="46" width="48" height="28" rx="4" fill="#526E5C" stroke="#252826" stroke-width="1.5"/>
        <rect x="114" y="46" width="48" height="28" rx="4" fill="#FCFBF8" stroke="#252826" stroke-width="1.5"/>
        <rect x="166" y="46" width="48" height="28" rx="4" fill="#FCFBF8" stroke="#252826" stroke-width="1.5"/>
      </svg>
      <div style="font-size:0.85rem;color:#5B605C;">Oben: <strong>1/2</strong> · Unten: <strong>2/4</strong> (genau gleich groß)</div>
    `
  },
  {
    title: 'Was bedeutet Kürzen?',
    body: 'Beim Kürzen machst du die Zahlen im Zähler und im Nenner kleiner, ohne den Wert des Bruches zu verändern. Dafür teilst du Zähler und Nenner durch dieselbe Zahl.',
    example: 'Bei 6/8 lassen sich 6 und 8 beide durch 2 teilen: 6 : 2 = 3 und 8 : 2 = 4. Der gekürzte Bruch ist 3/4.',
    visual: `
      <div style="display:flex;align-items:center;gap:14px;font-weight:700;">
        <div class="fraction-static" style="font-size:1.45rem;"><span>6</span><span class="frac-bar"></span><span>8</span></div>
        <span style="font-size:0.85rem;color:#526E5C;font-weight:600;">: 2 →</span>
        <div class="fraction-static" style="font-size:1.45rem;color:#526E5C;"><span>3</span><span class="frac-bar" style="background:#526E5C;"></span><span>4</span></div>
      </div>
    `
  },
  {
    title: 'Vollständig kürzen – so gehst du vor',
    body: 'Suche die größte Zahl, durch die sowohl der Zähler als auch der Nenner ohne Rest teilbar sind. Wenn du dir nicht sicher bist, kürze einfach Schritt für Schritt (z. B. erst durch 2 oder 5), bis nur noch 1 als gemeinsamer Teiler übrig bleibt.',
    example: '12/18 → erst durch 2: 6/9 → dann durch 3: 2/3. Weiter geht es nicht – fertig!',
    visual: `
      <div style="display:flex;align-items:center;gap:10px;font-weight:700;">
        <div class="fraction-static" style="font-size:1.3rem;"><span>12</span><span class="frac-bar"></span><span>18</span></div>
        <span style="font-size:0.82rem;color:#5B605C;">=</span>
        <div class="fraction-static" style="font-size:1.3rem;"><span>6</span><span class="frac-bar"></span><span>9</span></div>
        <span style="font-size:0.82rem;color:#5B605C;">=</span>
        <div class="fraction-static" style="font-size:1.3rem;color:#526E5C;"><span>2</span><span class="frac-bar" style="background:#526E5C;"></span><span>3</span></div>
      </div>
    `
  }
];

export const POWERS_ROOTS_TUTORIAL_STEPS = [
  {
    title: '1. Wozu gibt es Potenzen?',
    body: 'Wenn man eine Zahl viele Male mit sich selbst malnimmt, wird die Rechnung schnell lang. Potenzen sind eine kurze, übersichtliche Schreibweise dafür.',
    example: 'Statt 2 · 2 · 2 · 2 schreibt man einfach 2⁴ (gesprochen: „zwei hoch vier“).',
    visual: `<div style="font-size:1.5rem;font-weight:700;">2 · 2 · 2 · 2 = <span style="color:#526E5C;">2<sup>4</sup></span></div>`
  },
  {
    title: '2. Basis und Exponent',
    body: 'Eine Potenz besteht aus zwei Zahlen: Unten steht die Basis – das ist die Zahl, die malgenommen wird. Oben klein steht der Exponent (die Hochzahl) – er sagt, wie oft die Basis vorkommt.',
    example: 'Bei 5³ ist 5 die Basis und 3 der Exponent. Du rechnest also 5 · 5 · 5 = 125.',
    visual: `<div style="font-size:1.8rem;font-weight:700;"><span style="color:#252826;">5</span><sup style="color:#526E5C;">3</sup> = 5 · 5 · 5 = 125</div>`
  },
  {
    title: '3. Quadratzahlen (hoch 2)',
    body: '„Hoch 2“ nennt man auch „zum Quadrat“, weil man damit die Fläche eines Quadrats berechnet. Ein Quadrat mit 6 cm Seitenlänge hat 6² = 6 · 6 = 36 Quadratzentimeter.',
    example: 'Merke dir die kleinen Quadratzahlen: 2²=4, 3²=9, 4²=16, 5²=25, 10²=100.',
    visual: `
      <svg width="84" height="84" viewBox="0 0 84 84" aria-hidden="true">
        <rect x="6" y="6" width="72" height="72" rx="4" fill="#E6EEE8" stroke="#526E5C" stroke-width="2"/>
        <line x1="30" y1="6" x2="30" y2="78" stroke="#BDD0C3" stroke-width="1.5"/>
        <line x1="54" y1="6" x2="54" y2="78" stroke="#BDD0C3" stroke-width="1.5"/>
        <line x1="6" y1="30" x2="78" y2="30" stroke="#BDD0C3" stroke-width="1.5"/>
        <line x1="6" y1="54" x2="78" y2="54" stroke="#BDD0C3" stroke-width="1.5"/>
      </svg>
      <div style="font-size:0.84rem;color:#5B605C;">3 · 3 = <strong>3² = 9</strong> Felder</div>
    `
  },
  {
    title: '4. Kubikzahlen (hoch 3) und höher',
    body: '„Hoch 3“ begegnet dir bei Würfeln (Volumen): Länge · Breite · Höhe. Bei „hoch 4“ oder „hoch 5“ rechnest du einfach noch ein- oder zweimal mit der Basis weiter.',
    example: '3³ = 3 · 3 · 3 = 27. Und 2⁵ = 2 · 2 · 2 · 2 · 2 = 32.',
    visual: `<div style="font-size:1.25rem;font-weight:700;">2<sup>2</sup> = 4 · 2<sup>3</sup> = 8 · 2<sup>4</sup> = 16 · <span style="color:#526E5C;">2<sup>5</sup> = 32</span></div>`
  },
  {
    title: '5. Potenzen im Kopf berechnen',
    body: 'Rechne immer Schritt für Schritt von links nach rechts und merk dir das Zwischenergebnis. Bei großen Quadratzahlen wie 12² hilft Zerlegen: 12 · 10 + 12 · 2 = 120 + 24 = 144.',
    example: '4³: Zuerst 4 · 4 = 16, dann 16 · 4 = 64. Bei 10er-Potenzen hängst du einfach so viele Nullen an die 1, wie der Exponent angibt: 10⁴ = 10 000.',
    visual: `<div style="font-size:1.2rem;font-weight:650;">4<sup>3</sup> → (4 · 4) · 4 = 16 · 4 = <strong style="color:#526E5C;">64</strong></div>`
  },
  {
    title: '6. Wozu gibt es Wurzeln?',
    body: 'Die Wurzel ist das genaue Gegenteil der Potenz. Wenn du die Fläche eines Quadrats kennst (z. B. 49) und wissen möchtest, wie lang eine Seite ist, ziehst du die Wurzel.',
    example: 'Welche Zahl ergibt mit sich selbst malgenommen 49? Genau: 7. Also ist √49 = 7.',
    visual: `<div style="font-size:1.6rem;font-weight:700;">7<sup>2</sup> = 49 &nbsp;↔&nbsp; <span style="color:#4F6678;">√49 = 7</span></div>`
  },
  {
    title: '7. Die Quadratwurzel (√)',
    body: 'Steht keine kleine Zahl oben links am Wurzelzeichen, ist immer die Quadratwurzel gemeint. Du fragst dich: „Welche positive Zahl hoch 2 ergibt die Zahl unter der Wurzel?“',
    example: '√81 = 9 (denn 9 · 9 = 81). √100 = 10 (denn 10 · 10 = 100).',
    visual: `<div style="font-size:1.4rem;font-weight:700;">√36 = <span style="color:#4F6678;">6</span>, weil 6 · 6 = 36</div>`
  },
  {
    title: '8. Höhere Wurzeln (³√, ⁴√, ⁵√)',
    body: 'Steht eine kleine 3, 4 oder 5 am Wurzelzeichen, suchst du die Zahl, die 3-, 4- oder 5-mal mit sich selbst malgenommen die Zahl unter der Wurzel ergibt.',
    example: '³√27 = 3 (weil 3 · 3 · 3 = 27). ⁴√16 = 2 (weil 2 · 2 · 2 · 2 = 16).',
    visual: `<div style="font-size:1.4rem;font-weight:700;"><sup>3</sup>√64 = <span style="color:#4F6678;">4</span>, weil 4 · 4 · 4 = 64</div>`
  },
  {
    title: '9. Trick zum Wurzelziehen im Kopf',
    body: 'Schätze die Größe ab und prüfe die letzte Ziffer! Zum Beispiel liegt √169 zwischen √100 (= 10) und √400 (= 20). Da 169 auf 9 endet, probierst du 13: 13 · 13 = 169.',
    example: 'Bei ⁵√32 weißt du sofort: Die gesuchte Zahl muss ganz klein sein (2⁵ = 32, denn 3⁵ wäre schon 243).',
    visual: `<div style="font-size:1.1rem;font-weight:650;">10<sup>2</sup> = 100 &lt; 169 &lt; 400 = 20<sup>2</sup> → <strong style="color:#4F6678;">√169 = 13</strong></div>`
  },
  {
    title: '10. Zusammenfassung – bereit zum Üben',
    body: 'Potenzen multiplizieren eine Zahl mehrfach mit sich selbst. Wurzeln machen genau diesen Schritt rückgängig. In den folgenden Aufgaben sind alle Ergebnisse positive ganze Zahlen.',
    example: 'Potenz: Basis hoch Exponent → Ergebnis. Wurzel: Ergebnis → zurück zur Basis.',
    visual: `
      <div style="display:flex;gap:18px;justify-content:center;font-weight:700;font-size:1.15rem;">
        <span style="color:#526E5C;">3<sup>4</sup> = 81</span>
        <span style="color:#828783;">|</span>
        <span style="color:#4F6678;"><sup>4</sup>√81 = 3</span>
      </div>
    `
  }
];
