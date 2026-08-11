'use client';
import { sounds } from '../lib/audio';

interface InfoDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function InfoDrawer({ isOpen, onClose }: InfoDrawerProps) {
  if (!isOpen) return null;

  return (
    <>
      <div 
        className="fixed inset-0 bg-black/60 backdrop-blur-md z-[1000] transition-opacity duration-300 opacity-100"
        onClick={() => { sounds.playToggle(); onClose(); }}
      ></div>

      <aside className="fixed top-0 right-0 w-full max-w-[520px] h-screen bg-[#0f0f12] text-[#e0e0e8] z-[1001] p-12 shadow-2xl border-l border-white/10 flex flex-col justify-between overflow-y-auto">
        <button 
          className="absolute top-8 right-8 w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white text-xl hover:bg-[#ea3656] hover:border-[#ea3656] transition-all"
          onClick={() => { sounds.playToggle(); onClose(); }}
          aria-label="Close Drawer"
        >
          &times;
        </button>

        <div>
          <h2 className="text-4xl font-bold text-white mb-6">Information</h2>
          <p className="font-mono text-sm leading-relaxed text-gray-400 mb-6">
            The horrific Covid–19 pandemic is affecting the whole world — some countries far worse than others. This dashboard has been created for public information purposes, visualising the key data, limited to the 16 worst affected countries at any given time. It is not intended to be a comprehensive report, nor does it offer any opinion or comment. It is a simple snapshot — designed to be informative, user-friendly and easy to digest.
          </p>
          <p className="font-mono text-sm leading-relaxed text-gray-400 mb-8">
            The data is sourced from a number of reliable sources<sup>*</sup> and updated daily whenever possible. The website is built with Next.js, React, TypeScript, HTML and CSS — designed for production quality and fluid interactive visuals.
          </p>

          <h4 className="text-xl font-semibold text-white mt-8 mb-4">About the Developer</h4>
          <p className="font-mono text-sm leading-relaxed text-gray-400">
            Andrew Winter is a British Art Director, Designer and Developer specialising in brand identity, website and UI design. Over recent years he has led data visualisation projects for a number of leading apps and brands including FIFA, Formula E, McLaren and Samsung.<br /><br />
            <a 
              href="https://winteractive.co" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-[#ea3656] border-b border-dashed border-[#ea3656] hover:border-solid transition-all"
            >
              winteractive.co
            </a>
          </p>
        </div>

        <div className="font-mono text-xs text-gray-500 border-t border-white/10 pt-6 mt-8">
          Next.js Replica Web Application • Production Grade Solution
        </div>
      </aside>
    </>
  );
}
