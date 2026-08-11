'use client';

export default function Footer() {
  return (
    <footer className="w-full bg-[#111115] text-white py-16 px-8 flex flex-col items-center text-center border-t border-white/10">
      <div className="font-mono text-sm text-gray-400 mb-6">
        A data visualisation project by <strong className="text-white">W–Interactive</strong><br />
        © Copyright 2020 – All Rights Reserved
      </div>
      <div className="flex gap-4 mb-8">
        <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="social-icon">in</a>
        <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="social-icon">f</a>
        <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="social-icon">t</a>
      </div>
    </footer>
  );
}
