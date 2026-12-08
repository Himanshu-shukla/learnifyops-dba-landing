import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, AlertTriangle } from 'lucide-react';
import { SITE_CONFIG } from '@/config/siteConfig';
import { LearnifyOpsLogo } from '@/components/Icons';

export const metadata: Metadata = {
  title: 'Terms and Conditions | LearnifyOps',
  robots: { index: false, follow: false },
};

export default function TermsPage() {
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
              approved LearnifyOps Terms and Conditions before routing live paid advertising traffic.
            </p>
          </div>

          <h1 className="mt-6 font-display text-3xl font-bold text-brand-obsidian">Terms and Conditions</h1>
          <p className="mt-2 text-xs text-brand-muted">Entity: {SITE_CONFIG.brand.legalName}</p>

          <div className="mt-6 space-y-4 text-sm leading-relaxed text-brand-muted">
            <p>{SITE_CONFIG.brand.awardingDisclosure}</p>
            <p>
              Submitting an enquiry on this portal initiates an informational profile review and does not constitute
              an offer of admission or a binding enrolment contract. Admission eligibility, academic progression,
              tuition, and degree awarding remain subject to the policies of the chosen partner institution.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
