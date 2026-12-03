import { verificationFields, workflowSteps } from '@/data/homepage';
import LeadModalTrigger from './LeadModalTrigger';
import type { Dictionary } from '@/i18n/dictionaries';
import GeneratedImage from './GeneratedImage';
import EditorialImage from './EditorialImage';
import ImageSourceLabel from './ImageSourceLabel';

const stepVisuals = ['matching', 'learning', 'rfModule', null, 'garage', 'oemKit'] as const;
const stepAltKeys = ['matchingAlt', 'learningAlt', 'controllerAlt', null, 'remotesAlt', 'oemAlt'] as const;

export default function CompatibilityWorkflowSection({ dict }: { dict: Dictionary }) {
  const steps = dict.workflowSteps || workflowSteps;
  const fields = dict.verificationFields || verificationFields;

  return (
    <section id="verification" className="scroll-mt-20 bg-white">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        {/* Section label */}
        <div className="flex items-center gap-3 mb-4">
          <div className="w-8 h-[2px] bg-[#FF8A1F]" />
          <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#9A3F00]" style={{ fontFamily: "var(--font-jetbrains-mono), monospace" }}>
            {dict.workflow.sectionLabel}
          </span>
        </div>

        <h2 className="text-3xl lg:text-4xl font-bold text-[#0F172A] mb-4 max-w-2xl" style={{ fontFamily: "var(--font-outfit), sans-serif" }}>
          {dict.workflow.title}
        </h2>
        <p className="text-[#64748B] mb-4 max-w-xl">
          {dict.workflow.subtitle}
        </p>
        <p className="mb-10 max-w-2xl text-xs leading-relaxed text-[#64748B]">{dict.generatedVisuals.workflowNote}</p>

        {/* Horizontal timeline */}
        <div className="relative">
          {/* Connecting dotted line (desktop) */}
          <div className="hidden lg:block absolute top-8 left-[8%] right-[8%] h-[2px] border-t-2 border-dashed border-[#E2E8F0]" />

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 lg:gap-4">
            {steps.map((step: { step?: number; title: string; description: string }, i: number) => {
              const visual = stepVisuals[i];
              const altKey = stepAltKeys[i];
              const stepNumber = step.step || i + 1;
              return (
                <div key={stepNumber} className="relative min-w-0 text-center">
                  <div className="relative z-10 mx-auto mb-4 h-16 w-24">
                    {visual ? (
                      <GeneratedImage visual={visual} alt={altKey ? dict.generatedVisuals[altKey] : step.title} copy={dict.generatedVisuals} kind={visual === 'oemKit' ? 'packaging' : 'editorial'} compact caption={false} sizes="96px" smallLabel />
                    ) : (
                      <>
                        <div className="pt-1"><EditorialImage visual="engineering" copy={dict.visuals} compact sizes="96px" /></div>
                        <ImageSourceLabel label={dict.generatedVisuals.videoLabel} source="video" small />
                      </>
                    )}
                    {/* Step number badge */}
                    <div className="absolute -top-2 -right-2 z-20 w-6 h-6 bg-[#FF8A1F] rounded-full flex items-center justify-center">
                      <span className="text-[#062748] text-[10px] font-bold" style={{ fontFamily: "var(--font-jetbrains-mono), monospace" }}>
                        {stepNumber}
                      </span>
                    </div>
                  </div>
                  <h3 className="text-[15px] font-bold text-[#0F172A] mb-1.5 leading-snug" style={{ fontFamily: "var(--font-outfit), sans-serif" }}>{step.title}</h3>
                  <p className="text-sm text-[#64748B] leading-relaxed">{step.description}</p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-14 rounded-lg border border-[#D8E4F0] bg-[#F8FAFC] p-5 lg:p-6">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 mb-5">
            <div>
              <h3 className="text-xl font-bold text-[#0F172A] mb-2" style={{ fontFamily: "var(--font-outfit), sans-serif" }}>
                {dict.workflow.sendTitle}
              </h3>
              <p className="text-sm text-[#64748B] max-w-2xl">
                {dict.workflow.sendSubtitle}
              </p>
            </div>
            <LeadModalTrigger
              prefillType="quote"
              className="inline-flex min-h-11 items-center justify-center rounded-lg bg-[#FF8A1F] px-5 py-2.5 text-sm font-bold text-[#062748] transition-colors hover:bg-[#F97316] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C2410C]"
            >
              {dict.workflow.requestCta}
            </LeadModalTrigger>
          </div>

          {/* Phones: one list with dividers instead of eight separate cards. */}
          <div className="divide-y divide-[#E2E8F0] rounded-lg border border-[#E2E8F0] bg-white sm:grid sm:grid-cols-2 sm:gap-3 sm:divide-y-0 sm:border-0 sm:bg-transparent lg:grid-cols-4">
            {fields.map((item: { field: string; description: string }) => (
              <div key={item.field} className="px-4 py-3.5 sm:rounded-lg sm:border sm:border-[#E2E8F0] sm:bg-white sm:p-4">
                <div className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#9A3F00] mb-1.5 sm:mb-2" style={{ fontFamily: "var(--font-jetbrains-mono), monospace" }}>
                  {item.field}
                </div>
                <p className="text-sm leading-relaxed text-[#64748B]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
