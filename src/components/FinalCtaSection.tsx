'use client';

import React from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { buildWhatsAppUrl, SITE_CONFIG } from '@/config/siteConfig';
import { WhatsAppIcon } from '@/components/Icons';
import { pushDataLayerEvent } from '@/lib/tracking';

interface FinalCtaSectionProps {
  onScrollToForm: (source: string) => void;
}

export function FinalCtaSection({ onScrollToForm }: FinalCtaSectionProps) {
  return (
    <section className="relative overflow-hidden bg-brand-teal py-16 text-white sm:py-24">
      <div className="pointer-events-none absolute inset-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={SITE_CONFIG.images.academicAchievement.src}
          alt=""
          loading="lazy"
          className="h-full w-full object-cover opacity-15"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-forest/95 via-brand-teal/90 to-brand-teal-deep/90" />
      </div>

      <div className="relative mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
        <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-brand-amber">
          START YOUR PROFILE REVIEW
        </p>
        <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
          Your Experience. Your Research. Your Next Chapter.
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-white/85">
          Explore your eligibility, compare international DBA pathways, and discuss your next steps with a
          LearnifyOps admissions adviser.
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-medium text-white/85 sm:text-sm">
          {['Personalised guidance', 'Flexible doctoral pathways', 'Transparent programme comparison'].map(
            (item) => (
              <span key={item} className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-brand-amber" aria-hidden="true" />
                <span>{item}</span>
              </span>
            )
          )}
        </div>

        <div className="mt-9 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
          <button
            type="button"
            onClick={() => onScrollToForm('final_cta_primary')}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand-amber px-7 py-4 text-sm font-bold text-brand-obsidian shadow-sm transition hover:bg-brand-amber-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-amber focus-visible:ring-offset-2 focus-visible:ring-offset-brand-teal sm:w-auto"
          >
            <span>Request My Free Profile Review</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>

          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              pushDataLayerEvent(
                'whatsapp_click',
                { placement: 'final_cta_secondary' },
                { requireAnalyticsConsent: true }
              )
            }
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-6 py-4 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:w-auto"
          >
            <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
            <span>Chat with Admissions on WhatsApp</span>
          </a>
        </div>
      </div>
    </section>
  );
}
