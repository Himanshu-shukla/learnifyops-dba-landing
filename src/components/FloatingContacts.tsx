'use client';

import React, { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { buildWhatsAppUrl } from '@/config/siteConfig';
import { WhatsAppIcon } from '@/components/Icons';
import { useConsent } from '@/components/ConsentManager';
import { pushDataLayerEvent } from '@/lib/tracking';

interface FloatingContactsProps {
  onScrollToForm: (source: string) => void;
}

export function FloatingContacts({ onScrollToForm }: FloatingContactsProps) {
  const { isBannerVisible } = useConsent();
  const [hasPassedHero, setHasPassedHero] = useState(false);

  useEffect(() => {
    const hero = document.getElementById('top');
    if (!hero) return;

    const observer = new IntersectionObserver(([entry]) => setHasPassedHero(!entry.isIntersecting));
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  if (!hasPassedHero || isBannerVisible) return null;

  return (
    <>
      {/* Floating WhatsApp Button (Desktop & Mobile non-overlapping) */}
      <a
        href={buildWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with LearnifyOps Admissions on WhatsApp"
        onClick={() =>
          pushDataLayerEvent(
            'whatsapp_click',
            { placement: 'floating_button' },
            { requireAnalyticsConsent: true }
          )
        }
        className="fixed bottom-20 right-4 z-30 inline-flex items-center gap-2 rounded-full bg-[#1FAF54] px-4 py-3 text-xs font-bold text-white shadow-lg transition hover:bg-[#199647] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal focus-visible:ring-offset-2 sm:right-6 md:bottom-6"
      >
        <WhatsAppIcon className="h-5 w-5" />
        <span className="hidden sm:inline">WhatsApp Admissions</span>
      </a>

      {/* Compact Sticky Bottom CTA Bar on Mobile Only */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-brand-border bg-white/95 px-4 py-3 shadow-2xl backdrop-blur-md md:hidden">
        <button
          type="button"
          onClick={() => onScrollToForm('mobile_sticky_cta')}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand-amber px-4 py-3 text-xs font-bold text-brand-obsidian shadow-sm"
        >
          <span>Request My Free Profile Review</span>
          <ArrowUp className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </>
  );
}
