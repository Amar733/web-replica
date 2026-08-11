// Main Application Logic & State Controller
import { SNAPSHOT_DATA, fetchLiveData } from './data.js';
import { 
  numberWithCommas, 
  renderCasesChart, 
  renderGrowthChart, 
  renderSpreadCircles, 
  renderFatalitiesChart, 
  renderRecoveriesComparison, 
  renderTrendChart 
} from './charts.js';
import { setupNavigation } from './nav.js';
import { sounds } from './audio.js';

let currentDataset = SNAPSHOT_DATA;
let currentCasesMode = "total"; // "total" | "active"
let currentGrowthMode = "number"; // "number" | "percent"
let currentFatalitiesMode = "number"; // "number" | "rate"
let currentSearchQuery = "";

// Animated Number Counter
function animateValue(element, start, end, duration = 1500) {
  if (!element) return;
  let startTimestamp = null;
  const step = (timestamp) => {
    if (!startTimestamp) startTimestamp = timestamp;
    const progress = Math.min((timestamp - startTimestamp) / duration, 1);
    const easeOut = 1 - Math.pow(1 - progress, 3);
    const currentVal = Math.floor(start + easeOut * (end - start));
    element.textContent = numberWithCommas(currentVal);
    if (progress < 1) {
      window.requestAnimationFrame(step);
    } else {
      element.textContent = numberWithCommas(end);
    }
  };
  window.requestAnimationFrame(step);
}

// Render All Dashboard Components
function renderDashboard() {
  // Update Hero Timestamp & Stats
  const lastUpdatedEl = document.getElementById('last-updated-text');
  if (lastUpdatedEl) lastUpdatedEl.textContent = `Last updated: ${currentDataset.lastUpdated}`;

  const casesNumEl = document.getElementById('stat-cases-num');
  const fatalitiesNumEl = document.getElementById('stat-fatalities-num');
  const activeNumEl = document.getElementById('stat-active-num');
  const casesDeltaEl = document.getElementById('stat-cases-delta');
  const fatalitiesDeltaEl = document.getElementById('stat-fatalities-delta');

  if (casesNumEl) animateValue(casesNumEl, 0, currentDataset.global.cases);
  if (fatalitiesNumEl) animateValue(fatalitiesNumEl, 0, currentDataset.global.fatalities);
  if (activeNumEl) animateValue(activeNumEl, 0, currentDataset.global.activeCases);

  if (casesDeltaEl) casesDeltaEl.textContent = `+ ${numberWithCommas(currentDataset.global.casesDelta)}`;
  if (fatalitiesDeltaEl) fatalitiesDeltaEl.textContent = `+ ${numberWithCommas(currentDataset.global.fatalitiesDelta)}`;

  // Render Charts
  const casesContainer = document.getElementById('cases-chart-container');
  const growthContainer = document.getElementById('growth-chart-container');
  const spreadContainer = document.getElementById('spread-circles-container');
  const fatalitiesContainer = document.getElementById('fatalities-chart-container');
  const recoveriesContainer = document.getElementById('recoveries-comparison-container');
  const trendContainer = document.getElementById('trend-chart-container');

  renderCasesChart(casesContainer, currentDataset.countries, currentCasesMode, currentSearchQuery);
  renderGrowthChart(growthContainer, currentDataset.recentGrowth, currentGrowthMode, currentSearchQuery);
  renderSpreadCircles(spreadContainer, currentDataset.countries);
  renderFatalitiesChart(fatalitiesContainer, currentDataset.countries, currentFatalitiesMode, currentSearchQuery);
  renderRecoveriesComparison(recoveriesContainer, currentDataset.global);
  renderTrendChart(trendContainer, currentDataset.trendTimeline);
}

// Setup Event Listeners for Toggles & Controls
function setupControls() {
  // Section 2 Toggles (Total Cases / Active Cases)
  const toggle01 = document.querySelector('.toggle-01');
  const toggle02 = document.querySelector('.toggle-02');

  if (toggle01 && toggle02) {
    toggle01.addEventListener('click', () => {
      sounds.playToggle();
      toggle01.classList.add('active');
      toggle02.classList.remove('active');
      currentCasesMode = "total";
      renderCasesChart(document.getElementById('cases-chart-container'), currentDataset.countries, currentCasesMode, currentSearchQuery);
    });

    toggle02.addEventListener('click', () => {
      sounds.playToggle();
      toggle02.classList.add('active');
      toggle01.classList.remove('active');
      currentCasesMode = "active";
      renderCasesChart(document.getElementById('cases-chart-container'), currentDataset.countries, currentCasesMode, currentSearchQuery);
    });
  }

  // Section 3 Toggles (By Number / By Percent)
  const toggle03 = document.querySelector('.toggle-03');
  const toggle04 = document.querySelector('.toggle-04');

  if (toggle03 && toggle04) {
    toggle03.addEventListener('click', () => {
      sounds.playToggle();
      toggle03.classList.add('active');
      toggle04.classList.remove('active');
      currentGrowthMode = "number";
      renderGrowthChart(document.getElementById('growth-chart-container'), currentDataset.recentGrowth, currentGrowthMode, currentSearchQuery);
    });

    toggle04.addEventListener('click', () => {
      sounds.playToggle();
      toggle04.classList.add('active');
      toggle03.classList.remove('active');
      currentGrowthMode = "percent";
      renderGrowthChart(document.getElementById('growth-chart-container'), currentDataset.recentGrowth, currentGrowthMode, currentSearchQuery);
    });
  }

  // Section 5 Toggles (By Number / By Rate)
  const toggle05 = document.querySelector('.toggle-05');
  const toggle06 = document.querySelector('.toggle-06');

  if (toggle05 && toggle06) {
    toggle05.addEventListener('click', () => {
      sounds.playToggle();
      toggle05.classList.add('active');
      toggle06.classList.remove('active');
      currentFatalitiesMode = "number";
      renderFatalitiesChart(document.getElementById('fatalities-chart-container'), currentDataset.countries, currentFatalitiesMode, currentSearchQuery);
    });

    toggle06.addEventListener('click', () => {
      sounds.playToggle();
      toggle06.classList.add('active');
      toggle05.classList.remove('active');
      currentFatalitiesMode = "rate";
      renderFatalitiesChart(document.getElementById('fatalities-chart-container'), currentDataset.countries, currentFatalitiesMode, currentSearchQuery);
    });
  }

  // Search Filter Handler
  const searchInput = document.getElementById('country-search-input');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      currentSearchQuery = e.target.value;
      renderDashboard();
    });
  }

  // Live vs Snapshot Toggle (Creative Enhancement)
  const liveToggleBtn = document.getElementById('live-data-toggle-btn');
  if (liveToggleBtn) {
    liveToggleBtn.addEventListener('click', async () => {
      sounds.playClick();
      liveToggleBtn.disabled = true;
      liveToggleBtn.textContent = "Fetching...";

      if (currentDataset === SNAPSHOT_DATA) {
        const liveData = await fetchLiveData();
        currentDataset = liveData;
        liveToggleBtn.textContent = "● Live Data Active";
        liveToggleBtn.classList.add('live-active');
      } else {
        currentDataset = SNAPSHOT_DATA;
        liveToggleBtn.textContent = "Switch to Live API";
        liveToggleBtn.classList.remove('live-active');
      }
      liveToggleBtn.disabled = false;
      renderDashboard();
    });
  }

  // Sound Toggle Handler
  const soundToggleBtn = document.getElementById('sound-toggle-btn');
  if (soundToggleBtn) {
    soundToggleBtn.addEventListener('click', () => {
      sounds.enabled = !sounds.enabled;
      sounds.playClick();
      soundToggleBtn.textContent = sounds.enabled ? "🔊 Sound On" : "🔇 Sound Off";
    });
  }
}

// Preloader Fade Out
function hideLoader() {
  const loader = document.querySelector('.loader');
  if (loader) {
    setTimeout(() => {
      loader.classList.add('fade-out');
    }, 300);
  }
}

// Initialize Application
document.addEventListener('DOMContentLoaded', () => {
  setupNavigation();
  setupControls();
  renderDashboard();
  hideLoader();
});
