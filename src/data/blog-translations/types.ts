import type { BlogPostContentBlock } from '@/data/blog';

export type LocalizedBlogEntry = {
  title: string;
  seoTitle: string;
  excerpt: string;
  imageAlt?: string;
  readTime?: string;
  content: BlogPostContentBlock[];
};

export type LocalizedBlogMap = Record<string, LocalizedBlogEntry>;
