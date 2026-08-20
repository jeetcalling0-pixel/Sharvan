import React, { useState, useEffect } from 'react';
import { ArrowRight, Sparkles, Compass, Flame, Shield } from 'lucide-react';
import { getAllArticles } from '../utils/storage';
import { Article } from '../types';

interface FeaturedSectionProps {
  onReadArticle: (slug: string) => void;
  onNavigateCategory: (path: string) => void;
}

export const FeaturedSection: React.FC<FeaturedSectionProps> = ({
  onReadArticle,
  onNavigateCategory,
}) => {
  const [articles, setArticles] = useState<Article[]>(() => getAllArticles());

  useEffect(() => {
    const handleContentUpdated = () => {
      setArticles(getAllArticles());
    };
    window.addEventListener('sss_content_updated', handleContentUpdated);
    return () => window.removeEventListener('sss_content_updated', handleContentUpdated);
  }, []);

  // Find the top featured or first story for each of the 3 pillars
  const spiritualityHero = articles.find((a) => a.category === 'spirituality' && a.isFeatured) ||
    articles.find((a) => a.category === 'spirituality') || articles[0];

  const madAdHero = articles.find((a) => a.category === 'mad-advertising' && a.isFeatured) ||
    articles.find((a) => a.category === 'mad-advertising') || articles[1] || articles[0];

  const politicsHero = articles.find((a) => a.category === 'politics' && a.isFeatured) ||
    articles.find((a) => a.category === 'politics') || articles[2] || articles[0];

  const featuredItems = [
    {
      pillar: 'Spirituality',
      tagline: 'Ancient wisdom for modern chaos',
      icon: <Compass className="w-5 h-5 text-amber-500" />,
      accentColor: 'border-amber-500/40 hover:border-amber-500',
      badgeBg: 'bg-amber-500/15 text-amber-800 dark:text-amber-300 border-amber-500/30',
      buttonColor: 'bg-amber-500 hover:bg-amber-600 text-zinc-950',
      article: spiritualityHero,
      categoryPath: '/spirituality',
    },
    {
      pillar: 'Mad Advertising',
      tagline: 'Desi marketing madness & brand satire',
      icon: <Flame className="w-5 h-5 text-red-500" />,
      accentColor: 'border-red-500/40 hover:border-red-500',
      badgeBg: 'bg-red-500/15 text-red-700 dark:text-red-400 border-red-500/30',
      buttonColor: 'bg-red-600 hover:bg-red-700 text-white',
      article: madAdHero,
      categoryPath: '/mad-advertising',
    },
    {
      pillar: 'Politics & Reality',
      tagline: 'Democratic commentary without shouting',
      icon: <Shield className="w-5 h-5 text-zinc-600 dark:text-zinc-300" />,
      accentColor: 'border-zinc-500/40 hover:border-zinc-500',
      badgeBg: 'bg-zinc-800/10 dark:bg-zinc-700/40 text-zinc-800 dark:text-zinc-200 border-zinc-500/30',
      buttonColor: 'bg-zinc-900 hover:bg-zinc-800 dark:bg-zinc-100 dark:hover:bg-zinc-200 text-white dark:text-zinc-950',
      article: politicsHero,
      categoryPath: '/politics',
    },
  ];

  return (
    <section className="py-12 sm:py-16 bg-[#FAF7F0] dark:bg-[#121212]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 pb-4 border-b border-zinc-200 dark:border-zinc-800 gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-amber-600 dark:text-amber-400 font-sans-modern mb-1.5">
              <Sparkles className="w-4 h-4" />
              <span>Editorial Spotlight</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#171717] dark:text-zinc-50 font-serif-editorial tracking-tight">
              What's Worth Talking About
            </h2>
          </div>
          <p className="text-sm text-zinc-600 dark:text-zinc-400 max-w-md font-sans-modern">
            Three foundational lenses to decode contemporary India: inner clarity, commercial satire, and civic reality.
          </p>
        </div>

        {/* 3 Featured Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {featuredItems.map((item, idx) => (
            <div
              key={idx}
              className={`group flex flex-col justify-between bg-white dark:bg-[#1C1C1E] rounded-2xl border ${item.accentColor} overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300`}
            >
              {/* Image with zoom */}
              <div className="relative h-60 overflow-hidden bg-zinc-100 dark:bg-zinc-800">
                <img
                  src={item.article.image}
                  alt={item.article.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/20 to-transparent pointer-events-none" />
                
                {/* Top Badge */}
                <div className="absolute top-4 left-4 flex items-center gap-2">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider backdrop-blur-md border ${item.badgeBg}`}>
                    {item.pillar}
                  </span>
                </div>

                {/* Bottom subtitle inside image overlay */}
                <div className="absolute bottom-3 left-4 right-4 text-white">
                  <span className="text-[11px] font-medium text-amber-300 font-sans-modern">
                    {item.article.subCategory} • {item.article.readingTime}
                  </span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 flex flex-col justify-between flex-1">
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold text-[#171717] dark:text-zinc-50 group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors font-serif-editorial leading-snug">
                    {item.article.title}
                  </h3>
                  <p className="mt-3 text-sm text-zinc-600 dark:text-zinc-400 font-sans-modern line-clamp-3 leading-relaxed">
                    {item.article.excerpt}
                  </p>
                </div>

                {/* Card Action Buttons */}
                <div className="mt-6 pt-4 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between gap-3">
                  <button
                    onClick={() => onReadArticle(item.article.slug)}
                    className={`flex-1 py-2.5 px-4 rounded-xl font-bold text-xs sm:text-sm transition-all flex items-center justify-center gap-1.5 shadow-xs cursor-pointer ${item.buttonColor}`}
                  >
                    <span>Read Story</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => onNavigateCategory(item.categoryPath)}
                    className="py-2.5 px-3 rounded-xl border border-zinc-200 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-xs font-semibold transition-colors cursor-pointer"
                    title={`View all in ${item.pillar}`}
                  >
                    All {item.pillar.split(' ')[0]}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
