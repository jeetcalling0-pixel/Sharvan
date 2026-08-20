import React, { useState } from 'react';
import {
  PenTool,
  Compass,
  Flame,
  Shield,
  Sparkles,
  Image as ImageIcon,
  CheckCircle2,
  Eye,
  Plus,
  Trash2,
  Edit3,
  Layers,
  ArrowRight,
  BookOpen,
  Quote,
  Clock,
  RotateCcw,
  Send,
  Sliders,
  Check
} from 'lucide-react';
import { Article, MemePost, CategoryType } from '../types';
import { AUTHORS, SAMPLE_ARTICLES, SAMPLE_MEMES } from '../data/siteData';
import { getAllArticles, saveArticle, deleteArticle, getAllMemes, saveMeme, deleteMeme, resetToDefaultContent } from '../utils/storage';
import { ContentCard } from '../components/ContentCard';
import { MemeCard } from '../components/MemeCard';

interface PublishStudioPageProps {
  initialCategory?: CategoryType | 'memes';
  onNavigate: (path: string) => void;
  onReadArticle: (slug: string) => void;
  onToast: (msg: string, type?: 'success' | 'error' | 'info') => void;
}

const CURATED_IMAGE_PRESETS = {
  spirituality: [
    { label: 'Morning Ghats Stillness', url: 'https://images.unsplash.com/photo-1545205597-3d9d02c29597?auto=format&fit=crop&q=80&w=1200' },
    { label: 'Mountain Solitude & Dawn', url: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&q=80&w=1200' },
    { label: 'Ancient Courtyard Meditation', url: 'https://images.unsplash.com/photo-1518241353330-0f7941c2d9b5?auto=format&fit=crop&q=80&w=1200' },
    { label: 'Deep Forest River Contemplation', url: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&q=80&w=1200' },
    { label: 'Temple Lamp & Lotus', url: 'https://images.unsplash.com/photo-1609137144822-473d09a15f06?auto=format&fit=crop&q=80&w=1200' },
  ],
  'mad-advertising': [
    { label: 'Highway Billboard & City Skyline', url: 'https://images.unsplash.com/photo-1542744094-3a31f272c490?auto=format&fit=crop&q=80&w=1200' },
    { label: 'Startup Pitch & Brainstorming', url: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80&w=1200' },
    { label: 'Supermarket Shelf & Packaging Madness', url: 'https://images.unsplash.com/photo-1578916171728-46686eac8d58?auto=format&fit=crop&q=80&w=1200' },
    { label: 'Neon Sign & Creative Agency', url: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&q=80&w=1200' },
    { label: 'Desi Street Brand Signs', url: 'https://images.unsplash.com/photo-1527661591475-527312dd65f5?auto=format&fit=crop&q=80&w=1200' },
  ],
  politics: [
    { label: 'Democratic Assembly & Civic Forum', url: 'https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&q=80&w=1200' },
    { label: 'Urban Metro & Citizen Crowds', url: 'https://images.unsplash.com/photo-1577495508048-b635879837f1?auto=format&fit=crop&q=80&w=1200' },
    { label: 'Digital Public Infrastructure & Code', url: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=1200' },
    { label: 'Voting Booth & Democratic Rights', url: 'https://images.unsplash.com/photo-1540910419892-4a36d2c3266c?auto=format&fit=crop&q=80&w=1200' },
    { label: 'Newspaper & Morning Coffee Reflection', url: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&q=80&w=1200' },
  ],
};

export const PublishStudioPage: React.FC<PublishStudioPageProps> = ({
  initialCategory = 'spirituality',
  onNavigate,
  onReadArticle,
  onToast,
}) => {
  // Main Navigation Tabs within Studio:
  // 'spirituality' | 'mad-advertising' | 'politics' | 'manage'
  const [activeTab, setActiveTab] = useState<string>(
    initialCategory === 'memes' ? 'mad-advertising' : initialCategory
  );

  // Mad advertising mode: 'article' or 'meme'
  const [madAdType, setMadAdType] = useState<'article' | 'meme'>(
    initialCategory === 'memes' ? 'meme' : 'article'
  );

  // Editing existing item ID (if any)
  const [editingArticleId, setEditingArticleId] = useState<string | null>(null);
  const [editingMemeId, setEditingMemeId] = useState<string | null>(null);

  // Article Form State
  const [articleTitle, setArticleTitle] = useState('');
  const [articleSubtitle, setArticleSubtitle] = useState('');
  const [articleExcerpt, setArticleExcerpt] = useState('');
  const [articleCategory, setArticleCategory] = useState<CategoryType>('spirituality');
  const [articleSubCategory, setArticleSubCategory] = useState('Modern Philosophy');
  const [articleContentRaw, setArticleContentRaw] = useState('');
  const [articlePullQuote, setArticlePullQuote] = useState('');
  const [articleImage, setArticleImage] = useState(CURATED_IMAGE_PRESETS.spirituality[0].url);
  const [articleImageCaption, setArticleImageCaption] = useState('');
  const [articleAuthorKey, setArticleAuthorKey] = useState<'priya' | 'aditya' | 'raghav' | 'meera'>('priya');
  const [articleTagsRaw, setArticleTagsRaw] = useState('Philosophy, Gita, Mindfulness, Wisdom');
  const [articleIsOpinion, setArticleIsOpinion] = useState(false);
  const [articleIsFeatured, setArticleIsFeatured] = useState(false);
  const [previewMode, setPreviewMode] = useState(false);

  // Meme Form State
  const [memeTitle, setMemeTitle] = useState('');
  const [memeCaption, setMemeCaption] = useState('');
  const [memeBrandOrSubject, setMemeBrandOrSubject] = useState('FMCG & Startup Ads');
  const [memeCategoryTag, setMemeCategoryTag] = useState<
    'Advertising Fails' | 'Overpromises' | 'Desi Marketing' | 'Brand Madness' | 'WTF Ads' | 'Funny Campaigns'
  >('Advertising Fails');
  const [memeImage, setMemeImage] = useState(CURATED_IMAGE_PRESETS['mad-advertising'][0].url);
  const [memeAuthor, setMemeAuthor] = useState('Aditya Sharma');
  const [memeTagsRaw, setMemeTagsRaw] = useState('BrandMadness, DesiAd, Satire');
  const [memeViralScore, setMemeViralScore] = useState('🔥 9.5/10');

  // Management State
  const [manageCategoryFilter, setManageCategoryFilter] = useState<string>('all');
  const [allArticlesList, setAllArticlesList] = useState<Article[]>(() => getAllArticles());
  const [allMemesList, setAllMemesList] = useState<MemePost[]>(() => getAllMemes());

  const refreshLists = () => {
    setAllArticlesList(getAllArticles());
    setAllMemesList(getAllMemes());
  };

  // Helper to switch tab
  const handleSelectTab = (tab: string) => {
    setActiveTab(tab);
    setPreviewMode(false);
    if (tab === 'spirituality') {
      setArticleCategory('spirituality');
      setArticleSubCategory('Modern Philosophy');
      setArticleAuthorKey('priya');
      setArticleImage(CURATED_IMAGE_PRESETS.spirituality[0].url);
    } else if (tab === 'mad-advertising') {
      setArticleCategory('mad-advertising');
      setArticleSubCategory('Brand Analysis');
      setArticleAuthorKey('aditya');
      setArticleImage(CURATED_IMAGE_PRESETS['mad-advertising'][0].url);
    } else if (tab === 'politics') {
      setArticleCategory('politics');
      setArticleSubCategory('Democratic Affairs');
      setArticleAuthorKey('raghav');
      setArticleImage(CURATED_IMAGE_PRESETS.politics[0].url);
    }
  };

  // Calculate estimated reading time
  const estimateReadingTime = (text: string): string => {
    const words = text.trim().split(/\s+/).filter(Boolean).length;
    const minutes = Math.max(1, Math.ceil(words / 200));
    return `${minutes} min read`;
  };

  // Generate safe slug
  const generateSlug = (title: string): string => {
    return title
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-');
  };

  // Handle Save Article
  const handlePublishArticle = (e: React.FormEvent) => {
    e.preventDefault();

    if (!articleTitle.trim()) {
      onToast('Please provide an article title', 'error');
      return;
    }
    if (!articleExcerpt.trim()) {
      onToast('Please write a brief excerpt', 'error');
      return;
    }
    if (!articleContentRaw.trim()) {
      onToast('Please write your article content paragraphs', 'error');
      return;
    }

    const paragraphs = articleContentRaw
      .split(/\n\s*\n/)
      .map((p) => p.trim())
      .filter(Boolean);

    const tags = articleTagsRaw
      .split(',')
      .map((t) => t.trim().replace(/^#/, ''))
      .filter(Boolean);

    const author = AUTHORS[articleAuthorKey] || AUTHORS.aditya;

    const baseSlug = generateSlug(articleTitle);
    const existing = allArticlesList.find((a) => a.id === editingArticleId);

    const articleToSave: Article = {
      id: editingArticleId || `art-${Date.now()}`,
      slug: existing ? existing.slug : `${baseSlug}-${Date.now().toString().slice(-4)}`,
      title: articleTitle.trim(),
      subtitle: articleSubtitle.trim() || undefined,
      excerpt: articleExcerpt.trim(),
      content: paragraphs,
      image: articleImage.trim() || CURATED_IMAGE_PRESETS[articleCategory][0].url,
      imageCaption: articleImageCaption.trim() || undefined,
      category: articleCategory,
      subCategory: articleSubCategory.trim() || 'General',
      author,
      date: new Date().toLocaleDateString('en-IN', { month: 'short', day: 'numeric', year: 'numeric' }),
      readingTime: estimateReadingTime(articleContentRaw),
      tags: tags.length > 0 ? tags : ['Editorial'],
      isFeatured: articleIsFeatured,
      isOpinion: articleCategory === 'politics' ? articleIsOpinion : false,
      likesCount: existing ? existing.likesCount : 1,
      commentsCount: existing ? existing.commentsCount : 0,
      pullQuote: articlePullQuote.trim() || undefined,
    };

    saveArticle(articleToSave);
    refreshLists();
    onToast(
      editingArticleId ? 'Article updated successfully!' : `Published on ${articleCategory.replace('-', ' ')} page!`,
      'success'
    );

    // Reset Form
    setEditingArticleId(null);
    setArticleTitle('');
    setArticleSubtitle('');
    setArticleExcerpt('');
    setArticleContentRaw('');
    setArticlePullQuote('');
    setArticleImageCaption('');
  };

  // Handle Save Meme
  const handlePublishMeme = (e: React.FormEvent) => {
    e.preventDefault();

    if (!memeTitle.trim() || !memeCaption.trim()) {
      onToast('Please provide both a title and witty roast caption', 'error');
      return;
    }

    const tags = memeTagsRaw
      .split(',')
      .map((t) => t.trim().replace(/^#/, ''))
      .filter(Boolean);

    const baseSlug = generateSlug(memeTitle);
    const existing = allMemesList.find((m) => m.id === editingMemeId);

    const memeToSave: MemePost = {
      id: editingMemeId || `meme-${Date.now()}`,
      slug: existing ? existing.slug : `${baseSlug}-${Date.now().toString().slice(-4)}`,
      title: memeTitle.trim(),
      caption: memeCaption.trim(),
      image: memeImage.trim() || CURATED_IMAGE_PRESETS['mad-advertising'][0].url,
      brandOrSubject: memeBrandOrSubject.trim() || 'Indian Marketing',
      categoryTag: memeCategoryTag,
      author: memeAuthor.trim() || 'Aditya Sharma',
      date: 'Just now',
      likes: existing ? existing.likes : 1,
      commentsCount: existing ? existing.commentsCount : 0,
      tags: tags.length > 0 ? tags : ['MadAdvertising', 'Satire'],
      viralScore: memeViralScore.trim() || '⚡ 9.0/10',
    };

    saveMeme(memeToSave);
    refreshLists();
    onToast(
      editingMemeId ? 'Satire post updated!' : 'Satire meme published on Mad Advertising page!',
      'success'
    );

    // Reset Form
    setEditingMemeId(null);
    setMemeTitle('');
    setMemeCaption('');
    setMemeBrandOrSubject('');
  };

  // Populate Article for Editing
  const startEditArticle = (art: Article) => {
    setEditingArticleId(art.id);
    setActiveTab(art.category);
    setArticleTitle(art.title);
    setArticleSubtitle(art.subtitle || '');
    setArticleExcerpt(art.excerpt);
    setArticleCategory(art.category);
    setArticleSubCategory(art.subCategory);
    setArticleContentRaw(art.content.join('\n\n'));
    setArticlePullQuote(art.pullQuote || '');
    setArticleImage(art.image);
    setArticleImageCaption(art.imageCaption || '');
    setArticleTagsRaw(art.tags.join(', '));
    setArticleIsOpinion(Boolean(art.isOpinion));
    setArticleIsFeatured(Boolean(art.isFeatured));

    // match author key
    if (art.author.name.includes('Priya')) setArticleAuthorKey('priya');
    else if (art.author.name.includes('Raghav')) setArticleAuthorKey('raghav');
    else if (art.author.name.includes('Meera')) setArticleAuthorKey('meera');
    else setArticleAuthorKey('aditya');

    window.scrollTo({ top: 0, behavior: 'smooth' });
    onToast(`Editing "${art.title}"`, 'info');
  };

  // Populate Meme for Editing
  const startEditMeme = (meme: MemePost) => {
    setEditingMemeId(meme.id);
    setActiveTab('mad-advertising');
    setMadAdType('meme');
    setMemeTitle(meme.title);
    setMemeCaption(meme.caption);
    setMemeBrandOrSubject(meme.brandOrSubject);
    setMemeCategoryTag(meme.categoryTag);
    setMemeImage(meme.image);
    setMemeAuthor(meme.author);
    setMemeTagsRaw(meme.tags.join(', '));
    setMemeViralScore(meme.viralScore || '🔥 9.0/10');

    window.scrollTo({ top: 0, behavior: 'smooth' });
    onToast(`Editing meme "${meme.title}"`, 'info');
  };

  // Delete Article
  const handleDeleteArticle = (id: string, title: string) => {
    if (confirm(`Are you sure you want to remove "${title}"?`)) {
      deleteArticle(id);
      refreshLists();
      onToast('Article removed', 'info');
    }
  };

  // Delete Meme
  const handleDeleteMeme = (id: string, title: string) => {
    if (confirm(`Are you sure you want to remove "${title}"?`)) {
      deleteMeme(id);
      refreshLists();
      onToast('Satire post removed', 'info');
    }
  };

  // Restore Defaults
  const handleRestoreDefaults = () => {
    if (confirm('Reset content back to original editorial defaults? Custom created stories will be replaced.')) {
      resetToDefaultContent();
      refreshLists();
      onToast('Restored default editorial content', 'success');
    }
  };

  // Preview dummy article
  const previewArticle: Article = {
    id: editingArticleId || 'preview-temp',
    slug: 'preview',
    title: articleTitle || 'Your Compelling Headline Will Appear Here',
    subtitle: articleSubtitle || undefined,
    excerpt: articleExcerpt || 'Your captivating article summary and excerpt will be displayed here for readers...',
    content: articleContentRaw ? articleContentRaw.split(/\n\s*\n/).filter(Boolean) : ['Write your thoughtful paragraphs in the editor on the left to see the live layout.'],
    image: articleImage || CURATED_IMAGE_PRESETS[articleCategory][0].url,
    imageCaption: articleImageCaption || undefined,
    category: articleCategory,
    subCategory: articleSubCategory,
    author: AUTHORS[articleAuthorKey] || AUTHORS.aditya,
    date: 'Today',
    readingTime: estimateReadingTime(articleContentRaw || 'Sample'),
    tags: articleTagsRaw ? articleTagsRaw.split(',').map((t) => t.trim()) : ['Story'],
    likesCount: 12,
    commentsCount: 3,
    isOpinion: articleIsOpinion,
    pullQuote: articlePullQuote || undefined,
  };

  return (
    <div className="min-h-screen bg-[#FAF7F0] dark:bg-[#121212] text-[#171717] dark:text-zinc-100 transition-colors pb-20">
      
      {/* Studio Banner Header */}
      <section className="pt-10 pb-8 sm:pt-14 sm:pb-12 border-b border-zinc-200 dark:border-zinc-800 bg-linear-to-b from-amber-500/15 via-[#FAF7F0] to-[#FAF7F0] dark:from-amber-950/30 dark:via-[#121212] dark:to-[#121212]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 text-amber-900 dark:text-amber-300 text-xs font-bold font-sans-modern mb-3">
                <PenTool className="w-3.5 h-3.5" />
                <span>Owner & Editor CMS Studio</span>
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black font-serif-editorial text-[#171717] dark:text-zinc-50 tracking-tight">
                Write & Publish Content
              </h1>
              <p className="mt-2 text-sm sm:text-base text-zinc-600 dark:text-zinc-400 font-sans-modern max-w-2xl">
                Create and publish separate stories directly to the <strong>Spirituality</strong>, <strong>Mad Advertising</strong>, and <strong>Politics</strong> sections with full visitor interaction and social sharing.
              </p>
            </div>

            {/* Quick Actions */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => handleSelectTab('manage')}
                className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-all cursor-pointer ${
                  activeTab === 'manage'
                    ? 'bg-[#171717] text-amber-400 dark:bg-zinc-100 dark:text-zinc-950 shadow-md'
                    : 'bg-white dark:bg-zinc-800 border border-zinc-300 dark:border-zinc-700 text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100'
                }`}
              >
                <Layers className="w-4 h-4" />
                <span>Manage Stories ({allArticlesList.length + allMemesList.length})</span>
              </button>
            </div>
          </div>

          {/* Section Navigation Tabs */}
          <div className="flex items-center gap-2 mt-8 overflow-x-auto pb-1 scrollbar-none">
            {[
              {
                id: 'spirituality',
                label: 'Spirituality Writer',
                desc: 'Philosophy & Stillness',
                icon: <Compass className="w-4 h-4 text-amber-500" />,
                activeColor: 'bg-amber-500 text-zinc-950',
              },
              {
                id: 'mad-advertising',
                label: 'Mad Advertising Studio',
                desc: 'Memes & Ad Roasts',
                icon: <Flame className="w-4 h-4 text-red-500" />,
                activeColor: 'bg-red-600 text-white',
              },
              {
                id: 'politics',
                label: 'Politics Columnist',
                desc: 'Democratic Commentary',
                icon: <Shield className="w-4 h-4 text-zinc-600 dark:text-zinc-300" />,
                activeColor: 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950',
              },
              {
                id: 'manage',
                label: 'Content Library & Archives',
                desc: 'Edit & Review All',
                icon: <Layers className="w-4 h-4 text-emerald-500" />,
                activeColor: 'bg-emerald-600 text-white',
              },
            ].map((tab) => {
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => handleSelectTab(tab.id)}
                  className={`flex items-center gap-2.5 px-4 py-3 rounded-2xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap cursor-pointer border ${
                    isSelected
                      ? `${tab.activeColor} border-transparent shadow-md`
                      : 'bg-white dark:bg-zinc-800/80 text-zinc-700 dark:text-zinc-300 border-zinc-200 dark:border-zinc-700 hover:bg-zinc-50 dark:hover:bg-zinc-700'
                  }`}
                >
                  {tab.icon}
                  <div className="text-left">
                    <span className="block font-sans-modern">{tab.label}</span>
                    <span className="text-[10px] font-normal opacity-80 block">{tab.desc}</span>
                  </div>
                </button>
              );
            })}
          </div>

        </div>
      </section>

      {/* Main Studio Workspace */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        
        {/* ================= 1. MANAGE TAB ================= */}
        {activeTab === 'manage' && (
          <div className="space-y-8 animate-in fade-in duration-200">
            <div className="bg-white dark:bg-[#1C1C1E] rounded-3xl p-6 sm:p-8 border border-zinc-200 dark:border-zinc-800 shadow-sm">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-zinc-200 dark:border-zinc-800 gap-4">
                <div>
                  <h2 className="text-2xl font-bold font-serif-editorial text-zinc-900 dark:text-zinc-50">
                    Published Content Directory
                  </h2>
                  <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 font-sans-modern mt-1">
                    Manage all articles, opinion pieces, and satire memes currently live on the website.
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={handleRestoreDefaults}
                    className="px-3.5 py-2 text-xs font-semibold rounded-xl bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-zinc-700 dark:text-zinc-300 flex items-center gap-1.5 transition-colors cursor-pointer"
                    title="Restore sample articles"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Reset Defaults</span>
                  </button>
                </div>
              </div>

              {/* Filter Tabs */}
              <div className="flex items-center gap-2 my-6 overflow-x-auto pb-2 scrollbar-none">
                {[
                  { id: 'all', label: `All Content (${allArticlesList.length + allMemesList.length})` },
                  { id: 'spirituality', label: `Spirituality (${allArticlesList.filter((a) => a.category === 'spirituality').length})` },
                  { id: 'mad-advertising', label: `Mad Advertising (${allArticlesList.filter((a) => a.category === 'mad-advertising').length + allMemesList.length})` },
                  { id: 'politics', label: `Politics (${allArticlesList.filter((a) => a.category === 'politics').length})` },
                  { id: 'memes', label: `Memes Gallery (${allMemesList.length})` },
                ].map((f) => (
                  <button
                    key={f.id}
                    onClick={() => setManageCategoryFilter(f.id)}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      manageCategoryFilter === f.id
                        ? 'bg-amber-500 text-zinc-950 shadow-xs'
                        : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>

              {/* Articles Table / Cards */}
              <div className="space-y-4">
                <h3 className="text-sm font-bold uppercase tracking-wider text-zinc-400 font-sans-modern">
                  Articles & Opinion Columns ({allArticlesList.length})
                </h3>

                <div className="divide-y divide-zinc-200 dark:divide-zinc-800 border border-zinc-200 dark:border-zinc-800 rounded-2xl overflow-hidden bg-zinc-50/50 dark:bg-zinc-900/30">
                  {allArticlesList
                    .filter((a) =>
                      manageCategoryFilter === 'all'
                        ? true
                        : manageCategoryFilter === 'memes'
                        ? false
                        : a.category === manageCategoryFilter
                    )
                    .map((art) => (
                      <div
                        key={art.id}
                        className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-white dark:hover:bg-zinc-800/40 transition-colors"
                      >
                        <div className="flex items-start gap-3.5">
                          <img
                            src={art.image}
                            alt={art.title}
                            className="w-16 h-16 rounded-xl object-cover border border-zinc-200 dark:border-zinc-700 shrink-0"
                          />
                          <div>
                            <div className="flex items-center gap-2 flex-wrap mb-1">
                              <span
                                className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                                  art.category === 'spirituality'
                                    ? 'bg-amber-500/20 text-amber-800 dark:text-amber-300'
                                    : art.category === 'mad-advertising'
                                    ? 'bg-red-500/20 text-red-700 dark:text-red-300'
                                    : 'bg-zinc-200 dark:bg-zinc-700 text-zinc-800 dark:text-zinc-200'
                                }`}
                              >
                                {art.category.replace('-', ' ')}
                              </span>
                              <span className="text-xs text-zinc-500 dark:text-zinc-400 font-medium">
                                {art.subCategory} • {art.date}
                              </span>
                              {art.isOpinion && (
                                <span className="text-[10px] bg-zinc-900 text-amber-300 dark:bg-zinc-100 dark:text-zinc-900 px-1.5 py-0.5 rounded-md font-bold">
                                  Opinion
                                </span>
                              )}
                            </div>
                            <h4 className="text-base font-bold font-serif-editorial text-zinc-900 dark:text-zinc-100">
                              {art.title}
                            </h4>
                            <p className="text-xs text-zinc-500 dark:text-zinc-400 line-clamp-1 font-sans-modern mt-0.5">
                              {art.excerpt}
                            </p>
                          </div>
                        </div>

                        {/* Action buttons */}
                        <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
                          <button
                            onClick={() => onReadArticle(art.slug)}
                            className="px-3 py-1.5 bg-zinc-200 dark:bg-zinc-800 hover:bg-amber-500 hover:text-zinc-950 text-zinc-700 dark:text-zinc-300 rounded-lg text-xs font-semibold transition-all cursor-pointer flex items-center gap-1"
                          >
                            <Eye className="w-3.5 h-3.5" />
                            <span>View Live</span>
                          </button>
                          <button
                            onClick={() => startEditArticle(art)}
                            className="px-3 py-1.5 bg-amber-500/20 hover:bg-amber-500 text-amber-900 dark:text-amber-300 hover:text-zinc-950 rounded-lg text-xs font-semibold transition-all cursor-pointer flex items-center gap-1"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                            <span>Edit</span>
                          </button>
                          <button
                            onClick={() => handleDeleteArticle(art.id, art.title)}
                            className="p-1.5 text-zinc-400 hover:text-red-500 hover:bg-red-500/10 rounded-lg transition-colors cursor-pointer"
                            title="Delete article"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                </div>

                {/* Memes Table */}
                {(manageCategoryFilter === 'all' || manageCategoryFilter === 'mad-advertising' || manageCategoryFilter === 'memes') && (
                  <div className="pt-6">
                    <h3 className="text-sm font-bold uppercase tracking-wider text-zinc-400 font-sans-modern mb-3">
                      Satire Memes & Roasts Gallery ({allMemesList.length})
                    </h3>

                    <div className="divide-y divide-zinc-200 dark:divide-zinc-800 border border-zinc-200 dark:border-zinc-800 rounded-2xl overflow-hidden bg-zinc-50/50 dark:bg-zinc-900/30">
                      {allMemesList.map((meme) => (
                        <div
                          key={meme.id}
                          className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-white dark:hover:bg-zinc-800/40 transition-colors"
                        >
                          <div className="flex items-start gap-3.5">
                            <img
                              src={meme.image}
                              alt={meme.title}
                              className="w-16 h-16 rounded-xl object-cover border border-zinc-200 dark:border-zinc-700 shrink-0"
                            />
                            <div>
                              <div className="flex items-center gap-2 mb-1">
                                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-red-500/20 text-red-700 dark:text-red-300">
                                  {meme.categoryTag}
                                </span>
                                <span className="text-xs text-zinc-500 dark:text-zinc-400">
                                  {meme.brandOrSubject} • {meme.likes} Likes
                                </span>
                              </div>
                              <h4 className="text-base font-bold font-serif-editorial text-zinc-900 dark:text-zinc-100">
                                {meme.title}
                              </h4>
                              <p className="text-xs text-zinc-500 dark:text-zinc-400 italic line-clamp-1 mt-0.5">
                                "{meme.caption}"
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
                            <button
                              onClick={() => onNavigate('/mad-advertising')}
                              className="px-3 py-1.5 bg-zinc-200 dark:bg-zinc-800 hover:bg-red-600 hover:text-white text-zinc-700 dark:text-zinc-300 rounded-lg text-xs font-semibold transition-all cursor-pointer flex items-center gap-1"
                            >
                              <Eye className="w-3.5 h-3.5" />
                              <span>View in Gallery</span>
                            </button>
                            <button
                              onClick={() => startEditMeme(meme)}
                              className="px-3 py-1.5 bg-red-500/20 hover:bg-red-600 text-red-700 dark:text-red-300 hover:text-white rounded-lg text-xs font-semibold transition-all cursor-pointer flex items-center gap-1"
                            >
                              <Edit3 className="w-3.5 h-3.5" />
                              <span>Edit</span>
                            </button>
                            <button
                              onClick={() => handleDeleteMeme(meme.id, meme.title)}
                              className="p-1.5 text-zinc-400 hover:text-red-500 hover:bg-red-500/10 rounded-lg transition-colors cursor-pointer"
                              title="Delete meme"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

              </div>
            </div>
          </div>
        )}

        {/* ================= 2. MAD ADVERTISING SPECIFIC MEME TOGGLE ================= */}
        {activeTab === 'mad-advertising' && (
          <div className="mb-6 flex items-center justify-center sm:justify-start gap-2 bg-white dark:bg-[#1C1C1E] p-1.5 rounded-2xl border border-zinc-200 dark:border-zinc-800 w-fit">
            <button
              onClick={() => setMadAdType('article')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                madAdType === 'article'
                  ? 'bg-red-600 text-white shadow-xs'
                  : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              <span>Longform Brand Roast Article</span>
            </button>
            <button
              onClick={() => setMadAdType('meme')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                madAdType === 'meme'
                  ? 'bg-red-600 text-white shadow-xs'
                  : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900'
              }`}
            >
              <Flame className="w-4 h-4" />
              <span>Ad Satire Meme / Billboard Roast</span>
            </button>
          </div>
        )}

        {/* ================= 3. MEME WRITER FORM ================= */}
        {activeTab === 'mad-advertising' && madAdType === 'meme' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-in fade-in duration-200">
            {/* Form */}
            <div className="lg:col-span-7 bg-white dark:bg-[#1C1C1E] rounded-3xl p-6 sm:p-8 border border-red-500/30 shadow-md space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-zinc-200 dark:border-zinc-800">
                <div className="flex items-center gap-2">
                  <Flame className="w-5 h-5 text-red-500" />
                  <h3 className="text-xl font-bold font-serif-editorial">
                    {editingMemeId ? 'Edit Satire Post' : 'Create New Ad Satire / Meme'}
                  </h3>
                </div>
                {editingMemeId && (
                  <button
                    onClick={() => {
                      setEditingMemeId(null);
                      setMemeTitle('');
                      setMemeCaption('');
                    }}
                    className="text-xs text-zinc-400 hover:text-zinc-600"
                  >
                    Cancel Edit
                  </button>
                )}
              </div>

              <form onSubmit={handlePublishMeme} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-400 mb-1 font-sans-modern">
                    Meme / Roast Headline *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. '15 Minutes from Airport' (If you take a Fighter Jet)"
                    value={memeTitle}
                    onChange={(e) => setMemeTitle(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-[#FAF7F0]/60 dark:bg-zinc-900 text-sm outline-hidden focus:border-red-500 font-sans-modern"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-400 mb-1 font-sans-modern">
                      Brand / Subject Roasted *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Real Estate Builders, 10-Min Delivery, EdTech"
                      value={memeBrandOrSubject}
                      onChange={(e) => setMemeBrandOrSubject(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-[#FAF7F0]/60 dark:bg-zinc-900 text-sm outline-hidden focus:border-red-500 font-sans-modern"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-400 mb-1 font-sans-modern">
                      Satire Category *
                    </label>
                    <select
                      value={memeCategoryTag}
                      onChange={(e) => setMemeCategoryTag(e.target.value as any)}
                      className="w-full px-4 py-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-[#FAF7F0]/60 dark:bg-zinc-900 text-sm outline-hidden focus:border-red-500 font-sans-modern"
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
                    Witty Satirical Caption & Punchline *
                  </label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Write the roast punchline that calls out the marketing absurdity..."
                    value={memeCaption}
                    onChange={(e) => setMemeCaption(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-[#FAF7F0]/60 dark:bg-zinc-900 text-sm outline-hidden focus:border-red-500 font-sans-modern resize-y"
                  />
                </div>

                {/* Image Selection Presets & URL */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-400 mb-1.5 font-sans-modern">
                    Cover / Meme Visual Image
                  </label>
                  <div className="grid grid-cols-3 sm:grid-cols-5 gap-2 mb-3">
                    {CURATED_IMAGE_PRESETS['mad-advertising'].map((preset) => (
                      <div
                        key={preset.label}
                        onClick={() => setMemeImage(preset.url)}
                        className={`cursor-pointer rounded-xl overflow-hidden border-2 transition-all aspect-4/3 relative group ${
                          memeImage === preset.url ? 'border-red-500 ring-2 ring-red-500/30' : 'border-transparent opacity-75 hover:opacity-100'
                        }`}
                      >
                        <img src={preset.url} alt={preset.label} className="w-full h-full object-cover" />
                        <span className="absolute inset-x-0 bottom-0 bg-black/70 text-[9px] text-white p-1 truncate text-center">
                          {preset.label}
                        </span>
                      </div>
                    ))}
                  </div>

                  <input
                    type="url"
                    placeholder="Or paste custom image URL (Unsplash, Imgur, direct image link)"
                    value={memeImage}
                    onChange={(e) => setMemeImage(e.target.value)}
                    className="w-full px-4 py-2 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-[#FAF7F0]/60 dark:bg-zinc-900 text-xs outline-hidden focus:border-red-500 font-mono"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-400 mb-1 font-sans-modern">
                      Viral Score Badge
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. 🔥 9.8/10 or ⚡ 9.4/10"
                      value={memeViralScore}
                      onChange={(e) => setMemeViralScore(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-xs"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-400 mb-1 font-sans-modern">
                      Tags (Comma separated)
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. RealEstate, DesiBillboard, Satire"
                      value={memeTagsRaw}
                      onChange={(e) => setMemeTagsRaw(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-xs"
                    />
                  </div>
                </div>

                <div className="pt-4 flex justify-end gap-3 border-t border-zinc-200 dark:border-zinc-800">
                  <button
                    type="submit"
                    className="px-6 py-3 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-sm shadow-md flex items-center gap-2 cursor-pointer transition-all"
                  >
                    <Send className="w-4 h-4" />
                    <span>{editingMemeId ? 'Update Satire Post' : 'Post to Mad Advertising Page'}</span>
                  </button>
                </div>
              </form>
            </div>

            {/* Live Meme Card Preview */}
            <div className="lg:col-span-5 space-y-4">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-zinc-400 font-sans-modern">
                <Eye className="w-4 h-4" />
                <span>Live Reader Preview</span>
              </div>

              <MemeCard
                meme={{
                  id: 'temp-preview',
                  slug: 'preview',
                  title: memeTitle || 'Your Satire Headline Goes Here',
                  caption: memeCaption || 'Your hilarious roast caption will appear right here for visitors to read and laugh at...',
                  image: memeImage,
                  brandOrSubject: memeBrandOrSubject || 'Brand Culture',
                  categoryTag: memeCategoryTag,
                  author: memeAuthor,
                  date: 'Just now',
                  likes: 12,
                  commentsCount: 2,
                  tags: memeTagsRaw ? memeTagsRaw.split(',').map((t) => t.trim()) : ['AdSatire'],
                  viralScore: memeViralScore,
                }}
                onOpenComments={() => onToast('Comments will be active when published!', 'info')}
                onShare={() => onToast('Sharing is active on live post', 'info')}
                onToast={onToast}
              />
            </div>
          </div>
        )}

        {/* ================= 4. ARTICLE WRITER (Spirituality, Politics, Mad Advertising Longform) ================= */}
        {(activeTab === 'spirituality' || activeTab === 'politics' || (activeTab === 'mad-advertising' && madAdType === 'article')) && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-in fade-in duration-200">
            
            {/* Form Editor Column */}
            <div className="lg:col-span-7 space-y-6">
              
              <div className="bg-white dark:bg-[#1C1C1E] rounded-3xl p-6 sm:p-8 border border-zinc-200 dark:border-zinc-800 shadow-sm space-y-6">
                <div className="flex items-center justify-between pb-4 border-b border-zinc-200 dark:border-zinc-800">
                  <div className="flex items-center gap-2">
                    <PenTool className="w-5 h-5 text-amber-500" />
                    <h3 className="text-xl font-bold font-serif-editorial text-zinc-900 dark:text-zinc-50">
                      {editingArticleId ? 'Edit Story' : `Write Story for ${articleCategory.replace('-', ' ').toUpperCase()}`}
                    </h3>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setPreviewMode(!previewMode)}
                      className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 text-zinc-700 dark:text-zinc-300 flex items-center gap-1 cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>{previewMode ? 'Editor View' : 'Live Preview'}</span>
                    </button>
                  </div>
                </div>

                <form onSubmit={handlePublishArticle} className="space-y-5">
                  
                  {/* Category confirmation & Sub-category */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-400 mb-1.5 font-sans-modern">
                        Target Page Category *
                      </label>
                      <select
                        value={articleCategory}
                        onChange={(e) => {
                          const cat = e.target.value as CategoryType;
                          setArticleCategory(cat);
                          setArticleImage(CURATED_IMAGE_PRESETS[cat][0].url);
                        }}
                        className="w-full px-4 py-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-[#FAF7F0]/60 dark:bg-zinc-900 text-sm font-sans-modern font-semibold outline-hidden focus:border-amber-500"
                      >
                        <option value="spirituality">Spirituality (Pillar 1)</option>
                        <option value="mad-advertising">Mad Advertising (Pillar 2)</option>
                        <option value="politics">Politics & Current Affairs (Pillar 3)</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-400 mb-1.5 font-sans-modern">
                        Sub-Category / Beat
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Modern Philosophy, Urban Governance, Brand Roast"
                        value={articleSubCategory}
                        onChange={(e) => setArticleSubCategory(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-[#FAF7F0]/60 dark:bg-zinc-900 text-sm font-sans-modern outline-hidden focus:border-amber-500"
                      />
                    </div>
                  </div>

                  {/* If Politics: Opinion vs Analysis Toggle */}
                  {articleCategory === 'politics' && (
                    <div className="p-3.5 bg-zinc-100 dark:bg-zinc-900/80 rounded-2xl border border-zinc-200 dark:border-zinc-800 flex items-center justify-between">
                      <div>
                        <span className="text-xs font-bold font-sans-modern block text-zinc-900 dark:text-zinc-100">
                          Classification: {articleIsOpinion ? 'Personal Opinion & Commentary' : 'Governance & Policy Analysis'}
                        </span>
                        <span className="text-[11px] text-zinc-500 dark:text-zinc-400">
                          Distinguishes opinion from non-partisan civic data analysis.
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setArticleIsOpinion(!articleIsOpinion)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                          articleIsOpinion
                            ? 'bg-[#171717] text-amber-300'
                            : 'bg-zinc-300 dark:bg-zinc-700 text-zinc-800 dark:text-zinc-200'
                        }`}
                      >
                        {articleIsOpinion ? 'Opinion Column' : 'Analysis'}
                      </button>
                    </div>
                  )}

                  {/* Title */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-400 mb-1.5 font-sans-modern">
                      Story Headline *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Nishkama Karma in the Era of AI & 70-Hour Workweeks"
                      value={articleTitle}
                      onChange={(e) => setArticleTitle(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-[#FAF7F0]/60 dark:bg-zinc-900 text-base font-serif-editorial font-bold outline-hidden focus:border-amber-500 text-zinc-900 dark:text-zinc-100"
                    />
                  </div>

                  {/* Subtitle */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-400 mb-1.5 font-sans-modern">
                      Subtitle / Deck (Optional)
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. What ancient Indian philosophy can teach modern techies about sustainable ambition."
                      value={articleSubtitle}
                      onChange={(e) => setArticleSubtitle(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-[#FAF7F0]/60 dark:bg-zinc-900 text-sm font-serif-editorial italic outline-hidden focus:border-amber-500"
                    />
                  </div>

                  {/* Excerpt */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-400 mb-1.5 font-sans-modern">
                      Lead Excerpt (Summary for Cards & SEO) *
                    </label>
                    <textarea
                      required
                      rows={2}
                      placeholder="A punchy 1-2 sentence hook explaining what this story is about..."
                      value={articleExcerpt}
                      onChange={(e) => setArticleExcerpt(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-[#FAF7F0]/60 dark:bg-zinc-900 text-sm font-sans-modern outline-hidden focus:border-amber-500 resize-none"
                    />
                  </div>

                  {/* Content Paragraphs */}
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label className="block text-xs font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-400 font-sans-modern">
                        Full Article Body Paragraphs *
                      </label>
                      <span className="text-[11px] text-zinc-400">
                        Separate paragraphs with blank double lines
                      </span>
                    </div>
                    <textarea
                      required
                      rows={10}
                      placeholder="Write your longform story here. Separate each paragraph by pressing Enter twice.\n\nParagraph 2: Expand on your thoughts with depth and intellectual honesty...\n\nParagraph 3: Connect ancient wisdom or real-world evidence to everyday modern life..."
                      value={articleContentRaw}
                      onChange={(e) => setArticleContentRaw(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-[#FAF7F0]/60 dark:bg-zinc-900 text-sm font-sans-modern leading-relaxed outline-hidden focus:border-amber-500 resize-y"
                    />
                  </div>

                  {/* Pull Quote */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-400 mb-1.5 font-sans-modern">
                      Highlighted Pull Quote (Optional)
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. 'Nishkama Karma is not renunciation; it is the radical liberation of craft.'"
                      value={articlePullQuote}
                      onChange={(e) => setArticlePullQuote(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-[#FAF7F0]/60 dark:bg-zinc-900 text-sm font-serif-editorial italic outline-hidden focus:border-amber-500"
                    />
                  </div>

                  {/* Cover Image Selector */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-400 mb-1.5 font-sans-modern">
                      Cover Feature Image
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 mb-3">
                      {CURATED_IMAGE_PRESETS[articleCategory]?.map((preset) => (
                        <div
                          key={preset.label}
                          onClick={() => setArticleImage(preset.url)}
                          className={`cursor-pointer rounded-xl overflow-hidden border-2 transition-all aspect-16/10 relative group ${
                            articleImage === preset.url ? 'border-amber-500 ring-2 ring-amber-500/30' : 'border-transparent opacity-75 hover:opacity-100'
                          }`}
                        >
                          <img src={preset.url} alt={preset.label} className="w-full h-full object-cover" />
                          <span className="absolute inset-x-0 bottom-0 bg-black/70 text-[9px] text-white p-1 truncate text-center">
                            {preset.label}
                          </span>
                        </div>
                      ))}
                    </div>

                    <input
                      type="url"
                      placeholder="Or paste custom cover image URL"
                      value={articleImage}
                      onChange={(e) => setArticleImage(e.target.value)}
                      className="w-full px-4 py-2 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-[#FAF7F0]/60 dark:bg-zinc-900 text-xs outline-hidden focus:border-amber-500 font-mono mb-2"
                    />

                    <input
                      type="text"
                      placeholder="Image caption or credit (e.g. Dawn meditation at Varanasi ghats)"
                      value={articleImageCaption}
                      onChange={(e) => setArticleImageCaption(e.target.value)}
                      className="w-full px-3 py-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800 text-xs bg-white dark:bg-zinc-900"
                    />
                  </div>

                  {/* Author, Tags & Featured toggle */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-400 mb-1 font-sans-modern">
                        Author Byline
                      </label>
                      <select
                        value={articleAuthorKey}
                        onChange={(e) => setArticleAuthorKey(e.target.value as any)}
                        className="w-full px-3 py-2 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-xs font-sans-modern"
                      >
                        <option value="priya">Dr. Priyamvada Iyer (Philosophy)</option>
                        <option value="aditya">Aditya Sharma (Satirist)</option>
                        <option value="raghav">Raghav Menon (Public Policy)</option>
                        <option value="meera">Meera Kulkarni (Mad Advertising)</option>
                      </select>
                    </div>

                    <div className="sm:col-span-2">
                      <label className="block text-xs font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-400 mb-1 font-sans-modern">
                        Tags (Comma separated)
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Philosophy, Gita, Mental Health, Work"
                        value={articleTagsRaw}
                        onChange={(e) => setArticleTagsRaw(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-xs font-sans-modern"
                      />
                    </div>
                  </div>

                  {/* Submit Button Bar */}
                  <div className="pt-6 flex items-center justify-between border-t border-zinc-200 dark:border-zinc-800">
                    <div className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        id="featuredToggle"
                        checked={articleIsFeatured}
                        onChange={(e) => setArticleIsFeatured(e.target.checked)}
                        className="w-4 h-4 rounded-sm text-amber-500 accent-amber-500"
                      />
                      <label htmlFor="featuredToggle" className="text-xs text-zinc-700 dark:text-zinc-300 font-sans-modern font-semibold">
                        Pin to Featured Lead Banner
                      </label>
                    </div>

                    <div className="flex items-center gap-3">
                      {editingArticleId && (
                        <button
                          type="button"
                          onClick={() => {
                            setEditingArticleId(null);
                            setArticleTitle('');
                            setArticleSubtitle('');
                            setArticleExcerpt('');
                            setArticleContentRaw('');
                          }}
                          className="px-4 py-2 text-xs font-semibold text-zinc-500 hover:text-zinc-800"
                        >
                          Cancel
                        </button>
                      )}

                      <button
                        type="submit"
                        className="px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-600 text-zinc-950 font-bold text-sm shadow-md flex items-center gap-2 cursor-pointer transition-all"
                      >
                        <Send className="w-4 h-4" />
                        <span>{editingArticleId ? 'Update Story' : `Publish to ${articleCategory}`}</span>
                      </button>
                    </div>
                  </div>

                </form>

              </div>

            </div>

            {/* Live Story Preview Column */}
            <div className="lg:col-span-5 space-y-4">
              <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-zinc-400 font-sans-modern">
                <div className="flex items-center gap-2">
                  <Eye className="w-4 h-4 text-amber-500" />
                  <span>Reader Card Preview</span>
                </div>
                <span>Live responsive preview</span>
              </div>

              <ContentCard
                article={previewArticle}
                onRead={() => onToast('Article will open once published!', 'info')}
                onShare={() => onToast('Social share sheet active on live site', 'info')}
                onToast={onToast}
              />

              {/* Full Article Layout Preview Card */}
              <div className="bg-white dark:bg-[#1C1C1E] rounded-2xl p-6 border border-zinc-200 dark:border-zinc-800 text-xs text-zinc-600 dark:text-zinc-400 space-y-3 shadow-xs">
                <span className="font-bold text-zinc-900 dark:text-zinc-100 font-sans-modern block">
                  Publishing Summary:
                </span>
                <ul className="space-y-1.5 list-disc list-inside">
                  <li><strong>Target Page:</strong> /{articleCategory}</li>
                  <li><strong>Reading Time:</strong> {estimateReadingTime(articleContentRaw || 'Sample')}</li>
                  <li><strong>Author:</strong> {AUTHORS[articleAuthorKey]?.name} ({AUTHORS[articleAuthorKey]?.role})</li>
                  <li><strong>Interactivity:</strong> Reader comment box, nested replies & WhatsApp/Email/Social sharing buttons will be instantly enabled.</li>
                </ul>
              </div>

            </div>

          </div>
        )}

      </main>

    </div>
  );
};
