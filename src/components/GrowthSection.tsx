'use client';
import { useState } from 'react';
import { GrowthData } from '../types/covid';
import { numberWithCommas } from '../lib/data';
import { sounds } from '../lib/audio';

interface GrowthSectionProps {
  growthData: GrowthData[];
  searchQuery: string;
}

export default function GrowthSection({ growthData, searchQuery }: GrowthSectionProps) {
  const [mode, setMode] = useState<'number' | 'percent'>('number');

  const filtered = growthData.filter(c =>
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.code.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const maxVal = Math.max(...growthData.map(c => mode === 'number' ? c.growth : c.percent), 1);

  return (
    <section className="s_section dark-theme" id="growth-section">
      <div className="section-header">
        <div className="section-title-group">
          <h2>Recent virus growth by country</h2>
          <p>Highest growth over last 24 hrs</p>
        </div>
        <div className="toggle-group">
          <button 
            className={`toggle-btn ${mode === 'number' ? 'active' : ''}`}
            onClick={() => { sounds.playToggle(); setMode('number'); }}
          >
            By Number
          </button>
          <button 
            className={`toggle-btn ${mode === 'percent' ? 'active' : ''}`}
            onClick={() => { sounds.playToggle(); setMode('percent'); }}
          >
            By Percent
          </button>
        </div>
      </div>

      <div className="vertical-chart-container">
        {filtered.map(c => {
          const val = mode === 'number' ? c.growth : c.percent;
          const formattedVal = mode === 'number' ? `+${numberWithCommas(val)}` : `+${val.toFixed(2)}%`;
          const heightPct = Math.max((val / maxVal) * 85, 8);

          return (
            <div key={c.code} className="vbar-column">
              <div className="vbar-value-badge">{formattedVal}</div>
              <div className="vbar-bar" style={{ height: `${heightPct.toFixed(1)}%` }}></div>
              <div className="vbar-label">{c.code}</div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
