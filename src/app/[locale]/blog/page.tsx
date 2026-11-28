import type { Metadata } from 'next';
import BlogIndexClient from '@/components/BlogIndexClient';
import { type Locale, locales } from '@/i18n';
import { getDictSync } from '@/i18n/dictionaries';
import { siteName } from '@/data/site';
import { absoluteUrl, breadcrumbJsonLd, defaultOgImage, jsonLd, localizedAlternates } from '@/lib/seo';
import { blogPosts } from '@/data/blog';
import { getLocalizedBlogMeta, isTranslatedBlogSlug } from '@/data/blog-translations';

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale = locales.includes(rawLocale as Locale) ? rawLocale as Locale : 'en';
  const dict = getDictSync(locale);
  const title = `${dict.blog.title} | ${siteName}`;
  return {
    title,
    description: dict.blog.subtitle,
    alternates: {
      canonical: `/${locale}/blog`,
      languages: localizedAlternates('/blog'),
    },
    openGraph: {
      type: 'website',
      siteName,
      url: `/${locale}/blog`,
      title,
      description: dict.blog.subtitle,
      images: [defaultOgImage],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description: dict.blog.subtitle,
      images: [defaultOgImage],
    },
  };
}

async function BlogPageContent({ locale }: { locale: Locale }) {
  const dict = getDictSync(locale);
  const blogJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: dict.blog.title,
    description: dict.blog.subtitle,
    url: absoluteUrl(`/${locale}/blog`),
    inLanguage: locale,
  };
  const breadcrumb = breadcrumbJsonLd([
    { name: dict.brandPage.breadcrumb.home, url: absoluteUrl(`/${locale}`) },
    { name: dict.header.blog, url: absoluteUrl(`/${locale}/blog`) },
  ]);

  const localizedMeta = Object.fromEntries(
    blogPosts
      .filter((post) => isTranslatedBlogSlug(post.slug))
      .map((post) => {
        const localized = getLocalizedBlogMeta(post, locale);
        return [post.slug, {
          title: localized.title,
          seoTitle: localized.seoTitle,
          excerpt: localized.excerpt,
          imageAlt: localized.imageAlt,
          readTime: localized.readTime,
        }];
      }),
  );

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(blogJsonLd)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(breadcrumb)} />
      <BlogIndexClient
        locale={locale}
        localizedMeta={localizedMeta}
        dict={{
          blog: dict.blog,
          generatedVisuals: {
            editorialNote: dict.generatedVisuals.editorialNote,
            illustrationLabel: dict.generatedVisuals.illustrationLabel,
          },
        }}
      />
    </>
  );
}

export default async function BlogPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params;
  const locale = locales.includes(rawLocale as Locale) ? rawLocale as Locale : 'en';

  return <BlogPageContent locale={locale} />;
}
