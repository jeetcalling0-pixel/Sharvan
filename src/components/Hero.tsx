import React from 'react';
import { ArrowRight, MessageSquare, Sparkles, Flame, Compass, ChevronDown } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteData';

interface HeroProps {
  onExploreClick: () => void;
  onJoinConversationClick: () => void;
  onNavigateCategory: (path: string) => void;
}

export const Hero: React.FC<HeroProps> = ({
  onExploreClick,
  onJoinConversationClick,
  onNavigateCategory,
}) => {
  return (
    <section className="relative overflow-hidden pt-8 pb-12 sm:pt-14 sm:pb-20 border-b border-zinc-200 dark:border-zinc-800 bg-linear-to-b from-[#FAF7F0] via-[#FAF7F0] to-zinc-100/60 dark:from-[#121212] dark:via-[#121212] dark:to-[#171717]">
      
      {/* Decorative ambient background accents */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-amber-500/10 dark:bg-amber-400/5 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-red-500/5 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Editorial Pill */}
        <div className="flex items-center justify-center mb-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-900 dark:text-amber-300 text-xs sm:text-sm font-semibold tracking-wide font-sans-modern shadow-xs">
            <Sparkles className="w-4 h-4 text-amber-600 dark:text-amber-400" />
            <span>Independent Indian Editorial & Cultural Satire</span>
          </div>
        </div>

        {/* Central Editorial Headline */}
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-[#171717] dark:text-zinc-50 leading-[1.15] font-serif-editorial">
            Where <span className="underline decoration-amber-500 decoration-wavy decoration-2 sm:decoration-4 underline-offset-4 sm:underline-offset-8">Faith</span> Meets Thought,{' '}
            <span className="text-amber-600 dark:text-amber-400">Satire</span> Meets Sense, and{' '}
            <span className="text-[#B91C1C] dark:text-red-400">Politics</span> Meets Reality.
          </h1>

          {/* Supporting Text */}
          <p className="mt-6 text-base sm:text-xl md:text-2xl text-zinc-600 dark:text-zinc-300 max-w-2xl mx-auto font-sans-modern leading-relaxed">
            {SITE_CONFIG.subTagline}
          </p>

          {/* CTA Buttons */}
          <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-4">
            <button
              onClick={onExploreClick}
              className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-zinc-950 font-bold text-base transition-all shadow-lg hover:shadow-amber-500/25 hover:-translate-y-0.5 flex items-center justify-center gap-2 font-sans-modern group cursor-pointer"
            >
              <span>Explore Stories</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={onJoinConversationClick}
              className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-[#171717] dark:bg-zinc-800 text-white dark:text-zinc-100 hover:bg-zinc-800 dark:hover:bg-zinc-700 font-bold text-base transition-all border border-zinc-700/50 shadow-md flex items-center justify-center gap-2 font-sans-modern group cursor-pointer"
            >
              <MessageSquare className="w-4 h-4 text-amber-400" />
              <span>Join the Conversation</span>
            </button>
          </div>

          {/* Three Pillars Quick Nav Badges */}
          <div className="mt-12 pt-8 border-t border-zinc-200/80 dark:border-zinc-800/80 flex flex-wrap items-center justify-center gap-2 sm:gap-4">
            <span className="text-xs uppercase tracking-wider text-zinc-400 font-bold font-sans-modern mr-1">
              Explore Pillars:
            </span>

            <button
              onClick={() => onNavigateCategory('/spirituality')}
              className="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 text-zinc-800 dark:text-zinc-200 hover:border-amber-500 hover:text-amber-600 dark:hover:text-amber-400 transition-all flex items-center gap-1.5 shadow-2xs"
            >
              <Compass className="w-3.5 h-3.5 text-amber-500" />
              <span>1. Spirituality Without Noise</span>
            </button>

            <button
              onClick={() => onNavigateCategory('/mad-advertising')}
              className="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 text-zinc-800 dark:text-zinc-200 hover:border-red-500 hover:text-red-600 dark:hover:text-red-400 transition-all flex items-center gap-1.5 shadow-2xs"
            >
              <Flame className="w-3.5 h-3.5 text-red-500" />
              <span>2. Mad Advertising & Memes</span>
            </button>

            <button
              onClick={() => onNavigateCategory('/politics')}
              className="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 text-zinc-800 dark:text-zinc-200 hover:border-zinc-500 hover:text-zinc-900 dark:hover:text-white transition-all flex items-center gap-1.5 shadow-2xs"
            >
              <span className="w-2 h-2 rounded-full bg-[#171717] dark:bg-zinc-300"></span>
              <span>3. Politics & Civic Reality</span>
            </button>
          </div>

        </div>
      </div>
    </section>
  );
};
