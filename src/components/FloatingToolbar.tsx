'use client';
import { useState } from 'react';
import { sounds } from '../lib/audio';

interface FloatingToolbarProps {
  onSearchChange: (query: string) => void;
  onToggleLive: () => Promise<void>;
  isLive: boolean;
}

export default function FloatingToolbar({ onSearchChange, onToggleLive, isLive }: FloatingToolbarProps) {
  const [loading, setLoading] = useState(false);
  const [soundOn, setSoundOn] = useState(true);

  const handleLiveToggle = async () => {
    sounds.playClick();
    setLoading(true);
    await onToggleLive();
    setLoading(false);
  };

  const handleSoundToggle = () => {
    const newState = sounds.toggleSound();
    setSoundOn(newState);
  };

  return (
    <div className="floating-enhancement-bar">
      <input 
        type="text" 
        className="enhancement-input" 
        placeholder="🔍 Search country..." 
        onChange={(e) => onSearchChange(e.target.value)}
        aria-label="Search Country"
      />
      <button 
        className={`enhancement-btn ${isLive ? 'text-[#ea3656] font-bold' : ''}`}
        onClick={handleLiveToggle}
        disabled={loading}
        title="Toggle Live API Data"
      >
        {loading ? 'Fetching...' : isLive ? '● Live API Active' : '⚡ Switch to Live API'}
      </button>
      <button 
        className="enhancement-btn"
        onClick={handleSoundToggle}
        title="Toggle Sound Effects"
      >
        {soundOn ? '🔊 Sound On' : '🔇 Sound Off'}
      </button>
    </div>
  );
}
