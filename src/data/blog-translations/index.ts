import type { BlogPostMeta } from '@/data/blog';
import type { BlogPost } from '@/data/blog-content';
import type { Locale } from '@/i18n';
import type { LocalizedBlogEntry, LocalizedBlogMap } from './types';
import itBlogTranslations from './it';
import ptBlogTranslations from './pt';
import esBlogTranslations from './es';
import ruBlogTranslations from './ru';
import frBlogTranslations from './fr';

export const translatedBlogSlugs = [
  'same-shell-hidden-downgrade-remote-manufacturing-quality',
  'third-party-rf-remote-brand-receiver-pairing',
  'rf-remote-wholesale-price-cost-drivers',
  'why-universal-remote-cannot-copy',
] as const;

const translatedSlugSet = new Set<string>(translatedBlogSlugs);

const translationsByLocale: Partial<Record<Locale, LocalizedBlogMap>> = {
  it: itBlogTranslations,
  pt: ptBlogTranslations,
  es: esBlogTranslations,
  ru: ruBlogTranslations,
  fr: frBlogTranslations,
};

export function isTranslatedBlogSlug(slug: string): boolean {
  return translatedSlugSet.has(slug);
}

export function getBlogTranslation(slug: string, locale: Locale): LocalizedBlogEntry | undefined {
  if (locale === 'en') return undefined;
  return translationsByLocale[locale]?.[slug];
}

export function getLocalizedBlogMeta(post: BlogPostMeta, locale: Locale): BlogPostMeta {
  const translated = getBlogTranslation(post.slug, locale);
  if (!translated) return post;
  return {
    ...post,
    title: translated.title,
    seoTitle: translated.seoTitle,
    excerpt: translated.excerpt,
    imageAlt: translated.imageAlt ?? post.imageAlt,
    readTime: translated.readTime ?? post.readTime,
  };
}

export function getLocalizedBlogPost(post: BlogPost, locale: Locale): BlogPost {
  const translated = getBlogTranslation(post.slug, locale);
  if (!translated) return post;
  return {
    ...post,
    title: translated.title,
    seoTitle: translated.seoTitle,
    excerpt: translated.excerpt,
    imageAlt: translated.imageAlt ?? post.imageAlt,
    readTime: translated.readTime ?? post.readTime,
    content: translated.content,
  };
}
