import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Mail, MessageCircle } from 'lucide-react';
import { companyName, siteContact, siteLogoSmall, siteName } from '@/data/site';

export const metadata: Metadata = {
  title: `Page Not Found | ${siteName}`,
  description: `The requested page could not be found. Browse custom RF remote projects, brand compatibility guides, or contact ${siteName} directly.`,
};

const quickLinks = [
  { href: '/en', title: 'Homepage', description: 'Custom RF remotes, receivers, automotive remotes and brand replacements.' },
  { href: '/en/compatibility', title: 'Brand Replacements', description: 'Check 42+ gate & garage brand references and model matching guides.' },
  { href: '/en/oem-odm', title: 'Custom Projects (OEM / ODM)', description: 'Discuss control functions, RF modules, housings and private-label supply.' },
  { href: '/en/blog', title: 'Technical Guides', description: 'RF engineering, rolling vs. fixed code identification and buyer checklists.' },
];

export default function NotFound() {
  return (
    <main className="flex flex-1 items-center justify-center bg-[#062748] px-4 py-16 text-[#F7FBFF] sm:px-6 lg:px-8">
      <div className="w-full max-w-3xl rounded-2xl border border-[#123D63] bg-[#08345F]/90 p-6 shadow-2xl sm:p-10">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-white p-1.5">
            <Image src={siteLogoSmall} alt="" width={36} height={36} className="h-8 w-8 object-contain" />
          </div>
          <div>
            <p className="text-base font-bold text-[#F7FBFF]" style={{ fontFamily: 'var(--font-outfit), sans-serif' }}>
              {siteName}
            </p>
            <p className="text-xs text-[#9FB4CC]">{companyName}</p>
          </div>
        </div>

        <p
          className="mt-8 text-xs font-semibold uppercase tracking-[0.2em] text-[#FF8A1F]"
          style={{ fontFamily: 'var(--font-jetbrains-mono), monospace' }}
        >
          Error 404
        </p>
        <h1
          className="mt-2 text-3xl font-extrabold leading-tight text-[#F7FBFF] sm:text-4xl"
          style={{ fontFamily: 'var(--font-outfit), sans-serif' }}
        >
          This page could not be found
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-[#C7D7E8] sm:text-base">
          The URL may have moved or the model reference may not have a dedicated page yet. Choose a section below, or send your remote photo directly via WhatsApp or email.
        </p>

        <div className="mt-7 grid gap-3 sm:grid-cols-2">
          {quickLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group rounded-lg border border-[#1E4E79] bg-[#062748]/80 p-4 transition-colors hover:border-[#FF8A1F]/60 hover:bg-[#0B3A63]"
            >
              <span className="flex items-center justify-between gap-2 text-sm font-bold text-[#F7FBFF] group-hover:text-[#FF8A1F]">
                {item.title}
                <ArrowRight className="h-4 w-4 shrink-0 text-[#FF8A1F]" aria-hidden="true" />
              </span>
              <span className="mt-1.5 block text-xs leading-5 text-[#9FB4CC]">
                {item.description}
              </span>
            </Link>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-[#123D63] pt-6">
          <a
            href={`https://wa.me/${siteContact.whatsAppNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-[#15803D] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#166534]"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            WhatsApp: {siteContact.telephone}
          </a>
          <a
            href={`mailto:${siteContact.email}`}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-[#FF8A1F] px-5 py-2.5 text-sm font-bold text-[#062748] transition-colors hover:bg-[#F97316]"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            {siteContact.email}
          </a>
        </div>
      </div>
    </main>
  );
}
