export type CategoryType = 'spirituality' | 'mad-advertising' | 'politics';

export interface Author {
  name: string;
  role: string;
  avatar: string;
  bio: string;
}

export interface CommentItem {
  id: string;
  postId: string;
  authorName: string;
  authorEmail: string;
  content: string;
  date: string;
  likes?: number;
  replies?: CommentItem[];
}

export interface Article {
  id: string;
  slug: string;
  title: string;
  subtitle?: string;
  excerpt: string;
  content: string[]; // array of paragraphs or markdown blocks
  image: string;
  imageCaption?: string;
  category: CategoryType;
  subCategory: string;
  author: Author;
  date: string;
  readingTime: string;
  tags: string[];
  isFeatured?: boolean;
  isHero?: boolean;
  isOpinion?: boolean; // For politics: distinguishes Opinion/Commentary from Analysis
  likesCount: number;
  commentsCount: number;
  pullQuote?: string;
}

export interface MemePost {
  id: string;
  slug: string;
  title: string;
  caption: string;
  image: string;
  brandOrSubject: string;
  categoryTag: 'Advertising Fails' | 'Overpromises' | 'Desi Marketing' | 'Brand Madness' | 'WTF Ads' | 'Funny Campaigns';
  author: string;
  date: string;
  likes: number;
  commentsCount: number;
  tags: string[];
  viralScore?: string;
}

export interface ContactInfo {
  email: string;
  phone: string;
  whatsapp: string;
  whatsappNumber: string;
  instagram: string;
  linkedin: string;
  youtube: string;
  twitter: string;
  location: string;
}

export interface SearchResultItem {
  type: 'article' | 'meme';
  id: string;
  slug: string;
  title: string;
  category: string;
  snippet: string;
  date: string;
  image: string;
}
