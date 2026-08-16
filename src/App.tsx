import React, { useState, useEffect, useCallback } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { SearchModal } from './components/SearchModal';
import { ShareModal } from './components/ShareModal';
import { Toast, ToastProps } from './components/Toast';
import { BackToTop } from './components/BackToTop';

import { HomePage } from './pages/HomePage';
import { SpiritualityPage } from './pages/SpiritualityPage';
import { MadAdvertisingPage } from './pages/MadAdvertisingPage';
import { PoliticsPage } from './pages/PoliticsPage';
import { ArticleDetailPage } from './pages/ArticleDetailPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { PrivacyPage } from './pages/PrivacyPage';
import { TermsPage } from './pages/TermsPage';

import { Article, MemePost } from './types';
import { getStoredTheme, setStoredTheme } from './utils/storage';

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      return window.location.pathname || '/';
    }
    return '/';
  });

  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [searchOpen, setSearchOpen] = useState(false);
  const [shareModalData, setShareModalData] = useState<{
    isOpen: boolean;
    title: string;
    url?: string;
  }>({
    isOpen: false,
    title: '',
  });
  const [toast, setToast] = useState<ToastProps | null>(null);

  // Initialize theme on mount
  useEffect(() => {
    const savedTheme = getStoredTheme();
    setTheme(savedTheme);
    setStoredTheme(savedTheme);
  }, []);

  // Listen to browser back/forward buttons
  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname || '/');
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Global keyboard shortcut for search (Ctrl+K / Cmd+K)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const navigateTo = useCallback((path: string) => {
    setCurrentPath(path);
    if (typeof window !== 'undefined') {
      window.history.pushState({}, '', path);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const toggleTheme = () => {
    const next = theme === 'light' ? 'dark' : 'light';
    setTheme(next);
    setStoredTheme(next);
  };

  const showToast = (message: string, type: 'success' | 'error' | 'info' = 'success') => {
    setToast({
      message,
      type,
      onClose: () => setToast(null),
    });
  };

  const handleOpenArticleShare = (article: Article) => {
    const url = typeof window !== 'undefined' ? `${window.location.origin}/article/${article.slug}` : '';
    setShareModalData({
      isOpen: true,
      title: article.title,
      url,
    });
  };

  const handleOpenMemeShare = (title: string, customUrl?: string) => {
    const url = customUrl || (typeof window !== 'undefined' ? `${window.location.origin}/mad-advertising` : '');
    setShareModalData({
      isOpen: true,
      title,
      url,
    });
  };

  const handleOpenMemeComments = (meme: MemePost) => {
    // Navigate to mad advertising or toast
    showToast(`Viewing reactions for: "${meme.title}"`);
  };

  const renderCurrentView = () => {
    if (currentPath.startsWith('/article/')) {
      const slug = currentPath.replace('/article/', '');
      return (
        <ArticleDetailPage
          slug={slug}
          onNavigate={navigateTo}
          onReadArticle={(newSlug) => navigateTo(`/article/${newSlug}`)}
          onOpenShareModal={handleOpenArticleShare}
          onToast={showToast}
        />
      );
    }

    switch (currentPath) {
      case '/spirituality':
        return (
          <SpiritualityPage
            onNavigate={navigateTo}
            onReadArticle={(slug) => navigateTo(`/article/${slug}`)}
            onShareArticle={handleOpenArticleShare}
            onToast={showToast}
          />
        );

      case '/mad-advertising':
        return (
          <MadAdvertisingPage
            onNavigate={navigateTo}
            onReadArticle={(slug) => navigateTo(`/article/${slug}`)}
            onShareArticle={handleOpenArticleShare}
            onOpenMemeComments={handleOpenMemeComments}
            onShareMeme={handleOpenMemeShare}
            onToast={showToast}
          />
        );

      case '/politics':
        return (
          <PoliticsPage
            onNavigate={navigateTo}
            onReadArticle={(slug) => navigateTo(`/article/${slug}`)}
            onShareArticle={handleOpenArticleShare}
            onToast={showToast}
          />
        );

      case '/about':
        return <AboutPage onNavigate={navigateTo} />;

      case '/contact':
        return <ContactPage onNavigate={navigateTo} onToast={showToast} />;

      case '/privacy':
        return <PrivacyPage onNavigate={navigateTo} />;

      case '/terms':
        return <TermsPage onNavigate={navigateTo} />;

      case '/':
      default:
        return (
          <HomePage
            onNavigate={navigateTo}
            onReadArticle={(slug) => navigateTo(`/article/${slug}`)}
            onShareArticle={handleOpenArticleShare}
            onOpenMemeComments={handleOpenMemeComments}
            onShareMeme={handleOpenMemeShare}
            onToast={showToast}
          />
        );
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7F0] dark:bg-[#121212] text-[#171717] dark:text-zinc-100 selection:bg-amber-500/30 selection:text-zinc-950 font-sans-modern transition-colors duration-200">
      
      {/* Sticky Navigation Header */}
      <Navbar
        currentPath={currentPath}
        onNavigate={navigateTo}
        onOpenSearch={() => setSearchOpen(true)}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      {/* Main Page Content */}
      <main className="flex-1">
        {renderCurrentView()}
      </main>

      {/* Global Professional Footer */}
      <Footer onNavigate={navigateTo} onToast={showToast} />

      {/* Search Modal */}
      <SearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onNavigate={navigateTo}
      />

      {/* Social Share Modal */}
      <ShareModal
        isOpen={shareModalData.isOpen}
        onClose={() => setShareModalData({ isOpen: false, title: '' })}
        title={shareModalData.title}
        url={shareModalData.url}
        onToast={showToast}
      />

      {/* Floating Back to Top */}
      <BackToTop />

      {/* Active Toast Notification */}
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={toast.onClose}
        />
      )}

    </div>
  );
}
