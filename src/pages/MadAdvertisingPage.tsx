import React, { useState, useEffect } from 'react';
import { Flame, Sparkles, Share2, PlusCircle, X, Send, Filter, CheckCircle2, PenTool, BookOpen } from 'lucide-react';
import { MemeCard } from '../components/MemeCard';
import { ContentCard } from '../components/ContentCard';
import { ContactStrip } from '../components/ContactStrip';
import { getAllArticles, getAllMemes, saveMeme } from '../utils/storage';
import { MemePost, Article } from '../types';

interface MadAdvertisingPageProps {
  onNavigate: (path: string) => void;
  onReadArticle: (slug: string) => void;
  onShareArticle: (article: Article) => void;
  onOpenMemeComments: (meme: MemePost) => void;
  onShareMeme: (title: string, url?: string) => void;
  onToast: (msg: string, type?: 'success' | 'error' | 'info') => void;
}

export const MadAdvertisingPage: React.FC<MadAdvertisingPageProps> = ({
  onNavigate,
  onReadArticle,
  onShareArticle,
  onOpenMemeComments,
  onShareMeme,
  onToast,
}) => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [submitModalOpen, setSubmitModalOpen] = useState(false);
  const [submissionTitle, setSubmissionTitle] = useState('');
  const [submissionBrand, setSubmissionBrand] = useState('');
  const [submissionCaption, setSubmissionCaption] = useState('');
  const [submissionCategory, setSubmissionCategory] = useState('Advertising Fails');
  const [memesList, setMemesList] = useState<MemePost[]>(() => getAllMemes());
  const [madArticles, setMadArticles] = useState<Article[]>(() =>
    getAllArticles().filter((a) => a.category === 'mad-advertising')
  );

  useEffect(() => {
    const handleContentUpdated = () => {
      setMemesList(getAllMemes());
      setMadArticles(getAllArticles().filter((a) => a.category === 'mad-advertising'));
    };
    window.addEventListener('sss_content_updated', handleContentUpdated);
    return () => window.removeEventListener('sss_content_updated', handleContentUpdated);
  }, []);

  const categories = [
    { id: 'all', label: 'All Ad Madness' },
    { id: 'Advertising Fails', label: 'Advertising Fails' },
    { id: 'Overpromises', label: 'Overpromises' },
    { id: 'Desi Marketing', label: 'Desi Marketing' },
    { id: 'Brand Madness', label: 'Brand Madness' },
    { id: 'WTF Ads', label: 'WTF Ads' },
    { id: 'Funny Campaigns', label: 'Funny Campaigns' },
  ];

  const filteredMemes = activeCategory === 'all'
    ? memesList
    : memesList.filter((m) => m.categoryTag === activeCategory);

  const handleSubmittal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!submissionTitle || !submissionCaption) {
      onToast('Please fill in title and caption', 'error');
      return;
    }

    const newMeme: MemePost = {
      id: `user-meme-${Date.now()}`,
      slug: submissionTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      title: submissionTitle.trim(),
      caption: submissionCaption.trim(),
      image: "https://images.unsplash.com/photo-1542744094-3a31f272c490?auto=format&fit=crop&q=80&w=800",
      brandOrSubject: submissionBrand.trim() || 'Indian Brand',
      categoryTag: submissionCategory as any,
      author: 'Community Contributor',
      date: 'Just now',
      likes: 1,
      commentsCount: 0,
      tags: ['CommunitySatire', 'DesiAd'],
      viralScore: '⚡ 8.5/10',
    };

    saveMeme(newMeme);
    setSubmitModalOpen(false);
    setSubmissionTitle('');
    setSubmissionBrand('');
    setSubmissionCaption('');
    onToast('Satire submitted! Posted to gallery.', 'success');
  };

  return (
    <div className="min-h-screen bg-[#FAF7F0] dark:bg-[#121212] text-[#171717] dark:text-zinc-100 transition-colors">
      
      {/* Header */}
      <section className="pt-12 pb-14 sm:pt-16 sm:pb-20 border-b border-zinc-200 dark:border-zinc-800 bg-linear-to-b from-red-500/10 via-[#FAF7F0] to-[#FAF7F0] dark:from-red-950/20 dark:via-[#121212] dark:to-[#121212]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-500/15 text-red-700 dark:text-red-300 text-xs sm:text-sm font-semibold tracking-wide font-sans-modern mb-6 shadow-2xs">
            <Flame className="w-4 h-4 text-red-500" />
            <span>Pillar Two: Satire, Brand Clichés & Desi Memes</span>
          </div>

          <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold font-serif-editorial text-[#171717] dark:text-zinc-50 tracking-tight max-w-3xl mx-auto">
            Mad Advertising
          </h1>

          <p className="mt-4 text-lg sm:text-xl text-zinc-600 dark:text-zinc-300 font-sans-modern max-w-xl mx-auto font-medium">
            Because sometimes advertising is funnier than comedy.
          </p>

          <p className="mt-3 text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 font-sans-modern max-w-2xl mx-auto">
            Dissecting billboard delusions, startup hyperbole, FMCG melodrama, and the glorious madness of Indian commercial culture.
          </p>

          {/* Owner & Community Actions */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={() => onNavigate('/publish?category=mad-advertising')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-xs sm:text-sm shadow-md hover:shadow-red-500/25 transition-all cursor-pointer font-sans-modern"
            >
              <PenTool className="w-4 h-4" />
              <span>Owner Post: Write Satire Article / Meme</span>
            </button>

            <button
              onClick={() => setSubmitModalOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white dark:bg-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-700 border border-zinc-300 dark:border-zinc-700 text-zinc-800 dark:text-zinc-200 font-bold text-xs sm:text-sm shadow-xs transition-all cursor-pointer font-sans-modern"
            >
              <PlusCircle className="w-4 h-4 text-red-500" />
              <span>Quick Community Submit</span>
            </button>
          </div>
        </div>
      </section>

      {/* Editorial Long-reads on Mad Advertising */}
      {madArticles.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 mb-12">
          <div className="bg-white dark:bg-[#1C1C1E] rounded-3xl p-6 sm:p-8 border border-zinc-200/80 dark:border-zinc-800 shadow-xl">
            <div className="flex items-center justify-between mb-6 pb-3 border-b border-zinc-100 dark:border-zinc-800">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-red-600 dark:text-red-400 font-sans-modern block">
                  Editorial Deep Dives
                </span>
                <h3 className="text-xl sm:text-2xl font-bold font-serif-editorial text-zinc-900 dark:text-zinc-50">
                  Featured Brand Roasts
                </h3>
              </div>
              <span className="text-xs text-zinc-400 font-sans-modern hidden sm:inline">
                Longform analysis & cultural satire
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {madArticles.map((art) => (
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
      )}

      {/* Category Filter Chips */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          <Filter className="w-4 h-4 text-zinc-400 shrink-0 mr-1" />
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                activeCategory === cat.id
                  ? 'bg-red-600 text-white font-bold shadow-xs'
                  : 'bg-white dark:bg-zinc-800/80 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-700 border border-zinc-200 dark:border-zinc-700'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </section>

      {/* Meme / Satire Responsive Grid with Interactive Discussions */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredMemes.map((meme) => (
            <MemeCard
              key={meme.id}
              meme={meme}
              onOpenComments={onOpenMemeComments}
              onShare={onShareMeme}
              onToast={onToast}
            />
          ))}
        </div>
      </section>

      {/* Quick Submit Satire Modal */}
      {submitModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
          <div
            className="bg-[#FAF7F0] dark:bg-[#1C1C1E] rounded-2xl border border-zinc-200 dark:border-zinc-800 w-full max-w-lg p-6 shadow-2xl text-[#171717] dark:text-zinc-100 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-4 border-b border-zinc-200 dark:border-zinc-800">
              <div className="flex items-center gap-2">
                <Flame className="w-5 h-5 text-red-500" />
                <h3 className="text-lg font-bold font-serif-editorial">Submit an Ad Roast / Meme</h3>
              </div>
              <button
                onClick={() => setSubmitModalOpen(false)}
                className="text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 p-1 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmittal} className="space-y-4 mt-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-400 mb-1 font-sans-modern">
                  Satire Headline *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. 5G SIM Card That Cures Back Pain"
                  value={submissionTitle}
                  onChange={(e) => setSubmissionTitle(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-sm outline-hidden focus:border-red-500 font-sans-modern"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-400 mb-1 font-sans-modern">
                    Brand / Subject
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Real Estate / FMCG"
                    value={submissionBrand}
                    onChange={(e) => setSubmissionBrand(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-sm outline-hidden focus:border-red-500 font-sans-modern"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-400 mb-1 font-sans-modern">
                    Category
                  </label>
                  <select
                    value={submissionCategory}
                    onChange={(e) => setSubmissionCategory(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-sm outline-hidden focus:border-red-500 font-sans-modern"
                  >
                    <option>Advertising Fails</option>
                    <option>Overpromises</option>
                    <option>Desi Marketing</option>
                    <option>Brand Madness</option>
                    <option>WTF Ads</option>
                    <option>Funny Campaigns</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-400 mb-1 font-sans-modern">
                  Witty Satirical Caption *
                </label>
                <textarea
                  required
                  rows={3}
                  placeholder="Explain why this ad or billboard is peak comedy..."
                  value={submissionCaption}
                  onChange={(e) => setSubmissionCaption(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-sm outline-hidden focus:border-red-500 font-sans-modern resize-y"
                />
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setSubmitModalOpen(false)}
                  className="px-4 py-2 text-xs font-semibold text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-800 rounded-xl cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-xs flex items-center gap-1.5 shadow-md cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Publish to Gallery</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Contact Strip */}
      <ContactStrip onNavigate={onNavigate} />

    </div>
  );
};
