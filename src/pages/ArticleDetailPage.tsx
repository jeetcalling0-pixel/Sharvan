import React, { useState, useEffect } from 'react';
import { Clock, Heart, Bookmark, Share2, ArrowLeft, MessageSquare, Quote, Sparkles, User, Edit3 } from 'lucide-react';
import { Article } from '../types';
import { SAMPLE_ARTICLES } from '../data/siteData';
import { ReadingProgressBar } from '../components/ReadingProgressBar';
import { CommentsSection } from '../components/CommentsSection';
import { ContentCard } from '../components/ContentCard';
import { ContactStrip } from '../components/ContactStrip';
import { toggleLikedPost, getLikedPosts, toggleBookmarkedPost, getBookmarkedPosts, getArticleBySlug, getAllArticles } from '../utils/storage';

interface ArticleDetailPageProps {
  slug: string;
  onNavigate: (path: string) => void;
  onReadArticle: (slug: string) => void;
  onOpenShareModal: (article: Article) => void;
  onToast: (msg: string, type?: 'success' | 'error' | 'info') => void;
}

export const ArticleDetailPage: React.FC<ArticleDetailPageProps> = ({
  slug,
  onNavigate,
  onReadArticle,
  onOpenShareModal,
  onToast,
}) => {
  const [allArticles, setAllArticles] = useState<Article[]>(() => getAllArticles());
  const article = allArticles.find((a) => a.slug === slug) || getArticleBySlug(slug) || SAMPLE_ARTICLES[0];

  const [isLiked, setIsLiked] = useState(() => getLikedPosts().includes(article.id));
  const [likesCount, setLikesCount] = useState(article.likesCount);
  const [isBookmarked, setIsBookmarked] = useState(() => getBookmarkedPosts().includes(article.id));

  useEffect(() => {
    const handleContentUpdated = () => {
      setAllArticles(getAllArticles());
    };
    window.addEventListener('sss_content_updated', handleContentUpdated);
    return () => window.removeEventListener('sss_content_updated', handleContentUpdated);
  }, []);

  useEffect(() => {
    setIsLiked(getLikedPosts().includes(article.id));
    setLikesCount(article.likesCount);
    setIsBookmarked(getBookmarkedPosts().includes(article.id));
    window.scrollTo(0, 0);
  }, [article, slug]);

  const handleLike = () => {
    const newLiked = toggleLikedPost(article.id);
    setIsLiked(newLiked);
    setLikesCount((prev) => (newLiked ? prev + 1 : prev - 1));
    onToast(newLiked ? 'Liked story!' : 'Removed from likes', 'success');
  };

  const handleBookmark = () => {
    const newBookmarked = toggleBookmarkedPost(article.id);
    setIsBookmarked(newBookmarked);
    onToast(newBookmarked ? 'Story saved to bookmarks' : 'Removed from bookmarks', 'info');
  };

  const relatedArticles = allArticles.filter(
    (a) => a.category === article.category && a.id !== article.id
  ).slice(0, 3);

  const getCategoryLabel = (cat: string) => {
    switch (cat) {
      case 'spirituality':
        return 'Spirituality';
      case 'mad-advertising':
        return 'Mad Advertising';
      case 'politics':
        return 'Politics & Reality';
      default:
        return cat;
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF7F0] dark:bg-[#121212] text-[#171717] dark:text-zinc-100 transition-colors">
      
      {/* Reading Progress Bar */}
      <ReadingProgressBar />

      {/* Top Breadcrumb Navigation & Owner Edit Shortcut */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-8 pb-4 flex items-center justify-between">
        <button
          onClick={() => onNavigate(`/${article.category}`)}
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-zinc-600 dark:text-zinc-400 hover:text-amber-600 dark:hover:text-amber-400 transition-colors font-sans-modern cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to {getCategoryLabel(article.category)}</span>
        </button>

        <button
          onClick={() => onNavigate(`/publish?edit=${article.id}`)}
          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold text-zinc-500 hover:text-amber-600 dark:hover:text-amber-400 hover:bg-zinc-200/60 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
          title="Edit this article in Publisher Studio"
        >
          <Edit3 className="w-3.5 h-3.5" />
          <span>Owner Edit</span>
        </button>
      </div>

      {/* Article Header Container */}
      <header className="max-w-4xl mx-auto px-4 sm:px-6 pb-8">
        
        {/* Category & Tags */}
        <div className="flex items-center gap-2.5 mb-4 flex-wrap">
          <span className="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-amber-500/20 text-amber-900 dark:text-amber-300 font-sans-modern border border-amber-500/30">
            {getCategoryLabel(article.category)}
          </span>
          <span className="text-xs font-semibold text-zinc-500 dark:text-zinc-400 font-sans-modern">
            {article.subCategory}
          </span>
          {article.isOpinion && (
            <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#171717] text-amber-300 font-sans-modern">
              Opinion & Analysis
            </span>
          )}
        </div>

        {/* Title */}
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold font-serif-editorial text-[#171717] dark:text-zinc-50 leading-[1.15] tracking-tight">
          {article.title}
        </h1>

        {/* Subtitle */}
        {article.subtitle && (
          <p className="mt-4 text-lg sm:text-xl md:text-2xl text-zinc-600 dark:text-zinc-300 font-serif-editorial italic leading-relaxed">
            {article.subtitle}
          </p>
        )}

        {/* Author Bio Row & Metadata */}
        <div className="mt-8 pt-6 border-t border-zinc-200 dark:border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <img
              src={article.author.avatar}
              alt={article.author.name}
              className="w-12 h-12 rounded-full object-cover border-2 border-amber-500/40"
            />
            <div>
              <span className="text-sm sm:text-base font-bold text-zinc-900 dark:text-zinc-100 block font-sans-modern">
                {article.author.name}
              </span>
              <span className="text-xs text-zinc-500 dark:text-zinc-400 block font-sans-modern">
                {article.author.role} • {article.date}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 font-sans-modern">
            <span className="text-xs text-zinc-500 dark:text-zinc-400 flex items-center gap-1.5 bg-zinc-100 dark:bg-zinc-800/80 px-3 py-1.5 rounded-lg">
              <Clock className="w-3.5 h-3.5 text-amber-500" />
              {article.readingTime}
            </span>

            <button
              onClick={handleLike}
              className={`p-2 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
                isLiked
                  ? 'bg-red-500/15 text-red-600 dark:text-red-400'
                  : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 hover:text-red-500'
              }`}
              title="Like story"
            >
              <Heart className={`w-4 h-4 ${isLiked ? 'fill-current' : ''}`} />
              <span>{likesCount}</span>
            </button>

            <button
              onClick={handleBookmark}
              className={`p-2 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
                isBookmarked
                  ? 'bg-amber-500/20 text-amber-700 dark:text-amber-300'
                  : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 hover:text-amber-500'
              }`}
              title="Save story"
            >
              <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-current' : ''}`} />
            </button>

            <button
              onClick={() => onOpenShareModal(article)}
              className="p-2 rounded-lg bg-amber-500 hover:bg-amber-600 text-zinc-950 font-semibold text-xs flex items-center gap-1.5 transition-all shadow-xs cursor-pointer"
              title="Share story via WhatsApp, Email & Socials"
            >
              <Share2 className="w-4 h-4" />
              <span className="hidden sm:inline">Share</span>
            </button>
          </div>
        </div>

      </header>

      {/* Featured Lead Image */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 mb-10">
        <div className="overflow-hidden rounded-3xl border border-zinc-200/80 dark:border-zinc-800 shadow-xl bg-zinc-100 dark:bg-zinc-900">
          <img
            src={article.image}
            alt={article.title}
            className="w-full max-h-[520px] object-cover"
          />
          {article.imageCaption && (
            <p className="p-3 text-center text-xs text-zinc-500 dark:text-zinc-400 font-sans-modern bg-white/60 dark:bg-zinc-900/80 italic border-t border-zinc-100 dark:border-zinc-800">
              {article.imageCaption}
            </p>
          )}
        </div>
      </div>

      {/* Main Article Body & Pull Quotes */}
      <main className="max-w-3xl mx-auto px-4 sm:px-6 pb-12">
        
        {/* Excerpt Lead Paragraph */}
        <div className="text-lg sm:text-xl font-serif-editorial text-zinc-800 dark:text-zinc-200 leading-relaxed font-semibold mb-8 pb-6 border-b border-zinc-200 dark:border-zinc-800">
          {article.excerpt}
        </div>

        {/* Content Paragraphs */}
        <div className="space-y-6 text-base sm:text-lg text-zinc-800 dark:text-zinc-200 font-sans-modern leading-[1.8]">
          {article.content.map((paragraph, index) => {
            const showPullQuote = index === 2 && article.pullQuote;

            return (
              <React.Fragment key={index}>
                <p>{paragraph}</p>

                {showPullQuote && (
                  <blockquote className="my-8 p-6 sm:p-8 rounded-2xl bg-amber-500/10 border-l-4 border-amber-500 font-serif-editorial italic text-xl sm:text-2xl text-zinc-900 dark:text-zinc-100 leading-relaxed">
                    <Quote className="w-6 h-6 text-amber-500 mb-2" />
                    "{article.pullQuote}"
                  </blockquote>
                )}
              </React.Fragment>
            );
          })}
        </div>

        {/* Article Tags */}
        <div className="mt-10 pt-6 border-t border-zinc-200 dark:border-zinc-800 flex flex-wrap items-center gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-zinc-400 font-sans-modern mr-2">
            Topics:
          </span>
          {article.tags.map((tag, i) => (
            <span
              key={i}
              className="text-xs font-semibold px-3 py-1 rounded-full bg-zinc-200/80 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 font-sans-modern"
            >
              #{tag}
            </span>
          ))}
        </div>

        {/* Author Bio Box */}
        <div className="mt-10 p-6 rounded-2xl bg-white dark:bg-[#1C1C1E] border border-zinc-200/80 dark:border-zinc-800 flex flex-col sm:flex-row items-center gap-5 shadow-xs">
          <img
            src={article.author.avatar}
            alt={article.author.name}
            className="w-16 h-16 rounded-full object-cover border-2 border-amber-500 shrink-0"
          />
          <div className="text-center sm:text-left">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-600 dark:text-amber-400 font-sans-modern">
              About the Author
            </span>
            <h4 className="text-lg font-bold font-serif-editorial text-zinc-900 dark:text-zinc-100 mt-0.5">
              {article.author.name}
            </h4>
            <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 font-sans-modern mt-1.5 leading-relaxed">
              {article.author.bio}
            </p>
          </div>
        </div>

        {/* Social Share Bar with WhatsApp & Email */}
        <div className="mt-10 p-5 rounded-2xl bg-zinc-100 dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="text-sm font-bold font-serif-editorial text-zinc-800 dark:text-zinc-200">
            Enjoyed this perspective? Share it via WhatsApp, Email, or Socials.
          </span>
          <button
            onClick={() => onOpenShareModal(article)}
            className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-zinc-950 font-bold text-xs sm:text-sm flex items-center gap-2 transition-all shadow-xs cursor-pointer font-sans-modern"
          >
            <Share2 className="w-4 h-4" />
            <span>Share Story</span>
          </button>
        </div>

        {/* Interactive Comments & Visitor Dialogue */}
        <CommentsSection
          postId={article.id}
          postTitle={article.title}
          onToast={onToast}
        />

      </main>

      {/* Related Stories */}
      {relatedArticles.length > 0 && (
        <section className="bg-zinc-100/70 dark:bg-zinc-900/50 py-12 border-t border-zinc-200 dark:border-zinc-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h3 className="text-2xl font-bold font-serif-editorial text-[#171717] dark:text-zinc-50 mb-6">
              More in {getCategoryLabel(article.category)}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedArticles.map((rel) => (
                <ContentCard
                  key={rel.id}
                  article={rel}
                  onRead={onReadArticle}
                  onShare={onOpenShareModal}
                  onToast={onToast}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Contact Strip */}
      <ContactStrip onNavigate={onNavigate} />

    </div>
  );
};
