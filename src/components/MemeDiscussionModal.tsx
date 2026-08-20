import React, { useState, useEffect } from 'react';
import { X, MessageSquare, Heart, Send, ShieldCheck, Share2, MessageCircle, Mail, Sparkles, Reply } from 'lucide-react';
import { MemePost, CommentItem } from '../types';
import { getCommentsForPost, saveCommentForPost, addReplyToComment, toggleLikedPost, getLikedPosts } from '../utils/storage';

interface MemeDiscussionModalProps {
  meme: MemePost | null;
  isOpen: boolean;
  onClose: () => void;
  onShare: (title: string, url?: string) => void;
  onToast: (msg: string) => void;
}

export const MemeDiscussionModal: React.FC<MemeDiscussionModalProps> = ({
  meme,
  isOpen,
  onClose,
  onShare,
  onToast,
}) => {
  const [comments, setComments] = useState<CommentItem[]>([]);
  const [authorName, setAuthorName] = useState('');
  const [authorEmail, setAuthorEmail] = useState('');
  const [commentText, setCommentText] = useState('');
  const [isLiked, setIsLiked] = useState(false);
  const [likesCount, setLikesCount] = useState(0);
  const [replyingToId, setReplyingToId] = useState<string | null>(null);
  const [replyName, setReplyName] = useState('');
  const [replyEmail, setReplyEmail] = useState('');
  const [replyText, setReplyText] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (meme) {
      setComments(getCommentsForPost(meme.id));
      setIsLiked(getLikedPosts().includes(meme.id));
      setLikesCount(meme.likes);
    }
  }, [meme]);

  if (!isOpen || !meme) return null;

  const handleLike = () => {
    const newLiked = toggleLikedPost(meme.id);
    setIsLiked(newLiked);
    setLikesCount((prev) => (newLiked ? prev + 1 : prev - 1));
    onToast(newLiked ? 'Liked satire!' : 'Removed like');
  };

  const handlePostComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!authorName.trim()) {
      onToast('Please enter your name');
      return;
    }
    if (!authorEmail.trim() || !authorEmail.includes('@')) {
      onToast('Please enter a valid email address');
      return;
    }
    if (!commentText.trim() || commentText.length < 3) {
      onToast('Comment must be at least 3 characters');
      return;
    }

    setSubmitting(true);
    try {
      const created = saveCommentForPost(meme.id, {
        postId: meme.id,
        authorName: authorName.trim(),
        authorEmail: authorEmail.trim(),
        content: commentText.trim(),
      });

      setComments((prev) => [created, ...prev]);
      setCommentText('');
      onToast('Your reaction has been published!');
    } catch {
      onToast('Error posting comment');
    } finally {
      setSubmitting(false);
    }
  };

  const handlePostReply = (parentCommentId: string) => {
    if (!replyName.trim() || !replyText.trim()) {
      onToast('Please fill in name and reply');
      return;
    }
    try {
      const createdReply = addReplyToComment(meme.id, parentCommentId, {
        postId: meme.id,
        authorName: replyName.trim(),
        authorEmail: replyEmail.trim() || 'reader@soch-satire.com',
        content: replyText.trim(),
      });

      setComments((prev) =>
        prev.map((c) =>
          c.id === parentCommentId
            ? { ...c, replies: [...(c.replies || []), createdReply] }
            : c
        )
      );
      setReplyingToId(null);
      setReplyText('');
      onToast('Reply posted successfully!');
    } catch {
      onToast('Failed to post reply');
    }
  };

  const handleWhatsAppQuickShare = () => {
    const text = `*${meme.title}*\n"${meme.caption}"\n\nRead more satyrical burns on Soch. Satire. Sanskar!`;
    const waUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`;
    window.open(waUrl, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/75 backdrop-blur-xs animate-in fade-in duration-200 overflow-y-auto">
      <div
        className="bg-[#FAF7F0] dark:bg-[#1C1C1E] rounded-3xl border border-zinc-200 dark:border-zinc-800 w-full max-w-4xl max-h-[92vh] flex flex-col shadow-2xl relative animate-in zoom-in-95 duration-200 text-[#171717] dark:text-zinc-100 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Top Header */}
        <div className="px-6 py-4 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between bg-white/50 dark:bg-zinc-900/50 backdrop-blur-xs">
          <div className="flex items-center gap-2.5">
            <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-red-500/15 text-red-700 dark:text-red-400 font-sans-modern">
              {meme.categoryTag}
            </span>
            <span className="text-xs text-zinc-400 font-medium font-sans-modern hidden sm:inline">
              Subject: {meme.brandOrSubject}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleLike}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                isLiked
                  ? 'bg-red-500/20 text-red-600 dark:text-red-400'
                  : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 hover:text-red-500'
              }`}
            >
              <Heart className={`w-3.5 h-3.5 ${isLiked ? 'fill-current' : ''}`} />
              <span>{likesCount}</span>
            </button>

            <button
              onClick={handleWhatsAppQuickShare}
              className="p-1.5 rounded-xl bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 hover:bg-emerald-500 hover:text-white transition-all text-xs font-semibold"
              title="Share on WhatsApp"
            >
              <MessageCircle className="w-4 h-4" />
            </button>

            <button
              onClick={() => onShare(`[Mad Advertising] ${meme.title}`)}
              className="p-1.5 rounded-xl bg-amber-500/20 text-amber-800 dark:text-amber-300 hover:bg-amber-500 hover:text-zinc-950 transition-all text-xs font-semibold"
              title="Share story"
            >
              <Share2 className="w-4 h-4" />
            </button>

            <button
              onClick={onClose}
              className="p-1.5 rounded-xl text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200 hover:bg-zinc-200 dark:hover:bg-zinc-800 transition-colors"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Body: Split Layout (Meme on left, Comments on right on desktop) */}
        <div className="flex-1 overflow-y-auto grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-zinc-200 dark:divide-zinc-800">
          
          {/* Left Column: Meme Media & Satire */}
          <div className="lg:col-span-6 p-6 sm:p-7 flex flex-col justify-between bg-zinc-50/50 dark:bg-zinc-950/40">
            <div>
              <div className="rounded-2xl overflow-hidden border border-zinc-200 dark:border-zinc-800 bg-zinc-900 shadow-md">
                <img
                  src={meme.image}
                  alt={meme.title}
                  className="w-full max-h-[380px] object-cover"
                />
              </div>

              <div className="mt-5">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <h3 className="text-xl font-bold font-serif-editorial text-[#171717] dark:text-zinc-50">
                    {meme.title}
                  </h3>
                  {meme.viralScore && (
                    <span className="text-xs font-bold text-amber-600 dark:text-amber-400 bg-amber-500/10 px-2.5 py-1 rounded-md shrink-0">
                      {meme.viralScore}
                    </span>
                  )}
                </div>

                <p className="text-sm sm:text-base text-zinc-700 dark:text-zinc-300 font-sans-modern italic bg-white dark:bg-zinc-900 p-4 rounded-xl border border-zinc-200/80 dark:border-zinc-800 whitespace-pre-line leading-relaxed">
                  "{meme.caption}"
                </p>

                <div className="flex flex-wrap gap-1.5 mt-4">
                  {meme.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="text-xs font-medium text-zinc-500 dark:text-zinc-400"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-zinc-200 dark:border-zinc-800 text-xs text-zinc-500 dark:text-zinc-400 flex items-center justify-between">
              <span>Curated by {meme.author}</span>
              <span>{meme.date}</span>
            </div>
          </div>

          {/* Right Column: Visitor Comments & Perspectives */}
          <div className="lg:col-span-6 p-6 sm:p-7 flex flex-col justify-between bg-white dark:bg-[#1C1C1E]">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-zinc-200 dark:border-zinc-800 mb-5">
                <div className="flex items-center gap-2">
                  <MessageSquare className="w-4 h-4 text-amber-500" />
                  <h4 className="text-base font-bold font-serif-editorial text-zinc-900 dark:text-zinc-100">
                    Reader Reactions ({comments.length})
                  </h4>
                </div>
                <div className="flex items-center gap-1 text-[11px] text-zinc-400 font-sans-modern">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                  <span>Civic & funny</span>
                </div>
              </div>

              {/* Comment Input Form */}
              <form onSubmit={handlePostComment} className="space-y-3 mb-6 bg-zinc-50 dark:bg-zinc-900/60 p-4 rounded-2xl border border-zinc-200 dark:border-zinc-800">
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    required
                    placeholder="Your Name *"
                    value={authorName}
                    onChange={(e) => setAuthorName(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 outline-hidden focus:border-amber-500"
                  />
                  <input
                    type="email"
                    required
                    placeholder="Email (private) *"
                    value={authorEmail}
                    onChange={(e) => setAuthorEmail(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 outline-hidden focus:border-amber-500"
                  />
                </div>

                <textarea
                  required
                  rows={2}
                  placeholder="Drop your roast, counter-punch, or hilarious memory related to this ad..."
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 outline-hidden focus:border-amber-500 resize-none"
                />

                <div className="flex items-center justify-between pt-1">
                  <span className="text-[10px] text-zinc-400">Keep it witty & civil</span>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="px-4 py-1.5 bg-amber-500 hover:bg-amber-600 text-zinc-950 font-bold text-xs rounded-xl flex items-center gap-1.5 shadow-xs cursor-pointer transition-all disabled:opacity-50"
                  >
                    <Send className="w-3 h-3" />
                    <span>{submitting ? 'Posting...' : 'Comment'}</span>
                  </button>
                </div>
              </form>

              {/* Comments Feed */}
              <div className="space-y-4 max-h-[280px] overflow-y-auto pr-1">
                {comments.length === 0 ? (
                  <div className="text-center py-6 text-xs text-zinc-400 font-sans-modern">
                    No reactions yet. Be the first to roast or comment!
                  </div>
                ) : (
                  comments.map((item) => (
                    <div
                      key={item.id}
                      className="bg-zinc-50 dark:bg-zinc-900/40 p-3.5 rounded-xl border border-zinc-200/70 dark:border-zinc-800/80 text-xs"
                    >
                      <div className="flex items-center justify-between mb-1.5">
                        <div className="flex items-center gap-2">
                          <div className="w-6 h-6 rounded-full bg-amber-500/20 text-amber-800 dark:text-amber-300 font-bold flex items-center justify-center text-[10px] uppercase">
                            {item.authorName.charAt(0)}
                          </div>
                          <span className="font-bold text-zinc-900 dark:text-zinc-100">
                            {item.authorName}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 text-[10px] text-zinc-400">
                          <span>{item.date}</span>
                          <button
                            onClick={() => setReplyingToId(replyingToId === item.id ? null : item.id)}
                            className="text-amber-600 dark:text-amber-400 font-bold hover:underline"
                          >
                            Reply
                          </button>
                        </div>
                      </div>

                      <p className="text-zinc-700 dark:text-zinc-300 pl-8 leading-relaxed whitespace-pre-line">
                        {item.content}
                      </p>

                      {/* Replies */}
                      {item.replies && item.replies.length > 0 && (
                        <div className="mt-2.5 pl-6 space-y-2 border-l-2 border-amber-500/30">
                          {item.replies.map((reply) => (
                            <div key={reply.id} className="bg-white dark:bg-zinc-800/60 p-2 rounded-lg">
                              <span className="font-bold text-[11px] text-zinc-900 dark:text-zinc-100 block">
                                {reply.authorName}
                              </span>
                              <p className="text-zinc-600 dark:text-zinc-400 text-[11px] mt-0.5">
                                {reply.content}
                              </p>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Reply box */}
                      {replyingToId === item.id && (
                        <div className="mt-2 pl-6 pt-2 border-t border-zinc-200 dark:border-zinc-700">
                          <div className="flex gap-2">
                            <input
                              type="text"
                              placeholder="Name"
                              value={replyName}
                              onChange={(e) => setReplyName(e.target.value)}
                              className="w-1/3 px-2 py-1 text-[11px] rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-800"
                            />
                            <input
                              type="text"
                              placeholder="Reply..."
                              value={replyText}
                              onChange={(e) => setReplyText(e.target.value)}
                              className="flex-1 px-2 py-1 text-[11px] rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-800"
                            />
                            <button
                              type="button"
                              onClick={() => handlePostReply(item.id)}
                              className="px-3 py-1 bg-amber-500 text-zinc-950 text-[11px] font-bold rounded-lg"
                            >
                              Send
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Quick Share Strip */}
            <div className="mt-4 pt-3 border-t border-zinc-200 dark:border-zinc-800 flex items-center justify-between text-xs">
              <span className="text-zinc-500 dark:text-zinc-400 font-medium">Share this satire with friends</span>
              <button
                onClick={() => onShare(`[Mad Advertising] ${meme.title}`)}
                className="px-3 py-1.5 bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950 font-bold rounded-xl flex items-center gap-1.5 hover:bg-amber-600 transition-colors"
              >
                <Share2 className="w-3.5 h-3.5" />
                <span>Share Post</span>
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
