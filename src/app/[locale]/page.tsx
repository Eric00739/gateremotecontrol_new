import HeroSection from '@/components/HeroSection';
import ProductCategoriesSection from '@/components/ProductCategoriesSection';
import BrandCompatibilitySection from '@/components/BrandCompatibilitySection';
import CompatibilityWorkflowSection from '@/components/CompatibilityWorkflowSection';
import CapabilityHighlightsSection from '@/components/CapabilityHighlightsSection';
import ApplicationScenariosSection from '@/components/ApplicationScenariosSection';
import FaqSection from '@/components/FaqSection';
import CtaSection from '@/components/CtaSection';
import ProductionScenes from '@/components/ProductionScenes';
import ResourcesSection from '@/components/ResourcesSection';
import { locales, type Locale } from '@/i18n';
import { getDictSync } from '@/i18n/dictionaries';

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params;
  const locale = locales.includes(rawLocale as Locale) ? (rawLocale as Locale) : 'en';
  const dict = getDictSync(locale);

  return (
    <>
      <HeroSection dict={dict} />
      <CapabilityHighlightsSection locale={locale} dict={dict} />
      <ProductCategoriesSection dict={dict} />
      <BrandCompatibilitySection locale={locale} dict={dict} />
      <CompatibilityWorkflowSection dict={dict} />
      <ProductionScenes dict={dict} />
      <ApplicationScenariosSection dict={dict} />
      <ResourcesSection locale={locale} dict={dict} />
      <FaqSection locale={locale} dict={dict} />
      <CtaSection dict={dict} />
    </>
  );
}
