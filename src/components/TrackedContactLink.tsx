'use client';

import type { ReactNode } from 'react';
import { trackEvent } from '@/lib/analytics';

type TrackedContactLinkProps = {
  href: string;
  eventName: 'inquiry_whatsapp_click' | 'inquiry_email_click';
  placement: 'header' | 'footer';
  locale: string;
  className?: string;
  target?: string;
  rel?: string;
  ariaLabel?: string;
  children: ReactNode;
};

export default function TrackedContactLink({
  href,
  eventName,
  placement,
  locale,
  className,
  target,
  rel,
  ariaLabel,
  children,
}: TrackedContactLinkProps) {
  return (
    <a
      href={href}
      target={target}
      rel={rel}
      aria-label={ariaLabel}
      className={className}
      onClick={() => {
        trackEvent(eventName, {
          placement,
          locale,
          source_page: typeof window !== 'undefined' ? window.location.pathname : undefined,
        });
      }}
    >
      {children}
    </a>
  );
}
