'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, CheckCircle2, Clock, Mail, ShieldCheck } from 'lucide-react';
import { buildWhatsAppUrl, SITE_CONFIG } from '@/config/siteConfig';
import { WhatsAppIcon } from '@/components/Icons';
import { useConsent } from '@/components/ConsentManager';
import {
  consumeConversionReceipt,
  ConversionReceipt,
  markConversionReceiptFired,
  pushDataLayerEvent,
} from '@/lib/tracking';

const NEXT_STEPS = [
  {
    step: '1',
    title: 'Enquiry Review',
    detail: 'We review your focus & profile.',
  },
  {
    step: '2',
    title: '1:1 Adviser Call',
    detail: 'Schedule your complimentary review.',
  },
  {
    step: '3',
    title: 'Compare Pathways',
    detail: 'Universities, fees & eligibility.',
  },
] as const;

export function ThankYouClient() {
  const { isBannerVisible } = useConsent();
  const [receipt, setReceipt] = useState<ConversionReceipt | null>(null);
  const [conversionStatus, setConversionStatus] = useState<'pending' | 'fired' | 'deduplicated' | 'direct_visit'>('pending');

  useEffect(() => {
    const stored = consumeConversionReceipt();
    if (!stored) {
      // Direct access without server-persisted submission: NEVER fire generate_lead
      setConversionStatus('direct_visit');
      return;
    }

    setReceipt(stored);
    const shouldFire = markConversionReceiptFired(stored.conversionId);
    if (shouldFire) {
      pushDataLayerEvent(
        'generate_lead',
        {
          conversion_id: stored.conversionId,
          programme_interest: stored.programmeInterest,
          institution_interest: stored.institutionInterest || 'unspecified',
          currency: SITE_CONFIG.pricing.currencyCode,
        },
        { requireAnalyticsConsent: true }
      );
      setConversionStatus('fired');
    } else {
      // Refresh on /thank-you: deduplicated so no duplicate Google Ads conversion fires
      setConversionStatus('deduplicated');
    }
  }, []);

  return (
    <div className="flex min-h-[100dvh] flex-col bg-brand-mist">
      <header className="shrink-0 border-b border-brand-border/90 bg-white">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:h-[74px] sm:px-6 lg:px-8">
          <Link
            href="/"
            aria-label="LearnifyOps Executive DBA Home"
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
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-teal hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to DBA Overview</span>
          </Link>
        </div>
      </header>

      <main
        className={`mx-auto flex w-full max-w-3xl flex-1 items-center justify-center px-4 pt-3 sm:px-6 sm:pt-4 ${
          isBannerVisible ? 'pb-40 sm:pb-24 lg:pb-20' : 'pb-3 sm:pb-4'
        }`}
      >
        <div className="w-full rounded-2xl border border-brand-border bg-white p-4 shadow-editorial-card sm:rounded-3xl sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-mint text-brand-teal">
                <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-brand-teal">
                  ENQUIRY RECEIVED
                </p>
                <h1 className="font-display text-xl font-bold tracking-tight text-brand-obsidian sm:text-2xl">
                  Thank You
                </h1>
              </div>
            </div>

            {SITE_CONFIG.operations.is24HourResponseApproved && (
              <div className="inline-flex items-center gap-1.5 rounded-full border border-brand-teal/20 bg-brand-mint/70 px-3 py-1 text-xs font-semibold text-brand-teal-deep">
                <Clock className="h-3.5 w-3.5 shrink-0 text-brand-teal" aria-hidden="true" />
                <span>Response within 24h</span>
              </div>
            )}
          </div>

          <p className="mt-2.5 text-xs leading-relaxed text-brand-muted sm:text-sm">
            An admissions adviser will contact you to discuss suitable DBA pathways.
          </p>

          {receipt && (
            <div className="mt-3.5 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 rounded-xl border border-brand-border bg-brand-sand/60 px-3.5 py-2.5 text-xs text-brand-muted">
              <p>
                <strong className="text-brand-obsidian">Ref ID:</strong>{' '}
                <span className="font-mono">{receipt.conversionId}</span>
              </p>
              <p>
                <strong className="text-brand-obsidian">Focus:</strong> {receipt.programmeInterest}
                {receipt.institutionInterest ? ` (${receipt.institutionInterest})` : ''}
              </p>
            </div>
          )}

          <div className="mt-4 border-t border-brand-border pt-3.5">
            <h2 className="font-display text-sm font-bold text-brand-obsidian">What Happens Next</h2>
            <ol className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-3 sm:gap-2.5">
              {NEXT_STEPS.map((item) => (
                <li
                  key={item.step}
                  className="flex items-start gap-2.5 rounded-xl border border-brand-border/80 bg-brand-mist/60 px-3 py-2.5"
                >
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-teal text-[11px] font-bold text-white">
                    {item.step}
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-brand-obsidian leading-tight">{item.title}</p>
                    <p className="mt-0.5 text-[11px] leading-snug text-brand-muted">{item.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="mt-4 flex flex-col gap-2.5 sm:flex-row">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                pushDataLayerEvent(
                  'whatsapp_click',
                  { placement: 'thank_you_page' },
                  { requireAnalyticsConsent: true }
                )
              }
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#1FAF54] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#199647] sm:text-sm"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>WhatsApp Admissions</span>
            </a>
            <a
              href={SITE_CONFIG.contact.emailHref}
              onClick={() =>
                pushDataLayerEvent(
                  'email_click',
                  { placement: 'thank_you_page' },
                  { requireAnalyticsConsent: true }
                )
              }
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-brand-border bg-white px-4 py-2.5 text-xs font-semibold text-brand-obsidian transition hover:bg-brand-mist sm:text-sm"
            >
              <Mail className="h-4 w-4 text-brand-teal" aria-hidden="true" />
              <span>{SITE_CONFIG.contact.email}</span>
            </a>
          </div>

          {process.env.NODE_ENV !== 'production' && (
            <div className="mt-3 flex items-center gap-2 rounded-lg border border-brand-border bg-brand-mist px-3 py-1.5 text-[11px] text-brand-muted">
              <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-brand-teal" aria-hidden="true" />
              <span>
                Dev Deduplication Status: <strong className="font-mono text-brand-obsidian">{conversionStatus}</strong>
              </span>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
