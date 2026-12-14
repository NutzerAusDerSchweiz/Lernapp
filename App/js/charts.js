// Saubere, matte Inline-SVG Diagramme (Kuchendiagramm & Tages-Balkendiagramm)
// Funktioniert sowohl in der App als auch eigenständig im exportierten HTML-Elternbericht.

/**
 * Erzeugt ein SVG-Kuchendiagramm aus Segmenten: [{ label, value, color }]
 */
export function renderPieChartSvg(segments, size = 140) {
  const total = segments.reduce((sum, s) => sum + s.value, 0);
  const cx = size / 2;
  const cy = size / 2;
  const r = size / 2 - 4;

  if (total <= 0) {
    return `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}"><circle cx="${cx}" cy="${cy}" r="${r}" fill="#ECE7DD"/></svg>`;
  }

  const nonZero = segments.filter((s) => s.value > 0);
  if (nonZero.length === 1) {
    return `
      <svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" role="img" aria-label="Kuchendiagramm">
        <circle cx="${cx}" cy="${cy}" r="${r}" fill="${nonZero[0].color}" />
        <circle cx="${cx}" cy="${cy}" r="${r * 0.44}" fill="#FCFBF8" />
        <text x="${cx}" y="${cy + 5}" text-anchor="middle" font-size="14" font-weight="700" fill="#252826">100%</text>
      </svg>
    `;
  }

  let currentAngle = -Math.PI / 2;
  const paths = nonZero.map((seg) => {
    const sliceAngle = (seg.value / total) * Math.PI * 2;
    const x1 = cx + r * Math.cos(currentAngle);
    const y1 = cy + r * Math.sin(currentAngle);
    const endAngle = currentAngle + sliceAngle;
    const x2 = cx + r * Math.cos(endAngle);
    const y2 = cy + r * Math.sin(endAngle);
    const largeArc = sliceAngle > Math.PI ? 1 : 0;
    currentAngle = endAngle;
    return `<path d="M ${cx} ${cy} L ${x1.toFixed(2)} ${y1.toFixed(2)} A ${r} ${r} 0 ${largeArc} 1 ${x2.toFixed(2)} ${y2.toFixed(2)} Z" fill="${seg.color}" stroke="#FCFBF8" stroke-width="1.5"/>`;
  });

  const firstPct = Math.round((segments[0].value / total) * 100);

  return `
    <svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" role="img" aria-label="Kuchendiagramm">
      ${paths.join('')}
      <circle cx="${cx}" cy="${cy}" r="${r * 0.44}" fill="#FCFBF8" />
      <text x="${cx}" y="${cy + 5}" text-anchor="middle" font-size="14" font-weight="700" fill="#252826">${firstPct}%</text>
    </svg>
  `;
}

/**
 * Segmente für eine Übungsserie: Verteilung nach Anzahl der Versuche (1, 2, 3+ Versuche)
 */
export function buildPracticeAttemptSegments(entry) {
  let one = 0;
  let two = 0;
  let threePlus = 0;
  for (let i = 1; i <= 10; i++) {
    const task = entry[`Aufgabe${i}`];
    if (!task) continue;
    if (task.Versuche === 1) one++;
    else if (task.Versuche === 2) two++;
    else threePlus++;
  }
  return [
    { label: '1. Versuch richtig', value: one, color: '#526E5C' },
    { label: '2. Versuch richtig', value: two, color: '#A67C46' },
    { label: '3+ Versuche', value: threePlus, color: '#AE5648' }
  ];
}

/**
 * Segmente für eine Prüfung: Richtig vs. Falsch
 */
export function buildExamResultSegments(entry) {
  let right = 0;
  let wrong = 0;
  for (let i = 1; i <= 10; i++) {
    const task = entry[`Aufgabe${i}`];
    if (!task) continue;
    if (task.Korrekt === 'Richtig') right++;
    else wrong++;
  }
  return [
    { label: 'Richtig', value: right, color: '#526E5C' },
    { label: 'Falsch', value: wrong, color: '#AE5648' }
  ];
}

export function renderPieWithLegend(segments, size = 132) {
  const total = segments.reduce((s, x) => s + x.value, 0) || 1;
  const legendHtml = segments
    .map((s) => {
      const pct = Math.round((s.value / total) * 100);
      return `
        <div class="legend-item">
          <span class="legend-swatch" style="background:${s.color};"></span>
          <span>${s.label}: <strong>${pct}%</strong> (${s.value})</span>
        </div>
      `;
    })
    .join('');

  return `
    <div class="pie-layout">
      ${renderPieChartSvg(segments, size)}
      <div class="pie-legend">${legendHtml}</div>
    </div>
  `;
}

/**
 * Tages-Balkendiagramm für den Lernpfad: Gelöste Aufgaben pro Tag
 */
export function renderDailyBarChartSvg(dailyCounts) {
  if (!dailyCounts.length) {
    return `<div class="empty-state"><p>Noch keine gelösten Aufgaben vorhanden.</p></div>`;
  }

  const width = 460;
  const height = 185;
  const padTop = 24;
  const padBottom = 34;
  const padLeft = 14;
  const padRight = 14;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;

  const maxVal = Math.max(...dailyCounts.map((d) => d.count), 10);
  const n = dailyCounts.length;
  const slotW = plotW / n;
  const barW = Math.min(36, slotW * 0.56);

  const bars = dailyCounts
    .map((d, i) => {
      const barH = Math.max(4, (d.count / maxVal) * plotH);
      const x = padLeft + i * slotW + (slotW - barW) / 2;
      const y = padTop + plotH - barH;
      const cx = x + barW / 2;
      return `
        <rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barW.toFixed(1)}" height="${barH.toFixed(1)}" rx="5" fill="#526E5C" />
        <text x="${cx.toFixed(1)}" y="${(y - 6).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="700" fill="#252826">${d.count}</text>
        <text x="${cx.toFixed(1)}" y="${(height - 10).toFixed(1)}" text-anchor="middle" font-size="11" fill="#5B605C">${d.shortLabel}</text>
      `;
    })
    .join('');

  return `
    <svg viewBox="0 0 ${width} ${height}" width="100%" style="display:block;max-height:195px;" role="img" aria-label="Gelöste Aufgaben pro Tag">
      <line x1="${padLeft}" y1="${padTop + plotH}" x2="${width - padRight}" y2="${padTop + plotH}" stroke="#DFD9CC" stroke-width="1.5" />
      ${bars}
    </svg>
  `;
}
