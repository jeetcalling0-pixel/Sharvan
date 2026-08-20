import React, { useState } from 'react';
import { X, Copy, Check, MessageCircle, Share2, Mail, Send } from 'lucide-react';

interface ShareModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  url?: string;
  category?: string;
  onToast: (msg: string) => void;
}

export const ShareModal: React.FC<ShareModalProps> = ({
  isOpen,
  onClose,
  title,
  url,
  category,
  onToast,
}) => {
  const [copied, setCopied] = useState(false);
  const shareUrl = url || (typeof window !== 'undefined' ? window.location.href : '');

  if (!isOpen) return null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(`${title}\n${shareUrl}`);
      setCopied(true);
      onToast('Story link copied to clipboard!');
      setTimeout(() => setCopied(false), 2000);
    } catch {
      onToast('Could not copy link');
    }
  };

  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title,
          text: `Read this on Soch. Satire. Sanskar: "${title}"`,
          url: shareUrl,
        });
        onToast('Shared successfully!');
        onClose();
      } catch (err) {
        // user cancelled
      }
    }
  };

  const emailSubject = encodeURIComponent(`Thoughtful Read: "${title}" | Soch. Satire. Sanskar.`);
  const emailBody = encodeURIComponent(
    `Hi,\n\nI came across this engaging piece on Soch. Satire. Sanskar and thought you might enjoy it:\n\n"${title}"\n\nRead the full story here: ${shareUrl}\n\n— Shared via Soch. Satire. Sanskar (Faith Meets Thought, Satire Meets Sense, Politics Meets Reality)`
  );

  const shareLinks = [
    {
      name: 'WhatsApp',
      icon: <MessageCircle className="w-5 h-5" />,
      color: 'bg-emerald-600 hover:bg-emerald-700 text-white',
      url: `https://api.whatsapp.com/send?text=${encodeURIComponent(`*${title}*\n\nRead on Soch. Satire. Sanskar: ${shareUrl}`)}`,
      description: 'Instant chat share',
    },
    {
      name: 'Email Story',
      icon: <Mail className="w-5 h-5" />,
      color: 'bg-amber-600 hover:bg-amber-700 text-white',
      url: `mailto:?subject=${emailSubject}&body=${emailBody}`,
      description: 'Send via mail',
    },
    {
      name: 'X (Twitter)',
      icon: (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
        </svg>
      ),
      color: 'bg-black hover:bg-zinc-800 text-white',
      url: `https://twitter.com/intent/tweet?text=${encodeURIComponent(`"${title}" - via @soch_satire`)}&url=${encodeURIComponent(shareUrl)}`,
      description: 'Post to feed',
    },
    {
      name: 'LinkedIn',
      icon: (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.2V10.9H6.46M7.83 6.25a1.62 1.62 0 1 0 0 3.24 1.62 1.62 0 0 0 0-3.24z"/>
        </svg>
      ),
      color: 'bg-[#0077b5] hover:bg-[#005f93] text-white',
      url: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`,
      description: 'Professional network',
    },
    {
      name: 'Telegram',
      icon: <Send className="w-4 h-4" />,
      color: 'bg-[#229ED9] hover:bg-[#1b85b8] text-white',
      url: `https://t.me/share/url?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(title)}`,
      description: 'Direct message',
    },
    {
      name: 'Facebook',
      icon: (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
          <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95C18.05 21.45 22 17.19 22 12z"/>
        </svg>
      ),
      color: 'bg-[#1877f2] hover:bg-[#155fc0] text-white',
      url: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`,
      description: 'Community share',
    }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-xs animate-in fade-in duration-200">
      <div
        className="bg-[#FAF7F0] dark:bg-[#1C1C1E] rounded-2xl border border-zinc-200 dark:border-zinc-800 w-full max-w-lg p-6 shadow-2xl relative animate-in zoom-in-95 duration-200 text-[#171717] dark:text-zinc-100"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between pb-4 border-b border-zinc-200 dark:border-zinc-800">
          <div className="flex items-center gap-2">
            <Share2 className="w-5 h-5 text-amber-600 dark:text-amber-500" />
            <h3 className="text-lg font-bold font-serif-editorial">Share Story & Perspective</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-md text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200 transition-colors"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="mt-4 bg-white/70 dark:bg-zinc-900/60 p-3.5 rounded-xl border border-zinc-200/80 dark:border-zinc-800">
          {category && (
            <span className="text-[10px] font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400 font-sans-modern block mb-1">
              {category}
            </span>
          )}
          <p className="text-sm font-bold text-zinc-800 dark:text-zinc-200 font-serif-editorial line-clamp-2">
            "{title}"
          </p>
        </div>

        {/* Share buttons grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 mt-5">
          {shareLinks.map((item) => (
            <a
              key={item.name}
              href={item.url}
              target={item.name === 'Email Story' ? '_self' : '_blank'}
              rel="noopener noreferrer"
              className={`flex flex-col items-center justify-center p-3 rounded-xl text-center transition-all shadow-xs ${item.color} group`}
            >
              <div className="mb-1">{item.icon}</div>
              <span className="text-xs font-bold font-sans-modern">{item.name}</span>
              <span className="text-[10px] opacity-80 font-sans-modern">{item.description}</span>
            </a>
          ))}
        </div>

        {/* Native Web Share on Mobile if supported */}
        {typeof navigator !== 'undefined' && 'share' in navigator && (
          <button
            onClick={handleNativeShare}
            className="w-full mt-3 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold bg-amber-500 hover:bg-amber-600 text-zinc-950 transition-all font-sans-modern shadow-xs"
          >
            <Share2 className="w-4 h-4" />
            <span>Open System Share Sheet</span>
          </button>
        )}

        {/* Copy Link input */}
        <div className="mt-5 pt-4 border-t border-zinc-200 dark:border-zinc-800">
          <label className="text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 block mb-1.5 font-sans-modern">
            Or copy direct link
          </label>
          <div className="flex items-center gap-2 bg-white dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-700 rounded-xl p-1.5 pl-3">
            <input
              type="text"
              readOnly
              value={shareUrl}
              className="bg-transparent text-xs text-zinc-700 dark:text-zinc-300 w-full outline-hidden truncate font-mono"
            />
            <button
              onClick={handleCopy}
              className="flex items-center gap-1 px-3.5 py-1.5 bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 hover:bg-amber-600 dark:hover:bg-amber-400 rounded-lg text-xs font-bold transition-colors shrink-0"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied!' : 'Copy'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
