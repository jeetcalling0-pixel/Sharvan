import React, { useState, useEffect } from 'react';
import { Search, Sun, Moon, Menu, X, Flame, Sparkles, BookOpen, PenTool, ShieldAlert, Heart, ChevronRight } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteData';

interface NavbarProps {
  currentPath: string;
  onNavigate: (path: string) => void;
  onOpenSearch: () => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentPath,
  onNavigate,
  onOpenSearch,
  theme,
  onToggleTheme,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'Spirituality', path: '/spirituality', badge: 'Wisdom' },
    { label: 'Mad Advertising', path: '/mad-advertising', badge: 'Satire' },
    { label: 'Politics', path: '/politics', badge: 'Reality' },
    { label: 'About', path: '/about' },
    { label: 'Contact', path: '/contact' },
  ];

  const handleNavClick = (path: string) => {
    onNavigate(path);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-200 border-b ${
        scrolled
          ? 'bg-[#FAF7F0]/95 dark:bg-[#121212]/95 backdrop-blur-md shadow-sm border-zinc-200/80 dark:border-zinc-800'
          : 'bg-[#FAF7F0] dark:bg-[#121212] border-zinc-200 dark:border-zinc-800'
      }`}
    >
      {/* Top micro ticker banner */}
      <div className="hidden sm:block bg-[#171717] dark:bg-black text-[#FAF7F0] text-[11px] py-1 px-4 text-center font-sans-modern border-b border-zinc-800">
        <span className="text-amber-400 font-semibold uppercase tracking-wider mr-2">Digital Magazine:</span>
        Where Faith Meets Thought, Satire Meets Sense, and Politics Meets Reality.
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          
          {/* Logo / Brand Name */}
          <div
            onClick={() => handleNavClick('/')}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-xl bg-linear-to-br from-amber-500 to-amber-600 dark:from-amber-400 dark:to-amber-600 flex items-center justify-center text-zinc-950 font-black text-xl shadow-md border border-amber-400/40 group-hover:scale-105 transition-transform">
              <span className="font-serif">S³</span>
            </div>
            <div>
              <span className="text-xl sm:text-2xl font-black tracking-tight text-[#171717] dark:text-zinc-50 font-serif-editorial">
                {SITE_CONFIG.brandName}
              </span>
              <span className="hidden md:block text-[10px] uppercase font-bold tracking-widest text-amber-600 dark:text-amber-400 font-sans-modern -mt-1">
                Magazine • Satire • Commentary
              </span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navLinks.map((link) => {
              const isActive = currentPath === link.path || (link.path !== '/' && currentPath.startsWith(link.path));
              return (
                <button
                  key={link.path}
                  onClick={() => handleNavClick(link.path)}
                  className={`px-3 py-2 rounded-lg text-sm font-semibold transition-all relative font-sans-modern flex items-center gap-1.5 cursor-pointer ${
                    isActive
                      ? 'text-amber-600 dark:text-amber-400 bg-amber-500/10 font-bold'
                      : 'text-zinc-700 dark:text-zinc-300 hover:text-amber-600 dark:hover:text-amber-400 hover:bg-zinc-100 dark:hover:bg-zinc-800/60'
                  }`}
                >
                  <span>{link.label}</span>
                  {link.badge && (
                    <span className="text-[9px] font-bold px-1.5 py-0.2 rounded-full uppercase bg-amber-500/20 text-amber-700 dark:text-amber-300">
                      {link.badge}
                    </span>
                  )}
                  {isActive && (
                    <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-amber-500 rounded-full" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right Actions: Write/Publish CTA, Search, Theme Toggle, Mobile Menu Trigger */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Owner Write / Publish Button */}
            <button
              onClick={() => handleNavClick('/publish')}
              className="flex items-center gap-1.5 px-3 sm:px-3.5 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-zinc-950 font-bold text-xs sm:text-sm transition-all shadow-xs cursor-pointer font-sans-modern"
              title="Publish new story or meme (Owner Studio)"
            >
              <PenTool className="w-3.5 h-3.5" />
              <span>Write & Post</span>
            </button>

            {/* Search Trigger Button */}
            <button
              onClick={onOpenSearch}
              className="flex items-center gap-2 p-2 sm:px-3 sm:py-1.5 rounded-lg text-zinc-700 dark:text-zinc-300 hover:text-amber-600 dark:hover:text-amber-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors border border-transparent hover:border-zinc-200 dark:hover:border-zinc-700 cursor-pointer"
              aria-label="Open search dialog"
              title="Search (Ctrl + K)"
            >
              <Search className="w-5 h-5" />
              <span className="hidden md:inline text-xs text-zinc-500 dark:text-zinc-400 font-medium">
                Search...
              </span>
              <kbd className="hidden md:inline-block px-1.5 py-0.5 text-[10px] font-semibold bg-zinc-200 dark:bg-zinc-800 text-zinc-500 rounded-sm">
                ⌘K
              </kbd>
            </button>

            {/* Dark/Light Mode Toggle */}
            <button
              onClick={onToggleTheme}
              className="p-2 rounded-lg text-zinc-700 dark:text-zinc-300 hover:text-amber-600 dark:hover:text-amber-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
            >
              {theme === 'dark' ? (
                <Sun className="w-5 h-5 text-amber-400 animate-in spin-in-180 duration-300" />
              ) : (
                <Moon className="w-5 h-5 text-zinc-700 animate-in spin-in-180 duration-300" />
              )}
            </button>

            {/* Mobile Hamburger Toggle Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2.5 rounded-lg text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center cursor-pointer"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-zinc-200 dark:border-zinc-800 bg-[#FAF7F0] dark:bg-[#1C1C1E] px-4 pt-3 pb-6 space-y-2 shadow-xl animate-in slide-in-from-top duration-200">
          <div className="space-y-1">
            {navLinks.map((link) => {
              const isActive = currentPath === link.path || (link.path !== '/' && currentPath.startsWith(link.path));
              return (
                <button
                  key={link.path}
                  onClick={() => handleNavClick(link.path)}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-base font-semibold transition-all min-h-[48px] cursor-pointer ${
                    isActive
                      ? 'bg-amber-500 text-zinc-950 font-bold shadow-xs'
                      : 'text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800'
                  }`}
                >
                  <span className="font-sans-modern">{link.label}</span>
                  {link.badge && (
                    <span
                      className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded-md ${
                        isActive
                          ? 'bg-zinc-950/20 text-zinc-950'
                          : 'bg-amber-500/20 text-amber-700 dark:text-amber-300'
                      }`}
                    >
                      {link.badge}
                    </span>
                  )}
                </button>
              );
            })}

            {/* Mobile Write & Post CTA */}
            <button
              onClick={() => handleNavClick('/publish')}
              className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-base font-bold bg-amber-500 text-zinc-950 shadow-md cursor-pointer mt-2"
            >
              <PenTool className="w-4 h-4" />
              <span>Owner Studio: Write & Post</span>
            </button>
          </div>

          {/* Mobile Quick Action Strip */}
          <div className="pt-4 mt-4 border-t border-zinc-200 dark:border-zinc-800 flex items-center justify-between">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenSearch();
              }}
              className="flex-1 mr-2 flex items-center justify-center gap-2 py-2.5 bg-zinc-200 dark:bg-zinc-800 rounded-lg text-sm font-semibold text-zinc-800 dark:text-zinc-200"
            >
              <Search className="w-4 h-4 text-amber-500" />
              <span>Search Stories</span>
            </button>
            <button
              onClick={onToggleTheme}
              className="flex items-center gap-1.5 py-2.5 px-4 bg-zinc-200 dark:bg-zinc-800 rounded-lg text-sm font-semibold text-zinc-800 dark:text-zinc-200"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-zinc-700" />}
              <span>{theme === 'dark' ? 'Light' : 'Dark'}</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
