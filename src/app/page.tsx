'use client';

import { useState } from 'react';
import { SNAPSHOT_DATA, fetchLiveData } from '../lib/data';
import { CovidDataset } from '../types/covid';
import Preloader from '../components/Preloader';
import HeroSection from '../components/HeroSection';
import CasesSection from '../components/CasesSection';
import GrowthSection from '../components/GrowthSection';
import SpreadSection from '../components/SpreadSection';
import FatalitiesSection from '../components/FatalitiesSection';
import RecoveriesSection from '../components/RecoveriesSection';
import TrendSection from '../components/TrendSection';
import Footer from '../components/Footer';
import DotNavigation from '../components/DotNavigation';
import InfoDrawer from '../components/InfoDrawer';
import FloatingToolbar from '../components/FloatingToolbar';

export default function Home() {
  const [dataset, setDataset] = useState<CovidDataset>(SNAPSHOT_DATA);
  const [isLive, setIsLive] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isInfoOpen, setIsInfoOpen] = useState(false);

  const handleToggleLive = async () => {
    if (isLive) {
      setDataset(SNAPSHOT_DATA);
      setIsLive(false);
    } else {
      const live = await fetchLiveData();
      setDataset(live);
      setIsLive(true);
    }
  };

  return (
    <main className="relative min-h-screen bg-[#141418]">
      <Preloader />

      {/* Awwwards Honors Ribbon Badge */}
      <a 
        href="https://www.awwwards.com" 
        target="_blank" 
        rel="noopener noreferrer" 
        className="awwwards-badge"
      >
        <span>Honors</span> W.
      </a>

      {/* Side Dot Navigation & Rotated Info Button */}
      <DotNavigation onOpenInfo={() => setIsInfoOpen(true)} />

      {/* Floating Enhancement Toolbar */}
      <FloatingToolbar 
        onSearchChange={(q) => setSearchQuery(q)}
        onToggleLive={handleToggleLive}
        isLive={isLive}
      />

      {/* Slide-In Information Drawer */}
      <InfoDrawer isOpen={isInfoOpen} onClose={() => setIsInfoOpen(false)} />

      {/* Main Snap Container */}
      <div className="snap-container">
        <HeroSection globalStats={dataset.global} lastUpdated={dataset.lastUpdated} />
        <CasesSection countries={dataset.countries} searchQuery={searchQuery} />
        <GrowthSection growthData={dataset.recentGrowth} searchQuery={searchQuery} />
        <SpreadSection countries={dataset.countries} />
        <FatalitiesSection countries={dataset.countries} searchQuery={searchQuery} />
        <RecoveriesSection globalStats={dataset.global} />
        <TrendSection timelineData={dataset.trendTimeline} />
        <Footer />
      </div>
    </main>
  );
}
