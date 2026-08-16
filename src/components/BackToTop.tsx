import React, { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';

export const BackToTop: React.FC = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (!visible) return null;

  return (
    <button
      onClick={scrollToTop}
      className="fixed bottom-6 left-6 z-40 p-3 rounded-full bg-[#171717] dark:bg-zinc-800 text-white dark:text-zinc-200 border border-zinc-700/80 shadow-xl hover:bg-amber-500 hover:text-zinc-950 dark:hover:bg-amber-400 dark:hover:text-zinc-950 transition-all duration-300 hover:scale-110 cursor-pointer animate-in fade-in slide-in-from-bottom-3"
      title="Back to top"
      aria-label="Scroll back to top of page"
    >
      <ArrowUp className="w-5 h-5" />
    </button>
  );
};
