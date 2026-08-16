import React, { useState } from 'react';
import { Clock, Heart, MessageSquare, Share2, ArrowRight } from 'lucide-react';
import { Article } from '../types';
import { toggleLikedPost, getLikedPosts } from '../utils/storage';

interface ContentCardProps {
  article: Article;
  onRead: (slug: string) => void;
  onShare: (article: Article) => void;
  onToast: (msg: string) => void;
  variant?: 'standard' | 'horizontal' | 'compact';
}

export const ContentCard: React.FC<ContentCardProps> = ({
  article,
  onRead,
  onShare,
  onToast,
  variant = 'standard',
}) => {
  const [isLiked, setIsLiked] = useState(() => getLikedPosts().includes(article.id));
  const [likesCount, setLikesCount] = useState(article.likesCount);

  const handleLike = (e: React.MouseEvent) => {
    e.stopPropagation();
    const newLikedState = toggleLikedPost(article.id);
    setIsLiked(newLikedState);
    setLikesCount((prev) => (newLikedState ? prev + 1 : prev - 1));
    onToast(newLikedState ? 'Added to your liked stories' : 'Removed from likes');
  };

  const handleShareClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onShare(article);
  };

  const getCategoryStyles = (category: string) => {
    switch (category) {
      case 'spirituality':
        return {
          badgeBg: 'bg-amber-500/15 text-amber-800 dark:text-amber-300 border-amber-500/30',
          label: 'Spirituality',
        };
      case 'mad-advertising':
        return {
          badgeBg: 'bg-red-500/15 text-red-700 dark:text-red-400 border-red-500/30',
          label: 'Mad Advertising',
        };
      case 'politics':
        return {
          badgeBg: 'bg-zinc-800/10 dark:bg-zinc-700/40 text-zinc-800 dark:text-zinc-200 border-zinc-500/30',
          label: 'Politics & Reality',
        };
      default:
        return {
          badgeBg: 'bg-zinc-100 text-zinc-700 border-zinc-300',
          label: category,
        };
    }
  };

  const catStyle = getCategoryStyles(article.category);

  if (variant === 'horizontal') {
    return (
      <article
        onClick={() => onRead(article.slug)}
        className="group relative flex flex-col md:flex-row bg-white dark:bg-[#1C1C1E] rounded-2xl border border-zinc-200/80 dark:border-zinc-800/80 overflow-hidden shadow-xs hover:shadow-xl hover:border-amber-500/40 transition-all duration-300 cursor-pointer"
      >
        {/* Thumbnail */}
        <div className="md:w-5/12 h-56 md:h-auto overflow-hidden relative">
          <img
            src={article.image}
            alt={article.title}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute top-3 left-3 flex gap-1.5 flex-wrap">
            <span className={`text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border backdrop-blur-md ${catStyle.badgeBg}`}>
              {catStyle.label}
            </span>
            {article.isOpinion && (
              <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#171717]/80 text-amber-300 backdrop-blur-md">
                Opinion
              </span>
            )}
          </div>
        </div>

        {/* Content */}
        <div className="md:w-7/12 p-6 sm:p-7 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-3 text-xs text-zinc-500 dark:text-zinc-400 mb-2.5 font-sans-modern">
              <span>{article.date}</span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                {article.readingTime}
              </span>
              <span>•</span>
              <span className="text-amber-600 dark:text-amber-400 font-medium">{article.subCategory}</span>
            </div>

            <h3 className="text-xl sm:text-2xl font-bold text-[#171717] dark:text-zinc-50 group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors font-serif-editorial leading-snug">
              {article.title}
            </h3>

            <p className="mt-3 text-sm text-zinc-600 dark:text-zinc-400 font-sans-modern line-clamp-2 leading-relaxed">
              {article.excerpt}
            </p>
          </div>

          {/* Card Footer: Author & Engagement */}
          <div className="mt-6 pt-4 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <img
                src={article.author.avatar}
                alt={article.author.name}
                className="w-8 h-8 rounded-full object-cover border border-amber-500/30"
              />
              <div>
                <span className="text-xs font-bold text-zinc-900 dark:text-zinc-200 block font-sans-modern">
                  {article.author.name}
                </span>
                <span className="text-[10px] text-zinc-400 block font-sans-modern">
                  {article.author.role}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleLike}
                className={`p-2 rounded-lg transition-colors flex items-center gap-1.5 text-xs font-medium ${
                  isLiked
                    ? 'text-red-500 bg-red-500/10'
                    : 'text-zinc-500 hover:text-red-500 hover:bg-zinc-100 dark:hover:bg-zinc-800'
                }`}
                title="Like story"
                aria-label="Like story"
              >
                <Heart className={`w-4 h-4 ${isLiked ? 'fill-current' : ''}`} />
                <span>{likesCount}</span>
              </button>

              <button
                onClick={handleShareClick}
                className="p-2 rounded-lg text-zinc-500 hover:text-amber-600 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
                title="Share story"
                aria-label="Share story"
              >
                <Share2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </article>
    );
  }

  // Standard Vertical Card
  return (
    <article
      onClick={() => onRead(article.slug)}
      className="group relative flex flex-col bg-white dark:bg-[#1C1C1E] rounded-2xl border border-zinc-200/80 dark:border-zinc-800/80 overflow-hidden shadow-xs hover:shadow-xl hover:border-amber-500/40 transition-all duration-300 cursor-pointer h-full"
    >
      {/* Featured Image */}
      <div className="h-52 w-full overflow-hidden relative bg-zinc-100 dark:bg-zinc-800">
        <img
          src={article.image}
          alt={article.title}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-3 left-3 flex gap-1.5 flex-wrap">
          <span className={`text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border backdrop-blur-md ${catStyle.badgeBg}`}>
            {catStyle.label}
          </span>
          {article.isOpinion && (
            <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#171717]/80 text-amber-300 backdrop-blur-md">
              Opinion
            </span>
          )}
        </div>
      </div>

      {/* Body */}
      <div className="p-5 sm:p-6 flex flex-col justify-between flex-1">
        <div>
          <div className="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400 mb-2 font-sans-modern">
            <span>{article.date}</span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              {article.readingTime}
            </span>
          </div>

          <h3 className="text-lg sm:text-xl font-bold text-[#171717] dark:text-zinc-50 group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors font-serif-editorial leading-snug line-clamp-2">
            {article.title}
          </h3>

          <p className="mt-2.5 text-sm text-zinc-600 dark:text-zinc-400 font-sans-modern line-clamp-3 leading-relaxed">
            {article.excerpt}
          </p>
        </div>

        {/* Footer */}
        <div className="mt-6 pt-4 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <img
              src={article.author.avatar}
              alt={article.author.name}
              className="w-7 h-7 rounded-full object-cover border border-amber-500/30"
            />
            <span className="text-xs font-semibold text-zinc-800 dark:text-zinc-200 truncate max-w-[110px] font-sans-modern">
              {article.author.name}
            </span>
          </div>

          <div className="flex items-center gap-1">
            <button
              onClick={handleLike}
              className={`p-1.5 rounded-md transition-colors flex items-center gap-1 text-xs font-medium ${
                isLiked
                  ? 'text-red-500 bg-red-500/10'
                  : 'text-zinc-500 hover:text-red-500 hover:bg-zinc-100 dark:hover:bg-zinc-800'
              }`}
              title="Like"
              aria-label="Like story"
            >
              <Heart className={`w-3.5 h-3.5 ${isLiked ? 'fill-current' : ''}`} />
              <span>{likesCount}</span>
            </button>

            <button
              onClick={handleShareClick}
              className="p-1.5 rounded-md text-zinc-500 hover:text-amber-600 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
              title="Share"
              aria-label="Share story"
            >
              <Share2 className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
};
