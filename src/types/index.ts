export type NewsCategory = 
  | 'World'
  | 'Politics'
  | 'Technology'
  | 'Business'
  | 'Sports'
  | 'Health'
  | 'Science'
  | 'Entertainment'
  | 'Education'
  | 'Environment';

export type ReactionType = 'like' | 'love' | 'funny' | 'wow' | 'sad' | 'angry';

export interface Author {
  id: string;
  name: string;
  avatar: string;
  bio: string;
  role: string;
  socials: {
    twitter?: string;
    linkedin?: string;
    github?: string;
    website?: string;
  };
}

export interface Comment {
  id: string;
  articleId: string;
  author: {
    name: string;
    avatar: string;
  };
  content: string;
  createdAt: string;
  reactions: Record<ReactionType, number>;
  userReaction?: ReactionType;
  replies?: Comment[];
}

export interface Article {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string[];
  category: NewsCategory;
  author: Author;
  publishedAt: string;
  readTime: string;
  imageUrl: string;
  isFeatured?: boolean;
  isTrending?: boolean;
  isEditorPick?: boolean;
  tags: string[];
  reactions: Record<ReactionType, number>;
  userReaction?: ReactionType;
  commentsCount: number;
}