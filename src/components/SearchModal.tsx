import React, { useState, useEffect, useMemo, useRef } from 'react';
import { Search, X, BookOpen, Sparkles, Flame, Clock, ArrowRight } from 'lucide-react';
import { getAllArticles, getAllMemes, getRecentSearches, addRecentSearch } from '../utils/storage';
import { SearchResultItem } from '../types';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (path: string) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  onNavigate,
}) => {
  const [query, setQuery] = useState('');
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [recentSearches, setRecentSearches] = useState<string[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setRecentSearches(getRecentSearches());
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  // Handle ESC key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const allSearchItems: SearchResultItem[] = useMemo(() => {
    const articles = getAllArticles();
    const memes = getAllMemes();

    const articleItems: SearchResultItem[] = articles.map((art) => ({
      type: 'article',
      id: art.id,
      slug: art.slug,
      title: art.title,
      category: art.category,
      snippet: art.excerpt,
      date: art.date,
      image: art.image,
    }));

    const memeItems: SearchResultItem[] = memes.map((meme) => ({
      type: 'meme',
      id: meme.id,
      slug: meme.slug,
      title: meme.title,
      category: 'mad-advertising',
      snippet: meme.caption,
      date: meme.date,
      image: meme.image,
    }));

    return [...articleItems, ...memeItems];
  }, [isOpen]);

  const filteredResults = useMemo(() => {
    if (!query.trim()) return [];
    const q = query.toLowerCase();

    return allSearchItems.filter((item) => {
      const matchCat = filterCategory === 'all' || item.category === filterCategory;
      const matchQuery =
        item.title.toLowerCase().includes(q) ||
        item.snippet.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
  }, [query, filterCategory, allSearchItems]);

  const handleSelectResult = (item: SearchResultItem) => {
    addRecentSearch(query || item.title);
    onClose();
    if (item.type === 'article') {
      onNavigate(`/article/${item.slug}`);
    } else {
      onNavigate('/mad-advertising');
    }
  };

  const handleRecentClick = (term: string) => {
    setQuery(term);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center p-4 sm:p-6 md:p-16 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div
        className="bg-[#FAF7F0] dark:bg-[#1C1C1E] rounded-2xl border border-zinc-200 dark:border-zinc-800 w-full max-w-2xl shadow-2xl overflow-hidden flex flex-col max-h-[85vh] text-[#171717] dark:text-zinc-100"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Header Input */}
        <div className="flex items-center gap-3 px-5 py-4 border-b border-zinc-200 dark:border-zinc-800 bg-white/50 dark:bg-zinc-900/50">
          <Search className="w-5 h-5 text-amber-600 dark:text-amber-500 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            placeholder="Search stories, satire, philosophy, politics..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full bg-transparent text-base sm:text-lg text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 dark:placeholder-zinc-500 outline-hidden font-sans-modern"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 p-1 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            onClick={onClose}
            className="px-2 py-1 text-xs font-semibold bg-zinc-200 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 rounded-md hover:bg-zinc-300 dark:hover:bg-zinc-700 transition-colors cursor-pointer"
          >
            ESC
          </button>
        </div>

        {/* Filter Categories */}
        <div className="flex items-center gap-2 px-5 py-2.5 border-b border-zinc-200 dark:border-zinc-800 text-xs overflow-x-auto scrollbar-none bg-zinc-50 dark:bg-zinc-900/30">
          <span className="text-zinc-400 dark:text-zinc-500 font-medium">Filter:</span>
          {[
            { id: 'all', label: 'All Content' },
            { id: 'spirituality', label: 'Spirituality' },
            { id: 'mad-advertising', label: 'Mad Advertising' },
            { id: 'politics', label: 'Politics & Reality' },
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setFilterCategory(cat.id)}
              className={`px-3 py-1 rounded-full whitespace-nowrap font-medium transition-colors cursor-pointer ${
                filterCategory === cat.id
                  ? 'bg-amber-500 text-zinc-950 font-semibold'
                  : 'bg-zinc-200/70 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-300 dark:hover:bg-zinc-700'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Search Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {query.trim() === '' ? (
            /* Recent Searches & Suggested Prompts */
            <div className="space-y-6">
              <div>
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-3">
                  <Clock className="w-3.5 h-3.5" />
                  <span>Popular & Recent Searches</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {recentSearches.map((term, i) => (
                    <button
                      key={i}
                      onClick={() => handleRecentClick(term)}
                      className="text-xs px-3 py-1.5 rounded-lg bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 hover:border-amber-500 text-zinc-800 dark:text-zinc-200 transition-all text-left flex items-center gap-1.5 cursor-pointer"
                    >
                      <Search className="w-3 h-3 text-amber-500" />
                      <span>{term}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-3">
                  <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                  <span>Explore Key Themes</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div
                    onClick={() => {
                      onClose();
                      onNavigate('/spirituality');
                    }}
                    className="p-3 bg-amber-500/10 border border-amber-500/20 rounded-xl cursor-pointer hover:bg-amber-500/20 transition-all group"
                  >
                    <span className="text-xs font-bold text-amber-700 dark:text-amber-400 uppercase tracking-wide">Spirituality</span>
                    <h4 className="text-sm font-semibold mt-1 text-zinc-900 dark:text-zinc-100 group-hover:text-amber-600 transition-colors">
                      Ancient wisdom without noise
                    </h4>
                  </div>

                  <div
                    onClick={() => {
                      onClose();
                      onNavigate('/mad-advertising');
                    }}
                    className="p-3 bg-red-500/10 border border-red-500/20 rounded-xl cursor-pointer hover:bg-red-500/20 transition-all group"
                  >
                    <span className="text-xs font-bold text-red-600 dark:text-red-400 uppercase tracking-wide">Satire</span>
                    <h4 className="text-sm font-semibold mt-1 text-zinc-900 dark:text-zinc-100 group-hover:text-red-500 transition-colors">
                      Indian brand madness & memes
                    </h4>
                  </div>

                  <div
                    onClick={() => {
                      onClose();
                      onNavigate('/politics');
                    }}
                    className="p-3 bg-zinc-500/10 border border-zinc-500/20 rounded-xl cursor-pointer hover:bg-zinc-500/20 transition-all group"
                  >
                    <span className="text-xs font-bold text-zinc-600 dark:text-zinc-400 uppercase tracking-wide">Politics</span>
                    <h4 className="text-sm font-semibold mt-1 text-zinc-900 dark:text-zinc-100 group-hover:text-zinc-400 transition-colors">
                      Civic reality & commentary
                    </h4>
                  </div>
                </div>
              </div>
            </div>
          ) : filteredResults.length === 0 ? (
            <div className="py-12 text-center">
              <BookOpen className="w-12 h-12 text-zinc-300 dark:text-zinc-700 mx-auto mb-3" />
              <p className="text-base font-semibold text-zinc-700 dark:text-zinc-300">
                No matching stories found for "{query}"
              </p>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                Try searching for broader keywords like "Karma", "Ads", "Voter", "Mindfulness" or "Society".
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="text-xs text-zinc-500 dark:text-zinc-400 font-medium">
                Found {filteredResults.length} matching {filteredResults.length === 1 ? 'item' : 'items'}
              </div>
              {filteredResults.map((item) => (
                <div
                  key={item.id}
                  onClick={() => handleSelectResult(item)}
                  className="flex items-start gap-4 p-3.5 bg-white dark:bg-zinc-900/80 rounded-xl border border-zinc-200/80 dark:border-zinc-800 hover:border-amber-500/60 dark:hover:border-amber-500/60 cursor-pointer transition-all hover:shadow-md group"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-16 h-16 sm:w-20 sm:h-20 object-cover rounded-lg shrink-0 border border-zinc-100 dark:border-zinc-800"
                    loading="lazy"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-700 dark:text-amber-400">
                        {item.category.replace('-', ' ')}
                      </span>
                      <span className="text-[11px] text-zinc-400">{item.date}</span>
                    </div>
                    <h4 className="text-sm sm:text-base font-bold text-zinc-900 dark:text-zinc-100 group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors line-clamp-1 font-serif-editorial">
                      {item.title}
                    </h4>
                    <p className="text-xs text-zinc-600 dark:text-zinc-400 line-clamp-2 mt-1 font-sans-modern">
                      {item.snippet}
                    </p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-zinc-400 group-hover:text-amber-500 group-hover:translate-x-0.5 transition-all shrink-0 mt-3 hidden sm:block" />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Search Footer */}
        <div className="px-5 py-3 border-t border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400">
          <span>Tip: Press ESC to close</span>
          <span>Soch. Satire. Sanskar.</span>
        </div>
      </div>
    </div>
  );
};
