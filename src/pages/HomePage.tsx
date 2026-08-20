import React, { useState, useEffect } from 'react';
import { ArrowRight, Compass, Flame, Shield, TrendingUp, Sparkles, MessageSquare, Clock, PenTool } from 'lucide-react';
import { Hero } from '../components/Hero';
import { FeaturedSection } from '../components/FeaturedSection';
import { ContentCard } from '../components/ContentCard';
import { MemeCard } from '../components/MemeCard';
import { ContactStrip } from '../components/ContactStrip';
import { getAllArticles, getAllMemes } from '../utils/storage';
import { Article, MemePost } from '../types';

interface HomePageProps {
  onNavigate: (path: string) => void;
  onReadArticle: (slug: string) => void;
  onShareArticle: (article: Article) => void;
  onOpenMemeComments: (meme: MemePost) => void;
  onShareMeme: (title: string, url?: string) => void;
  onToast: (msg: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  onReadArticle,
  onShareArticle,
  onOpenMemeComments,
  onShareMeme,
  onToast,
}) => {
  const [articles, setArticles] = useState<Article[]>(() => getAllArticles());
  const [memes, setMemes] = useState<MemePost[]>(() => getAllMemes());

  useEffect(() => {
    const handleContentUpdated = () => {
      setArticles(getAllArticles());
      setMemes(getAllMemes());
    };
    window.addEventListener('sss_content_updated', handleContentUpdated);
    return () => window.removeEventListener('sss_content_updated', handleContentUpdated);
  }, []);

  const spiritualityArticles = articles.filter((a) => a.category === 'spirituality');
  const madAdArticles = articles.filter((a) => a.category === 'mad-advertising');
  const politicsArticles = articles.filter((a) => a.category === 'politics');
  const mostDiscussedArticles = [...articles].sort((a, b) => b.commentsCount - a.commentsCount).slice(0, 3);
  const latestMemes = memes.slice(0, 3);

  const scrollToFeatured = () => {
    const el = document.getElementById('featured-section');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToDiscussed = () => {
    const el = document.getElementById('most-discussed-section');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#FAF7F0] dark:bg-[#121212] text-[#171717] dark:text-zinc-100 transition-colors">
      
      {/* 1. Hero Section */}
      <Hero
        onExploreClick={scrollToFeatured}
        onJoinConversationClick={scrollToDiscussed}
        onNavigateCategory={onNavigate}
      />

      {/* 2. Featured "What's Worth Talking About" */}
      <div id="featured-section">
        <FeaturedSection
          onReadArticle={onReadArticle}
          onNavigateCategory={onNavigate}
        />
      </div>

      {/* 3. Pillar 1: Spirituality Highlights */}
      <section className="py-12 sm:py-16 border-t border-zinc-200 dark:border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-amber-600 dark:text-amber-400 font-sans-modern mb-1">
                <Compass className="w-4 h-4" />
                <span>Pillar One</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold font-serif-editorial text-[#171717] dark:text-zinc-50">
                Spirituality Without Noise
              </h2>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-1 font-sans-modern">
                Ancient wisdom. Modern questions. Everyday life.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => onNavigate('/publish?category=spirituality')}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-500/15 hover:bg-amber-500 hover:text-zinc-950 text-amber-800 dark:text-amber-300 text-xs font-bold transition-all cursor-pointer"
                title="Write spirituality post"
              >
                <PenTool className="w-3.5 h-3.5" />
                <span>Write Story</span>
              </button>

              <button
                onClick={() => onNavigate('/spirituality')}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#171717] text-white dark:bg-zinc-100 dark:text-zinc-950 hover:bg-amber-600 dark:hover:bg-amber-400 text-xs sm:text-sm font-bold transition-all w-fit cursor-pointer"
              >
                <span>View All Stories</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {spiritualityArticles.slice(0, 3).map((art) => (
              <ContentCard
                key={art.id}
                article={art}
                onRead={onReadArticle}
                onShare={onShareArticle}
                onToast={onToast}
              />
            ))}
          </div>

        </div>
      </section>

      {/* 4. Pillar 2: Mad Advertising Memes & Satire */}
      <section className="py-12 sm:py-16 bg-zinc-100/70 dark:bg-[#18181B]/50 border-t border-zinc-200 dark:border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-red-600 dark:text-red-400 font-sans-modern mb-1">
                <Flame className="w-4 h-4" />
                <span>Pillar Two</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold font-serif-editorial text-[#171717] dark:text-zinc-50">
                Mad Advertising
              </h2>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-1 font-sans-modern">
                Because sometimes advertising is funnier than comedy.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => onNavigate('/publish?category=mad-advertising')}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-red-500/15 hover:bg-red-600 hover:text-white text-red-700 dark:text-red-300 text-xs font-bold transition-all cursor-pointer"
                title="Post ad roast"
              >
                <PenTool className="w-3.5 h-3.5" />
                <span>Post Roast</span>
              </button>

              <button
                onClick={() => onNavigate('/mad-advertising')}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs sm:text-sm font-bold transition-all w-fit cursor-pointer"
              >
                <span>Explore Memes & Roasts</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {latestMemes.map((meme) => (
              <MemeCard
                key={meme.id}
                meme={meme}
                onOpenComments={onOpenMemeComments}
                onShare={onShareMeme}
                onToast={onToast}
              />
            ))}
          </div>

        </div>
      </section>

      {/* 5. Pillar 3: Politics & Civic Reality */}
      <section className="py-12 sm:py-16 border-t border-zinc-200 dark:border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-zinc-600 dark:text-zinc-400 font-sans-modern mb-1">
                <Shield className="w-4 h-4" />
                <span>Pillar Three</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold font-serif-editorial text-[#171717] dark:text-zinc-50">
                Politics, Without the Noise
              </h2>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-1 font-sans-modern">
                Opinions, observations and conversations about the world around us.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => onNavigate('/publish?category=politics')}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-zinc-200 dark:bg-zinc-800 hover:bg-zinc-300 text-zinc-800 dark:text-zinc-200 text-xs font-bold transition-all cursor-pointer"
                title="Write political column"
              >
                <PenTool className="w-3.5 h-3.5" />
                <span>Write Column</span>
              </button>

              <button
                onClick={() => onNavigate('/politics')}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-950 hover:bg-amber-600 dark:hover:bg-amber-400 text-xs sm:text-sm font-bold transition-all w-fit cursor-pointer"
              >
                <span>View All Political Commentary</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {politicsArticles.slice(0, 3).map((art) => (
              <ContentCard
                key={art.id}
                article={art}
                onRead={onReadArticle}
                onShare={onShareArticle}
                onToast={onToast}
              />
            ))}
          </div>

        </div>
      </section>

      {/* 6. "Most Discussed" Community Conversations */}
      <section id="most-discussed-section" className="py-12 sm:py-16 bg-[#171717] text-white border-t border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-amber-400 font-sans-modern mb-1">
            <TrendingUp className="w-4 h-4" />
            <span>Community Dialogue</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-bold font-serif-editorial text-white mb-2">
            Most Discussed Stories
          </h2>
          <p className="text-sm text-zinc-400 mb-8 max-w-xl font-sans-modern">
            Where our readers are actively debating, laughing, and sharing insights.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {mostDiscussedArticles.map((art) => (
              <div
                key={art.id}
                onClick={() => onReadArticle(art.slug)}
                className="bg-zinc-900/90 rounded-2xl border border-zinc-800 hover:border-amber-500/50 p-6 flex flex-col justify-between transition-all duration-300 cursor-pointer group hover:-translate-y-1 shadow-lg"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-zinc-400 mb-3 font-sans-modern">
                    <span className="text-amber-400 font-bold uppercase tracking-wider text-[10px] bg-amber-500/10 px-2 py-0.5 rounded-full">
                      {art.category.replace('-', ' ')}
                    </span>
                    <span className="flex items-center gap-1 text-zinc-300 font-semibold">
                      <MessageSquare className="w-3.5 h-3.5 text-amber-400" />
                      {art.commentsCount} comments
                    </span>
                  </div>

                  <h3 className="text-lg font-bold font-serif-editorial text-white group-hover:text-amber-400 transition-colors leading-snug line-clamp-2">
                    {art.title}
                  </h3>

                  <p className="mt-3 text-xs sm:text-sm text-zinc-400 font-sans-modern line-clamp-2 leading-relaxed">
                    {art.excerpt}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-zinc-800/80 flex items-center justify-between text-xs text-zinc-400 font-sans-modern">
                  <span>By {art.author.name}</span>
                  <span className="text-amber-400 font-bold flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                    Join Debate <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 7. Contact Strip */}
      <ContactStrip onNavigate={onNavigate} />

    </div>
  );
};
