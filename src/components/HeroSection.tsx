'use client';

import React from 'react';
import { ArrowRight, CheckCircle2, Info } from 'lucide-react';
import { buildWhatsAppUrl, SITE_CONFIG } from '@/config/siteConfig';
import { EnquiryForm } from '@/components/EnquiryForm';
import { WhatsAppIcon } from '@/components/Icons';
import { pushDataLayerEvent } from '@/lib/tracking';

interface HeroSectionProps {
  selectedProgramme: (typeof SITE_CONFIG.programmeOptions)[number];
  selectedInstitution: string | null;
  onProgrammeChange: (val: (typeof SITE_CONFIG.programmeOptions)[number]) => void;
  onClearInstitution: () => void;
  onScrollToForm: (source: string) => void;
  qaPreviewVerifiedPricing: boolean;
  qaSimulateError: boolean;
}

export function HeroSection({
  selectedProgramme,
  selectedInstitution,
  onProgrammeChange,
  onClearInstitution,
  onScrollToForm,
  qaPreviewVerifiedPricing,
  qaSimulateError,
}: HeroSectionProps) {
  const showVerifiedPricing = SITE_CONFIG.pricing.isVerified || qaPreviewVerifiedPricing;
  const startingFee = SITE_CONFIG.pricing.isVerified
    ? SITE_CONFIG.pricing.startingFee
    : SITE_CONFIG.pricing.qaPreviewValues.startingFee;
  const monthlyInstalment = SITE_CONFIG.pricing.isVerified
    ? SITE_CONFIG.pricing.monthlyInstalment
    : SITE_CONFIG.pricing.qaPreviewValues.monthlyInstalment;

  const whatsappUrl = buildWhatsAppUrl();

  return (
    <section id="top" className="relative overflow-hidden bg-brand-obsidian text-white">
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

      <div className="relative mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Editorial Positioning + Pricing + Advantages */}
          <div className="lg:col-span-7 lg:pt-2">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-brand-amber backdrop-blur-sm">
              <span>{SITE_CONFIG.hero.eyebrow}</span>
            </div>

            <h1 className="mt-5 font-display text-3xl font-bold leading-[1.12] tracking-tight text-white sm:text-4xl lg:text-[50px]">
              {SITE_CONFIG.hero.headline}
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
              {SITE_CONFIG.hero.supportingText}
            </p>

            {/* Above-the-Fold Pricing Block (Transparent Pre-Launch Guardrail vs Verified Pricing) */}
            <div className="mt-6 rounded-2xl border border-white/15 bg-white/[0.07] p-4 backdrop-blur-sm sm:p-5">
              {showVerifiedPricing && startingFee ? (
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-amber">
                      {SITE_CONFIG.pricing.isVerified
                        ? 'Transparent Pathway Investment'
                        : 'QA Preview — Example Verified Pricing'}
                    </p>
                    <p className="mt-1 font-display text-2xl font-bold text-white sm:text-[26px]">
                      Programmes starting from {SITE_CONFIG.pricing.currencySymbol}
                      {startingFee.toLocaleString()}
                    </p>
                  </div>
                  {monthlyInstalment && (
                    <div className="border-t border-white/15 pt-2.5 sm:border-l sm:border-t-0 sm:pl-5 sm:pt-0">
                      <p className="text-xs text-white/70">Flexible instalments from</p>
                      <p className="font-display text-lg font-bold text-brand-amber">
                        {SITE_CONFIG.pricing.currencySymbol}
                        {monthlyInstalment.toLocaleString()} / month
                      </p>
                    </div>
                  )}
                </div>
              ) : (
                <div className="flex items-start gap-3">
                  <Info className="mt-0.5 h-5 w-5 shrink-0 text-brand-amber" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.12em] text-brand-amber">
                      Development Notice — Verified Pricing Required Before Paid Ads Launch
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-white/80">
                      Tuition varies by partner institution. Update{' '}
                      <code className="rounded bg-white/10 px-1.5 py-0.5 text-[11px]">
                        src/config/siteConfig.ts
                      </code>{' '}
                      with approved starting fees and instalment figures before routing live Google Ads traffic.
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Key Programme Advantages */}
            <ul className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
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
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={() => onScrollToForm('hero_primary_cta')}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-amber px-6 py-3.5 text-sm font-bold text-brand-obsidian shadow-sm transition hover:bg-brand-amber-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-amber focus-visible:ring-offset-2 focus-visible:ring-offset-brand-obsidian"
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
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
                <span>{SITE_CONFIG.hero.secondaryCta}</span>
              </a>
            </div>
          </div>

          {/* Right Column: Elevated White Enquiry Card (Golden Gate + LearnifyOps signature) */}
          <div className="lg:col-span-5">
            <EnquiryForm
              selectedProgramme={selectedProgramme}
              selectedInstitution={selectedInstitution}
              onProgrammeChange={onProgrammeChange}
              onClearInstitution={onClearInstitution}
              qaSimulateError={qaSimulateError}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
