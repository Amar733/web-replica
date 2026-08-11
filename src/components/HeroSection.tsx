'use client';
import { useEffect, useState } from 'react';
import { GlobalStats } from '../types/covid';
import { numberWithCommas } from '../lib/data';

interface HeroSectionProps {
  globalStats: GlobalStats;
  lastUpdated: string;
}

export default function HeroSection({ globalStats, lastUpdated }: HeroSectionProps) {
  const [counts, setCounts] = useState({ cases: 0, fatalities: 0, active: 0 });

  useEffect(() => {
    let startTimestamp: number | null = null;
    const duration = 1200;

    const animate = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      const easeOut = 1 - Math.pow(1 - progress, 3);

      setCounts({
        cases: Math.floor(easeOut * globalStats.cases),
        fatalities: Math.floor(easeOut * globalStats.fatalities),
        active: Math.floor(easeOut * globalStats.activeCases)
      });

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [globalStats]);

  return (
    <section className="landing-section" id="hero-section">
      {/* Top Header info */}
      <div className="text-center my-auto z-10">
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-1 bg-gradient-to-b from-white to-gray-200 bg-clip-text text-transparent">
          Covid–19
        </h1>
        <h2 className="text-3xl md:text-5xl font-light tracking-tight text-gray-100 mb-6">
          Global Data Dashboard
        </h2>
        <p className="font-mono text-sm text-white/60 tracking-wider">
          Last updated: {lastUpdated}
        </p>
      </div>

      {/* 3 Metric Cards */}
      <div className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-3 gap-8 pt-8 border-t border-white/15 z-10">
        <div className="flex flex-col items-center text-center relative md:border-r border-white/10 pr-4">
          <div className="text-4xl md:text-6xl font-bold tracking-tight text-white mb-2">
            {numberWithCommas(counts.cases)}
          </div>
          <div className="font-mono text-sm text-white/80 mb-3">Cases</div>
          <div className="bg-[#ea3656] text-white font-mono text-xs font-semibold px-3 py-1 rounded">
            + {numberWithCommas(globalStats.casesDelta)}
          </div>
        </div>

        <div className="flex flex-col items-center text-center relative md:border-r border-white/10 pr-4">
          <div className="text-4xl md:text-6xl font-bold tracking-tight text-white mb-2">
            {numberWithCommas(counts.fatalities)}
          </div>
          <div className="font-mono text-sm text-white/80 mb-3">Fatalities</div>
          <div className="bg-[#ea3656] text-white font-mono text-xs font-semibold px-3 py-1 rounded">
            + {numberWithCommas(globalStats.fatalitiesDelta)}
          </div>
        </div>

        <div className="flex flex-col items-center text-center">
          <div className="text-4xl md:text-6xl font-bold tracking-tight text-white mb-2">
            {numberWithCommas(counts.active)}
          </div>
          <div className="font-mono text-sm text-white/80 mb-3">Active Cases</div>
        </div>
      </div>
    </section>
  );
}
