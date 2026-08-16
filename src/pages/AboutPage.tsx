import React from 'react';
import { Compass, Flame, Shield, Sparkles, Heart, CheckCircle2, Send } from 'lucide-react';
import { SITE_CONFIG, AUTHORS } from '../data/siteData';
import { ContactStrip } from '../components/ContactStrip';

interface AboutPageProps {
  onNavigate: (path: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  return (
    <div className="min-h-screen bg-[#FAF7F0] dark:bg-[#121212] text-[#171717] dark:text-zinc-100 transition-colors">
      
      {/* Hero Header */}
      <section className="pt-12 pb-14 sm:pt-16 sm:pb-20 border-b border-zinc-200 dark:border-zinc-800 bg-linear-to-b from-amber-500/10 via-[#FAF7F0] to-[#FAF7F0] dark:from-amber-950/20 dark:via-[#121212] dark:to-[#121212]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/15 text-amber-900 dark:text-amber-300 text-xs sm:text-sm font-semibold tracking-wide font-sans-modern mb-6 shadow-2xs">
            <Sparkles className="w-4 h-4 text-amber-600 dark:text-amber-400" />
            <span>About The Magazine</span>
          </div>

          <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold font-serif-editorial text-[#171717] dark:text-zinc-50 tracking-tight max-w-4xl mx-auto">
            {SITE_CONFIG.brandName}
          </h1>

          <p className="mt-4 text-lg sm:text-2xl font-serif-editorial italic text-amber-700 dark:text-amber-400 max-w-2xl mx-auto">
            "{SITE_CONFIG.tagline}"
          </p>

          <p className="mt-4 text-sm sm:text-base text-zinc-600 dark:text-zinc-300 font-sans-modern max-w-2xl mx-auto leading-relaxed">
            {SITE_CONFIG.description}
          </p>
        </div>
      </section>

      {/* Editorial Creed / Manifesto */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
        <div className="bg-white dark:bg-[#1C1C1E] rounded-3xl p-8 sm:p-10 border border-amber-500/30 shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-48 h-48 bg-amber-500/10 rounded-full blur-2xl pointer-events-none" />

          <span className="text-xs font-bold uppercase tracking-widest text-amber-600 dark:text-amber-400 font-sans-modern block mb-2">
            Our Editorial Creed
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold font-serif-editorial text-zinc-900 dark:text-zinc-50 mb-6">
            The Six Tenets of Our Voice
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm font-sans-modern">
            <div className="p-4 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
              <span className="font-bold text-amber-600 dark:text-amber-400 block mb-1">1. Sharp, but never abusive.</span>
              <p className="text-zinc-600 dark:text-zinc-400 text-xs leading-relaxed">
                We critique ideas, hype cycles, and institutional absurdity with surgical wit, never personal cruelty.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
              <span className="font-bold text-red-500 block mb-1">2. Funny, but never childish.</span>
              <p className="text-zinc-600 dark:text-zinc-400 text-xs leading-relaxed">
                Satire is not cheap mockery; it is the highest form of social mirror that encourages reflection.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
              <span className="font-bold text-amber-600 dark:text-amber-400 block mb-1">3. Spiritual, but not preachy.</span>
              <p className="text-zinc-600 dark:text-zinc-400 text-xs leading-relaxed">
                Ancient Indian philosophy belongs to inquiring minds, free from blind superstition or ritual dogmatism.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
              <span className="font-bold text-zinc-600 dark:text-zinc-300 block mb-1">4. Political, but not partisan.</span>
              <p className="text-zinc-600 dark:text-zinc-400 text-xs leading-relaxed">
                We champion constitutional democracy and civic accountability without playing cheerleader for any flag.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 sm:col-span-2">
              <span className="font-bold text-amber-600 dark:text-amber-400 block mb-1">5. Opinionated, but intellectually honest.</span>
              <p className="text-zinc-600 dark:text-zinc-400 text-xs leading-relaxed">
                We state our assumptions openly, embrace nuanced counter-arguments, and encourage our readers to:
                <strong className="text-zinc-800 dark:text-zinc-200 block mt-1 font-serif-editorial text-sm">
                  Read → Think → Laugh → Question → Discuss → Share
                </strong>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* The Three Pillars Detailed */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-t border-zinc-200 dark:border-zinc-800">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-amber-600 dark:text-amber-400 font-sans-modern">
            Our Architecture
          </span>
          <h2 className="text-3xl font-bold font-serif-editorial text-zinc-900 dark:text-zinc-50 mt-1">
            Why These Three Pillars?
          </h2>
          <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-2 font-sans-modern">
            The modern Indian experience is defined by the intersection of our inner spiritual roots, our hyper-commercialized consumer lives, and our turbulent democratic reality.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-6 rounded-2xl bg-white dark:bg-[#1C1C1E] border border-amber-500/30 shadow-md">
            <div className="w-12 h-12 rounded-xl bg-amber-500/15 text-amber-600 flex items-center justify-center mb-4">
              <Compass className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold font-serif-editorial text-zinc-900 dark:text-zinc-50 mb-2">
              1. Spirituality
            </h3>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 font-sans-modern leading-relaxed">
              Grounding the restless modern mind in timeless insights from the Upanishads, Bhagavad Gita, and everyday mindfulness without commercial yoga cults or dogma.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white dark:bg-[#1C1C1E] border border-red-500/30 shadow-md">
            <div className="w-12 h-12 rounded-xl bg-red-500/15 text-red-500 flex items-center justify-center mb-4">
              <Flame className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold font-serif-editorial text-zinc-900 dark:text-zinc-50 mb-2">
              2. Mad Advertising
            </h3>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 font-sans-modern leading-relaxed">
              Celebrating and roasting Indian copywriting delusions, billboard hyperbole, startup melodrama, and the FMCG emotional blackmail that makes us laugh and cringe.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white dark:bg-[#1C1C1E] border border-zinc-400/30 shadow-md">
            <div className="w-12 h-12 rounded-xl bg-zinc-200 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200 flex items-center justify-center mb-4">
              <Shield className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold font-serif-editorial text-zinc-900 dark:text-zinc-50 mb-2">
              3. Politics & Reality
            </h3>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 font-sans-modern leading-relaxed">
              Examining democracy, urban challenges, policy execution, and citizen participation with clarity, data, and calm analysis far removed from prime-time screaming.
            </p>
          </div>
        </div>
      </section>

      {/* Editorial Team */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-t border-zinc-200 dark:border-zinc-800">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-bold uppercase tracking-widest text-amber-600 dark:text-amber-400 font-sans-modern">
            The Editorial Desk
          </span>
          <h2 className="text-3xl font-bold font-serif-editorial text-zinc-900 dark:text-zinc-50 mt-1">
            Voices Behind the Stories
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {Object.values(AUTHORS).map((author, i) => (
            <div
              key={i}
              className="bg-white dark:bg-[#1C1C1E] rounded-2xl p-6 border border-zinc-200/80 dark:border-zinc-800 shadow-xs text-center flex flex-col items-center"
            >
              <img
                src={author.avatar}
                alt={author.name}
                className="w-20 h-20 rounded-full object-cover border-2 border-amber-500/40 mb-4"
              />
              <h4 className="text-base font-bold font-serif-editorial text-zinc-900 dark:text-zinc-100">
                {author.name}
              </h4>
              <span className="text-xs font-semibold text-amber-600 dark:text-amber-400 font-sans-modern mb-2">
                {author.role}
              </span>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 font-sans-modern leading-relaxed">
                {author.bio}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Strip */}
      <ContactStrip onNavigate={onNavigate} />

    </div>
  );
};
