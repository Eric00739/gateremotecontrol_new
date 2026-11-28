'use client';

import { useEffect, useRef } from 'react';
import { basePath } from '@/data/homepage';
import { videoPhoto } from '@/data/visuals';

type NetworkInformationLike = { saveData?: boolean; effectiveType?: string };

/** The hero video is decorative, so it must never compete with the headline,
 * fonts or scripts for bandwidth. The poster renders immediately; one video
 * file (mobile or desktop, never both) is attached after the page has loaded,
 * and skipped for reduced-motion, Save-Data and 2G connections. */
export default function HeroVideo({ ariaLabel }: { ariaLabel: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const connection = (navigator as Navigator & { connection?: NetworkInformationLike }).connection;
    const skip =
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      connection?.saveData === true ||
      /(^|-)2g$/.test(connection?.effectiveType ?? '');
    if (skip) return;

    let idleId: number | undefined;
    let timeoutId: number | undefined;
    const attach = () => {
      const file = window.matchMedia('(max-width: 768px)').matches ? 'gateremote-hero-mobile.mp4' : 'gateremote-hero.mp4';
      video.src = `${basePath}/videos/${file}`;
      video.play().catch(() => {
        /* Autoplay can be refused; the poster stays visible. */
      });
    };
    const schedule = () => {
      if (typeof window.requestIdleCallback === 'function') {
        idleId = window.requestIdleCallback(attach, { timeout: 2500 });
      } else {
        timeoutId = setTimeout(attach, 1200) as unknown as number;
      }
    };

    if (document.readyState === 'complete') {
      schedule();
    } else {
      window.addEventListener('load', schedule, { once: true });
    }

    return () => {
      window.removeEventListener('load', schedule);
      if (idleId !== undefined) window.cancelIdleCallback(idleId);
      if (timeoutId !== undefined) clearTimeout(timeoutId);
    };
  }, []);

  return (
    <video
      ref={videoRef}
      className="h-full w-full object-contain"
      muted
      loop
      playsInline
      preload="none"
      poster={videoPhoto('engineering', 640)}
      aria-label={ariaLabel}
    />
  );
}
