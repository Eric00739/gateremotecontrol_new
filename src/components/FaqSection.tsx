import { faqs } from '@/data/homepage';
import type { Locale } from '@/i18n';
import type { Dictionary } from '@/i18n/dictionaries';
import { jsonLd } from '@/lib/seo';
import FaqAccordion from './FaqAccordion';

export default function FaqSection({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const items = dict.faq.items || faqs;
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    inLanguage: locale,
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  };

  return (
    <section id="faq" className="bg-[#F8FAFC]">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(faqJsonLd)} />
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        {/* Section label */}
        <div className="flex items-center gap-3 mb-4">
          <div className="w-8 h-[2px] bg-[#FF8A1F]" />
          <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#9A3F00]" style={{ fontFamily: "var(--font-jetbrains-mono), monospace" }}>
            {dict.faq.sectionLabel}
          </span>
        </div>

        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:gap-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-[#0F172A]" style={{ fontFamily: "var(--font-outfit), sans-serif" }}>
            {dict.faq.title}
          </h2>

          {/* One column: an opened answer never leaves an empty cell beside it. */}
          <FaqAccordion items={items} />
        </div>
      </div>
    </section>
  );
}
