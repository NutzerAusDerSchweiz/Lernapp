// Getrennte Tutorials mit jeweils 5 Schritten und eigener SVG-Grafik pro Slide.

export const FRACTION_TUTORIAL_STEPS = [
  {
    title: '1. Was ist ein Bruch?',
    body: 'Ein Bruch beschreibt einen Anteil eines Ganzen. Wird ein Ganzes in 4 gleich grosse Teile zerlegt und 1 Teil davon betrachtet, ergibt das den Bruch 1/4.',
    example: '1 von 4 gleich grossen Teilen schreibt man als 1 über dem Bruchstrich und 4 darunter.',
    visual: `
      <svg width="230" height="62" viewBox="0 0 230 62" aria-hidden="true">
        <rect x="7" y="12" width="50" height="38" rx="5" fill="#526E5C" stroke="#252826" stroke-width="1.6"/>
        <rect x="62" y="12" width="50" height="38" rx="5" fill="#FCFBF8" stroke="#252826" stroke-width="1.6"/>
        <rect x="117" y="12" width="50" height="38" rx="5" fill="#FCFBF8" stroke="#252826" stroke-width="1.6"/>
        <rect x="172" y="12" width="50" height="38" rx="5" fill="#FCFBF8" stroke="#252826" stroke-width="1.6"/>
      </svg>
      <div style="font-size:0.9rem;color:#5B605C;">1 von 4 Teilen ist markiert: <strong>1/4</strong></div>
    `
  },
  {
    title: '2. Zähler, Bruchstrich und Nenner',
    body: 'Ein Bruch besteht aus drei Elementen. Oben steht der Zähler (Anzahl der gewählten Teile), in der Mitte der Bruchstrich (entspricht einer Division) und unten der Nenner (Gesamtanzahl gleich grosser Teile).',
    example: 'Bei 3/4 ist 3 der Zähler und 4 der Nenner. Der Nenner darf niemals 0 sein.',
    visual: `
      <svg width="240" height="96" viewBox="0 0 240 96" aria-hidden="true">
        <text x="48" y="34" text-anchor="middle" font-size="26" font-weight="700" fill="#526E5C">3</text>
        <line x1="24" y1="46" x2="72" y2="46" stroke="#252826" stroke-width="3" stroke-linecap="round"/>
        <text x="48" y="76" text-anchor="middle" font-size="26" font-weight="700" fill="#4F6678">4</text>
        <line x1="82" y1="26" x2="108" y2="26" stroke="#526E5C" stroke-width="1.5"/>
        <text x="114" y="30" font-size="13" font-weight="600" fill="#526E5C">Zähler</text>
        <line x1="82" y1="46" x2="108" y2="46" stroke="#252826" stroke-width="1.5"/>
        <text x="114" y="50" font-size="13" font-weight="600" fill="#252826">Bruchstrich (:)</text>
        <line x1="82" y1="68" x2="108" y2="68" stroke="#4F6678" stroke-width="1.5"/>
        <text x="114" y="72" font-size="13" font-weight="600" fill="#4F6678">Nenner</text>
      </svg>
    `
  },
  {
    title: '3. Gleichwertige Brüche',
    body: 'Zwei Brüche können unterschiedliche Zahlen enthalten und dennoch denselben Wert besitzen. Der Bruch 2/4 beschreibt dieselbe Menge wie 1/2.',
    example: 'Zwei Viertel bedecken exakt dieselbe Fläche wie ein Halbes.',
    visual: `
      <svg width="230" height="84" viewBox="0 0 230 84" aria-hidden="true">
        <rect x="10" y="6" width="102" height="28" rx="4" fill="#526E5C" stroke="#252826" stroke-width="1.5"/>
        <rect x="116" y="6" width="102" height="28" rx="4" fill="#FCFBF8" stroke="#252826" stroke-width="1.5"/>
        <rect x="10" y="46" width="49" height="28" rx="4" fill="#526E5C" stroke="#252826" stroke-width="1.5"/>
        <rect x="63" y="46" width="49" height="28" rx="4" fill="#526E5C" stroke="#252826" stroke-width="1.5"/>
        <rect x="116" y="46" width="49" height="28" rx="4" fill="#FCFBF8" stroke="#252826" stroke-width="1.5"/>
        <rect x="169" y="46" width="49" height="28" rx="4" fill="#FCFBF8" stroke="#252826" stroke-width="1.5"/>
      </svg>
      <div style="font-size:0.9rem;color:#5B605C;">Oben: <strong>1/2</strong>, unten: <strong>2/4</strong> (gleicher Wert)</div>
    `
  },
  {
    title: '4. Was bedeutet Kürzen?',
    body: 'Beim Kürzen werden Zähler und Nenner durch denselben gemeinsamen Teiler dividiert. Der Wert des Bruches bleibt dabei unverändert.',
    example: 'Bei 6/8 lassen sich 6 und 8 durch 2 dividieren: 6 : 2 = 3 und 8 : 2 = 4. Der gekürzte Bruch lautet 3/4.',
    visual: `
      <svg width="240" height="86" viewBox="0 0 240 86" aria-hidden="true">
        <text x="52" y="34" text-anchor="middle" font-size="24" font-weight="700" fill="#252826">6</text>
        <line x1="32" y1="44" x2="72" y2="44" stroke="#252826" stroke-width="2.5"/>
        <text x="52" y="70" text-anchor="middle" font-size="24" font-weight="700" fill="#252826">8</text>
        <path d="M88 44 H146" stroke="#526E5C" stroke-width="2" marker-end="url(#arr)"/>
        <text x="117" y="34" text-anchor="middle" font-size="13" font-weight="700" fill="#526E5C">: 2</text>
        <text x="117" y="62" text-anchor="middle" font-size="13" font-weight="700" fill="#526E5C">: 2</text>
        <text x="184" y="34" text-anchor="middle" font-size="24" font-weight="700" fill="#526E5C">3</text>
        <line x1="164" y1="44" x2="204" y2="44" stroke="#526E5C" stroke-width="2.5"/>
        <text x="184" y="70" text-anchor="middle" font-size="24" font-weight="700" fill="#526E5C">4</text>
      </svg>
    `
  },
  {
    title: '5. Vollständig kürzen',
    body: 'Dividiere Zähler und Nenner durch ihren grössten gemeinsamen Teiler. Alternativ kannst du schrittweise kürzen (z. B. zuerst durch 2, dann durch 3), bis kein gemeinsamer Teiler grösser als 1 existiert.',
    example: '12/18 durch 2 ergibt 6/9. Danach durch 3 ergibt 2/3. Dieser Bruch ist vollständig gekürzt.',
    visual: `
      <svg width="260" height="82" viewBox="0 0 260 82" aria-hidden="true">
        <text x="36" y="32" text-anchor="middle" font-size="20" font-weight="700" fill="#252826">12</text>
        <line x1="18" y1="41" x2="54" y2="41" stroke="#252826" stroke-width="2.2"/>
        <text x="36" y="65" text-anchor="middle" font-size="20" font-weight="700" fill="#252826">18</text>
        <text x="78" y="47" text-anchor="middle" font-size="13" font-weight="700" fill="#5B605C">: 2</text>
        <text x="122" y="32" text-anchor="middle" font-size="20" font-weight="700" fill="#252826">6</text>
        <line x1="106" y1="41" x2="138" y2="41" stroke="#252826" stroke-width="2.2"/>
        <text x="122" y="65" text-anchor="middle" font-size="20" font-weight="700" fill="#252826">9</text>
        <text x="164" y="47" text-anchor="middle" font-size="13" font-weight="700" fill="#5B605C">: 3</text>
        <text x="208" y="32" text-anchor="middle" font-size="20" font-weight="700" fill="#526E5C">2</text>
        <line x1="192" y1="41" x2="224" y2="41" stroke="#526E5C" stroke-width="2.2"/>
        <text x="208" y="65" text-anchor="middle" font-size="20" font-weight="700" fill="#526E5C">3</text>
      </svg>
    `
  }
];

export const POWERS_TUTORIAL_STEPS = [
  {
    title: '1. Wozu dienen Potenzen?',
    body: 'Eine Potenz ist die verkürzte Schreibweise für eine wiederholte Multiplikation derselben Zahl. Statt einen Faktor mehrfach hintereinander zu schreiben, fasst man das Produkt als Potenz zusammen.',
    example: '2 · 2 · 2 · 2 wird kurz als 2⁴ geschrieben (gesprochen: "zwei hoch vier").',
    visual: `
      <svg width="260" height="84" viewBox="0 0 260 84" aria-hidden="true">
        <rect x="8" y="20" width="132" height="44" rx="8" fill="#FCFBF8" stroke="#DFD9CC" stroke-width="1.6"/>
        <text x="74" y="48" text-anchor="middle" font-size="18" font-weight="700" fill="#252826">2 · 2 · 2 · 2</text>
        <text x="158" y="48" text-anchor="middle" font-size="18" font-weight="700" fill="#5B605C">=</text>
        <rect x="176" y="16" width="76" height="52" rx="8" fill="#E6EEE8" stroke="#526E5C" stroke-width="1.8"/>
        <text x="206" y="51" text-anchor="middle" font-size="26" font-weight="700" fill="#526E5C">2</text>
        <text x="225" y="34" text-anchor="middle" font-size="15" font-weight="700" fill="#415849">4</text>
      </svg>
    `
  },
  {
    title: '2. Basis, Exponent und Potenzwert',
    body: 'Jede Potenz besteht aus einer Basis (Grundzahl) und einem Exponenten (Hochzahl). Der Exponent gibt an, wie oft die Basis als Faktor miteinander multipliziert wird. Das Ergebnis heisst Potenzwert.',
    example: 'Bei 5³ ist 5 die Basis und 3 der Exponent. Du multiplizierst 5 · 5 · 5 und erhältst den Potenzwert 125.',
    visual: `
      <svg width="260" height="102" viewBox="0 0 260 102" aria-hidden="true">
        <text x="64" y="66" text-anchor="middle" font-size="38" font-weight="700" fill="#252826">5</text>
        <text x="86" y="40" text-anchor="middle" font-size="20" font-weight="700" fill="#526E5C">3</text>
        <text x="132" y="62" text-anchor="middle" font-size="24" font-weight="700" fill="#5B605C">=</text>
        <text x="196" y="64" text-anchor="middle" font-size="28" font-weight="700" fill="#4F6678">125</text>
        <line x1="64" y1="74" x2="64" y2="86" stroke="#252826" stroke-width="1.5"/>
        <text x="64" y="98" text-anchor="middle" font-size="12" font-weight="600" fill="#252826">Basis</text>
        <line x1="86" y1="20" x2="112" y2="14" stroke="#526E5C" stroke-width="1.5"/>
        <text x="148" y="18" text-anchor="middle" font-size="12" font-weight="600" fill="#526E5C">Exponent</text>
        <line x1="196" y1="74" x2="196" y2="86" stroke="#4F6678" stroke-width="1.5"/>
        <text x="196" y="98" text-anchor="middle" font-size="12" font-weight="600" fill="#4F6678">Potenzwert</text>
      </svg>
    `
  },
  {
    title: '3. Quadratzahlen (Exponent 2)',
    body: 'Wird eine Zahl mit sich selbst multipliziert, entsteht eine Quadratzahl (Exponent 2). Geometrisch entspricht dies dem Flächeninhalt eines Quadrats mit dieser Seitenlänge.',
    example: 'Ein Quadrat mit Seitenlänge 4 hat den Flächeninhalt 4² = 4 · 4 = 16.',
    visual: `
      <svg width="160" height="104" viewBox="0 0 160 104" aria-hidden="true">
        <rect x="44" y="10" width="72" height="72" rx="4" fill="#E6EEE8" stroke="#526E5C" stroke-width="2"/>
        <line x1="62" y1="10" x2="62" y2="82" stroke="#BDD0C3" stroke-width="1.4"/>
        <line x1="80" y1="10" x2="80" y2="82" stroke="#BDD0C3" stroke-width="1.4"/>
        <line x1="98" y1="10" x2="98" y2="82" stroke="#BDD0C3" stroke-width="1.4"/>
        <line x1="44" y1="28" x2="116" y2="28" stroke="#BDD0C3" stroke-width="1.4"/>
        <line x1="44" y1="46" x2="116" y2="46" stroke="#BDD0C3" stroke-width="1.4"/>
        <line x1="44" y1="64" x2="116" y2="64" stroke="#BDD0C3" stroke-width="1.4"/>
        <text x="32" y="50" text-anchor="middle" font-size="13" font-weight="700" fill="#252826">4</text>
        <text x="80" y="98" text-anchor="middle" font-size="13" font-weight="700" fill="#526E5C">4 · 4 = 4² = 16</text>
      </svg>
    `
  },
  {
    title: '4. Kubikzahlen (Exponent 3) und höhere Exponenten',
    body: 'Bei einem Exponenten von 3 multiplizierst du die Basis dreimal miteinander. Das entspricht dem Volumen eines Würfels. Bei den Exponenten 4 und 5 wird entsprechend ein viertes oder fünftes Mal multipliziert.',
    example: '3³ = 3 · 3 · 3 = 27. Und 2⁵ = 2 · 2 · 2 · 2 · 2 = 32.',
    visual: `
      <svg width="240" height="94" viewBox="0 0 240 94" aria-hidden="true">
        <polygon points="36,30 78,30 78,72 36,72" fill="#E6EEE8" stroke="#526E5C" stroke-width="1.8"/>
        <polygon points="36,30 54,14 96,14 78,30" fill="#FCFBF8" stroke="#526E5C" stroke-width="1.8"/>
        <polygon points="78,30 96,14 96,56 78,72" fill="#D4E2D8" stroke="#526E5C" stroke-width="1.8"/>
        <text x="172" y="38" text-anchor="middle" font-size="16" font-weight="700" fill="#252826">3³ = 3 · 3 · 3</text>
        <text x="172" y="62" text-anchor="middle" font-size="18" font-weight="700" fill="#526E5C">= 27</text>
      </svg>
    `
  },
  {
    title: '5. Potenzen im Kopf berechnen',
    body: 'Multipliziere schrittweise von links nach rechts und merke dir das Zwischenprodukt. Bei Zehnerpotenzen gibt der Exponent die Anzahl der Nullen hinter der 1 an.',
    example: '4³: Zuerst 4 · 4 = 16, danach 16 · 4 = 64. Bei 10⁴ folgen vier Nullen: 10 000.',
    visual: `
      <svg width="264" height="84" viewBox="0 0 264 84" aria-hidden="true">
        <rect x="6" y="20" width="76" height="40" rx="8" fill="#FCFBF8" stroke="#DFD9CC" stroke-width="1.6"/>
        <text x="44" y="45" text-anchor="middle" font-size="15" font-weight="700" fill="#252826">4 · 4 = 16</text>
        <text x="95" y="46" text-anchor="middle" font-size="16" font-weight="700" fill="#5B605C">→</text>
        <rect x="108" y="20" width="84" height="40" rx="8" fill="#FCFBF8" stroke="#DFD9CC" stroke-width="1.6"/>
        <text x="150" y="45" text-anchor="middle" font-size="15" font-weight="700" fill="#252826">16 · 4</text>
        <text x="204" y="46" text-anchor="middle" font-size="16" font-weight="700" fill="#5B605C">=</text>
        <rect x="216" y="20" width="42" height="40" rx="8" fill="#E6EEE8" stroke="#526E5C" stroke-width="1.8"/>
        <text x="237" y="46" text-anchor="middle" font-size="17" font-weight="700" fill="#526E5C">64</text>
      </svg>
    `
  }
];

export const ROOTS_TUTORIAL_STEPS = [
  {
    title: '1. Wozu dienen Wurzeln?',
    body: 'Das Wurzelziehen ist die Umkehrung des Potenzierens. Wenn das Ergebnis einer Potenz bekannt ist und die ursprüngliche Basis gesucht wird, verwendet man die Wurzel.',
    example: 'Ein Quadrat hat den Flächeninhalt 49. Die Wurzel √49 liefert die Seitenlänge 7, denn 7 · 7 = 49.',
    visual: `
      <svg width="256" height="86" viewBox="0 0 256 86" aria-hidden="true">
        <rect x="10" y="18" width="84" height="48" rx="8" fill="#E6EEE8" stroke="#526E5C" stroke-width="1.8"/>
        <text x="52" y="48" text-anchor="middle" font-size="20" font-weight="700" fill="#526E5C">7² = 49</text>
        <text x="128" y="48" text-anchor="middle" font-size="18" font-weight="700" fill="#5B605C">↔</text>
        <rect x="160" y="18" width="86" height="48" rx="8" fill="#E6ECEF" stroke="#4F6678" stroke-width="1.8"/>
        <text x="203" y="48" text-anchor="middle" font-size="20" font-weight="700" fill="#4F6678">√49 = 7</text>
      </svg>
    `
  },
  {
    title: '2. Radikand und Wurzelexponent',
    body: 'Die Zahl unter dem Wurzelzeichen heisst Radikand. Die kleine Zahl oben links am Wurzelzeichen ist der Wurzelexponent. Sie gibt an, wie oft das gesuchte Ergebnis mit sich selbst multipliziert den Radikanden ergibt.',
    example: 'Bei ³√64 ist 64 der Radikand und 3 der Wurzelexponent. Das Ergebnis ist 4, weil 4 · 4 · 4 = 64.',
    visual: `
      <svg width="260" height="100" viewBox="0 0 260 100" aria-hidden="true">
        <text x="54" y="42" text-anchor="middle" font-size="16" font-weight="700" fill="#526E5C">3</text>
        <path d="M58 58 L68 72 L82 32 L134 32" fill="none" stroke="#252826" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
        <text x="108" y="66" text-anchor="middle" font-size="26" font-weight="700" fill="#4F6678">64</text>
        <text x="158" y="64" text-anchor="middle" font-size="24" font-weight="700" fill="#5B605C">=</text>
        <text x="192" y="66" text-anchor="middle" font-size="26" font-weight="700" fill="#252826">4</text>
        <line x1="54" y1="24" x2="88" y2="14" stroke="#526E5C" stroke-width="1.4"/>
        <text x="148" y="18" text-anchor="middle" font-size="12" font-weight="600" fill="#526E5C">Wurzelexponent</text>
        <line x1="108" y1="74" x2="108" y2="85" stroke="#4F6678" stroke-width="1.4"/>
        <text x="108" y="96" text-anchor="middle" font-size="12" font-weight="600" fill="#4F6678">Radikand</text>
      </svg>
    `
  },
  {
    title: '3. Die Quadratwurzel',
    body: 'Steht kein Wurzelexponent am Wurzelzeichen, ist immer der Wurzelexponent 2 gemeint (Quadratwurzel). Gesucht ist die positive Zahl, die mit sich selbst multipliziert den Radikanden ergibt.',
    example: '√36 = 6, denn 6 · 6 = 36. Ebenso gilt √100 = 10.',
    visual: `
      <svg width="220" height="90" viewBox="0 0 220 90" aria-hidden="true">
        <rect x="18" y="14" width="60" height="60" rx="5" fill="#E6ECEF" stroke="#4F6678" stroke-width="2"/>
        <text x="48" y="50" text-anchor="middle" font-size="18" font-weight="700" fill="#4F6678">36</text>
        <text x="100" y="49" text-anchor="middle" font-size="16" font-weight="700" fill="#5B605C">→</text>
        <text x="160" y="42" text-anchor="middle" font-size="18" font-weight="700" fill="#252826">√36 = 6</text>
        <text x="160" y="64" text-anchor="middle" font-size="13" fill="#5B605C">Seite: 6</text>
      </svg>
    `
  },
  {
    title: '4. Höhere Wurzeln (3., 4. und 5. Wurzel)',
    body: 'Bei der dritten, vierten oder fünften Wurzel suchst du die positive ganze Zahl, deren dritte, vierte oder fünfte Potenz dem Radikanden entspricht.',
    example: '³√27 = 3 (weil 3³ = 27), ⁴√16 = 2 (weil 2⁴ = 16) und ⁵√32 = 2 (weil 2⁵ = 32).',
    visual: `
      <svg width="260" height="82" viewBox="0 0 260 82" aria-hidden="true">
        <rect x="6" y="18" width="78" height="44" rx="8" fill="#FCFBF8" stroke="#DFD9CC" stroke-width="1.6"/>
        <text x="45" y="46" text-anchor="middle" font-size="15" font-weight="700" fill="#4F6678">³√27 = 3</text>
        <rect x="91" y="18" width="78" height="44" rx="8" fill="#FCFBF8" stroke="#DFD9CC" stroke-width="1.6"/>
        <text x="130" y="46" text-anchor="middle" font-size="15" font-weight="700" fill="#4F6678">⁴√16 = 2</text>
        <rect x="176" y="18" width="78" height="44" rx="8" fill="#FCFBF8" stroke="#DFD9CC" stroke-width="1.6"/>
        <text x="215" y="46" text-anchor="middle" font-size="15" font-weight="700" fill="#4F6678">⁵√32 = 2</text>
      </svg>
    `
  },
  {
    title: '5. Wurzeln im Kopf bestimmen',
    body: 'Grenze den gesuchten Wert zwischen zwei bekannten Potenzen ein und prüfe die Endziffer. So findest du die passende ganze Zahl schnell durch gezieltes Prüfen.',
    example: '√169 liegt zwischen √100 (= 10) und √400 (= 20). Da 3 · 3 = 9 endet, prüfst du 13 · 13 = 169.',
    visual: `
      <svg width="266" height="84" viewBox="0 0 266 84" aria-hidden="true">
        <line x1="24" y1="48" x2="242" y2="48" stroke="#C9C1B2" stroke-width="2.5" stroke-linecap="round"/>
        <circle cx="42" cy="48" r="5" fill="#5B605C"/>
        <text x="42" y="34" text-anchor="middle" font-size="12" font-weight="600" fill="#5B605C">10² = 100</text>
        <circle cx="122" cy="48" r="6" fill="#4F6678"/>
        <text x="122" y="28" text-anchor="middle" font-size="13" font-weight="700" fill="#4F6678">13² = 169</text>
        <text x="122" y="70" text-anchor="middle" font-size="13" font-weight="700" fill="#4F6678">√169 = 13</text>
        <circle cx="222" cy="48" r="5" fill="#5B605C"/>
        <text x="222" y="34" text-anchor="middle" font-size="12" font-weight="600" fill="#5B605C">20² = 400</text>
      </svg>
    `
  }
];
