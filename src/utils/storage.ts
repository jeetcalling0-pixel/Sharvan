import { CommentItem } from '../types';
import { INITIAL_COMMENTS } from '../data/siteData';

const STORAGE_KEYS = {
  COMMENTS: 'sss_comments_data',
  LIKED_POSTS: 'sss_liked_posts',
  BOOKMARKED_POSTS: 'sss_bookmarked_posts',
  SUBSCRIBERS: 'sss_newsletter_subscribers',
  THEME: 'sss_theme_preference',
  RECENT_SEARCHES: 'sss_recent_searches',
};

// Comments Management (LocalStorage + expandable to Supabase / Firebase)
export function getCommentsForPost(postId: string): CommentItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.COMMENTS);
    const store: Record<string, CommentItem[]> = raw ? JSON.parse(raw) : INITIAL_COMMENTS;
    return store[postId] || INITIAL_COMMENTS[postId] || [];
  } catch {
    return INITIAL_COMMENTS[postId] || [];
  }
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
  } catch (err) {
    console.warn('Failed to add reply:', err);
  }

  return newReply;
}

// Liked Posts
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

// Bookmarked Posts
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

// Newsletter Subscriptions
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

// Recent Searches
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

// Theme Preference
export function getStoredTheme(): 'light' | 'dark' {
  try {
    const saved = localStorage.getItem(STORAGE_KEYS.THEME);
    if (saved === 'dark' || saved === 'light') return saved;
    // Check system preference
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
