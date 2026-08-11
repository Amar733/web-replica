// Custom Data Visualizer Engine

export function numberWithCommas(num) {
  if (num === null || num === undefined) return "0";
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

// 1. Render Cases Horizontal Bars (Section 2)
export function renderCasesChart(container, countries, mode = "total", searchQuery = "") {
  if (!container) return;

  const filtered = countries.filter(c => 
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    c.code.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const maxVal = Math.max(...countries.map(c => mode === "total" ? c.totalCases : c.activeCases), 1);

  container.innerHTML = filtered.map(country => {
    const val = mode === "total" ? country.totalCases : country.activeCases;
    const widthPct = Math.max((val / maxVal) * 100, 3);
    const deltaStr = country.casesDelta ? `+${numberWithCommas(country.casesDelta)}` : '';

    return `
      <div class="hbar-row" data-code="${country.code}">
        <div class="hbar-country-code">${country.code}</div>
        <div class="hbar-track">
          <div class="hbar-fill" style="width: ${widthPct.toFixed(1)}%;">
            ${numberWithCommas(val)}
          </div>
        </div>
        <div class="hbar-delta">${deltaStr}</div>
      </div>
    `;
  }).join('');
}

// 2. Render Recent Growth Columns (Section 3)
export function renderGrowthChart(container, growthData, mode = "number", searchQuery = "") {
  if (!container) return;

  const filtered = growthData.filter(c => 
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    c.code.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const maxVal = Math.max(...growthData.map(c => mode === "number" ? c.growth : c.percent), 1);

  container.innerHTML = filtered.map(c => {
    const val = mode === "number" ? c.growth : c.percent;
    const formattedVal = mode === "number" ? `+${numberWithCommas(val)}` : `+${val.toFixed(2)}%`;
    const heightPct = Math.max((val / maxVal) * 85, 8);

    return `
      <div class="vbar-column">
        <div class="vbar-value-badge">${formattedVal}</div>
        <div class="vbar-bar" style="height: ${heightPct.toFixed(1)}%;"></div>
        <div class="vbar-label">${c.code}</div>
      </div>
    `;
  }).join('');
}

// 3. Render Virus Spread Circles (Section 4)
export function renderSpreadCircles(container, countries) {
  if (!container) return;

  // Display top 6 representative countries
  const topSpread = countries.slice(0, 6);

  container.innerHTML = topSpread.map(c => {
    // Spread percentage relative to circle diameter max (1.0% = full size circle)
    const scaleFactor = Math.min(Math.max((c.spreadPercent / 0.8) * 100, 15), 90);

    return `
      <div class="spread-circle-card">
        <div class="circle-visual-wrapper">
          <div class="circle-inner-fill" style="width: ${scaleFactor.toFixed(1)}%; height: ${scaleFactor.toFixed(1)}%;"></div>
        </div>
        <div class="circle-card-meta">
          <div class="circle-card-country">${c.name}</div>
          <div class="circle-card-percent">${c.spreadPercent}%</div>
        </div>
      </div>
    `;
  }).join('');
}

// 4. Render Fatalities Horizontal Bars (Section 5)
export function renderFatalitiesChart(container, countries, mode = "number", searchQuery = "") {
  if (!container) return;

  const filtered = countries.filter(c => 
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    c.code.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const maxVal = Math.max(...countries.map(c => mode === "number" ? c.fatalities : c.fatalityRate), 1);

  container.innerHTML = filtered.map(c => {
    const val = mode === "number" ? c.fatalities : c.fatalityRate;
    const formattedVal = mode === "number" ? numberWithCommas(val) : `${val.toFixed(2)}%`;
    const widthPct = Math.max((val / maxVal) * 100, 4);
    const deltaStr = (mode === "number" && c.fatalitiesDelta) ? `+${numberWithCommas(c.fatalitiesDelta)}` : '';

    return `
      <div class="hbar-row">
        <div class="hbar-country-code">${c.code}</div>
        <div class="hbar-track">
          <div class="hbar-fill" style="width: ${widthPct.toFixed(1)}%;">
            ${formattedVal}
          </div>
        </div>
        <div class="hbar-delta">${deltaStr}</div>
      </div>
    `;
  }).join('');
}

// 5. Render Recoveries Comparison (Section 6)
export function renderRecoveriesComparison(container, globalStats) {
  if (!container) return;

  const { fatalities, recoveries } = globalStats;
  const ratio = fatalities / recoveries;
  const fatalityCircleSize = Math.max(Math.round(320 * Math.sqrt(ratio)), 40);

  container.innerHTML = `
    <div class="recovery-stat-side">
      <div class="recovery-circle-node fatalities-node" style="width: ${fatalityCircleSize}px; height: ${fatalityCircleSize}px;"></div>
      <div class="recovery-val-display" style="margin-top: 1.5rem;">
        <div class="recovery-val-num">${numberWithCommas(fatalities)}</div>
        <div class="recovery-val-label">Fatalities</div>
      </div>
    </div>

    <div class="recovery-stat-side">
      <div class="recovery-circle-node recoveries-node"></div>
      <div class="recovery-val-display" style="margin-top: 1.5rem;">
        <div class="recovery-val-num">${numberWithCommas(recoveries)}</div>
        <div class="recovery-val-label">Recoveries</div>
      </div>
    </div>
  `;
}

// 6. Render SVG Global Trajectory Trend (Section 7)
export function renderTrendChart(container, timelineData) {
  if (!container) return;

  const width = 1000;
  const height = 350;
  const paddingLeft = 60;
  const paddingBottom = 40;
  const paddingTop = 20;
  const paddingRight = 40;

  const chartW = width - paddingLeft - paddingRight;
  const chartH = height - paddingTop - paddingBottom;

  const minCases = 5000000;
  const maxCases = 6500000;

  const points = timelineData.map((item, index) => {
    const x = paddingLeft + (index / (timelineData.length - 1)) * chartW;
    const y = paddingTop + chartH - ((item.cases - minCases) / (maxCases - minCases)) * chartH;
    return { x, y, ...item };
  });

  const pathD = points.reduce((acc, pt, i) => i === 0 ? `M ${pt.x} ${pt.y}` : `${acc} L ${pt.x} ${pt.y}`, '');

  // Horizontal Grid lines
  const gridYValues = [5200000, 5400000, 5600000, 5800000, 6000000];
  const gridLinesSVG = gridYValues.map(val => {
    const y = paddingTop + chartH - ((val - minCases) / (maxCases - minCases)) * chartH;
    const labelText = `${(val / 1000000).toFixed(1)}m`;
    return `
      <line x1="${paddingLeft}" y1="${y}" x2="${width - paddingRight}" y2="${y}" class="trend-grid-line" />
      <text x="${paddingLeft - 10}" y="${y + 4}" text-anchor="end" class="trend-y-label">${labelText}</text>
    `;
  }).join('');

  // X Axis Date labels
  const xLabelsSVG = points.map(pt => `
    <text x="${pt.x}" y="${height - 10}" class="trend-x-label">${pt.date}</text>
  `).join('');

  // Points and glowing nodes SVG
  const pointsSVG = points.map(pt => `
    <circle cx="${pt.x}" cy="${pt.y}" class="trend-point-glow" />
    <circle cx="${pt.x}" cy="${pt.y}" class="trend-point" data-date="${pt.date}" data-cases="${numberWithCommas(pt.cases)}">
      <title>${pt.date}: ${numberWithCommas(pt.cases)} cases</title>
    </circle>
  `).join('');

  container.innerHTML = `
    <svg viewBox="0 0 ${width} ${height}" class="trend-svg">
      ${gridLinesSVG}
      <path d="${pathD}" class="trend-path" />
      ${pointsSVG}
      ${xLabelsSVG}
    </svg>
  `;

  // Trigger line animation after render
  setTimeout(() => {
    const pathEl = container.querySelector('.trend-path');
    if (pathEl) pathEl.style.strokeDashoffset = '0';
  }, 100);
}
