'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

type FaqItem = {
  question: string;
  answer: string;
};

export default function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="divide-y divide-[#E2E8F0] rounded-xl border border-[#E2E8F0] bg-white shadow-sm shadow-[#062748]/5">
      {items.map((faq, i) => {
        const open = openIndex === i;
        const panelId = `faq-panel-${i}`;
        return (
          <div key={faq.question}>
            <h3 className="m-0">
              <button
                type="button"
                className="flex w-full min-h-14 items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-[#F8FAFC] sm:px-6"
                onClick={() => setOpenIndex(open ? -1 : i)}
                aria-expanded={open}
                aria-controls={panelId}
              >
                <span className="text-[15px] font-semibold leading-snug text-[#0F172A]" style={{ fontFamily: "var(--font-outfit), sans-serif" }}>
                  {faq.question}
                </span>
                <span className={`flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full transition-colors ${open ? 'bg-[#FF8A1F]/12' : 'bg-[#F1F5F9]'}`} aria-hidden="true">
                  <ChevronDown className={`h-4 w-4 transition-transform duration-200 ${open ? 'rotate-180 text-[#C2410C]' : 'text-[#64748B]'}`} />
                </span>
              </button>
            </h3>
            <div id={panelId} hidden={!open} className="px-5 pb-5 sm:px-6">
              <p className="max-w-2xl text-sm leading-relaxed text-[#475569]">{faq.answer}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
