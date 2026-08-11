'use client';
import { GlobalStats } from '../types/covid';
import { numberWithCommas } from '../lib/data';

interface RecoveriesSectionProps {
  globalStats: GlobalStats;
}

export default function RecoveriesSection({ globalStats }: RecoveriesSectionProps) {
  const { fatalities, recoveries } = globalStats;
  const ratio = fatalities / recoveries;
  const fatalityCircleSize = Math.max(Math.round(320 * Math.sqrt(ratio)), 40);

  return (
    <section className="s_section alt-theme" id="recoveries-section">
      <div className="section-header">
        <div className="section-title-group">
          <h2>Recoveries</h2>
          <p>Global recoveries compared to global fatalities</p>
        </div>
      </div>

      <div className="recoveries-comparison-wrapper">
        <div className="flex flex-col items-center">
          <div 
            className="rounded-full bg-[#ea3656] shadow-lg shadow-red-500/40 transition-all duration-700" 
            style={{ width: `${fatalityCircleSize}px`, height: `${fatalityCircleSize}px` }}
          ></div>
          <div className="text-center mt-6">
            <div className="font-mono text-3xl font-bold text-white mb-1">{numberWithCommas(fatalities)}</div>
            <div className="font-mono text-sm text-gray-400">Fatalities</div>
          </div>
        </div>

        <div className="flex flex-col items-center">
          <div className="w-[320px] h-[320px] rounded-full bg-gray-300 text-black shadow-2xl flex justify-center items-center"></div>
          <div className="text-center mt-6">
            <div className="font-mono text-3xl font-bold text-white mb-1">{numberWithCommas(recoveries)}</div>
            <div className="font-mono text-sm text-gray-400">Recoveries</div>
          </div>
        </div>
      </div>
    </section>
  );
}
