import { Article, MemePost, CommentItem } from '../types';
import { SAMPLE_ARTICLES, SAMPLE_MEMES, INITIAL_COMMENTS } from '../data/siteData';

const STORAGE_KEYS = {
  ARTICLES: 'sss_custom_articles_v2',
  MEMES: 'sss_custom_memes_v2',
  COMMENTS: 'sss_comments_data_v2',
  LIKED_POSTS: 'sss_liked_posts',
  BOOKMARKED_POSTS: 'sss_bookmarked_posts',
  SUBSCRIBERS: 'sss_newsletter_subscribers',
  THEME: 'sss_theme_preference',
  RECENT_SEARCHES: 'sss_recent_searches',
};

// Broadcast channel / custom event helper for live reactivity across components
export const notifyContentChanged = () => {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('sss_content_updated'));
  }
};

// ================= ARTICLES MANAGEMENT =================

export function getAllArticles(): Article[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.ARTICLES);
    if (!raw) {
      // Seed with sample articles if none exists
      localStorage.setItem(STORAGE_KEYS.ARTICLES, JSON.stringify(SAMPLE_ARTICLES));
      return SAMPLE_ARTICLES;
    }
    const list: Article[] = JSON.parse(raw);
    return Array.isArray(list) && list.length > 0 ? list : SAMPLE_ARTICLES;
  } catch {
    return SAMPLE_ARTICLES;
  }
}

export function getArticleBySlug(slug: string): Article | undefined {
  const articles = getAllArticles();
  return articles.find((a) => a.slug === slug);
}

export function getArticlesByCategory(category: string): Article[] {
  const articles = getAllArticles();
  return articles.filter((a) => a.category === category);
}

export function saveArticle(article: Article): Article {
  try {
    const existing = getAllArticles();
    const index = existing.findIndex((a) => a.id === article.id || a.slug === article.slug);
    
    let updated: Article[];
    if (index >= 0) {
      updated = [...existing];
      updated[index] = { ...existing[index], ...article };
    } else {
      updated = [article, ...existing];
    }
    
    localStorage.setItem(STORAGE_KEYS.ARTICLES, JSON.stringify(updated));
    notifyContentChanged();
    return article;
  } catch (err) {
    console.error('Failed to save article:', err);
    return article;
  }
}

export function deleteArticle(id: string): boolean {
  try {
    const existing = getAllArticles();
    const updated = existing.filter((a) => a.id !== id);
    localStorage.setItem(STORAGE_KEYS.ARTICLES, JSON.stringify(updated));
    notifyContentChanged();
    return true;
  } catch (err) {
    console.error('Failed to delete article:', err);
    return false;
  }
}

// ================= MEMES / AD SATIRE MANAGEMENT =================

export function getAllMemes(): MemePost[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.MEMES);
    if (!raw) {
      localStorage.setItem(STORAGE_KEYS.MEMES, JSON.stringify(SAMPLE_MEMES));
      return SAMPLE_MEMES;
    }
    const list: MemePost[] = JSON.parse(raw);
    return Array.isArray(list) && list.length > 0 ? list : SAMPLE_MEMES;
  } catch {
    return SAMPLE_MEMES;
  }
}

export function getMemeById(id: string): MemePost | undefined {
  const memes = getAllMemes();
  return memes.find((m) => m.id === id);
}

export function saveMeme(meme: MemePost): MemePost {
  try {
    const existing = getAllMemes();
    const index = existing.findIndex((m) => m.id === meme.id);
    
    let updated: MemePost[];
    if (index >= 0) {
      updated = [...existing];
      updated[index] = { ...existing[index], ...meme };
    } else {
      updated = [meme, ...existing];
    }
    
    localStorage.setItem(STORAGE_KEYS.MEMES, JSON.stringify(updated));
    notifyContentChanged();
    return meme;
  } catch (err) {
    console.error('Failed to save meme:', err);
    return meme;
  }
}

export function deleteMeme(id: string): boolean {
  try {
    const existing = getAllMemes();
    const updated = existing.filter((m) => m.id !== id);
    localStorage.setItem(STORAGE_KEYS.MEMES, JSON.stringify(updated));
    notifyContentChanged();
    return true;
  } catch (err) {
    console.error('Failed to delete meme:', err);
    return false;
  }
}

// Reset data back to default sample content
export function resetToDefaultContent() {
  try {
    localStorage.setItem(STORAGE_KEYS.ARTICLES, JSON.stringify(SAMPLE_ARTICLES));
    localStorage.setItem(STORAGE_KEYS.MEMES, JSON.stringify(SAMPLE_MEMES));
    localStorage.setItem(STORAGE_KEYS.COMMENTS, JSON.stringify(INITIAL_COMMENTS));
    notifyContentChanged();
  } catch (e) {
    console.warn(e);
  }
}

// ================= COMMENTS MANAGEMENT =================

export function getCommentsForPost(postId: string): CommentItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.COMMENTS);
    const store: Record<string, CommentItem[]> = raw ? JSON.parse(raw) : INITIAL_COMMENTS;
    return store[postId] || INITIAL_COMMENTS[postId] || [];
  } catch {
    return INITIAL_COMMENTS[postId] || [];
  }
}

export function getCommentsCountForPost(postId: string): number {
  const comments = getCommentsForPost(postId);
  let total = comments.length;
  comments.forEach((c) => {
    if (c.replies) total += c.replies.length;
  });
  return total;
}

export function saveCommentForPost(postId: string, comment: Omit<CommentItem, 'id' | 'date'>): CommentItem {
  const newComment: CommentItem = {
    ...comment,
    id: `c-user-${Date.now()}`,
    postId,
    date: new Date().toLocaleDateString('en-IN', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }),
    likes: 0,
    replies: []
  };

  try {
    const raw = localStorage.getItem(STORAGE_KEYS.COMMENTS);
    const store: Record<string, CommentItem[]> = raw ? JSON.parse(raw) : { ...INITIAL_COMMENTS };
    
    if (!store[postId]) {
      store[postId] = [];
    }
    
    store[postId] = [newComment, ...store[postId]];
    localStorage.setItem(STORAGE_KEYS.COMMENTS, JSON.stringify(store));

    // Also update commentsCount on the corresponding article or meme
    updatePostCommentCount(postId, store[postId].length);
    notifyContentChanged();
  } catch (err) {
    console.warn('Failed to persist comment locally:', err);
  }

  return newComment;
}

export function addReplyToComment(postId: string, parentCommentId: string, reply: Omit<CommentItem, 'id' | 'date'>): CommentItem {
  const newReply: CommentItem = {
    ...reply,
    id: `c-reply-${Date.now()}`,
    postId,
    date: new Date().toLocaleDateString('en-IN', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }),
    likes: 0
  };

  try {
    const raw = localStorage.getItem(STORAGE_KEYS.COMMENTS);
    const store: Record<string, CommentItem[]> = raw ? JSON.parse(raw) : { ...INITIAL_COMMENTS };
    const list = store[postId] || INITIAL_COMMENTS[postId] || [];

    const updated = list.map(item => {
      if (item.id === parentCommentId) {
        return {
          ...item,
          replies: [...(item.replies || []), newReply]
        };
      }
      return item;
    });

    store[postId] = updated;
    localStorage.setItem(STORAGE_KEYS.COMMENTS, JSON.stringify(store));
    notifyContentChanged();
  } catch (err) {
    console.warn('Failed to add reply:', err);
  }

  return newReply;
}

export function toggleCommentLike(postId: string, commentId: string): boolean {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.COMMENTS);
    const store: Record<string, CommentItem[]> = raw ? JSON.parse(raw) : { ...INITIAL_COMMENTS };
    const list = store[postId] || INITIAL_COMMENTS[postId] || [];

    let isLikedNow = false;
    const updated = list.map((item) => {
      if (item.id === commentId) {
        const currentLikes = item.likes || 0;
        item.likes = currentLikes + 1;
        isLikedNow = true;
      } else if (item.replies) {
        item.replies = item.replies.map((r) => {
          if (r.id === commentId) {
            r.likes = (r.likes || 0) + 1;
            isLikedNow = true;
          }
          return r;
        });
      }
      return item;
    });

    store[postId] = updated;
    localStorage.setItem(STORAGE_KEYS.COMMENTS, JSON.stringify(store));
    notifyContentChanged();
    return isLikedNow;
  } catch (e) {
    console.warn(e);
    return false;
  }
}

function updatePostCommentCount(postId: string, count: number) {
  // Update article if exists
  const articles = getAllArticles();
  const artIdx = articles.findIndex((a) => a.id === postId);
  if (artIdx >= 0) {
    articles[artIdx].commentsCount = count;
    localStorage.setItem(STORAGE_KEYS.ARTICLES, JSON.stringify(articles));
    return;
  }

  // Update meme if exists
  const memes = getAllMemes();
  const memeIdx = memes.findIndex((m) => m.id === postId);
  if (memeIdx >= 0) {
    memes[memeIdx].commentsCount = count;
    localStorage.setItem(STORAGE_KEYS.MEMES, JSON.stringify(memes));
  }
}

// ================= LIKES & BOOKMARKS =================

export function getLikedPosts(): string[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.LIKED_POSTS);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function toggleLikedPost(postId: string): boolean {
  try {
    const liked = getLikedPosts();
    const isLiked = liked.includes(postId);
    const updated = isLiked ? liked.filter(id => id !== postId) : [...liked, postId];
    localStorage.setItem(STORAGE_KEYS.LIKED_POSTS, JSON.stringify(updated));
    return !isLiked;
  } catch {
    return false;
  }
}

export function getBookmarkedPosts(): string[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.BOOKMARKED_POSTS);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function toggleBookmarkedPost(postId: string): boolean {
  try {
    const bookmarked = getBookmarkedPosts();
    const isBookmarked = bookmarked.includes(postId);
    const updated = isBookmarked ? bookmarked.filter(id => id !== postId) : [...bookmarked, postId];
    localStorage.setItem(STORAGE_KEYS.BOOKMARKED_POSTS, JSON.stringify(updated));
    return !isBookmarked;
  } catch {
    return false;
  }
}

// ================= NEWSLETTER & SEARCHES =================

export function saveSubscriber(email: string): boolean {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.SUBSCRIBERS);
    const list: string[] = raw ? JSON.parse(raw) : [];
    if (!list.includes(email)) {
      list.push(email);
      localStorage.setItem(STORAGE_KEYS.SUBSCRIBERS, JSON.stringify(list));
    }
    return true;
  } catch {
    return true;
  }
}

export function getRecentSearches(): string[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.RECENT_SEARCHES);
    return raw ? JSON.parse(raw) : ['Nishkama Karma', 'Real Estate Ads', 'Middle Class Turnout', 'Ayurveda Marketing'];
  } catch {
    return ['Nishkama Karma', 'Real Estate Ads', 'Middle Class Turnout', 'Ayurveda Marketing'];
  }
}

export function addRecentSearch(query: string) {
  if (!query.trim()) return;
  try {
    const existing = getRecentSearches();
    const updated = [query.trim(), ...existing.filter(q => q.toLowerCase() !== query.trim().toLowerCase())].slice(0, 8);
    localStorage.setItem(STORAGE_KEYS.RECENT_SEARCHES, JSON.stringify(updated));
  } catch (e) {
    console.warn(e);
  }
}

// ================= THEME PREFERENCE =================

export function getStoredTheme(): 'light' | 'dark' {
  try {
    const saved = localStorage.getItem(STORAGE_KEYS.THEME);
    if (saved === 'dark' || saved === 'light') return saved;
    if (typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }
  } catch {
    // fallback
  }
  return 'light';
}

export function setStoredTheme(theme: 'light' | 'dark') {
  try {
    localStorage.setItem(STORAGE_KEYS.THEME, theme);
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  } catch (err) {
    console.warn(err);
  }
}
