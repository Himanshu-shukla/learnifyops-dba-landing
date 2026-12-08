'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Activity, AlertTriangle, Bug, X } from 'lucide-react';
import { SITE_CONFIG } from '@/config/siteConfig';
import { useConsent } from '@/components/ConsentManager';
import { getCapturedAttribution, TrackedEventLog } from '@/lib/tracking';

interface QaInspectorProps {
  qaPreviewVerifiedPricing: boolean;
  onTogglePreviewPricing: () => void;
  qaSimulateError: boolean;
  onToggleSimulateError: () => void;
}

export function QaInspector({
  qaPreviewVerifiedPricing,
  onTogglePreviewPricing,
  qaSimulateError,
  onToggleSimulateError,
}: QaInspectorProps) {
  const { consent } = useConsent();
  const [open, setOpen] = useState(false);
  const [events, setEvents] = useState<TrackedEventLog[]>([]);

  const enabled =
    process.env.NEXT_PUBLIC_SHOW_QA_INSPECTOR === 'true' || process.env.NODE_ENV !== 'production';

  useEffect(() => {
    if (!enabled) return;
    setEvents(window.__learnifyOpsEventBus || []);

    const handler = (e: Event) => {
      const detail = (e as CustomEvent<TrackedEventLog>).detail;
      if (detail) {
        setEvents((prev) => [detail, ...prev].slice(0, 30));
      }
    };
    window.addEventListener('learnifyops:tracking', handler);
    return () => window.removeEventListener('learnifyops:tracking', handler);
  }, [enabled]);

  if (!enabled) return null;

  const attribution = typeof window !== 'undefined' ? getCapturedAttribution(consent.advertising) : null;

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="fixed bottom-5 left-4 z-30 inline-flex items-center gap-2 rounded-full border border-brand-border bg-brand-obsidian/90 px-3.5 py-2 text-[11px] font-semibold text-white shadow-lg backdrop-blur-md transition hover:bg-brand-teal"
      >
        <Bug className="h-3.5 w-3.5 text-brand-amber" aria-hidden="true" />
        <span>QA Inspector</span>
      </button>

      {open && (
        <aside
          aria-label="Agency QA and Tracking Inspector"
          className="fixed inset-y-0 left-0 z-[70] flex w-full max-w-md flex-col border-r border-brand-border bg-white shadow-2xl"
        >
          <div className="flex items-center justify-between border-b border-brand-border bg-brand-obsidian px-5 py-4 text-white">
            <div className="flex items-center gap-2">
              <Activity className="h-4 w-4 text-brand-amber" />
              <h2 className="font-display text-sm font-bold">QA & Tracking Inspector</h2>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close QA Inspector"
              className="rounded p-1 text-white/70 hover:bg-white/10 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="flex-1 space-y-6 overflow-y-auto p-5 text-xs">
            {/* Test Controls */}
            <div className="space-y-2.5 rounded-2xl border border-brand-border bg-brand-mist/60 p-4">
              <p className="font-bold uppercase tracking-wider text-brand-teal">Simulation Toggles</p>
              <label className="flex cursor-pointer items-center justify-between gap-2">
                <span className="text-brand-ink">Preview Verified Pricing Layout</span>
                <input
                  type="checkbox"
                  checked={qaPreviewVerifiedPricing}
                  onChange={onTogglePreviewPricing}
                  className="h-4 w-4 rounded text-brand-teal"
                />
              </label>
              <label className="flex cursor-pointer items-center justify-between gap-2">
                <span className="text-brand-ink">Simulate 503 Server Error on Submit</span>
                <input
                  type="checkbox"
                  checked={qaSimulateError}
                  onChange={onToggleSimulateError}
                  className="h-4 w-4 rounded text-brand-teal"
                />
              </label>
              <div className="pt-2">
                <Link
                  href="/thank-you"
                  className="inline-block font-semibold text-brand-teal underline underline-offset-2"
                >
                  Test Direct /thank-you Visit (Deduplication Guard)
                </Link>
              </div>
            </div>

            {/* Production Launch Blockers */}
            <div className="space-y-2">
              <p className="flex items-center gap-1.5 font-bold uppercase tracking-wider text-amber-700">
                <AlertTriangle className="h-3.5 w-3.5" />
                <span>Production Launch Blockers ({SITE_CONFIG.launchBlockers.length})</span>
              </p>
              <ul className="space-y-2">
                {SITE_CONFIG.launchBlockers.map((b) => (
                  <li key={b.id} className="rounded-xl border border-amber-200 bg-amber-50 p-3">
                    <p className="font-semibold text-amber-950">{b.label}</p>
                    <p className="mt-0.5 text-[11px] text-amber-900/80">{b.detail}</p>
                  </li>
                ))}
              </ul>
            </div>

            {/* Consent & Attribution Snapshot */}
            <div className="rounded-2xl border border-brand-border p-4">
              <p className="font-bold uppercase tracking-wider text-brand-teal">Consent Mode v2 & Attribution</p>
              <pre className="mt-2 overflow-x-auto rounded-lg bg-brand-obsidian p-3 text-[11px] text-emerald-300">
                {JSON.stringify(
                  {
                    analytics_storage: consent.analytics ? 'granted' : 'denied',
                    ad_storage: consent.advertising ? 'granted' : 'denied',
                    utm_source: attribution?.utm_source || null,
                    utm_campaign: attribution?.utm_campaign || null,
                    gclid: attribution?.gclid || null,
                  },
                  null,
                  2
                )}
              </pre>
            </div>

            {/* Live dataLayer Log */}
            <div>
              <p className="font-bold uppercase tracking-wider text-brand-teal">
                Live dataLayer Events (Zero PII Enforced)
              </p>
              <div className="mt-2 space-y-2">
                {events.length === 0 ? (
                  <p className="text-brand-muted">Interact with CTAs, FAQs, or form fields to inspect events.</p>
                ) : (
                  events.map((ev) => (
                    <div key={ev.id} className="rounded-xl border border-brand-border bg-brand-mist/40 p-3">
                      <div className="flex items-center justify-between">
                        <span className="font-mono font-bold text-brand-teal">{ev.event}</span>
                        <span className="text-[10px] text-brand-muted">
                          {ev.timestamp.slice(11, 19)}
                        </span>
                      </div>
                      <pre className="mt-1.5 overflow-x-auto text-[10px] text-brand-ink">
                        {JSON.stringify(ev.payload, null, 2)}
                      </pre>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </aside>
      )}
    </>
  );
}
