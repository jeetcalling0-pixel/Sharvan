import React, { useState } from 'react';
import { Heart, MessageSquare, Share2, Tag, Sparkles, MessageCircle, ExternalLink } from 'lucide-react';
import { MemePost } from '../types';
import { toggleLikedPost, getLikedPosts } from '../utils/storage';

interface MemeCardProps {
  meme: MemePost;
  onOpenComments: (meme: MemePost) => void;
  onShare: (title: string, url?: string) => void;
  onToast: (msg: string) => void;
}

export const MemeCard: React.FC<MemeCardProps> = ({
  meme,
  onOpenComments,
  onShare,
  onToast,
}) => {
  const [isLiked, setIsLiked] = useState(() => getLikedPosts().includes(meme.id));
  const [likesCount, setLikesCount] = useState(meme.likes);
  const [imgZoomed, setImgZoomed] = useState(false);

  const handleLike = (e: React.MouseEvent) => {
    e.stopPropagation();
    const newLiked = toggleLikedPost(meme.id);
    setIsLiked(newLiked);
    setLikesCount((prev) => (newLiked ? prev + 1 : prev - 1));
    onToast(newLiked ? 'Liked meme!' : 'Removed like');
  };

  const handleWhatsAppQuickShare = (e: React.MouseEvent) => {
    e.stopPropagation();
    const text = `*${meme.title}*\n"${meme.caption}"\n\nCheck out Mad Advertising on Soch. Satire. Sanskar!`;
    const waUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`;
    window.open(waUrl, '_blank');
  };

  const handleGeneralShare = (e: React.MouseEvent) => {
    e.stopPropagation();
    onShare(`[Mad Advertising] ${meme.title}`);
  };

  return (
    <>
      <article className="group bg-white dark:bg-[#1C1C1E] rounded-2xl border border-zinc-200/80 dark:border-zinc-800/80 overflow-hidden shadow-xs hover:shadow-xl hover:border-red-500/40 transition-all duration-300 flex flex-col justify-between">
        
        {/* Header strip */}
        <div className="p-4 sm:p-5 pb-3 flex items-center justify-between border-b border-zinc-100 dark:border-zinc-800">
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-red-500/15 text-red-700 dark:text-red-400 border border-red-500/20 font-sans-modern">
              {meme.categoryTag}
            </span>
            <span className="text-xs text-zinc-400 font-medium font-sans-modern">
              {meme.brandOrSubject}
            </span>
          </div>

          {meme.viralScore && (
            <span className="text-xs font-bold text-amber-600 dark:text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded-md font-sans-modern">
              {meme.viralScore}
            </span>
          )}
        </div>

        {/* Meme Image with Click to Zoom */}
        <div
          onClick={() => setImgZoomed(true)}
          className="relative w-full aspect-4/3 sm:aspect-16/10 overflow-hidden bg-zinc-100 dark:bg-zinc-900 cursor-zoom-in"
        >
          <img
            src={meme.image}
            alt={meme.title}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-300"
          />
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center">
            <span className="opacity-0 group-hover:opacity-100 bg-black/70 text-white text-xs px-3 py-1.5 rounded-full font-medium transition-opacity backdrop-blur-xs flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" /> Click to enlarge
            </span>
          </div>
        </div>

        {/* Meme Body */}
        <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
          <div>
            <h3 className="text-base sm:text-lg font-bold text-[#171717] dark:text-zinc-50 font-serif-editorial leading-snug">
              {meme.title}
            </h3>

            <p className="mt-2 text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 whitespace-pre-line font-sans-modern leading-relaxed bg-zinc-50 dark:bg-zinc-900/60 p-3 rounded-xl border border-zinc-200/50 dark:border-zinc-800/60 italic">
              "{meme.caption}"
            </p>

            {/* Tags */}
            <div className="flex flex-wrap gap-1.5 mt-3">
              {meme.tags.map((tag, i) => (
                <span
                  key={i}
                  className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400 hover:text-amber-600 transition-colors"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>

          {/* Action Bar */}
          <div className="mt-5 pt-3 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between">
            {/* Like */}
            <button
              onClick={handleLike}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                isLiked
                  ? 'bg-red-500/15 text-red-600 dark:text-red-400 font-bold'
                  : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 hover:text-red-500'
              }`}
              title="Like this satire"
            >
              <Heart className={`w-4 h-4 ${isLiked ? 'fill-current text-red-500' : ''}`} />
              <span>{likesCount}</span>
            </button>

            {/* Comment */}
            <button
              onClick={() => onOpenComments(meme)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
              title="Discuss"
            >
              <MessageSquare className="w-4 h-4 text-amber-500" />
              <span>{meme.commentsCount} comments</span>
            </button>

            {/* Quick Share: WhatsApp direct & Modal */}
            <div className="flex items-center gap-1">
              <button
                onClick={handleWhatsAppQuickShare}
                className="p-1.5 rounded-lg bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 hover:bg-emerald-500 hover:text-white transition-all text-xs font-semibold"
                title="Share on WhatsApp"
                aria-label="Share on WhatsApp"
              >
                <MessageCircle className="w-4 h-4" />
              </button>

              <button
                onClick={handleGeneralShare}
                className="p-1.5 rounded-lg text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
                title="Share link"
                aria-label="Share meme"
              >
                <Share2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </article>

      {/* Lightbox Modal when clicked */}
      {imgZoomed && (
        <div
          onClick={() => setImgZoomed(false)}
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4 backdrop-blur-md animate-in fade-in duration-200"
        >
          <div className="max-w-4xl max-h-[90vh] flex flex-col items-center">
            <img
              src={meme.image}
              alt={meme.title}
              className="max-h-[75vh] w-auto max-w-full object-contain rounded-xl shadow-2xl border border-zinc-700"
            />
            <div className="mt-4 text-center text-white max-w-xl">
              <h4 className="font-serif-editorial text-lg font-bold">{meme.title}</h4>
              <p className="text-sm text-zinc-300 mt-1 font-sans-modern italic">"{meme.caption}"</p>
            </div>
            <button
              onClick={() => setImgZoomed(false)}
              className="mt-4 px-4 py-1.5 bg-zinc-800 hover:bg-zinc-700 text-white rounded-full text-xs font-semibold transition-colors"
            >
              Close Preview
            </button>
          </div>
        </div>
      )}
    </>
  );
};
