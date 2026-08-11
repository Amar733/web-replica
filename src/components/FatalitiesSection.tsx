'use client';
import { useState } from 'react';
import { CountryData } from '../types/covid';
import { numberWithCommas } from '../lib/data';
import { sounds } from '../lib/audio';

interface FatalitiesSectionProps {
  countries: CountryData[];
  searchQuery: string;
}

export default function FatalitiesSection({ countries, searchQuery }: FatalitiesSectionProps) {
  const [mode, setMode] = useState<'number' | 'rate'>('number');

  const filtered = countries.filter(c => 
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    c.code.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const maxVal = Math.max(...countries.map(c => mode === 'number' ? c.fatalities : c.fatalityRate), 1);

  return (
    <section className="s_section dark-theme" id="fatalities-section">
      <div className="section-header">
        <div className="section-title-group">
          <h2>Fatalities</h2>
          <p>Number and rate of fatalities in relation to cases</p>
        </div>
        <div className="toggle-group">
          <button 
            className={`toggle-btn ${mode === 'number' ? 'active' : ''}`}
            onClick={() => { sounds.playToggle(); setMode('number'); }}
          >
            By Number
          </button>
          <button 
            className={`toggle-btn ${mode === 'rate' ? 'active' : ''}`}
            onClick={() => { sounds.playToggle(); setMode('rate'); }}
          >
            By Rate
          </button>
        </div>
      </div>

      <div className="horizontal-chart-container">
        {filtered.map(c => {
          const val = mode === 'number' ? c.fatalities : c.fatalityRate;
          const formattedVal = mode === 'number' ? numberWithCommas(val) : `${val.toFixed(2)}%`;
          const widthPct = Math.max((val / maxVal) * 100, 4);
          const deltaStr = (mode === 'number' && c.fatalitiesDelta) ? `+${numberWithCommas(c.fatalitiesDelta)}` : '';

          return (
            <div key={c.code} className="hbar-row">
              <div className="font-mono font-medium text-white/90">{c.code}</div>
              <div className="hbar-track">
                <div 
                  className="hbar-fill" 
                  style={{ width: `${widthPct.toFixed(1)}%` }}
                >
                  {formattedVal}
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
