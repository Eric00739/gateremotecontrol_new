'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Search, X } from 'lucide-react';
import { brandReferences } from '@/data/brandReferences';
import type { Locale } from '@/i18n';
import LeadModalTrigger from './LeadModalTrigger';

type SearchableBrand = {
  name: string;
  modelReference: string;
  guideSlug?: string;
  searchTokens: string;
};

type CompatibilityDirectorySearchProps = {
  locale: Locale;
  placeholder: string;
  clearLabel: string;
  emptyTemplate: string;
  sendModelDetailsLabel: string;
  guideBadge: string;
  modelKeywordsBySlug: Record<string, string>;
};

export default function CompatibilityDirectorySearch({
  locale,
  placeholder,
  clearLabel,
  emptyTemplate,
  sendModelDetailsLabel,
  guideBadge,
  modelKeywordsBySlug,
}: CompatibilityDirectorySearchProps) {
  const [query, setQuery] = useState('');

  const searchableBrands = useMemo<SearchableBrand[]>(
    () =>
      brandReferences.map((brand) => ({
        name: brand.name,
        modelReference: brand.modelReference,
        guideSlug: brand.guideSlug,
        searchTokens: [
          brand.name,
          brand.modelReference,
          brand.guideSlug ? modelKeywordsBySlug[brand.guideSlug] ?? '' : '',
        ]
          .join(' ')
          .toLowerCase(),
      })),
    [modelKeywordsBySlug],
  );

  const normalizedQuery = query.trim().toLowerCase();
  const matches = useMemo(() => {
    if (!normalizedQuery) return [];
    return searchableBrands.filter((item) => item.searchTokens.includes(normalizedQuery));
  }, [normalizedQuery, searchableBrands]);

  return (
    <div className="mb-6 rounded-lg border border-[#D8E4F0] bg-white p-4 shadow-sm shadow-[#062748]/5 sm:p-5">
      <div className="relative">
        <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#94A3B8]" aria-hidden="true" />
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder={placeholder}
          aria-label={placeholder}
          className="w-full rounded-lg border border-[#D8E4F0] bg-[#F8FAFC] py-3 pl-10 pr-10 text-sm text-[#0F172A] placeholder:text-[#64748B] outline-none transition-colors focus:border-[#FF8A1F]/70 focus:bg-white focus:ring-2 focus:ring-[#FF8A1F]/15"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery('')}
            aria-label={clearLabel}
            className="absolute right-2.5 top-1/2 inline-flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-md text-[#64748B] transition-colors hover:bg-[#E2E8F0] hover:text-[#0F172A]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        )}
      </div>

      {normalizedQuery && (
        <div className="mt-4 border-t border-[#E2E8F0] pt-4">
          {matches.length > 0 ? (
            <div className="flex flex-wrap gap-2">
              {matches.map((brand) =>
                brand.guideSlug ? (
                  <Link
                    key={brand.name}
                    href={`/${locale}/compatibility/${brand.guideSlug}`}
                    className="inline-flex min-h-11 items-center gap-2 rounded-md border border-[#FF8A1F]/40 bg-[#FFF7ED] px-3 py-2 text-sm font-semibold text-[#9A3F00] transition-colors hover:border-[#FF8A1F] hover:bg-[#FFE8CC]"
                  >
                    <span>{brand.name}</span>
                    <span className="rounded bg-white px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#9A3F00]">
                      {guideBadge}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                ) : (
                  <LeadModalTrigger
                    key={brand.name}
                    prefillType="compatibility"
                    inquiryContext={{ modelReference: brand.modelReference }}
                    className="inline-flex min-h-11 items-center rounded-md border border-[#D8E4F0] bg-[#F8FAFC] px-3 py-2 text-sm font-semibold text-[#153A5C] transition-colors hover:border-[#9A3F00] hover:bg-white hover:text-[#9A3F00]"
                  >
                    {brand.name}
                  </LeadModalTrigger>
                ),
              )}
            </div>
          ) : (
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-[#475569]">
                {emptyTemplate.replace('{query}', query.trim())}
              </p>
              <LeadModalTrigger
                prefillType="compatibility"
                inquiryContext={{ modelReference: query.trim() }}
                className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-lg bg-[#0B3A63] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#062748]"
              >
                {sendModelDetailsLabel}
              </LeadModalTrigger>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
