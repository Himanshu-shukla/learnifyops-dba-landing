'use client';

import React from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { buildWhatsAppUrl, SITE_CONFIG, type DoctoralProgramme } from '@/config/siteConfig';
import { EnquiryForm } from '@/components/EnquiryForm';
import { WhatsAppIcon } from '@/components/Icons';
import { pushDataLayerEvent } from '@/lib/tracking';

interface HeroSectionProps {
  selectedProgramme: DoctoralProgramme | '';
  selectedInstitution: string | null;
  onProgrammeChange: (programme: DoctoralProgramme) => void;
  onClearInstitution: () => void;
  onScrollToForm: (source: string) => void;
  qaSimulateError: boolean;
}

export function HeroSection({
  selectedProgramme,
  selectedInstitution,
  onProgrammeChange,
  onClearInstitution,
  onScrollToForm,
  qaSimulateError,
}: HeroSectionProps) {
  const whatsappUrl = buildWhatsAppUrl();

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-brand-obsidian text-white lg:grid lg:min-h-[calc(100svh-var(--landing-header-height))] lg:items-center"
    >
      {/* Background Executive Photography with LearnifyOps Dark Emerald Wash */}
      <div className="pointer-events-none absolute inset-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={SITE_CONFIG.images.heroExecutive.src}
          alt=""
          fetchPriority="high"
          className="h-full w-full object-cover object-center opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-brand-obsidian/95 via-brand-forest/90 to-brand-teal/75" />
      </div>

      <div className="relative mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8 lg:py-4">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-10 xl:gap-12">
          <div className="flex flex-col gap-5 lg:justify-between lg:gap-6 lg:pb-12 lg:pt-5">
            <h1 className="text-balance font-display text-3xl/[1.12] font-bold tracking-tight text-white sm:text-4xl/[1.12] lg:text-[clamp(2.5rem,3.4vw,3rem)]/[1.12]">
              {SITE_CONFIG.hero.headline}
            </h1>

            <p className="max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg/relaxed">
              {SITE_CONFIG.hero.supportingText}
            </p>

            {/* Key Programme Advantages */}
            <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              {SITE_CONFIG.hero.advantages.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-white/90">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-brand-amber"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {/* Primary & Secondary Hero CTAs */}
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <button
                type="button"
                onClick={() => onScrollToForm('hero_primary_cta')}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-brand-amber px-6 py-3 text-sm font-bold text-brand-obsidian shadow-sm transition hover:bg-brand-amber-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-amber focus-visible:ring-offset-2 focus-visible:ring-offset-brand-obsidian"
              >
                <span>{SITE_CONFIG.hero.primaryCta}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  pushDataLayerEvent(
                    'whatsapp_click',
                    { placement: 'hero_secondary_cta' },
                    { requireAnalyticsConsent: true }
                  )
                }
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
                <span>{SITE_CONFIG.hero.secondaryCta}</span>
              </a>
            </div>
          </div>

          <EnquiryForm
            selectedProgramme={selectedProgramme}
            selectedInstitution={selectedInstitution}
            onProgrammeChange={onProgrammeChange}
            onClearInstitution={onClearInstitution}
            qaSimulateError={qaSimulateError}
          />
        </div>
      </div>
    </section>
  );
}
