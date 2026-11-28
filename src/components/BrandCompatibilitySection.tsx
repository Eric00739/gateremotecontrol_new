import type { Locale } from '@/i18n';
import type { Dictionary } from '@/i18n/dictionaries';
import BrandReferences from './BrandReferences';
import CompatibilitySearchTable from './CompatibilitySearchTable';

export default function BrandCompatibilitySection({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <section id="compatibility" className="bg-white relative">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        {/* Section label */}
        <div className="flex items-center gap-3 mb-4">
          <div className="w-8 h-[2px] bg-[#FF8A1F]" />
          <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#9A3F00]" style={{ fontFamily: "var(--font-jetbrains-mono), monospace" }}>
            {dict.compatibilityTable.sectionLabel}
          </span>
        </div>

        <div className="max-w-2xl mb-8">
          <h2 className="text-3xl lg:text-4xl font-bold text-[#0F172A] mb-4" style={{ fontFamily: "var(--font-outfit), sans-serif" }}>
            {dict.compatibilityTable.title}
          </h2>
          <p className="text-[#64748B] leading-relaxed">
            {dict.compatibilityTable.subtitle}
          </p>
        </div>

        <CompatibilitySearchTable
          locale={locale}
          copy={dict.compatibilityTable}
          sendModelDetailsLabel={dict.compatibility.sendModelDetails}
        />

        <div className="mb-6"><BrandReferences locale={locale} copy={dict.brandReferences} /></div>
      </div>
    </section>
  );
}
