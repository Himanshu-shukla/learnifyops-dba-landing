'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowUpRight, Mail, Phone } from 'lucide-react';
import { SITE_CONFIG } from '@/config/siteConfig';
import { InstagramIcon, LinkedInIcon } from '@/components/Icons';
import { LearnifyOpsLogo } from '@/components/LearnifyOpsLogo';
import { useConsent } from '@/components/ConsentManager';
import { pushDataLayerEvent } from '@/lib/tracking';

export function Footer() {
  const { openPreferences } = useConsent();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brand-forest text-white">
      {/* Legal & Academic Disclaimer Band */}
      <div className="border-b border-white/10 bg-brand-obsidian/45">
        <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6 lg:px-8">
          <p className="text-xs leading-relaxed text-white/70">
            <strong className="font-semibold text-white/90">Important Disclosure:</strong>{' '}
            {SITE_CONFIG.brand.awardingDisclosure} Ask your adviser about the institution’s requirements, awarding
            arrangements and recognition for your intended use.
          </p>
        </div>
      </div>

      {/* Main 4-Column Corporate Footer */}
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Column 1: Brand Identity */}
          <div className="lg:col-span-1">
            <a
              href="#top"
              aria-label="LearnifyOps Doctoral Enquiries Home"
              className="inline-flex items-center rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-amber"
            >
              <LearnifyOpsLogo className="h-11" />
            </a>
            <p className="mt-4 text-xs leading-relaxed text-white/70">
              {SITE_CONFIG.brand.tagline}
            </p>
            <a
              href={SITE_CONFIG.brand.mainWebsiteUrl}
              className="mt-3 inline-flex items-center gap-1 rounded text-sm font-medium text-white underline underline-offset-4 transition hover:text-brand-amber focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-amber"
            >
              Visit learnifyops.com
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          {/* Column 2: Corporate Entity */}
          <div>
            <h3 className="font-display text-xs font-bold uppercase tracking-[0.14em] text-brand-amber">
              Corporate Details
            </h3>
            <dl className="mt-4 space-y-2.5 text-xs text-white/75">
              <div>
                <dt className="text-white/50">Legal Entity</dt>
                <dd className="font-medium text-white">{SITE_CONFIG.brand.legalName}</dd>
              </div>
              {SITE_CONFIG.brand.companyRegistrationNumber && (
                <div>
                  <dt className="text-white/50">Company Registration</dt>
                  <dd>{SITE_CONFIG.brand.companyRegistrationNumber}</dd>
                </div>
              )}
              {SITE_CONFIG.brand.registeredAddress && (
                <div>
                  <dt className="text-white/50">Registered Office</dt>
                  <dd>{SITE_CONFIG.brand.registeredAddress}</dd>
                </div>
              )}
            </dl>
          </div>

          {/* Column 3: Admissions Contact */}
          <div>
            <h3 className="font-display text-xs font-bold uppercase tracking-[0.14em] text-brand-amber">
              Admissions Contact
            </h3>
            <ul className="mt-4 space-y-3 text-xs text-white/80">
              <li>
                <a
                  href={SITE_CONFIG.contact.emailHref}
                  onClick={() =>
                    pushDataLayerEvent('email_click', { placement: 'footer' }, { requireAnalyticsConsent: true })
                  }
                  className="inline-flex items-center gap-2 transition hover:text-brand-amber"
                >
                  <Mail className="h-4 w-4 text-brand-amber" aria-hidden="true" />
                  <span>{SITE_CONFIG.contact.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.contact.phoneHref}
                  onClick={() =>
                    pushDataLayerEvent('phone_click', { placement: 'footer' }, { requireAnalyticsConsent: true })
                  }
                  className="inline-flex items-center gap-2 transition hover:text-brand-amber"
                >
                  <Phone className="h-4 w-4 text-brand-amber" aria-hidden="true" />
                  <span>{SITE_CONFIG.contact.phoneDisplay}</span>
                </a>
              </li>
            </ul>

            {(SITE_CONFIG.contact.linkedinUrl || SITE_CONFIG.contact.instagramUrl) && (
              <div className="mt-5 flex items-center gap-3">
                {SITE_CONFIG.contact.linkedinUrl && (
                  <a
                    href={SITE_CONFIG.contact.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LearnifyOps on LinkedIn"
                    className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 text-white transition hover:bg-brand-amber hover:text-brand-obsidian"
                  >
                    <LinkedInIcon className="h-4 w-4" />
                  </a>
                )}
                {SITE_CONFIG.contact.instagramUrl && (
                  <a
                    href={SITE_CONFIG.contact.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LearnifyOps on Instagram"
                    className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 text-white transition hover:bg-brand-amber hover:text-brand-obsidian"
                  >
                    <InstagramIcon className="h-4 w-4" />
                  </a>
                )}
              </div>
            )}
          </div>

          {/* Column 4: Governance & Legal */}
          <div>
            <h3 className="font-display text-xs font-bold uppercase tracking-[0.14em] text-brand-amber">
              Legal & Privacy
            </h3>
            <ul className="mt-4 space-y-2.5 text-xs text-white/80">
              <li>
                <Link href={SITE_CONFIG.legal.privacyPolicyUrl} className="transition hover:text-brand-amber">
                  Privacy Policy & GDPR Notice
                </Link>
              </li>
              <li>
                <Link href={SITE_CONFIG.legal.termsUrl} className="transition hover:text-brand-amber">
                  Terms and Conditions
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={openPreferences}
                  className="transition hover:text-brand-amber focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-amber rounded"
                >
                  Cookie Preferences
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/55 sm:flex-row">
          <p>
            &copy; {currentYear} {SITE_CONFIG.brand.legalName}. All rights reserved.
          </p>
          <p>Doctoral Study &amp; Honorary Recognition Enquiries</p>
        </div>
      </div>
    </footer>
  );
}
