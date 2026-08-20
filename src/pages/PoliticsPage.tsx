import React, { useState, useEffect } from 'react';
import { Shield, Sparkles, Filter, CheckCircle2, TrendingUp, AlertTriangle, BookOpen, PenTool } from 'lucide-react';
import { ContentCard } from '../components/ContentCard';
import { ContactStrip } from '../components/ContactStrip';
import { getAllArticles } from '../utils/storage';
import { Article } from '../types';

interface PoliticsPageProps {
  onNavigate: (path: string) => void;
  onReadArticle: (slug: string) => void;
  onShareArticle: (article: Article) => void;
  onToast: (msg: string, type?: 'success' | 'error' | 'info') => void;
}

export const PoliticsPage: React.FC<PoliticsPageProps> = ({
  onNavigate,
  onReadArticle,
  onShareArticle,
  onToast,
}) => {
  const [activeFilter, setActiveFilter] = useState<'all' | 'analysis' | 'opinion'>('all');
  const [articles, setArticles] = useState<Article[]>(() =>
    getAllArticles().filter((a) => a.category === 'politics')
  );

  useEffect(() => {
    const handleContentUpdated = () => {
      setArticles(getAllArticles().filter((a) => a.category === 'politics'));
    };
    window.addEventListener('sss_content_updated', handleContentUpdated);
    return () => window.removeEventListener('sss_content_updated', handleContentUpdated);
  }, []);

  const filteredArticles = articles.filter((art) => {
    if (activeFilter === 'opinion') return Boolean(art.isOpinion);
    if (activeFilter === 'analysis') return !art.isOpinion;
    return true;
  });

  const featuredPolitical = articles[0];

  return (
    <div className="min-h-screen bg-[#FAF7F0] dark:bg-[#121212] text-[#171717] dark:text-zinc-100 transition-colors">
      
      {/* Page Header */}
      <section className="pt-12 pb-14 sm:pt-16 sm:pb-20 border-b border-zinc-200 dark:border-zinc-800 bg-linear-to-b from-zinc-500/10 via-[#FAF7F0] to-[#FAF7F0] dark:from-zinc-800/30 dark:via-[#121212] dark:to-[#121212]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-zinc-900 text-amber-300 dark:bg-zinc-800 dark:text-amber-300 text-xs sm:text-sm font-semibold tracking-wide font-sans-modern mb-6 shadow-2xs">
            <Shield className="w-4 h-4 text-amber-400" />
            <span>Pillar Three: Politics, Public Policy & Civic Reality</span>
          </div>

          <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold font-serif-editorial text-[#171717] dark:text-zinc-50 tracking-tight max-w-3xl mx-auto">
            Politics & Reality
          </h1>

          <p className="mt-4 text-lg sm:text-xl text-zinc-600 dark:text-zinc-300 font-sans-modern max-w-xl mx-auto font-medium">
            Beyond headlines. Grounded in context.
          </p>

          <p className="mt-3 text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 font-sans-modern max-w-2xl mx-auto">
            Nuanced, long-form commentary on Indian democracy, public institutions, citizen engagement, and the real-world mechanics of governance.
          </p>

          {/* Owner Write Action */}
          <div className="mt-6">
            <button
              onClick={() => onNavigate('/publish?category=politics')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-zinc-900 text-amber-400 dark:bg-zinc-100 dark:text-zinc-950 hover:bg-amber-600 hover:text-zinc-950 font-bold text-xs sm:text-sm shadow-md transition-all cursor-pointer font-sans-modern"
            >
              <PenTool className="w-4 h-4" />
              <span>Write & Post Political Column / Analysis</span>
            </button>
          </div>
        </div>
      </section>

      {/* Editorial Mission Statement & Non-Partisan Pledge */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 -mt-8 mb-12">
        <div className="bg-white dark:bg-[#1C1C1E] rounded-3xl p-6 sm:p-8 border border-zinc-200 dark:border-zinc-800 shadow-xl">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-zinc-100 dark:border-zinc-800">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-amber-600 dark:text-amber-400 font-sans-modern block">
                Editorial Charter
              </span>
              <h3 className="text-lg font-bold font-serif-editorial text-zinc-900 dark:text-zinc-50">
                The Non-Partisan Civic Commitment
              </h3>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-emerald-600 dark:text-emerald-400 font-bold font-sans-modern bg-emerald-500/10 px-3 py-1 rounded-full">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Context over sensationalism</span>
            </div>
          </div>
          <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 font-sans-modern mt-3 leading-relaxed">
            We do not engage in prime-time shouting matches or party cheerleading. Every political column is held to two standards: <strong>Does it provide constructive context?</strong> and <strong>Does it respect the intelligence of the Indian citizen?</strong> We clearly label personal opinion columns from empirical policy analysis.
          </p>
        </div>
      </section>

      {/* Filter Tabs: All vs Empirical Analysis vs Opinion Column */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10">
        <div className="flex items-center justify-center sm:justify-start gap-2 overflow-x-auto pb-2 scrollbar-none">
          {[
            { id: 'all', label: 'All Political Essays' },
            { id: 'analysis', label: 'Policy & Empirical Analysis' },
            { id: 'opinion', label: 'Opinion & Editorial Commentary' },
          ].map((f) => (
            <button
              key={f.id}
              onClick={() => setActiveFilter(f.id as any)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap cursor-pointer ${
                activeFilter === f.id
                  ? 'bg-zinc-900 text-amber-300 dark:bg-zinc-100 dark:text-zinc-950 font-bold shadow-md'
                  : 'bg-white dark:bg-zinc-800/80 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-700 border border-zinc-200 dark:border-zinc-700'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </section>

      {/* Featured Lead Story */}
      {featuredPolitical && activeFilter === 'all' && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
          <ContentCard
            article={featuredPolitical}
            onRead={onReadArticle}
            onShare={onShareArticle}
            onToast={onToast}
            variant="horizontal"
          />
        </section>
      )}

      {/* Grid of Articles */}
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
