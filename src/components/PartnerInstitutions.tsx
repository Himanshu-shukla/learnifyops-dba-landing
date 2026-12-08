'use client';

import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Info, University, X } from 'lucide-react';
import { PartnerInstitution, SITE_CONFIG } from '@/config/siteConfig';
import { pushDataLayerEvent } from '@/lib/tracking';

interface PartnerInstitutionsProps {
  onEnquireInstitution: (institutionName: string) => void;
}

type TabKey = 'all' | 'strategy' | 'innovation';

export function PartnerInstitutions({ onEnquireInstitution }: PartnerInstitutionsProps) {
  const [activeTab, setActiveTab] = useState<TabKey>('all');
  const [modalInstitution, setModalInstitution] = useState<PartnerInstitution | null>(null);

  const filtered = SITE_CONFIG.partnerInstitutions.filter((inst) =>
    activeTab === 'all' ? true : inst.category === activeTab
  );

  return (
    <section id="institutions" className="border-y border-brand-border bg-brand-mist py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-brand-teal">
              INTERNATIONAL PARTNER NETWORK
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-brand-obsidian sm:text-4xl">
              Explore International DBA Pathways
            </h2>
            <p className="mt-3 text-base leading-relaxed text-brand-muted">
              Compare institutional options, research interests, delivery formats, and admissions requirements
              before selecting the right doctoral pathway.
            </p>
          </div>

          {/* Golden Gate-Inspired Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter partner institutions by research focus"
            className="inline-flex rounded-xl border border-brand-border bg-white p-1 shadow-sm"
          >
            {(
              [
                { key: 'all', label: 'All Institutions (6)' },
                { key: 'strategy', label: 'Strategy & Leadership' },
                { key: 'innovation', label: 'Innovation & Tech' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.key}
                role="tab"
                type="button"
                aria-selected={activeTab === tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal ${
                  activeTab === tab.key
                    ? 'bg-brand-teal text-white shadow-sm'
                    : 'text-brand-muted hover:text-brand-obsidian'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* 3x2 Restrained Academic Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((inst) => (
            <article
              key={inst.id}
              className="flex flex-col justify-between rounded-3xl border border-brand-border bg-white p-6 transition hover:border-brand-teal/40 hover:shadow-subtle-lift"
            >
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-brand-teal/20 bg-brand-mint font-display text-sm font-bold tracking-tight text-brand-teal">
                    {inst.monogram}
                  </div>
                  <span className="rounded-full bg-brand-mist px-3 py-1 text-[11px] font-semibold text-brand-muted">
                    {inst.categoryLabel}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-xl font-bold text-brand-obsidian">
                  {inst.name}
                </h3>

                {inst.location && (
                  <p className="mt-1 text-xs font-medium text-brand-teal">{inst.location}</p>
                )}

                <p className="mt-3 text-sm leading-relaxed text-brand-muted">
                  <span className="font-semibold text-brand-ink">Research focus: </span>
                  {inst.researchFocus}
                </p>
                <p className="mt-2.5 text-xs leading-relaxed text-brand-muted">
                  {inst.deliverySummary}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between gap-3 border-t border-brand-border pt-4">
                <button
                  type="button"
                  onClick={() => {
                    setModalInstitution(inst);
                    pushDataLayerEvent(
                      'cta_click',
                      { cta_label: 'view_institution_details', institution_id: inst.id },
                      { requireAnalyticsConsent: true }
                    );
                  }}
                  className="text-xs font-semibold text-brand-teal underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal rounded"
                >
                  Pathway Details
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onEnquireInstitution(inst.name);
                    pushDataLayerEvent(
                      'cta_click',
                      { cta_label: 'enquire_institution', institution_id: inst.id },
                      { requireAnalyticsConsent: true }
                    );
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-brand-teal px-4 py-2 text-xs font-semibold text-white transition hover:bg-brand-teal-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal focus-visible:ring-offset-2"
                >
                  <span>Request Info</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Institutional Variance & Recognition Clarification */}
        <div className="mt-8 flex items-start gap-3 rounded-2xl border border-brand-border bg-white p-4 text-xs leading-relaxed text-brand-muted">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-brand-teal" aria-hidden="true" />
          <p>
            <strong className="font-semibold text-brand-ink">Institutional Transparency Notice:</strong>{' '}
            Programme structure, awarding arrangements, fees, study duration, entry criteria, and academic or
            professional recognition vary by institution and jurisdiction. Specific institutional standing and
            awarding details are reviewed transparently during your 1:1 profile consultation.
          </p>
        </div>
      </div>

      {/* Accessible Institution Detail Modal */}
      {modalInstitution && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="institution-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-brand-obsidian/70 p-4 backdrop-blur-sm"
          onClick={() => setModalInstitution(null)}
        >
          <div
            className="w-full max-w-xl rounded-3xl border border-brand-border bg-white p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-brand-border pb-4">
              <div className="flex items-center gap-3.5">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-mint text-brand-teal">
                  <University className="h-6 w-6" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-brand-teal">
                    {modalInstitution.categoryLabel}
                  </p>
                  <h3 id="institution-modal-title" className="font-display text-2xl font-bold text-brand-obsidian">
                    {modalInstitution.name}
                  </h3>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setModalInstitution(null)}
                aria-label="Close institution details"
                className="rounded-lg p-1.5 text-brand-muted hover:bg-brand-mist hover:text-brand-obsidian"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5 space-y-4">
              <p className="text-sm leading-relaxed text-brand-ink">
                <strong className="font-semibold">Primary Research Focus:</strong>{' '}
                {modalInstitution.researchFocus}
              </p>

              <ul className="space-y-2.5">
                {modalInstitution.highlights.map((hl) => (
                  <li key={hl} className="flex items-start gap-2.5 text-sm text-brand-muted">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-teal" aria-hidden="true" />
                    <span>{hl}</span>
                  </li>
                ))}
              </ul>

              <div className="rounded-2xl border border-brand-border bg-brand-sand/70 p-4 text-xs leading-relaxed text-brand-muted">
                {modalInstitution.recognitionNote}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-end gap-3 border-t border-brand-border pt-4">
              <button
                type="button"
                onClick={() => setModalInstitution(null)}
                className="rounded-xl border border-brand-border px-4 py-2.5 text-xs font-semibold text-brand-ink hover:bg-brand-mist"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  const name = modalInstitution.name;
                  setModalInstitution(null);
                  onEnquireInstitution(name);
                }}
                className="inline-flex items-center gap-2 rounded-xl bg-brand-amber px-5 py-2.5 text-xs font-bold text-brand-obsidian hover:bg-brand-amber-hover"
              >
                <span>Enquire About {modalInstitution.monogram} Pathway</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
