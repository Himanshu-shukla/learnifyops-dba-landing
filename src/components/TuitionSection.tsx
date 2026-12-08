'use client';

import React from 'react';
import { ArrowRight, CheckCircle2, Info, Wallet } from 'lucide-react';
import { SITE_CONFIG } from '@/config/siteConfig';
import { pushDataLayerEvent } from '@/lib/tracking';

interface TuitionSectionProps {
  onPricingCtaClick: () => void;
  qaPreviewVerifiedPricing: boolean;
}

export function TuitionSection({
  onPricingCtaClick,
  qaPreviewVerifiedPricing,
}: TuitionSectionProps) {
  const showVerified = SITE_CONFIG.pricing.isVerified || qaPreviewVerifiedPricing;
  const startingFee = SITE_CONFIG.pricing.isVerified
    ? SITE_CONFIG.pricing.startingFee
    : SITE_CONFIG.pricing.qaPreviewValues.startingFee;
  const monthlyInstalment = SITE_CONFIG.pricing.isVerified
    ? SITE_CONFIG.pricing.monthlyInstalment
    : SITE_CONFIG.pricing.qaPreviewValues.monthlyInstalment;
  const depositAmount = SITE_CONFIG.pricing.isVerified
    ? SITE_CONFIG.pricing.depositAmount
    : SITE_CONFIG.pricing.qaPreviewValues.depositAmount;
  const durationMonths = SITE_CONFIG.pricing.isVerified
    ? SITE_CONFIG.pricing.instalmentDurationMonths
    : SITE_CONFIG.pricing.qaPreviewValues.instalmentDurationMonths;

  return (
    <section id="tuition" className="border-b border-brand-border bg-brand-sand/65 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-brand-teal">
            TUITION & PAYMENT FLEXIBILITY
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-brand-obsidian sm:text-4xl">
            Invest in Your Next Professional Chapter.
          </h2>
          <p className="mt-3 text-base leading-relaxed text-brand-muted">
            Request a personalised fee breakdown and explore payment options appropriate to your selected
            institution.
          </p>
        </div>

        {/* Golden Gate-Inspired Dual Tuition Cards */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Left Card: Total Tuition Overview */}
          <div className="flex flex-col justify-between rounded-3xl border border-brand-border bg-white p-7 shadow-sm sm:p-9">
            <div>
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 rounded-full bg-brand-mint px-3 py-1 text-xs font-bold text-brand-teal">
                  <Wallet className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Total Programme Tuition</span>
                </span>
                <span className="text-xs font-semibold text-brand-muted">
                  Currency: {SITE_CONFIG.pricing.currencyCode}
                </span>
              </div>

              {showVerified && startingFee ? (
                <div className="mt-6">
                  <p className="text-xs font-semibold uppercase tracking-wide text-brand-muted">
                    {SITE_CONFIG.pricing.isVerified
                      ? 'Verified Pathways Starting From'
                      : 'QA Preview — Sample Starting Tuition'}
                  </p>
                  <p className="mt-1 font-display text-4xl font-bold tracking-tight text-brand-obsidian">
                    {SITE_CONFIG.pricing.currencySymbol}
                    {startingFee.toLocaleString()}
                  </p>
                  <p className="mt-2 text-xs text-brand-muted">
                    Total programme tuition figure (distinct from monthly instalment schedules).
                  </p>
                </div>
              ) : (
                <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-xs leading-relaxed text-amber-950">
                  <p className="font-bold">Staging Mode — Verified Fee Pending</p>
                  <p className="mt-1">
                    Confirmed starting tuition has not yet been locked in{' '}
                    <code className="rounded bg-amber-100 px-1 py-0.5">SITE_CONFIG.pricing</code>. Never publish
                    placeholder prices to live paid search traffic.
                  </p>
                </div>
              )}

              <p className="mt-5 text-sm leading-relaxed text-brand-muted">
                {SITE_CONFIG.pricing.institutionVarianceNote}
              </p>
            </div>

            <div className="mt-6 border-t border-brand-border pt-5">
              <button
                type="button"
                onClick={() => {
                  pushDataLayerEvent(
                    'pricing_cta_click',
                    { placement: 'tuition_total_card' },
                    { requireAnalyticsConsent: true }
                  );
                  onPricingCtaClick();
                }}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand-teal px-6 py-3.5 text-sm font-bold text-white transition hover:bg-brand-teal-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal focus-visible:ring-offset-2"
              >
                <span>Get My Personalised Fee Breakdown</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Right Card: Flexible Instalment Structure */}
          <div className="flex flex-col justify-between rounded-3xl border border-brand-teal/25 bg-brand-obsidian p-7 text-white shadow-editorial-card sm:p-9">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-bold text-brand-amber">
                <span>Structured Payment Flexibility</span>
              </span>

              {showVerified && monthlyInstalment ? (
                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-4">
                    <p className="text-[11px] uppercase tracking-wider text-white/65">Instalments From</p>
                    <p className="mt-1 font-display text-2xl font-bold text-brand-amber">
                      {SITE_CONFIG.pricing.currencySymbol}
                      {monthlyInstalment.toLocaleString()}/mo
                    </p>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-4">
                    <p className="text-[11px] uppercase tracking-wider text-white/65">Indicative Deposit</p>
                    <p className="mt-1 font-display text-2xl font-bold text-white">
                      {depositAmount
                        ? `${SITE_CONFIG.pricing.currencySymbol}${depositAmount.toLocaleString()}`
                        : 'Confirmed per pathway'}
                    </p>
                    {durationMonths && (
                      <p className="mt-0.5 text-[11px] text-white/65">
                        Up to {durationMonths} monthly instalments
                      </p>
                    )}
                  </div>
                </div>
              ) : (
                <p className="mt-6 font-display text-2xl font-bold text-white">
                  Flexible Instalment Options Available on Selected Pathways
                </p>
              )}

              <ul className="mt-6 space-y-3 text-sm text-white/85">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-amber" aria-hidden="true" />
                  <span>Clear separation between total programme tuition, initial deposit, and monthly instalments</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-amber" aria-hidden="true" />
                  <span>Side-by-side comparison of partner institution fee structures before you commit</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-amber" aria-hidden="true" />
                  <span>Full disclosure of any mandatory assessment or institutional administrative costs</span>
                </li>
              </ul>
            </div>

            <div className="mt-6 flex items-start gap-2.5 rounded-2xl border border-white/10 bg-white/[0.05] p-4 text-xs leading-relaxed text-white/75">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-brand-amber" aria-hidden="true" />
              <span>{SITE_CONFIG.pricing.additionalCostsNote}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
