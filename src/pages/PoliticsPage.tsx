import React, { useState } from 'react';
import { Shield, Info, AlertTriangle, Filter, CheckCircle2, BookOpen } from 'lucide-react';
import { ContentCard } from '../components/ContentCard';
import { ContactStrip } from '../components/ContactStrip';
import { SAMPLE_ARTICLES } from '../data/siteData';
import { Article } from '../types';

interface PoliticsPageProps {
  onNavigate: (path: string) => void;
  onReadArticle: (slug: string) => void;
  onShareArticle: (article: Article) => void;
  onToast: (msg: string) => void;
}

export const PoliticsPage: React.FC<PoliticsPageProps> = ({
  onNavigate,
  onReadArticle,
  onShareArticle,
  onToast,
}) => {
  const [filterType, setFilterType] = useState<string>('all');

  const politicsArticles = SAMPLE_ARTICLES.filter((a) => a.category === 'politics');

  const filteredArticles = filterType === 'all'
    ? politicsArticles
    : filterType === 'opinion'
    ? politicsArticles.filter((a) => a.isOpinion)
    : politicsArticles.filter((a) => !a.isOpinion);

  const heroArticle = politicsArticles[0];

  return (
    <div className="min-h-screen bg-[#FAF7F0] dark:bg-[#121212] text-[#171717] dark:text-zinc-100 transition-colors">
      
      {/* Header */}
      <section className="pt-12 pb-14 sm:pt-16 sm:pb-20 border-b border-zinc-200 dark:border-zinc-800 bg-linear-to-b from-zinc-200/50 via-[#FAF7F0] to-[#FAF7F0] dark:from-zinc-900/40 dark:via-[#121212] dark:to-[#121212]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-zinc-200 dark:bg-zinc-800 text-zinc-800 dark:text-zinc-200 text-xs sm:text-sm font-semibold tracking-wide font-sans-modern mb-6 shadow-2xs">
            <Shield className="w-4 h-4 text-zinc-600 dark:text-zinc-400" />
            <span>Pillar Three: Democratic Affairs & Civic Commentary</span>
          </div>

          <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold font-serif-editorial text-[#171717] dark:text-zinc-50 tracking-tight max-w-3xl mx-auto">
            Politics, Without the Noise.
          </h1>

          <p className="mt-4 text-lg sm:text-xl text-zinc-600 dark:text-zinc-300 font-sans-modern max-w-xl mx-auto font-medium">
            Opinions, observations and conversations about the world around us.
          </p>

          <p className="mt-3 text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 font-sans-modern max-w-2xl mx-auto">
            Analyzing governance, voter psychology, digital public rails, and urban policy without high-decibel television shouting or partisan bias.
          </p>
        </div>
      </section>

      {/* Mandatory Non-Partisan Disclaimer Banner */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 -mt-8 mb-10">
        <div className="bg-white dark:bg-[#1C1C1E] rounded-2xl p-4 sm:p-5 border border-zinc-200 dark:border-zinc-800 shadow-md flex items-start gap-3.5">
          <Info className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
          <div className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 font-sans-modern leading-relaxed">
            <strong className="text-zinc-900 dark:text-zinc-100 font-semibold block mb-0.5">
              Independent Editorial Standards & Non-Affiliation:
            </strong>
            Opinions expressed on this platform are those of the individual contributing authors and do not represent any political party, candidate, or corporate organization. We strictly distinguish empirical policy analysis from personal commentary.
          </div>
        </div>
      </section>

      {/* Filter Chips: All vs Opinion vs Policy Analysis */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          <Filter className="w-4 h-4 text-zinc-400 shrink-0 mr-1" />
          {[
            { id: 'all', label: 'All Political Writing' },
            { id: 'opinion', label: 'Opinions & Columnists' },
            { id: 'analysis', label: 'Governance & Policy Analysis' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setFilterType(tab.id)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap cursor-pointer ${
                filterType === tab.id
                  ? 'bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-950 font-bold shadow-md'
                  : 'bg-white dark:bg-zinc-800/80 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-700 border border-zinc-200 dark:border-zinc-700'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </section>

      {/* Featured Lead Editorial */}
      {heroArticle && filterType === 'all' && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
          <ContentCard
            article={heroArticle}
            onRead={onReadArticle}
            onShare={onShareArticle}
            onToast={onToast}
            variant="horizontal"
          />
        </section>
      )}

      {/* Articles Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredArticles.map((art) => (
            <ContentCard
              key={art.id}
              article={art}
              onRead={onReadArticle}
              onShare={onShareArticle}
              onToast={onToast}
            />
          ))}
        </div>
      </section>

      {/* Contact Strip */}
      <ContactStrip onNavigate={onNavigate} />

    </div>
  );
};
