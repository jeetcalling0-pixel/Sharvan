import React, { useState } from 'react';
import { Mail, Send, Heart, Instagram, Linkedin, Youtube, Twitter, MessageSquare, ArrowUpRight, Sparkles } from 'lucide-react';
import { SITE_CONFIG, CONTACT_INFO } from '../data/siteData';
import { saveSubscriber } from '../utils/storage';

interface FooterProps {
  onNavigate: (path: string) => void;
  onToast: (msg: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onToast }) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      onToast('Please enter a valid email address');
      return;
    }
    saveSubscriber(email.trim());
    setSubscribed(true);
    setEmail('');
    onToast('Subscribed to the newsletter! Welcome aboard.');
  };

  const handleLinkClick = (path: string) => {
    onNavigate(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#171717] text-[#FAF7F0] pt-16 pb-12 border-t border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Newsletter Card inside Footer */}
        <div className="bg-linear-to-r from-zinc-900 to-black border border-amber-500/30 rounded-3xl p-6 sm:p-10 mb-16 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
          
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 relative z-10">
            <div className="max-w-xl">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-amber-400 font-sans-modern mb-2">
                <Sparkles className="w-4 h-4" />
                <span>Weekly Intellectual & Satirical Dispatch</span>
              </div>
              <h3 className="text-2xl sm:text-3xl lg:text-4xl font-black font-serif-editorial text-white leading-tight">
                Get the good stuff. Skip the noise.
              </h3>
              <p className="mt-2 text-sm sm:text-base text-zinc-400 font-sans-modern">
                Join thousands of thoughtful readers every Sunday morning for our handpicked breakdown of ancient philosophy, ad madness, and civic reality.
              </p>
            </div>

            <div className="w-full lg:w-auto lg:min-w-[380px]">
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2.5">
                <div className="relative flex-1">
                  <Mail className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    required
                    placeholder="Enter your email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 rounded-xl bg-zinc-800/80 border border-zinc-700 text-sm text-white placeholder-zinc-400 outline-hidden focus:border-amber-400 focus:ring-2 focus:ring-amber-400/20 font-sans-modern"
                  />
                </div>
                <button
                  type="submit"
                  className="px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-zinc-950 font-bold text-sm transition-all shadow-md flex items-center justify-center gap-2 font-sans-modern shrink-0 cursor-pointer"
                >
                  <span>Subscribe</span>
                  <Send className="w-4 h-4" />
                </button>
              </form>
              <span className="text-[11px] text-zinc-500 mt-2 block font-sans-modern">
                No spam. Unsubscribe anytime with a single click.
              </span>
            </div>
          </div>
        </div>

        {/* Main Footer Links Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 pb-12 border-b border-zinc-800">
          
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <div
              onClick={() => handleLinkClick('/')}
              className="flex items-center gap-3 cursor-pointer group"
            >
              <div className="w-10 h-10 rounded-xl bg-amber-500 flex items-center justify-center text-zinc-950 font-black text-xl shadow-md border border-amber-400">
                <span className="font-serif">S³</span>
              </div>
              <span className="text-2xl font-black font-serif-editorial text-white">
                {SITE_CONFIG.brandName}
              </span>
            </div>

            <p className="text-sm text-zinc-400 font-sans-modern max-w-sm leading-relaxed">
              {SITE_CONFIG.description}
            </p>

            <div className="pt-2 text-xs text-zinc-500 font-sans-modern">
              <span className="text-amber-400 font-semibold">Editorial Creed:</span> {SITE_CONFIG.philosophy}
            </div>
          </div>

          {/* Explore Col */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-amber-400 font-sans-modern mb-4">
              Explore Pillars
            </h4>
            <ul className="space-y-2.5 text-sm font-sans-modern">
              <li>
                <button
                  onClick={() => handleLinkClick('/')}
                  className="text-zinc-300 hover:text-amber-400 transition-colors"
                >
                  Home Edition
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleLinkClick('/spirituality')}
                  className="text-zinc-300 hover:text-amber-400 transition-colors flex items-center gap-1"
                >
                  <span>Spirituality Without Noise</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleLinkClick('/mad-advertising')}
                  className="text-zinc-300 hover:text-amber-400 transition-colors"
                >
                  Mad Advertising & Satire
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleLinkClick('/politics')}
                  className="text-zinc-300 hover:text-amber-400 transition-colors"
                >
                  Politics & Civic Reality
                </button>
              </li>
            </ul>
          </div>

          {/* Company Col */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-amber-400 font-sans-modern mb-4">
              Magazine & Legal
            </h4>
            <ul className="space-y-2.5 text-sm font-sans-modern">
              <li>
                <button
                  onClick={() => handleLinkClick('/about')}
                  className="text-zinc-300 hover:text-amber-400 transition-colors"
                >
                  About & Manifesto
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleLinkClick('/contact')}
                  className="text-zinc-300 hover:text-amber-400 transition-colors"
                >
                  Contact Desk
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleLinkClick('/privacy')}
                  className="text-zinc-300 hover:text-amber-400 transition-colors"
                >
                  Privacy Policy
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleLinkClick('/terms')}
                  className="text-zinc-300 hover:text-amber-400 transition-colors"
                >
                  Terms & Disclaimers
                </button>
              </li>
            </ul>
          </div>

          {/* Connect Col */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-amber-400 font-sans-modern mb-4">
              Connect Directly
            </h4>
            <ul className="space-y-2.5 text-sm font-sans-modern">
              <li>
                <a
                  href={CONTACT_INFO.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-zinc-300 hover:text-emerald-400 transition-colors flex items-center gap-1.5"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>WhatsApp Channel</span>
                </a>
              </li>
              <li>
                <a
                  href={CONTACT_INFO.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-zinc-300 hover:text-pink-400 transition-colors flex items-center gap-1.5"
                >
                  <Instagram className="w-3.5 h-3.5" />
                  <span>Instagram</span>
                </a>
              </li>
              <li>
                <a
                  href={CONTACT_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-zinc-300 hover:text-blue-400 transition-colors flex items-center gap-1.5"
                >
                  <Linkedin className="w-3.5 h-3.5" />
                  <span>LinkedIn</span>
                </a>
              </li>
              <li>
                <a
                  href={CONTACT_INFO.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-zinc-300 hover:text-red-400 transition-colors flex items-center gap-1.5"
                >
                  <Youtube className="w-3.5 h-3.5" />
                  <span>YouTube</span>
                </a>
              </li>
              <li>
                <a
                  href={CONTACT_INFO.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-zinc-300 hover:text-sky-400 transition-colors flex items-center gap-1.5"
                >
                  <Twitter className="w-3.5 h-3.5" />
                  <span>X (Twitter)</span>
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500 font-sans-modern">
          <p>© 2026 {SITE_CONFIG.brandName}. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <button
              onClick={() => handleLinkClick('/privacy')}
              className="hover:text-zinc-300 transition-colors"
            >
              Privacy Policy
            </button>
            <button
              onClick={() => handleLinkClick('/terms')}
              className="hover:text-zinc-300 transition-colors"
            >
              Terms of Service
            </button>
            <button
              onClick={() => handleLinkClick('/contact')}
              className="hover:text-zinc-300 transition-colors"
            >
              Editorial Contact
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
