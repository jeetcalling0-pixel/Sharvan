import React, { useState, useEffect } from 'react';
import { Compass, Sparkles, BookOpen, Quote, Heart, ArrowRight, PenTool } from 'lucide-react';
import { ContentCard } from '../components/ContentCard';
import { ContactStrip } from '../components/ContactStrip';
import { getAllArticles } from '../utils/storage';
import { Article } from '../types';

interface SpiritualityPageProps {
  onNavigate: (path: string) => void;
  onReadArticle: (slug: string) => void;
  onShareArticle: (article: Article) => void;
  onToast: (msg: string, type?: 'success' | 'error' | 'info') => void;
}

export const SpiritualityPage: React.FC<SpiritualityPageProps> = ({
  onNavigate,
  onReadArticle,
  onShareArticle,
  onToast,
}) => {
  const [selectedSubCategory, setSelectedSubCategory] = useState<string>('all');
  const [articles, setArticles] = useState<Article[]>(() =>
    getAllArticles().filter((a) => a.category === 'spirituality')
  );

  useEffect(() => {
    const handleContentUpdated = () => {
      setArticles(getAllArticles().filter((a) => a.category === 'spirituality'));
    };
    window.addEventListener('sss_content_updated', handleContentUpdated);
    return () => window.removeEventListener('sss_content_updated', handleContentUpdated);
  }, []);

  const subCategories = [
    { id: 'all', label: 'All Contemplations' },
    { id: 'Modern Philosophy', label: 'Modern Philosophy' },
    { id: 'Inner Inquiries', label: 'Inner Inquiries' },
    { id: 'Everyday Living', label: 'Everyday Living' },
  ];

  const filteredArticles = selectedSubCategory === 'all'
    ? articles
    : articles.filter((a) => a.subCategory.toLowerCase().includes(selectedSubCategory.toLowerCase()));

  const featuredSpiritual = articles[0];

  return (
    <div className="min-h-screen bg-[#FAF7F0] dark:bg-[#121212] text-[#171717] dark:text-zinc-100 transition-colors">
      
      {/* Page Header */}
      <section className="pt-12 pb-14 sm:pt-16 sm:pb-20 border-b border-zinc-200 dark:border-zinc-800 bg-linear-to-b from-amber-500/10 via-[#FAF7F0] to-[#FAF7F0] dark:from-amber-950/20 dark:via-[#121212] dark:to-[#121212]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/20 text-amber-900 dark:text-amber-300 text-xs sm:text-sm font-semibold tracking-wide font-sans-modern mb-6 shadow-2xs">
            <Compass className="w-4 h-4 text-amber-600 dark:text-amber-400" />
            <span>Pillar One: Philosophy & Inner Stillness</span>
          </div>

          <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold font-serif-editorial text-[#171717] dark:text-zinc-50 tracking-tight max-w-3xl mx-auto">
            Spirituality Without Noise.
          </h1>

          <p className="mt-4 text-lg sm:text-xl text-zinc-600 dark:text-zinc-300 font-sans-modern max-w-xl mx-auto font-medium">
            Ancient wisdom. Modern questions. Everyday life.
          </p>

          <p className="mt-3 text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 font-sans-modern max-w-2xl mx-auto">
            Exploring Advaita, Gita ethics, Buddhist mindfulness, and classical Indian thought—stripped of dogma, superstition, and commercial packaging.
          </p>

          {/* Owner Write Provision CTA */}
          <div className="mt-6">
            <button
              onClick={() => onNavigate('/publish?category=spirituality')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-zinc-950 font-bold text-xs sm:text-sm shadow-md transition-all cursor-pointer font-sans-modern"
            >
              <PenTool className="w-4 h-4" />
              <span>Write & Post Spirituality Story</span>
            </button>
          </div>
        </div>
      </section>

      {/* Daily Contemplation / Wisdom Card */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 -mt-8 mb-12">
        <div className="bg-white dark:bg-[#1C1C1E] rounded-3xl p-6 sm:p-8 border border-amber-500/30 shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-48 h-48 bg-amber-500/10 rounded-full blur-2xl pointer-events-none" />
          <div className="flex items-start gap-4">
            <Quote className="w-8 h-8 text-amber-500 shrink-0 mt-1" />
            <div>
              <span className="text-[11px] font-bold uppercase tracking-widest text-amber-600 dark:text-amber-400 font-sans-modern">
                Daily Contemplation • Bhagavad Gita 2.47
              </span>
              <p className="text-lg sm:text-xl font-serif-editorial italic text-zinc-900 dark:text-zinc-100 mt-2 leading-relaxed">
                "Karmanye vadhikaraste ma phaleshu kadachana — Your right is to the work alone, never to its fruit. Let not the fruit of action be your motive, nor let your attachment be to inaction."
              </p>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-3 font-sans-modern">
                Modern reading: The greatest antidote to workplace anxiety is falling in love with pure craft and releasing obsessive attachment to algorithmic validation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Subcategory Filter Tabs */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10">
        <div className="flex items-center justify-center sm:justify-start gap-2 overflow-x-auto pb-2 scrollbar-none">
          {subCategories.map((sub) => (
            <button
              key={sub.id}
              onClick={() => setSelectedSubCategory(sub.id)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap cursor-pointer ${
                selectedSubCategory === sub.id
                  ? 'bg-amber-500 text-zinc-950 font-bold shadow-md'
                  : 'bg-white dark:bg-zinc-800/80 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-700 border border-zinc-200 dark:border-zinc-700'
              }`}
            >
              {sub.label}
            </button>
          ))}
        </div>
      </section>

      {/* Featured Lead Story in Spirituality */}
      {featuredSpiritual && selectedSubCategory === 'all' && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
          <ContentCard
            article={featuredSpiritual}
            onRead={onReadArticle}
            onShare={onShareArticle}
            onToast={onToast}
            variant="horizontal"
          />
        </section>
      )}

      {/* Main Grid of Articles */}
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
