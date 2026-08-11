'use client';
import { useEffect, useState } from 'react';
import { sounds } from '../lib/audio';

interface DotNavigationProps {
  onOpenInfo: () => void;
}

export default function DotNavigation({ onOpenInfo }: DotNavigationProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const sectionIds = [
      'hero-section',
      'cases-section',
      'growth-section',
      'spread-section',
      'fatalities-section',
      'recoveries-section',
      'trend-section'
    ];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = sectionIds.indexOf(entry.target.id);
            if (idx !== -1) setActiveIndex(idx);
          }
        });
      },
      { threshold: 0.5 }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id: string) => {
    sounds.playClick();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const sectionIds = [
    'hero-section',
    'cases-section',
    'growth-section',
    'spread-section',
    'fatalities-section',
    'recoveries-section',
    'trend-section'
  ];

  return (
    <>
      {/* Rotated Sidebar Information Trigger Button */}
      <button 
        className="info-sidebar-btn" 
        onClick={() => { sounds.playToggle(); onOpenInfo(); }}
        aria-label="Open Information Panel"
      >
        Information
      </button>

      {/* Sticky Right Vertical Dot Navigation */}
      <nav className="vertical-dot-nav" aria-label="Section Navigation">
        {sectionIds.map((id, index) => (
          <button
            key={id}
            className={`dot-nav-item ${activeIndex === index ? 'active' : ''}`}
            onClick={() => scrollToSection(id)}
            aria-label={`Scroll to section ${index + 1}`}
          />
        ))}
      </nav>
    </>
  );
}
