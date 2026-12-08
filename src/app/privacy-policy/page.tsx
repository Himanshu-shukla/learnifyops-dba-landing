import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, AlertTriangle } from 'lucide-react';
import { SITE_CONFIG } from '@/config/siteConfig';
import { LearnifyOpsLogo } from '@/components/Icons';

export const metadata: Metadata = {
  title: 'Privacy Policy & GDPR Notice | LearnifyOps',
  robots: { index: false, follow: false },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-brand-mist text-brand-ink">
      <header className="border-b border-brand-border bg-white">
        <div className="mx-auto flex h-16 max-w-4xl items-center justify-between px-4 sm:px-6">
          <Link href="/">
            <LearnifyOpsLogo theme="dark" />
          </Link>
          <Link href="/" className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-teal hover:underline">
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to DBA Landing Page</span>
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
        <div className="rounded-3xl border border-brand-border bg-white p-8 shadow-sm sm:p-10">
          <div className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-xs leading-relaxed text-amber-950">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
            <p>
              <strong>Production Launch Blocker:</strong> Replace this development placeholder with the legally
              approved LearnifyOps Privacy Policy & UK GDPR / Data Protection Notice before launching paid Google
              Ads campaigns.
            </p>
          </div>

          <h1 className="mt-6 font-display text-3xl font-bold text-brand-obsidian">
            Privacy Policy & Data Protection Notice
          </h1>
          <p className="mt-2 text-xs text-brand-muted">
            Policy Version: {SITE_CONFIG.legal.privacyPolicyVersion} · Entity: {SITE_CONFIG.brand.legalName}
          </p>

          <div className="mt-6 space-y-4 text-sm leading-relaxed text-brand-muted">
            <p>
              When you submit a DBA profile review enquiry on <strong>dba.learnifyops.com</strong>, we collect
              your name, email address, telephone/WhatsApp number, programme enquiry selection, and consent status
              solely to provide admissions guidance and respond to your enquiry.
            </p>
            <p>
              Optional analytics and advertising measurement cookies remain disabled until you grant consent via
              our Cookie Preferences banner. No raw personal data is forwarded to GA4 or advertising dataLayer
              events.
            </p>
            <p>
              For data access, correction, or erasure requests, contact{' '}
              <a href={SITE_CONFIG.contact.emailHref} className="font-semibold text-brand-teal underline">
                {SITE_CONFIG.contact.email}
              </a>
              .
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
