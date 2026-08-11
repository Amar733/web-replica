'use client';
import { useEffect, useState } from 'react';

export default function Preloader() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setHidden(true), 400);
    return () => clearTimeout(timer);
  }, []);

  if (hidden) return null;

  return (
    <div className="fixed inset-0 bg-[#0e0d14] z-[9999] flex flex-col justify-center items-center transition-opacity duration-700">
      <div className="w-12 h-12 border-4 border-red-500/20 border-t-[#ea3656] rounded-full animate-spin"></div>
    </div>
  );
}
