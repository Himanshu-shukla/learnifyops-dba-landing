'use client';

import React from 'react';
import { Phone, ArrowRight } from 'lucide-react';
import { SITE_CONFIG } from '@/config/siteConfig';
import { pushDataLayerEvent } from '@/lib/tracking';

interface HeaderProps {
  onScrollToForm: (source: string) => void;
}

export function Header({ onScrollToForm }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 h-[var(--landing-header-height)] border-b border-brand-border/90 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          aria-label="LearnifyOps Doctoral Enquiries Home"
          className="inline-flex items-center rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assets/learnify-logo.webp"
            alt="LearnifyOps"
            width={52}
            height={52}
            className="block h-[44px] w-auto rounded-lg object-contain sm:h-[52px]"
          />
        </a>

        <div className="flex items-center gap-3 sm:gap-5">
          <a
            href={SITE_CONFIG.contact.phoneHref}
            onClick={() =>
              pushDataLayerEvent('phone_click', { placement: 'header' }, { requireAnalyticsConsent: true })
            }
            className="hidden items-center gap-2 text-sm font-medium text-brand-ink transition hover:text-brand-teal md:inline-flex"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-mint text-brand-teal">
              <Phone className="h-4 w-4" aria-hidden="true" />
            </span>
            <span>{SITE_CONFIG.contact.phoneDisplay}</span>
          </a>

          <button
            type="button"
            onClick={() => onScrollToForm('header_cta')}
            className="inline-flex items-center gap-2 rounded-xl bg-brand-amber px-4 py-2.5 text-xs font-bold text-brand-obsidian shadow-sm transition hover:bg-brand-amber-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal focus-visible:ring-offset-2 sm:px-5 sm:text-sm"
          >
            <span className="hidden sm:inline">{SITE_CONFIG.hero.primaryCta}</span>
            <span className="sm:hidden">Free Review</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>
  );
}
