'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, CheckCircle2, Clock, Mail, ShieldCheck } from 'lucide-react';
import { buildWhatsAppUrl, SITE_CONFIG } from '@/config/siteConfig';
import { LearnifyOpsLogo, WhatsAppIcon } from '@/components/Icons';
import {
  consumeConversionReceipt,
  ConversionReceipt,
  markConversionReceiptFired,
  pushDataLayerEvent,
} from '@/lib/tracking';

export function ThankYouClient() {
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
    <div className="flex min-h-screen flex-col bg-brand-mist">
      <header className="border-b border-brand-border bg-white">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6">
          <Link href="/" aria-label="Return to LearnifyOps DBA">
            <LearnifyOpsLogo theme="dark" />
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

      <main className="mx-auto flex w-full max-w-3xl flex-1 items-center px-4 py-12 sm:px-6 sm:py-16">
        <div className="w-full rounded-3xl border border-brand-border bg-white p-7 shadow-editorial-card sm:p-10">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-mint text-brand-teal">
            <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
          </div>

          <p className="mt-5 text-[11px] font-bold uppercase tracking-[0.16em] text-brand-teal">
            ENQUIRY RECEIVED
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-brand-obsidian sm:text-4xl">
            Thank You. Your Doctoral Journey Starts Here.
          </h1>
          <p className="mt-3 text-base leading-relaxed text-brand-muted">
            We have received your enquiry. A LearnifyOps admissions adviser will review your information and
            contact you to discuss suitable DBA pathways.
          </p>

          {SITE_CONFIG.operations.is24HourResponseApproved && (
            <div className="mt-6 flex items-center gap-3 rounded-2xl border border-brand-teal/20 bg-brand-mint/60 px-4 py-3.5 text-sm font-medium text-brand-teal-deep">
              <Clock className="h-5 w-5 shrink-0 text-brand-teal" aria-hidden="true" />
              <span>Our admissions team aims to respond with your initial eligibility feedback within 24 hours.</span>
            </div>
          )}

          {receipt && (
            <div className="mt-6 rounded-2xl border border-brand-border bg-brand-sand/60 p-4 text-xs text-brand-muted">
              <p>
                <strong className="text-brand-obsidian">Reference ID:</strong>{' '}
                <span className="font-mono">{receipt.conversionId}</span>
              </p>
              <p className="mt-1">
                <strong className="text-brand-obsidian">Selected Focus:</strong> {receipt.programmeInterest}
                {receipt.institutionInterest ? ` (${receipt.institutionInterest})` : ''}
              </p>
            </div>
          )}

          <div className="mt-8 border-t border-brand-border pt-6">
            <h2 className="font-display text-lg font-bold text-brand-obsidian">What Happens Next</h2>
            <ol className="mt-4 space-y-3 text-sm text-brand-muted">
              <li className="flex items-start gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-teal text-xs font-bold text-white">
                  1
                </span>
                <span>Our admissions team reviews your enquiry and selected focus area.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-teal text-xs font-bold text-white">
                  2
                </span>
                <span>An experienced LearnifyOps adviser contacts you to schedule your complimentary 1:1 profile review.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-teal text-xs font-bold text-white">
                  3
                </span>
                <span>You compare suitable partner institutions, total fees, instalments, recognition, and eligibility criteria.</span>
              </li>
            </ol>
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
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
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#1FAF54] px-5 py-3.5 text-sm font-bold text-white transition hover:bg-[#199647]"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>Message Admissions on WhatsApp</span>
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
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-brand-border bg-white px-5 py-3.5 text-sm font-semibold text-brand-obsidian transition hover:bg-brand-mist"
            >
              <Mail className="h-4 w-4 text-brand-teal" aria-hidden="true" />
              <span>{SITE_CONFIG.contact.email}</span>
            </a>
          </div>

          {process.env.NODE_ENV !== 'production' && (
            <div className="mt-6 flex items-center gap-2 rounded-xl border border-brand-border bg-brand-mist px-3.5 py-2.5 text-[11px] text-brand-muted">
              <ShieldCheck className="h-4 w-4 text-brand-teal" aria-hidden="true" />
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
