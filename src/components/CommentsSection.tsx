import React, { useState, useEffect } from 'react';
import { MessageSquare, Send, Heart, Reply, ShieldCheck, User, Database, CheckCircle } from 'lucide-react';
import { CommentItem } from '../types';
import { getCommentsForPost, saveCommentForPost, addReplyToComment } from '../utils/storage';

interface CommentsSectionProps {
  postId: string;
  postTitle: string;
  onToast: (msg: string) => void;
}

export const CommentsSection: React.FC<CommentsSectionProps> = ({
  postId,
  postTitle,
  onToast,
}) => {
  const [comments, setComments] = useState<CommentItem[]>([]);
  const [authorName, setAuthorName] = useState('');
  const [authorEmail, setAuthorEmail] = useState('');
  const [commentText, setCommentText] = useState('');
  const [replyingToId, setReplyingToId] = useState<string | null>(null);
  const [replyName, setReplyName] = useState('');
  const [replyEmail, setReplyEmail] = useState('');
  const [replyText, setReplyText] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    setComments(getCommentsForPost(postId));
  }, [postId]);

  const handlePostComment = (e: React.FormEvent) => {
    e.preventDefault();

    if (!authorName.trim()) {
      onToast('Please enter your name');
      return;
    }
    if (!authorEmail.trim() || !authorEmail.includes('@')) {
      onToast('Please enter a valid email');
      return;
    }
    if (!commentText.trim() || commentText.length < 5) {
      onToast('Comment must be at least 5 characters');
      return;
    }

    setSubmitting(true);

    try {
      const created = saveCommentForPost(postId, {
        postId,
        authorName: authorName.trim(),
        authorEmail: authorEmail.trim(),
        content: commentText.trim(),
      });

      setComments((prev) => [created, ...prev]);
      setCommentText('');
      onToast('Comment posted successfully!');
    } catch (err) {
      onToast('Error posting comment');
    } finally {
      setSubmitting(false);
    }
  };

  const handlePostReply = (parentCommentId: string) => {
    if (!replyName.trim()) {
      onToast('Please enter your name for reply');
      return;
    }
    if (!replyEmail.trim() || !replyEmail.includes('@')) {
      onToast('Please enter a valid email');
      return;
    }
    if (!replyText.trim()) {
      onToast('Please enter your reply');
      return;
    }

    try {
      const createdReply = addReplyToComment(postId, parentCommentId, {
        postId,
        authorName: replyName.trim(),
        authorEmail: replyEmail.trim(),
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
      onToast('Reply added successfully!');
    } catch (err) {
      onToast('Error adding reply');
    }
  };

  return (
    <section aria-label="Article Discussion & Comments" className="mt-12 pt-10 border-t border-zinc-200 dark:border-zinc-800">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400 font-sans-modern mb-1">
            <MessageSquare className="w-4 h-4" />
            <span>Community Dialogue</span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-bold text-[#171717] dark:text-zinc-50 font-serif-editorial">
            Join the Conversation
          </h3>
        </div>
        <div className="flex items-center gap-1.5 text-xs text-zinc-500 dark:text-zinc-400 bg-zinc-100 dark:bg-zinc-800/80 px-3 py-1.5 rounded-full font-sans-modern">
          <ShieldCheck className="w-4 h-4 text-emerald-500" />
          <span>Moderated & civil discourse</span>
        </div>
      </div>

      {/* Submission Form */}
      <div className="bg-white dark:bg-[#1C1C1E] rounded-2xl border border-zinc-200/90 dark:border-zinc-800 p-6 sm:p-7 shadow-xs mb-10">
        <h4 className="text-base font-bold text-zinc-900 dark:text-zinc-100 font-serif-editorial mb-4">
          Leave your thought on "{postTitle}"
        </h4>

        <form onSubmit={handlePostComment} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-400 mb-1.5 font-sans-modern">
                Your Name *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Aarav Mehta"
                value={authorName}
                onChange={(e) => setAuthorName(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-[#FAF7F0]/60 dark:bg-zinc-900 text-sm text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 outline-hidden focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 transition-all font-sans-modern"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-400 mb-1.5 font-sans-modern">
                Email Address * (Will not be published)
              </label>
              <input
                type="email"
                required
                placeholder="e.g. aarav@example.com"
                value={authorEmail}
                onChange={(e) => setAuthorEmail(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-[#FAF7F0]/60 dark:bg-zinc-900 text-sm text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 outline-hidden focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 transition-all font-sans-modern"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-400 mb-1.5 font-sans-modern">
              Your Comment / Perspective *
            </label>
            <textarea
              required
              rows={4}
              placeholder="What are your thoughts on this story? Share your perspective with respect and clarity..."
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-[#FAF7F0]/60 dark:bg-zinc-900 text-sm text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 outline-hidden focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 transition-all font-sans-modern resize-y"
            />
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pt-2">
            <p className="text-[11px] text-zinc-500 dark:text-zinc-400 font-sans-modern">
              🔒 Civility policy: Please avoid abusive language, hate speech, or partisan flame-baiting.
            </p>

            <button
              type="submit"
              disabled={submitting}
              className="px-6 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-zinc-950 font-bold text-sm transition-all shadow-md flex items-center gap-2 font-sans-modern disabled:opacity-50 cursor-pointer"
            >
              <Send className="w-4 h-4" />
              <span>{submitting ? 'Posting...' : 'Submit Comment'}</span>
            </button>
          </div>
        </form>
      </div>

      {/* Existing Comments List */}
      <div className="space-y-6">
        <div className="flex items-center justify-between pb-3 border-b border-zinc-200 dark:border-zinc-800">
          <span className="text-sm font-bold text-zinc-800 dark:text-zinc-200 font-sans-modern">
            {comments.length} {comments.length === 1 ? 'Thought' : 'Thoughts & Perspectives'}
          </span>
          <span className="text-xs text-zinc-400">Sorted by most recent</span>
        </div>

        {comments.length === 0 ? (
          <div className="text-center py-8 bg-zinc-50 dark:bg-zinc-900/40 rounded-2xl border border-dashed border-zinc-300 dark:border-zinc-800 p-6">
            <MessageSquare className="w-8 h-8 text-zinc-400 mx-auto mb-2" />
            <p className="text-sm font-semibold text-zinc-700 dark:text-zinc-300">
              No comments yet on this story.
            </p>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
              Be the first to share your perspective!
            </p>
          </div>
        ) : (
          comments.map((item) => (
            <div
              key={item.id}
              className="bg-white dark:bg-[#1C1C1E] rounded-2xl border border-zinc-200/80 dark:border-zinc-800/80 p-5 sm:p-6 shadow-xs"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-amber-500/20 text-amber-800 dark:text-amber-300 flex items-center justify-center font-bold text-xs uppercase">
                    {item.authorName.charAt(0)}
                  </div>
                  <div>
                    <h5 className="text-sm font-bold text-zinc-900 dark:text-zinc-100 font-sans-modern">
                      {item.authorName}
                    </h5>
                    <span className="text-[11px] text-zinc-400 font-sans-modern">
                      {item.date}
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => setReplyingToId(replyingToId === item.id ? null : item.id)}
                  className="text-xs text-zinc-500 hover:text-amber-600 dark:hover:text-amber-400 font-semibold flex items-center gap-1 transition-colors"
                >
                  <Reply className="w-3.5 h-3.5" />
                  <span>Reply</span>
                </button>
              </div>

              <p className="text-sm text-zinc-700 dark:text-zinc-300 font-sans-modern leading-relaxed whitespace-pre-line pl-10">
                {item.content}
              </p>

              {/* Nested Replies */}
              {item.replies && item.replies.length > 0 && (
                <div className="mt-4 pl-8 sm:pl-10 space-y-3 border-l-2 border-amber-500/30">
                  {item.replies.map((reply) => (
                    <div
                      key={reply.id}
                      className="bg-[#FAF7F0]/80 dark:bg-zinc-900/60 p-3.5 rounded-xl border border-zinc-200/60 dark:border-zinc-800/80"
                    >
                      <div className="flex items-center gap-2 mb-1.5">
                        <span className="text-xs font-bold text-zinc-900 dark:text-zinc-100 font-sans-modern">
                          {reply.authorName}
                        </span>
                        <span className="text-[10px] text-zinc-400 font-sans-modern">
                          {reply.date}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 font-sans-modern">
                        {reply.content}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {/* Reply Form */}
              {replyingToId === item.id && (
                <div className="mt-4 pl-8 sm:pl-10 pt-3 border-t border-zinc-100 dark:border-zinc-800">
                  <div className="bg-zinc-50 dark:bg-zinc-900/80 p-4 rounded-xl border border-zinc-200 dark:border-zinc-700 space-y-3">
                    <span className="text-xs font-bold text-zinc-700 dark:text-zinc-300 block">
                      Reply to {item.authorName}
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <input
                        type="text"
                        placeholder="Your Name *"
                        value={replyName}
                        onChange={(e) => setReplyName(e.target.value)}
                        className="px-3 py-1.5 text-xs rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-800"
                      />
                      <input
                        type="email"
                        placeholder="Your Email *"
                        value={replyEmail}
                        onChange={(e) => setReplyEmail(e.target.value)}
                        className="px-3 py-1.5 text-xs rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-800"
                      />
                    </div>
                    <textarea
                      rows={2}
                      placeholder="Write your reply..."
                      value={replyText}
                      onChange={(e) => setReplyText(e.target.value)}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-800 outline-hidden"
                    />
                    <div className="flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => setReplyingToId(null)}
                        className="px-3 py-1 text-xs text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-800 rounded-lg"
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        onClick={() => handlePostReply(item.id)}
                        className="px-4 py-1 text-xs font-bold bg-amber-500 hover:bg-amber-600 text-zinc-950 rounded-lg"
                      >
                        Post Reply
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))
        )}
      </div>

      {/* Backend Integration / Architecture Note */}
      <div className="mt-10 p-4 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs text-zinc-600 dark:text-zinc-400 flex items-start gap-3">
        <Database className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
        <div>
          <span className="font-bold text-zinc-800 dark:text-zinc-200 font-sans-modern">
            Developer Architecture Note:
          </span>{' '}
          Comments are persistently stored in browser storage (`localStorage`) for instant static interactivity, and the storage adapter in <code className="text-amber-700 dark:text-amber-300 font-mono">/src/utils/storage.ts</code> is structured for plug-and-play connection to Supabase, Firebase Firestore, or a Headless CMS.
        </div>
      </div>

    </section>
  );
};
