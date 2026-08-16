import React from 'react';
import { Mail, Phone, MessageSquare, Instagram, Linkedin, Youtube, Twitter, Send } from 'lucide-react';
import { CONTACT_INFO } from '../data/siteData';

interface ContactStripProps {
  onNavigate?: (path: string) => void;
}

export const ContactStrip: React.FC<ContactStripProps> = ({ onNavigate }) => {
  return (
    <section aria-label="Direct Contact & Channels" className="w-full bg-[#171717] text-[#FAF7F0] border-y border-zinc-800 py-6 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-6">
        
        {/* Left: Quick Label */}
        <div className="text-center lg:text-left">
          <span className="text-[11px] font-bold tracking-widest uppercase text-amber-400 font-sans-modern flex items-center justify-center lg:justify-start gap-1.5 mb-1">
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse"></span>
            Direct Lines & Editorial Desk
          </span>
          <p className="text-sm sm:text-base font-serif-editorial text-zinc-200">
            Have a story lead, ad satire tip, or philosophical query? Reach out directly.
          </p>
        </div>

        {/* Center/Right: Clickable direct communication pills */}
        <div className="flex flex-wrap items-center justify-center gap-3 text-xs sm:text-sm font-sans-modern">
          {/* Email */}
          <a
            href={`mailto:${CONTACT_INFO.email}`}
            className="flex items-center gap-2 px-3.5 py-2 rounded-lg bg-zinc-800/80 hover:bg-amber-500 hover:text-zinc-950 text-zinc-200 border border-zinc-700/60 transition-all font-medium group shadow-xs"
            title="Send Email"
          >
            <Mail className="w-4 h-4 text-amber-400 group-hover:text-zinc-950 transition-colors" />
            <span>{CONTACT_INFO.email}</span>
          </a>

          {/* WhatsApp */}
          <a
            href={CONTACT_INFO.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-3.5 py-2 rounded-lg bg-emerald-950/60 hover:bg-emerald-600 text-emerald-300 hover:text-white border border-emerald-800/50 transition-all font-medium group shadow-xs"
            title="Chat on WhatsApp"
          >
            <MessageSquare className="w-4 h-4 text-emerald-400 group-hover:text-white transition-colors" />
            <span>WhatsApp: {CONTACT_INFO.whatsappNumber}</span>
          </a>

          {/* Phone */}
          <a
            href={`tel:${CONTACT_INFO.phone.replace(/[^0-9+]/g, '')}`}
            className="flex items-center gap-2 px-3 py-2 rounded-lg bg-zinc-800/80 hover:bg-zinc-700 text-zinc-200 border border-zinc-700/60 transition-all font-medium"
            title="Call Desk"
          >
            <Phone className="w-3.5 h-3.5 text-zinc-400" />
            <span className="hidden sm:inline">Call:</span> {CONTACT_INFO.phone}
          </a>

          {/* Social Icons */}
          <div className="flex items-center gap-1.5 bg-zinc-800/60 p-1 rounded-lg border border-zinc-700/60">
            <a
              href={CONTACT_INFO.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="p-1.5 rounded-md hover:bg-zinc-700 text-zinc-300 hover:text-amber-400 transition-colors"
              aria-label="Instagram"
              title="Instagram"
            >
              <Instagram className="w-4 h-4" />
            </a>
            <a
              href={CONTACT_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-1.5 rounded-md hover:bg-zinc-700 text-zinc-300 hover:text-amber-400 transition-colors"
              aria-label="LinkedIn"
              title="LinkedIn"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href={CONTACT_INFO.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="p-1.5 rounded-md hover:bg-zinc-700 text-zinc-300 hover:text-amber-400 transition-colors"
              aria-label="YouTube"
              title="YouTube"
            >
              <Youtube className="w-4 h-4" />
            </a>
            <a
              href={CONTACT_INFO.twitter}
              target="_blank"
              rel="noopener noreferrer"
              className="p-1.5 rounded-md hover:bg-zinc-700 text-zinc-300 hover:text-amber-400 transition-colors"
              aria-label="X (Twitter)"
              title="X"
            >
              <Twitter className="w-4 h-4" />
            </a>
          </div>

          {/* Dedicated Contact page jump */}
          {onNavigate && (
            <button
              onClick={() => onNavigate('/contact')}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-zinc-950 font-semibold transition-all shadow-xs"
            >
              <span>Contact Page</span>
              <Send className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>
    </section>
  );
};
