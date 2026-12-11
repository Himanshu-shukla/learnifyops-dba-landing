'use client';

import { useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, Menu, Phone, X } from 'lucide-react';
import { LearnifyOpsLogo } from '@/components/LearnifyOpsLogo';
import { SITE_CONFIG } from '@/config/siteConfig';
import { pushDataLayerEvent } from '@/lib/tracking';

interface HeaderProps {
  onScrollToForm: (source: string) => void;
}

export function Header({ onScrollToForm }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  return (
    <header
      className="sticky top-0 z-40 h-[var(--landing-header-height)] border-b border-[#111a2d]/10 bg-white"
      onKeyDown={(event) => {
        if (event.key === 'Escape' && menuOpen) {
          setMenuOpen(false);
          menuButton.current?.focus();
        }
      }}
    >
      <div className="relative mx-auto flex h-full max-w-[1328px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          aria-label="LearnifyOps Doctoral Enquiries Home"
          onClick={() => setMenuOpen(false)}
          className="inline-flex shrink-0 items-center rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal"
        >
          <LearnifyOpsLogo className="h-[50px] lg:h-[60px]" priority />
        </a>

        <button
          ref={menuButton}
          type="button"
          aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
          aria-expanded={menuOpen}
          aria-controls="landing-navigation"
          onClick={() => setMenuOpen(!menuOpen)}
          className="grid h-11 w-11 place-items-center rounded-lg text-[#121c30] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal lg:hidden"
        >
          {menuOpen ? <X size={32} aria-hidden="true" /> : <Menu size={36} strokeWidth={1.8} aria-hidden="true" />}
        </button>

        <nav
          id="landing-navigation"
          aria-label="Landing page"
          hidden={!menuOpen}
          className="absolute right-4 top-full w-64 max-w-[calc(100%-2rem)] rounded-b-xl border border-brand-border bg-white p-2 text-sm font-semibold text-[#121c30] shadow-lg lg:hidden"
        >
          <a href="#programme-overview" onClick={() => setMenuOpen(false)} className="block rounded-lg px-3 py-2.5 hover:bg-brand-mist">
            Doctoral Pathways
          </a>
          <a href="#admissions" onClick={() => setMenuOpen(false)} className="block rounded-lg px-3 py-2.5 hover:bg-brand-mist">
            Admissions Guidance
          </a>
          <a href="#faq" onClick={() => setMenuOpen(false)} className="block rounded-lg px-3 py-2.5 hover:bg-brand-mist">
            FAQs
          </a>
          <a
            href={SITE_CONFIG.brand.mainWebsiteUrl}
            className="flex items-center gap-1.5 rounded-lg px-3 py-2.5 hover:bg-brand-mist"
          >
            Visit LearnifyOps
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              onScrollToForm('header_cta');
            }}
            className="mt-1 w-full rounded-lg bg-brand-amber px-3 py-2.5 text-left text-brand-obsidian hover:bg-brand-amber-hover"
          >
            {SITE_CONFIG.hero.primaryCta}
          </button>
        </nav>

        <div className="hidden items-center gap-5 lg:flex">
          <a
            href={SITE_CONFIG.brand.mainWebsiteUrl}
            className="inline-flex items-center gap-1.5 rounded-md text-sm font-medium text-brand-ink transition hover:text-brand-teal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal focus-visible:ring-offset-2"
          >
            Visit LearnifyOps
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href={SITE_CONFIG.contact.phoneHref}
            onClick={() =>
              pushDataLayerEvent('phone_click', { placement: 'header' }, { requireAnalyticsConsent: true })
            }
            className="inline-flex items-center gap-2 text-sm font-medium text-brand-ink transition hover:text-brand-teal"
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
            <span>{SITE_CONFIG.hero.primaryCta}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>
  );
}
