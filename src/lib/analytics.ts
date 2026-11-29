export const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || 'G-MRJ1QXP0MK';

type AnalyticsParamValue = string | number | boolean | undefined;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function trackEvent(
  eventName: string,
  params: Record<string, AnalyticsParamValue> = {},
) {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') return;

  const cleanedParams: Record<string, string | number | boolean> = {};
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== '') {
      cleanedParams[key] = value;
    }
  }

  window.gtag('event', eventName, cleanedParams);
}
