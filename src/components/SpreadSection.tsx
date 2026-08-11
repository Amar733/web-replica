'use client';
import { CountryData } from '../types/covid';

interface SpreadSectionProps {
  countries: CountryData[];
}

export default function SpreadSection({ countries }: SpreadSectionProps) {
  const topSpread = countries.slice(0, 6);

  return (
    <section className="s_section alt-theme" id="spread-section">
      <div className="section-header">
        <div className="section-title-group">
          <h2>Virus spread by country</h2>
          <p>Confirmed cases in relation to population size</p>
        </div>
      </div>

      <div className="spread-circles-grid">
        {topSpread.map(c => {
          const scaleFactor = Math.min(Math.max((c.spreadPercent / 0.8) * 100, 15), 90);

          return (
            <div key={c.code} className="spread-circle-card">
              <div className="circle-visual-wrapper">
                <div 
                  className="circle-inner-fill" 
                  style={{ width: `${scaleFactor.toFixed(1)}%`, height: `${scaleFactor.toFixed(1)}%` }}
                ></div>
              </div>
              <div className="mt-4 text-center">
                <div className="font-mono text-sm text-gray-400 mb-1">{c.name}</div>
                <div className="font-mono text-2xl font-bold text-white">{c.spreadPercent}%</div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
