import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Image from 'next/image';
import ImageSourceLabel from '@/components/ImageSourceLabel';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, CalendarDays, ChevronDown, Clock, ListChecks, MessageSquare } from 'lucide-react';
import { blogCategories, blogPosts, type BlogInlineLink, type BlogPostContentBlock, type BlogPostMeta } from '@/data/blog';
import { assertBlogContentIntegrity, getBlogPost, type BlogPost } from '@/data/blog-content';
import { notFound } from 'next/navigation';
import LeadModalTrigger from '@/components/LeadModalTrigger';
import AuthorBio from '@/components/AuthorBio';
import BlogCommentBox from '@/components/BlogCommentBox';
import { defaultLocale, type Locale, locales } from '@/i18n';
import { getDictSync, type Dictionary } from '@/i18n/dictionaries';
import { siteName } from '@/data/site';
import { absoluteUrl, blogPostingJsonLd, breadcrumbJsonLd, jsonLd, localizedAlternates } from '@/lib/seo';
import { getLocalizedBlogMeta, getLocalizedBlogPost, isTranslatedBlogSlug } from '@/data/blog-translations';

const emptyBlogSlug = '__no-articles__';

export const dynamicParams = false;

export async function generateStaticParams() {
  assertBlogContentIntegrity();
  if (blogPosts.length === 0) {
    return [{ slug: emptyBlogSlug }];
  }

  return blogPosts.map((post) => ({ slug: post.slug }));
}

function slugifyHeading(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function formatPublishedDate(date: string | undefined, locale: Locale) {
  if (!date) return null;
  const parsed = new Date(`${date}T00:00:00.000Z`);
  if (Number.isNaN(parsed.getTime())) return null;

  return new Intl.DateTimeFormat(locale, {
    year: 'numeric',
    month: 'long',
    day: '2-digit',
    timeZone: 'UTC',
  }).format(parsed);
}

type ArticleSection = {
  title: string;
  id: string;
  blockIndex: number;
};

function buildArticleSections(content: BlogPostContentBlock[]) {
  const slugCounts = new Map<string, number>();

  return content.reduce<ArticleSection[]>((sections, block, blockIndex) => {
    if (block.type !== 'heading') return sections;

    const baseSlug = block.id || slugifyHeading(block.text) || `section-${blockIndex + 1}`;
    const count = slugCounts.get(baseSlug) || 0;
    slugCounts.set(baseSlug, count + 1);

    sections.push({
      title: block.text,
      id: count === 0 ? baseSlug : `${baseSlug}-${count + 1}`,
      blockIndex,
    });

    return sections;
  }, []);
}

function resolveInternalHref(href: string, locale: Locale) {
  if (href.startsWith('http') || href.startsWith('mailto:') || href.startsWith('tel:') || href.startsWith('#')) {
    return href;
  }

  const normalized = href.replace(/^\/(en|it|pt|es|ru|fr)(?=\/|$|#)/, '') || '/';
  const blogMatch = normalized.match(/^\/blog\/([^/#?]+)(.*)$/);
  if (blogMatch) {
    const [, targetSlug, suffix] = blogMatch;
    const targetLocale = isTranslatedBlogSlug(targetSlug) ? locale : defaultLocale;
    return `/${targetLocale}/blog/${targetSlug}${suffix}`;
  }

  if (normalized === '/') return `/${locale}`;
  if (normalized.startsWith('/')) return `/${locale}${normalized}`;
  return href;
}

function renderLinkedText(text: string, links: BlogInlineLink[] | undefined, locale: Locale) {
  if (!links || links.length === 0) return text;

  const pieces: ReactNode[] = [];
  let cursor = 0;

  for (const link of links) {
    const start = text.indexOf(link.text, cursor);
    if (start < 0) continue;

    if (start > cursor) {
      pieces.push(text.slice(cursor, start));
    }

    pieces.push(
      <Link
        key={`${link.href}-${start}`}
        href={resolveInternalHref(link.href, locale)}
        className="font-semibold text-[#9A3F00] underline decoration-[#F7C88B] decoration-1 underline-offset-4 transition-colors hover:text-[#FF8A1F]"
      >
        {link.text}
      </Link>,
    );
    cursor = start + link.text.length;
  }

  if (cursor < text.length) {
    pieces.push(text.slice(cursor));
  }

  return pieces.length > 0 ? pieces : text;
}

function getRelatedPosts(post: BlogPostMeta) {
  const relatedBySlug = (post.relatedSlugs || [])
    .map((slug) => blogPosts.find((item) => item.slug === slug))
    .filter((item): item is BlogPostMeta => Boolean(item))
    .filter((item) => item.slug !== post.slug);

  const relatedSlugs = new Set(relatedBySlug.map((item) => item.slug));
  const sameCategory = blogPosts.filter(
    (item) => item.slug !== post.slug && item.category === post.category && !relatedSlugs.has(item.slug),
  );
  const fallback = blogPosts.filter(
    (item) => item.slug !== post.slug && !relatedSlugs.has(item.slug) && !sameCategory.some((same) => same.slug === item.slug),
  );

  return [...relatedBySlug, ...sameCategory, ...fallback].slice(0, 4);
}

function RelatedArticles({
  currentPost,
  locale,
  categoryLabels,
  copy,
}: {
  currentPost: BlogPost;
  locale: Locale;
  categoryLabels: Record<string, string>;
  copy: Dictionary['blogPost'];
}) {
  const relatedPosts = getRelatedPosts(currentPost);
  if (relatedPosts.length === 0) return null;

  return (
    <section className="mt-10 border-t border-[#E2E8F0] pt-8" aria-labelledby="related-articles">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p
            className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#9A3F00]"
            style={{ fontFamily: 'var(--font-jetbrains-mono), monospace' }}
          >
            {copy.keepReading}
          </p>
          <h2
            id="related-articles"
            className="mt-2 text-xl font-bold text-[#0F172A]"
            style={{ fontFamily: 'var(--font-outfit), sans-serif' }}
          >
            {copy.relatedArticles}
          </h2>
        </div>
        <Link
          href={`/${locale}/blog`}
          className="inline-flex items-center gap-2 text-sm font-bold text-[#9A3F00] transition-colors hover:text-[#C2410C]"
        >
          {copy.viewLibrary} <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        {relatedPosts.map((relatedPost) => {
          const targetLocale = isTranslatedBlogSlug(relatedPost.slug) ? locale : defaultLocale;
          const localizedRelated = getLocalizedBlogMeta(relatedPost, targetLocale);

          return (
            <Link
              key={relatedPost.slug}
              href={`/${targetLocale}/blog/${relatedPost.slug}`}
              lang={targetLocale}
              className="group rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-5 transition-all hover:-translate-y-0.5 hover:border-[#FF8A1F]/50 hover:bg-white hover:shadow-sm"
            >
              <span
                className="inline-flex rounded-full border border-[#FF8A1F]/25 bg-[#FFF7ED] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#9A3F00]"
                style={{ fontFamily: 'var(--font-jetbrains-mono), monospace' }}
              >
                {categoryLabels[relatedPost.category] || relatedPost.category}
              </span>
              <h3
                className="mt-4 text-lg font-bold leading-tight text-[#0F172A] transition-colors group-hover:text-[#9A3F00]"
                style={{ fontFamily: 'var(--font-outfit), sans-serif' }}
              >
                {localizedRelated.title}
              </h3>
              <p className="mt-3 text-sm leading-6 text-[#64748B]">
                {localizedRelated.excerpt}
              </p>
              <span className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-[#9A3F00]">
                {copy.readNext} <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}

function ArticleSectionsNav({
  sections,
  readTime,
  copy,
  variant = 'desktop',
}: {
  sections: ArticleSection[];
  readTime?: string;
  copy: Dictionary['blogPost'];
  variant?: 'desktop' | 'mobile';
}) {
  if (sections.length === 0) return null;

  const maxSections = variant === 'desktop' ? 9 : 12;
  const hiddenSections = Math.max(sections.length - maxSections, 0);
  const sectionCountLabel = `${sections.length} ${sections.length === 1 ? copy.sectionSingular : copy.sectionPlural}`;

  if (variant === 'mobile') {
    return (
      <details className="group mb-8 rounded-lg border border-[#D7E2EE] bg-[#F8FAFC] shadow-sm lg:hidden">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-4 py-4 [&::-webkit-details-marker]:hidden">
          <span>
            <span
              className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#9A3F00]"
              style={{ fontFamily: 'var(--font-jetbrains-mono), monospace' }}
            >
              <ListChecks className="h-4 w-4" aria-hidden="true" />
              {copy.readingMap}
            </span>
            <span
              className="mt-1 block text-base font-bold text-[#0F172A]"
              style={{ fontFamily: 'var(--font-outfit), sans-serif' }}
            >
              {copy.articleSections}
            </span>
          </span>
          <span className="flex shrink-0 items-center gap-2">
            <span className="rounded-full border border-[#F7C88B] bg-white px-3 py-1 text-[11px] font-bold text-[#9A3F00]">
              {sectionCountLabel}
            </span>
            <ChevronDown className="h-4 w-4 text-[#9A3F00] transition-transform group-open:rotate-180" aria-hidden="true" />
          </span>
        </summary>
        <nav aria-label={copy.articleSections} className="grid gap-1 border-t border-[#E2E8F0] px-3 py-3">
          {sections.slice(0, maxSections).map((section, index) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              className="grid grid-cols-[28px_1fr] gap-3 rounded-md px-2 py-2 text-sm leading-6 text-[#475569] transition-colors hover:bg-white hover:text-[#0F172A]"
            >
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#FFE8CC] text-[11px] font-bold text-[#9A3F00]">
                {String(index + 1).padStart(2, '0')}
              </span>
              <span className="min-w-0 break-words">{section.title}</span>
            </a>
          ))}
          {hiddenSections > 0 && (
            <p className="px-2 py-2 text-xs leading-5 text-[#64748B]">
              {copy.moreSections.replace('{count}', String(hiddenSections))}
            </p>
          )}
        </nav>
      </details>
    );
  }

  return (
    <section className="overflow-hidden rounded-lg border border-[#D7E2EE] bg-white shadow-sm shadow-[#0F172A]/5">
      <div className="border-b border-[#E2E8F0] bg-[#F8FAFC] px-5 py-4">
        <p
          className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#9A3F00]"
          style={{ fontFamily: 'var(--font-jetbrains-mono), monospace' }}
        >
          <ListChecks className="h-4 w-4" aria-hidden="true" />
          {copy.readingMap}
        </p>
        <div className="mt-2 flex items-end justify-between gap-3">
          <h2
            className="text-base font-bold text-[#0F172A]"
            style={{ fontFamily: 'var(--font-outfit), sans-serif' }}
          >
            {copy.articleSections}
          </h2>
          <span className="shrink-0 rounded-full border border-[#F7C88B] bg-white px-2.5 py-1 text-[11px] font-bold text-[#9A3F00]">
            {sectionCountLabel}
          </span>
        </div>
        {readTime && <p className="mt-1 text-xs text-[#64748B]">{readTime}</p>}
      </div>
      <nav aria-label={copy.articleSections} className="grid max-h-[46vh] gap-1 overflow-y-auto p-3 pr-2">
        {sections.slice(0, maxSections).map((section, index) => (
          <a
            key={section.id}
            href={`#${section.id}`}
            className="group grid grid-cols-[28px_1fr] gap-3 rounded-md px-2 py-2.5 transition-colors hover:bg-[#FFF7ED]"
          >
            <span className="mt-0.5 flex h-6 w-6 items-center justify-center rounded-full bg-[#EEF4FA] text-[11px] font-bold text-[#64748B] transition-colors group-hover:bg-[#FF8A1F] group-hover:text-[#062748]">
              {String(index + 1).padStart(2, '0')}
            </span>
            <span className="min-w-0 break-words text-xs font-semibold leading-5 text-[#475569] transition-colors group-hover:text-[#0F172A]">
              {section.title}
            </span>
          </a>
        ))}
        {hiddenSections > 0 && (
          <p className="px-2 py-2 text-xs leading-5 text-[#64748B]">
            {copy.moreSections.replace('{count}', String(hiddenSections))}
          </p>
        )}
      </nav>
      <div className="border-t border-[#E2E8F0] p-4">
        <a
          href="#rf-question"
          className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-[#F7C88B] bg-[#FFF7ED] px-4 py-2.5 text-xs font-bold text-[#9A3F00] transition-colors hover:border-[#FF8A1F] hover:bg-[#FFE8CC]"
        >
          {copy.rfQuestionNav} <MessageSquare className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}

function renderBlock(block: BlogPostContentBlock, index: number, locale: Locale, headingId?: string) {
  switch (block.type) {
    case 'heading':
      return (
        <h2
          key={`${block.type}-${index}`}
          id={headingId || slugifyHeading(block.text) || `section-${index + 1}`}
          className="mt-9 break-words border-l-2 border-[#FF8A1F] pl-4 text-xl font-bold leading-snug text-[#0F172A]"
          style={{ fontFamily: 'var(--font-outfit), sans-serif' }}
        >
          {block.text}
        </h2>
      );
    case 'paragraph':
      return (
        <p key={`${block.type}-${index}`} className="mt-5 text-[15px] leading-8 text-[#334155]">
          {renderLinkedText(block.text, block.links, locale)}
        </p>
      );
    case 'list':
      return (
        <ul key={`${block.type}-${index}`} className="mt-5 space-y-3 text-[15px] leading-7 text-[#334155]">
          {block.items.map((item) => (
            <li key={item} className="flex gap-3">
              <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF8A1F]" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      );
    case 'callout':
      return (
        <aside
          key={`${block.type}-${index}`}
          className="mt-8 rounded-lg border border-[#F7C88B] bg-[#FFF7ED] p-5 text-[#334155]"
        >
          {block.title && (
            <h3
              className="mb-2 text-sm font-bold text-[#9A3F00]"
              style={{ fontFamily: 'var(--font-outfit), sans-serif' }}
            >
              {block.title}
            </h3>
          )}
          <p className="text-sm leading-7">{block.text}</p>
        </aside>
      );
    case 'quote':
      return (
        <blockquote
          key={`${block.type}-${index}`}
          className="mt-8 border-y border-[#E2E8F0] py-5 text-xl font-bold leading-snug text-[#062748]"
          style={{ fontFamily: 'var(--font-outfit), sans-serif' }}
        >
          {block.text}
        </blockquote>
      );
    case 'image':
      return (
        <figure key={`${block.type}-${index}`} className="mt-9">
          <div className="relative">
            <picture className={`relative block overflow-hidden rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] ${block.src.startsWith('/images/generated/') ? 'aspect-[3/2]' : 'aspect-[16/9]'}`}>
              {block.srcSet && <source srcSet={block.srcSet} sizes="(max-width: 1024px) calc(100vw - 32px), 760px" />}
              <Image
                src={block.src}
                alt={block.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 760px"
                loading={index === 0 ? 'eager' : 'lazy'}
                className="object-contain"
              />
            </picture>
            {block.src.startsWith('/images/generated/') && <ImageSourceLabel label={getDictSync(locale).generatedVisuals.illustrationLabel} />}
          </div>
          {block.caption && (
            <figcaption className="mt-3 text-[13px] leading-6 text-[#64748B]">
              {block.caption}
            </figcaption>
          )}
        </figure>
      );
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string; locale: string }>;
}): Promise<Metadata> {
  const { slug, locale: rawLocale } = await params;
  const locale = locales.includes(rawLocale as Locale) ? (rawLocale as Locale) : 'en';
  const rawPost = blogPosts.find((item) => item.slug === slug);
  if (!rawPost) return { title: 'Article Not Found' };

  const isTranslated = isTranslatedBlogSlug(rawPost.slug);
  const post = getLocalizedBlogMeta(rawPost, locale);
  const title = `${post.seoTitle || post.title} | ${siteName}`;
  const isIndexable = locale === defaultLocale || isTranslated;
  const canonicalLocale = isTranslated ? locale : defaultLocale;
  const canonicalPath = `/${canonicalLocale}/blog/${post.slug}`;
  const openGraph: Metadata['openGraph'] = {
    type: 'article',
    siteName,
    url: canonicalPath,
    title,
    description: post.excerpt,
    publishedTime: post.publishedAt,
    authors: post.author ? [post.author] : undefined,
  };

  if (post.image) {
    openGraph.images = [post.image];
  }

  return {
    title,
    description: post.excerpt,
    robots: isIndexable ? undefined : { index: false, follow: true },
    alternates: {
      canonical: canonicalPath,
      ...(isTranslated ? { languages: localizedAlternates(`/blog/${post.slug}`) } : {}),
    },
    openGraph,
    twitter: {
      card: post.image ? 'summary_large_image' : 'summary',
      title,
      description: post.excerpt,
      images: post.image ? [post.image] : undefined,
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string; locale: string }>;
}) {
  const { slug, locale: rawLocale } = await params;
  const locale = locales.includes(rawLocale as Locale) ? (rawLocale as Locale) : 'en';
  const dict = getDictSync(locale);
  const rawPost = getBlogPost(slug);
  if (!rawPost) notFound();
  const isTranslated = isTranslatedBlogSlug(rawPost.slug);
  const post = getLocalizedBlogPost(rawPost, locale);

  const categoryLabels: Record<string, string> = {
    all: dict.blog.categories.all,
    'rf-engineering': dict.blog.categories.rfEngineering,
    compatibility: dict.blog.categories.compatibility,
    'rolling-code': dict.blog.categories.rollingCode,
    'oem-odm': dict.blog.categories.oemOdm,
    'buyer-checklist': dict.blog.categories.buyerChecklist,
    troubleshooting: dict.blog.categories.troubleshooting,
  };
  const categoryLabel =
    categoryLabels[post.category] ||
    blogCategories.find((category) => category.key === post.category)?.label ||
    post.category;
  const oemEngineeringSlugs = new Set([
    'build-your-own-rf-remote-control-beginner-guide',
    'circuits-dont-act-good-enough-transmitter-modules',
    'rf-receiver-module-selection-parameters',
    'cr2032-rf-remote-battery-life',
    'rf-remote-controller-application-scenarios',
    'rf-wifi-dual-mode-smart-switch',
  ]);
  const inquiryPrefillType = post.category === 'oem-odm' || oemEngineeringSlugs.has(post.slug)
    ? 'oem'
    : post.category === 'buyer-checklist'
      ? 'quote'
      : 'compatibility';
  const secondaryCtaLink = inquiryPrefillType === 'oem'
    ? { href: `/${locale}/oem-odm`, label: dict.header.oemOdm }
    : inquiryPrefillType === 'quote'
      ? { href: `/${locale}/request-catalog`, label: dict.footer.requestCatalog }
      : { href: `/${locale}/compatibility`, label: dict.header.compatibility };
  const articleSections = buildArticleSections(post.content);
  const isIndexableArticle = locale === defaultLocale || isTranslated;
  const articleLocale = isTranslated ? locale : defaultLocale;
  const publishedDateLabel = formatPublishedDate(post.publishedAt, locale);
  const headingIdsByIndex = new Map(articleSections.map((section) => [section.blockIndex, section.id]));
  const articleJsonLd = blogPostingJsonLd({ post, locale: articleLocale, categoryLabel });
  const breadcrumb = breadcrumbJsonLd([
    { name: dict.brandPage.breadcrumb.home, url: absoluteUrl(`/${articleLocale}`) },
    { name: dict.header.blog, url: absoluteUrl(`/${articleLocale}/blog`) },
    { name: post.title, url: absoluteUrl(`/${articleLocale}/blog/${post.slug}`) },
  ]);

  return (
    <div className="min-h-screen bg-white">
      {isIndexableArticle && (
        <>
          <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(articleJsonLd)} />
          <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumb)} />
        </>
      )}
      <div className="border-b border-[#E2E8F0] bg-white">
        <div className="mx-auto max-w-[1280px] px-4 py-3 sm:px-6 lg:px-8">
          <Link
            href={`/${locale}/blog`}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#64748B] transition-colors hover:text-[#FF8A1F]"
          >
            <ArrowLeft className="h-4 w-4" /> {dict.blogPost.backLink}
          </Link>
        </div>
      </div>

      <section className="relative overflow-hidden bg-[#062748]">
        <div className="absolute inset-0 tech-grid" />
        <div className="relative mx-auto max-w-[1280px] px-4 py-9 sm:px-6 sm:py-10 lg:px-8 lg:py-12">
          <div className="max-w-3xl">
            <p
              className="mb-3 inline-flex rounded-full bg-[#FF8A1F]/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#FF8A1F]"
              style={{ fontFamily: 'var(--font-jetbrains-mono), monospace' }}
            >
              {categoryLabel}
            </p>
            <h1
              className="break-words text-3xl font-extrabold leading-tight text-[#F7FBFF] [text-wrap:balance] sm:text-4xl lg:text-[44px]"
              style={{ fontFamily: 'var(--font-outfit), sans-serif' }}
            >
              {post.title}
            </h1>
            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#9FB4CC] sm:text-sm">
              {post.author && <span>{post.author}</span>}
              {publishedDateLabel && (
                <time data-blog-published dateTime={post.publishedAt} className="inline-flex items-center gap-1.5">
                  <CalendarDays className="h-4 w-4" aria-hidden="true" />
                  {publishedDateLabel}
                </time>
              )}
              {post.readTime && (
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-4 w-4" />
                  {post.readTime}
                </span>
              )}
            </div>
          </div>
        </div>
      </section>

      <main className="mx-auto grid w-full max-w-[1120px] gap-10 px-4 py-10 sm:px-6 lg:grid-cols-[minmax(0,1fr)_280px] lg:px-8 lg:py-12">
        <article className="min-w-0">
          {locale !== defaultLocale && !isTranslated && (
            <div className="mb-6 flex flex-col gap-3 rounded-lg border border-[#F7C88B] bg-[#FFF7ED] px-4 py-3.5 text-xs leading-6 text-[#9A3412] sm:flex-row sm:items-center sm:justify-between">
              <p>{dict.blogPost.englishOriginalNotice}</p>
              <Link
                href={`/${locale}/blog`}
                className="inline-flex shrink-0 items-center gap-1.5 font-bold text-[#9A3F00] underline decoration-[#F7C88B] underline-offset-4 hover:text-[#7C3200]"
              >
                {dict.blogPost.browseTranslatedCta} <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          )}
          <p lang={articleLocale} className="break-words border-b border-[#FF8A1F] pb-4 text-base leading-8 text-[#1E293B] sm:text-lg">
            {post.excerpt}
          </p>
          <ArticleSectionsNav sections={articleSections} readTime={post.readTime} copy={dict.blogPost} variant="mobile" />
          <div lang={articleLocale}>{post.content.map((block, index) => renderBlock(block, index, locale, headingIdsByIndex.get(index)))}</div>
          <BlogCommentBox articleTitle={post.title} locale={locale} copy={dict.blogPost.commentBox} />
          <AuthorBio contactLabel={dict.blogPost.contactUs} copy={dict.blogPost} />
          <RelatedArticles currentPost={post} locale={locale} categoryLabels={categoryLabels} copy={dict.blogPost} />

          <div className="mt-12 rounded-lg bg-[#062748] p-6">
            <h2
              className="text-lg font-bold text-[#F7FBFF]"
              style={{ fontFamily: 'var(--font-outfit), sans-serif' }}
            >
              {dict.blogPost.needHelp}
            </h2>
            <p className="mt-2 text-sm leading-7 text-[#C7D7E8]">
              {dict.blogPost.needHelpSubtitle}
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <LeadModalTrigger
                prefillType={inquiryPrefillType}
                className="inline-flex items-center gap-2 rounded-lg bg-[#FF8A1F] px-5 py-2.5 text-sm font-bold text-[#062748] transition-colors hover:bg-[#F97316]"
              >
                {dict.blogPost.contactUs} <ArrowRight className="h-4 w-4" />
              </LeadModalTrigger>
              <Link
                href={secondaryCtaLink.href}
                className="inline-flex items-center gap-2 rounded-lg border border-[#2A587C] px-5 py-2.5 text-sm font-semibold text-[#C7D7E8] transition-colors hover:border-[#FF8A1F]/50 hover:text-[#F7FBFF]"
              >
                {secondaryCtaLink.label} <ArrowRight className="h-4 w-4 text-[#FF8A1F]" />
              </Link>
            </div>
          </div>
        </article>

        <aside className="hidden lg:block">
          <div className="sticky top-24 space-y-5">
            <ArticleSectionsNav sections={articleSections} readTime={post.readTime} copy={dict.blogPost} />

            <div className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-5 shadow-sm">
              <AuthorBio variant="compact" copy={dict.blogPost} />
            </div>

            <div className="rounded-lg border border-[#E2E8F0] bg-white p-5 shadow-sm">
              <h2
                className="text-sm font-bold text-[#0F172A]"
                style={{ fontFamily: 'var(--font-outfit), sans-serif' }}
              >
                {dict.blog.helpTitle}
              </h2>
              <p className="mt-2 text-xs leading-6 text-[#64748B]">
                {dict.blog.helpSubtitle}
              </p>
              <LeadModalTrigger
                prefillType={inquiryPrefillType}
                className="mt-4 inline-flex w-full items-center justify-center rounded-lg bg-[#FF8A1F] px-4 py-2.5 text-xs font-bold text-[#062748] transition-colors hover:bg-[#F97316]"
              >
                {dict.blog.helpCta}
              </LeadModalTrigger>
            </div>

            <Link
              href={`/${locale}/blog`}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#FF8A1F] transition-colors hover:text-[#F97316]"
            >
              {dict.blogPost.backLink} <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </aside>
      </main>
    </div>
  );
}
