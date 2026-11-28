import { siteName } from '@/data/site';
import type { Metadata } from 'next';
import BlogIndexClient from '@/components/BlogIndexClient';
import LegacyEnglishShell from '@/components/LegacyEnglishShell';
import { getDictSync } from '@/i18n/dictionaries';

export const metadata: Metadata = {
  title: `Blog & Compatibility Guides | ${siteName}`,
  robots: { index: false, follow: true },
  alternates: { canonical: '/en/blog' },
};

export default function LegacyBlogPage() {
  const dict = getDictSync('en');
  return (
    <LegacyEnglishShell>
      <BlogIndexClient
        locale="en"
        dict={{
          blog: dict.blog,
          generatedVisuals: {
            editorialNote: dict.generatedVisuals.editorialNote,
            illustrationLabel: dict.generatedVisuals.illustrationLabel,
          },
        }}
      />
    </LegacyEnglishShell>
  );
}
