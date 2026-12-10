'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Shield, X } from 'lucide-react';
import { SITE_CONFIG } from '@/config/siteConfig';
import {
  captureAttributionFromUrl,
  ConsentState,
  getStoredConsent,
  persistConsent,
  pushDataLayerEvent,
} from '@/lib/tracking';

interface ConsentContextValue {
  consent: ConsentState;
  isBannerVisible: boolean;
  openPreferences: () => void;
  acceptAll: () => void;
  rejectNonEssential: () => void;
  savePreferences: (analytics: boolean, advertising: boolean) => void;
}

const ConsentContext = createContext<ConsentContextValue | null>(null);

export function useConsent() {
  const ctx = useContext(ConsentContext);
  if (!ctx) throw new Error('useConsent must be used within ConsentProvider');
  return ctx;
}

export function ConsentBanner({ inline = false, className = '' }: { inline?: boolean; className?: string }) {
  const { isBannerVisible, openPreferences, rejectNonEssential, acceptAll } = useConsent();
  if (!isBannerVisible) return null;

  return (
    <div
      role={inline ? 'region' : 'dialog'}
      aria-label="Cookie and privacy preferences"
      className={inline ? `border-y border-brand-border bg-white ${className}` : 'fixed inset-x-0 bottom-0 z-50 border-t border-brand-border bg-white/95 shadow-2xl backdrop-blur-md'}
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div className="flex max-w-3xl items-start gap-3">
          <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-mint text-brand-teal">
            <Shield className="h-4 w-4" aria-hidden="true" />
          </div>
          <p className="text-sm leading-relaxed text-brand-muted">
            We use essential cookies to keep this enquiry experience reliable and optional analytics and
            advertising cookies to measure campaign performance. Read our{' '}
            <Link
              href={SITE_CONFIG.legal.privacyPolicyUrl}
              className="font-medium text-brand-teal underline underline-offset-2 hover:text-brand-teal-deep"
            >
              Privacy Policy
            </Link>
            .
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={openPreferences}
            className="rounded-lg border border-brand-border bg-white px-3.5 py-2 text-xs font-semibold text-brand-ink transition hover:bg-brand-mist focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal"
          >
            Manage Preferences
          </button>
          <button
            type="button"
            onClick={rejectNonEssential}
            className="rounded-lg border border-brand-border bg-brand-mist px-3.5 py-2 text-xs font-semibold text-brand-ink transition hover:bg-brand-border/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal"
          >
            Essential Only
          </button>
          <button
            type="button"
            onClick={acceptAll}
            className="rounded-lg bg-brand-teal px-4 py-2 text-xs font-semibold text-white transition hover:bg-brand-teal-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal focus-visible:ring-offset-2"
          >
            Accept All
          </button>
        </div>
      </div>
    </div>
  );
}

export function ConsentProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [consent, setConsent] = useState<ConsentState>({
    necessary: true,
    analytics: false,
    advertising: false,
    decided: true, // Hydrate silently to prevent layout flash
    updatedAt: null,
  });
  const [mounted, setMounted] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [draftAnalytics, setDraftAnalytics] = useState(false);
  const [draftAdvertising, setDraftAdvertising] = useState(false);

  useEffect(() => {
    const stored = getStoredConsent();
    setConsent(stored);
    setDraftAnalytics(stored.analytics);
    setDraftAdvertising(stored.advertising);
    setMounted(true);

    captureAttributionFromUrl(stored.advertising);
    pushDataLayerEvent('page_view', {
      page_path: window.location.pathname,
      page_title: document.title,
    });
  }, []);

  const applyConsent = (analytics: boolean, advertising: boolean) => {
    const next: ConsentState = {
      necessary: true,
      analytics,
      advertising,
      decided: true,
      updatedAt: new Date().toISOString(),
    };
    setConsent(next);
    setDraftAnalytics(analytics);
    setDraftAdvertising(advertising);
    persistConsent(next);
    captureAttributionFromUrl(advertising);
    setModalOpen(false);
  };

  const isBannerVisible = mounted && !consent.decided;

  return (
    <ConsentContext.Provider
      value={{
        consent,
        isBannerVisible,
        openPreferences: () => {
          setDraftAnalytics(consent.analytics);
          setDraftAdvertising(consent.advertising);
          setModalOpen(true);
        },
        acceptAll: () => applyConsent(true, true),
        rejectNonEssential: () => applyConsent(false, false),
        savePreferences: applyConsent,
      }}
    >
      {children}

      {pathname !== '/' && <ConsentBanner />}

      {/* Cookie Preferences Modal */}
      {modalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cookie-modal-title"
          className="fixed inset-0 z-[60] flex items-center justify-center bg-brand-obsidian/70 p-4 backdrop-blur-sm"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="w-full max-w-lg rounded-3xl border border-brand-border bg-white p-6 shadow-2xl sm:p-7"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-brand-border pb-4">
              <div>
                <h2 id="cookie-modal-title" className="font-display text-xl font-bold text-brand-ink">
                  Cookie & Privacy Preferences
                </h2>
                <p className="mt-1 text-xs text-brand-muted">
                  Aligned with Google Consent Mode v2. You can update these settings at any time.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close cookie preferences"
                className="rounded-lg p-1.5 text-brand-muted transition hover:bg-brand-mist hover:text-brand-ink"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5 space-y-4">
              <div className="flex items-start justify-between gap-4 rounded-2xl border border-brand-border bg-brand-mist/70 p-4">
                <div>
                  <p className="text-sm font-semibold text-brand-ink">Essential Cookies</p>
                  <p className="mt-0.5 text-xs leading-relaxed text-brand-muted">
                    Required for form submission reliability, anti-spam security, and storing your consent choice.
                  </p>
                </div>
                <span className="shrink-0 rounded-full bg-brand-mint px-2.5 py-1 text-[11px] font-semibold text-brand-teal">
                  Always Active
                </span>
              </div>

              <label className="flex cursor-pointer items-start justify-between gap-4 rounded-2xl border border-brand-border p-4 transition hover:border-brand-teal/40">
                <div>
                  <p className="text-sm font-semibold text-brand-ink">Analytics Storage</p>
                  <p className="mt-0.5 text-xs leading-relaxed text-brand-muted">
                    Helps us understand page performance and section engagement without sending raw personal data.
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={draftAnalytics}
                  onChange={(e) => setDraftAnalytics(e.target.checked)}
                  className="mt-1 h-4 w-4 rounded border-brand-border text-brand-teal focus:ring-brand-teal"
                />
              </label>

              <label className="flex cursor-pointer items-start justify-between gap-4 rounded-2xl border border-brand-border p-4 transition hover:border-brand-teal/40">
                <div>
                  <p className="text-sm font-semibold text-brand-ink">Advertising & Attribution Storage</p>
                  <p className="mt-0.5 text-xs leading-relaxed text-brand-muted">
                    Enables Google Ads click identifier capture (GCLID/GBRAID/WBRAID) and deduplicated conversion measurement.
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={draftAdvertising}
                  onChange={(e) => setDraftAdvertising(e.target.checked)}
                  className="mt-1 h-4 w-4 rounded border-brand-border text-brand-teal focus:ring-brand-teal"
                />
              </label>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-end gap-2.5 border-t border-brand-border pt-4">
              <button
                type="button"
                onClick={() => applyConsent(false, false)}
                className="rounded-xl border border-brand-border px-4 py-2.5 text-xs font-semibold text-brand-ink transition hover:bg-brand-mist"
              >
                Essential Only
              </button>
              <button
                type="button"
                onClick={() => applyConsent(draftAnalytics, draftAdvertising)}
                className="rounded-xl bg-brand-teal px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-brand-teal-deep"
              >
                Save Preferences
              </button>
            </div>
          </div>
        </div>
      )}
    </ConsentContext.Provider>
  );
}
