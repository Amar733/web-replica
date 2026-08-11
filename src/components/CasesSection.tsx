'use client';
import { useState } from 'react';
import { CountryData } from '../types/covid';
import { numberWithCommas } from '../lib/data';
import { sounds } from '../lib/audio';

interface CasesSectionProps {
  countries: CountryData[];
  searchQuery: string;
}

export default function CasesSection({ countries, searchQuery }: CasesSectionProps) {
  const [mode, setMode] = useState<'total' | 'active'>('total');

  const filtered = countries.filter(c => 
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.code.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const maxVal = Math.max(...countries.map(c => mode === 'total' ? c.totalCases : c.activeCases), 1);

  return (
    <section className="s_section alt-theme" id="cases-section">
      <div className="section-header">
        <div className="section-title-group">
          <h2>Virus cases by country</h2>
          <p>Worst affected 16 countries</p>
        </div>
        <div className="toggle-group">
          <button 
            className={`toggle-btn ${mode === 'total' ? 'active' : ''}`}
            onClick={() => { sounds.playToggle(); setMode('total'); }}
          >
            Total Cases
          </button>
          <button 
            className={`toggle-btn ${mode === 'active' ? 'active' : ''}`}
            onClick={() => { sounds.playToggle(); setMode('active'); }}
          >
            Active Cases
          </button>
        </div>
      </div>

      <div className="horizontal-chart-container">
        {filtered.map(c => {
          const val = mode === 'total' ? c.totalCases : c.activeCases;
          const widthPct = Math.max((val / maxVal) * 100, 3);
          const deltaStr = c.casesDelta ? `+${numberWithCommas(c.casesDelta)}` : '';

          return (
            <div key={c.code} className="hbar-row">
              <div className="font-mono font-medium text-white/90">{c.code}</div>
              <div className="hbar-track">
                <div 
                  className="hbar-fill" 
                  style={{ width: `${widthPct.toFixed(1)}%` }}
                >
                  {numberWithCommas(val)}
                </div>
              </div>
              <div className="hbar-delta">{deltaStr}</div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
