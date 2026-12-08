
'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Clock,
} from 'lucide-react';

import {
  buildWhatsAppUrl,
  SITE_CONFIG,
} from '@/config/siteConfig';

import { InstagramIcon, LinkedInIcon, WhatsAppIcon } from '@/components/Icons';
import { useConsent } from '@/components/ConsentManager';

import {
  consumeConversionReceipt,
  type ConversionReceipt,
  markConversionReceiptFired,
  pushDataLayerEvent,
} from '@/lib/tracking';

const NEXT_STEPS = [
  {
    step: '01',
    title: 'We review your enquiry',
    detail:
      'Our team reviews the option you selected and prepares for your profile review.',
  },
  {
    step: '02',
    title: 'A personal consultation',
    detail:
      'An adviser will contact you to discuss your background, goals and the relevant institutional criteria.',
  },
  {
    step: '03',
    title: 'Explore your options',
    detail:
      'Review the next steps for an academic application or honorary consideration, as applicable.',
  },
] as const;

export function ThankYouClient() {
  const { isBannerVisible } = useConsent();

  const [receipt, setReceipt] =
    useState<ConversionReceipt | null>(null);

  const hasProcessedReceipt = useRef(false);

  // Existing conversion tracking
  useEffect(() => {
    if (hasProcessedReceipt.current) return;

    hasProcessedReceipt.current = true;

    const stored = consumeConversionReceipt();

    if (!stored) {
      return;
    }

    setReceipt(stored);

    const shouldFire = markConversionReceiptFired(
      stored.conversionId
    );

    if (shouldFire) {
      pushDataLayerEvent(
        'generate_lead',
        {
          conversion_id: stored.conversionId,
          programme_interest: stored.programmeInterest,
          institution_interest:
            stored.institutionInterest || 'unspecified',
          currency: SITE_CONFIG.pricing.currencyCode,
        },
        { requireAnalyticsConsent: true }
      );
    }
  }, []);

  const hasConfirmedEnquiry = receipt !== null;

  return (
    <div
      className={`flex min-h-[100dvh] flex-col bg-white text-brand-obsidian ${
        isBannerVisible
          ? 'pb-40 sm:pb-24 lg:pb-20'
          : ''
      }`}
    >

      {/* HEADER */}

      <header className="border-b border-brand-border">

        <div className="mx-auto flex h-[80px] max-w-[1320px] items-center justify-between gap-5 px-5 sm:px-8 lg:h-[88px] lg:px-12">

          <Link
            href="/"
            aria-label="LearnifyOps Home"
            className="inline-flex items-center gap-4 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/learnify-logo.webp"
              alt="LearnifyOps"
              width={56}
              height={56}
              className="h-12 w-auto object-contain sm:h-14"
            />

            <div className="hidden border-l border-brand-border pl-4 md:block">

              <p className="text-[12px] font-semibold tracking-tight text-brand-obsidian">
                Executive Education
              </p>

              <p className="mt-1 text-[11px] text-brand-muted">
                Admissions & Advisory
              </p>

            </div>
          </Link>

          <Link
            href="/"
            className="group inline-flex min-h-11 items-center gap-2 text-[12px] font-medium text-brand-muted transition-colors hover:text-brand-teal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal sm:text-[13px]"
          >
            <ArrowLeft
              className="h-4 w-4 transition-transform group-hover:-translate-x-1"
              strokeWidth={1.6}
              aria-hidden="true"
            />

            <span className="hidden sm:inline">
              Return to programme overview
            </span>

            <span className="sm:hidden">
              Back to home
            </span>

          </Link>

        </div>

      </header>

      {/* MAIN CONTENT */}

      <main className="flex flex-1 items-center">

        <div className="mx-auto w-full max-w-[1180px] px-5 py-10 sm:px-8 sm:py-14 lg:px-10 lg:py-16">

          <div className="grid items-start gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-stretch lg:gap-20">

            {/* LEFT: CONFIRMATION & PRIMARY ACTION */}

            <section className="flex flex-col justify-center lg:py-8">

              <div
                role="status"
                className="flex items-center gap-2.5 text-brand-teal"
              >
                {hasConfirmedEnquiry && (
                  <CheckCircle2
                    className="h-[22px] w-[22px]"
                    strokeWidth={1.6}
                    aria-hidden="true"
                  />
                )}

                <span className="text-[13px] font-semibold">
                  {hasConfirmedEnquiry
                    ? 'Your enquiry has been received'
                    : 'Doctoral study and honorary recognition'}
                </span>

              </div>

              <h1 className="mt-6 max-w-[610px] font-display text-[38px] font-medium leading-[1.13] tracking-[-0.035em] text-brand-obsidian sm:text-[46px] lg:text-[52px]">

                {receipt ? (
                  <>
                    Thank you for enquiring about{' '}
                    <span className="text-brand-teal-deep">
                      {receipt.programmeInterest}.
                    </span>
                  </>
                ) : (
                  <>
                    Discover your next{' '}
                    <span className="text-brand-teal-deep">
                      academic chapter.
                    </span>
                  </>
                )}

              </h1>

              <p className="mt-6 max-w-[490px] text-[15px] leading-[1.85] text-brand-muted sm:text-[16px]">

                {hasConfirmedEnquiry
                  ? 'An adviser will be in touch to discuss your background and the criteria and next steps for the option you selected.'
                  : 'Our advisers can help you explore DBA and PhD programmes or understand the criteria for honorary recognition.'}

              </p>

              {hasConfirmedEnquiry &&
                SITE_CONFIG.operations
                  .is24HourResponseApproved && (

                <div className="mt-5 flex items-center gap-2 text-[13px] font-medium text-brand-teal">

                  <Clock
                    className="h-4 w-4 shrink-0"
                    strokeWidth={1.7}
                    aria-hidden="true"
                  />

                  <span>Expect a response within 24 hours.</span>

                </div>
              )}

              {/* CONTACT CONVERSION SECTION */}

              <div className="mt-9 max-w-[490px] border-t border-brand-border pt-7 sm:mt-10">

                <h2 className="text-[16px] font-semibold leading-snug tracking-tight text-brand-obsidian">

                  Prefer to speak with an adviser now?

                </h2>

                <p className="mt-2 text-[14px] leading-[1.7] text-brand-muted">

                  Start a conversation on WhatsApp about your enquiry and next steps.

                </p>

                <a
                  href={buildWhatsAppUrl(receipt
                    ? `Hello LearnifyOps, I submitted an enquiry about ${receipt.programmeInterest} and would like to discuss next steps.`
                    : undefined)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    pushDataLayerEvent(
                      'whatsapp_click',
                      { placement: 'thank_you_page' },
                      { requireAnalyticsConsent: true }
                    )
                  }
                  className="group mt-5 flex min-h-[56px] w-full items-center gap-3 rounded-md bg-brand-teal-deep px-5 py-4 text-white transition-colors hover:bg-brand-teal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal focus-visible:ring-offset-4 sm:max-w-[330px]"
                >

                  <WhatsAppIcon className="h-5 w-5 shrink-0" />

                  <span className="flex-1 text-[14px] font-semibold">
                    Speak to an adviser
                  </span>

                  <ArrowUpRight
                    className="h-[18px] w-[18px] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    strokeWidth={1.6}
                    aria-hidden="true"
                  />

                </a>

                <p className="mt-3 text-[12px] leading-relaxed text-brand-muted">

                  Opens WhatsApp. No obligation to enrol.

                </p>

                <div className="mt-6 flex flex-wrap items-baseline gap-x-1.5 gap-y-1 text-[13px] leading-relaxed">

                  <span className="text-brand-muted">
                    Prefer email?
                  </span>

                  <a
                    href={SITE_CONFIG.contact.emailHref}
                    onClick={() =>
                      pushDataLayerEvent(
                        'email_click',
                        { placement: 'thank_you_page' },
                        { requireAnalyticsConsent: true }
                      )
                    }
                    className="break-all font-medium text-brand-teal underline decoration-brand-teal/30 underline-offset-4 transition-colors hover:text-brand-teal-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal"
                  >
                    {SITE_CONFIG.contact.email}
                  </a>

                </div>

              </div>

            </section>

            {/* RIGHT: ADMISSIONS PROCESS */}

            <aside
              aria-labelledby="admissions-process"
              className="relative border-t-[3px] border-brand-teal-deep bg-brand-mist px-6 py-8 sm:px-9 sm:py-10 lg:px-10 lg:py-11"
            >

              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-brand-teal">

                Your profile review

              </p>

              <h2
                id="admissions-process"
                className="mt-3 font-display text-[30px] font-medium leading-tight tracking-[-0.025em] text-brand-obsidian sm:text-[34px]"
              >

                What happens next.

              </h2>

              <ol className="mt-8">

                {NEXT_STEPS.map((item, index) => (

                  <li
                    key={item.step}
                    className={`grid grid-cols-[32px_1fr] gap-4 ${
                      index !== 0
                        ? 'border-t border-brand-border pt-5 sm:pt-6'
                        : ''
                    } ${
                      index !== NEXT_STEPS.length - 1
                        ? 'pb-5 sm:pb-6'
                        : ''
                    }`}
                  >

                    <span
                      aria-hidden="true"
                      className="font-display text-[19px] font-medium leading-7 tracking-tight text-brand-teal"
                    >
                      {item.step}
                    </span>

                    <div>

                      <h3 className="text-[15px] font-semibold leading-7 tracking-tight text-brand-obsidian">

                        {item.title}

                      </h3>

                      <p className="mt-1.5 text-[13px] leading-[1.8] text-brand-muted">

                        {item.detail}

                      </p>

                    </div>

                  </li>

                ))}

              </ol>

              {/* ENQUIRY SUMMARY */}

              {receipt && (

                <div className="mt-8 border-t border-brand-border pt-6">

                  <h3 className="text-[10px] font-semibold uppercase tracking-[0.15em] text-brand-muted">

                    Your enquiry details

                  </h3>

                  <dl className="mt-4 space-y-4">

                    <div>

                      <dt className="text-[12px] text-brand-muted">
                        Reference number
                      </dt>

                      <dd className="mt-1 break-all font-mono text-[12px] font-medium text-brand-obsidian">
                        {receipt.conversionId}
                      </dd>

                    </div>

                    <div>

                      <dt className="text-[12px] text-brand-muted">
                        Enquiry interest
                      </dt>

                      <dd className="mt-1 text-[14px] font-semibold text-brand-obsidian">
                        {receipt.programmeInterest}
                      </dd>

                    </div>

                    {receipt.institutionInterest && (

                      <div>

                        <dt className="text-[12px] text-brand-muted">
                          University preference
                        </dt>

                        <dd className="mt-1 text-[13px] font-medium text-brand-obsidian">
                          {receipt.institutionInterest}
                        </dd>

                      </div>

                    )}

                  </dl>

                </div>

              )}

            </aside>

          </div>

        </div>

      </main>

      {/* FOOTER */}

      <footer className="border-t border-brand-border">

        <div className="mx-auto flex max-w-[1320px] flex-col gap-2 px-5 py-5 text-[11px] text-brand-muted sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12">

          <p>

            © {new Date().getFullYear()} {SITE_CONFIG.brand.legalName}.
            All rights reserved.

          </p>

          <div className="flex items-center gap-3">

            <span>Executive Education & Admissions Advisory</span>

            {SITE_CONFIG.contact.instagramUrl && (
              <a
                href={SITE_CONFIG.contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LearnifyOps on Instagram"
                className="text-brand-muted transition-colors hover:text-brand-teal"
              >
                <InstagramIcon className="h-4 w-4" />
              </a>
            )}

            {SITE_CONFIG.contact.linkedinUrl && (
              <a
                href={SITE_CONFIG.contact.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LearnifyOps on LinkedIn"
                className="text-brand-muted transition-colors hover:text-brand-teal"
              >
                <LinkedInIcon className="h-4 w-4" />
              </a>
            )}

          </div>

        </div>

      </footer>

    </div>
  );
}
