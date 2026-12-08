'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { ArrowRight, CheckCircle2, ChevronDown, Info, University, X } from 'lucide-react';
import { SITE_CONFIG, type DoctoralProgramme, type PartnerInstitution } from '@/config/siteConfig';
import { pushDataLayerEvent } from '@/lib/tracking';

interface PartnerInstitutionsProps {
  onEnquireInstitution: (institutionName: string) => void;
  onEnquireProgramme: (programme: DoctoralProgramme, source: string) => void;
}

const FILTERS = [
  { key: 'all', label: `All institutions (${SITE_CONFIG.partnerInstitutions.length})` },
  { key: 'strategy', label: 'Strategy & Leadership' },
  { key: 'innovation', label: 'Innovation & Tech' },
] as const;

type FilterKey = (typeof FILTERS)[number]['key'];

export function PartnerInstitutions({ onEnquireInstitution, onEnquireProgramme }: PartnerInstitutionsProps) {
  const [showDirectory, setShowDirectory] = useState(false);
  const [activeFilter, setActiveFilter] = useState<FilterKey>('all');
  const [modalInstitution, setModalInstitution] = useState<PartnerInstitution | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (modalInstitution && !dialogRef.current?.open) dialogRef.current?.showModal();
  }, [modalInstitution]);

  const filtered = SITE_CONFIG.partnerInstitutions.filter((inst) =>
    activeFilter === 'all' || inst.category === activeFilter
  );

  return (
    <section id="institutions" aria-labelledby="institutions-title" className="border-y border-brand-border bg-brand-sand/60 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 id="institutions-title" className="font-display text-3xl font-bold tracking-tight text-brand-obsidian sm:text-4xl">
          Institutions and Awarding Arrangements
        </h2>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-brand-muted">
          Confirm who awards the degree or confers the honour, what the institution requires and how the award is recognised for your intended use.
        </p>

        <div className="mt-8 grid gap-5 lg:grid-cols-3">
          {SITE_CONFIG.doctoralPathways.map((pathway) => {
            const isDba = pathway.id === 'dba';
            return (
              <article key={pathway.id} className="flex flex-col rounded-3xl border border-brand-border bg-white p-6 shadow-sm sm:p-8">
                <h3 className="font-display text-xl font-bold text-brand-obsidian">{pathway.shortName}</h3>
                <p className="mb-5 mt-3 text-sm leading-relaxed text-brand-muted">{pathway.institutionGuidance}</p>
                <button
                  type="button"
                  aria-expanded={isDba ? showDirectory : undefined}
                  aria-controls={isDba ? 'dba-institution-directory' : undefined}
                  onClick={() => {
                    if (isDba) setShowDirectory((open) => !open);
                    else onEnquireProgramme(pathway.name, `institutions_${pathway.id}`);
                  }}
                  className="mt-auto inline-flex min-h-11 items-center justify-between gap-2 rounded-xl border border-brand-teal/25 px-4 py-2 text-left text-sm font-semibold text-brand-teal transition hover:bg-brand-mint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal focus-visible:ring-offset-2"
                >
                  {isDba ? 'Compare DBA institutions' : pathway.cta}
                  {isDba ? (
                    <ChevronDown className={`h-4 w-4 shrink-0 ${showDirectory ? 'rotate-180' : ''}`} aria-hidden="true" />
                  ) : (
                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  )}
                </button>
              </article>
            );
          })}
        </div>

        <div id="dba-institution-directory" hidden={!showDirectory} className="mt-10 border-t border-brand-border pt-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <h3 className="font-display text-2xl font-bold tracking-tight text-brand-obsidian">Featured DBA Institutions</h3>
              <p className="mt-2 text-sm text-brand-muted">Explore the research focus and study format of each institution.</p>
            </div>

            <div
              role="group"
              aria-label="Filter partner institutions by research focus"
              className="flex flex-wrap gap-1 self-start rounded-2xl border border-brand-border bg-white p-1.5 shadow-sm lg:self-auto"
            >
              {FILTERS.map(({ key, label }) => (
                <button
                  key={key}
                  type="button"
                  aria-pressed={activeFilter === key}
                  aria-controls="institution-results"
                  onClick={() => setActiveFilter(key)}
                  className={`min-h-11 rounded-xl px-3 text-xs font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal focus-visible:ring-offset-2 ${
                    activeFilter === key
                      ? 'bg-brand-teal text-white'
                      : 'text-brand-muted hover:bg-brand-mint hover:text-brand-obsidian'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <p className="sr-only" role="status">Showing {filtered.length} of {SITE_CONFIG.partnerInstitutions.length} institutions.</p>
          <div id="institution-results" className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:gap-6">
            {filtered.map((inst) => (
              <article
                key={inst.id}
                className="group flex flex-col overflow-hidden rounded-3xl border border-brand-border bg-white shadow-editorial-card transition-shadow hover:shadow-lg focus-within:ring-1 focus-within:ring-brand-teal/30"
              >
                <div className="relative aspect-[16/9] overflow-hidden border-b border-brand-border bg-brand-mist">
                  <Image
                    src={inst.image.src}
                    alt=""
                    fill
                    sizes="(min-width: 1280px) 390px, (min-width: 1024px) 32vw, (min-width: 640px) 48vw, 100vw"
                    style={{ objectPosition: inst.image.position }}
                    className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.035]"
                  />
                </div>
                <div className="flex flex-1 flex-col px-5 pb-5 pt-6 xl:px-6">
                  <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-brand-teal">
                    {inst.categoryLabel}
                  </p>

                  <h4 className="mt-2 text-pretty font-display text-xl font-bold leading-tight tracking-tight text-brand-obsidian xl:text-[22px]/tight">
                    {inst.name}
                  </h4>

                  {inst.location && (
                    <p className="mt-1 text-xs font-medium text-brand-teal">{inst.location}</p>
                  )}

                  <p className="mt-3 text-sm leading-relaxed text-brand-muted">
                    <span className="font-semibold text-brand-ink">Research focus: </span>
                    {inst.researchFocus}
                  </p>
                  <p className="mb-5 mt-2 text-sm leading-relaxed text-brand-muted">
                    {inst.deliverySummary}
                  </p>

                  <div className="mt-auto flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border-t border-brand-border pt-4">
                    <button
                      type="button"
                      aria-label={`Pathway details for ${inst.name}`}
                      aria-haspopup="dialog"
                      onClick={() => {
                        setModalInstitution(inst);
                        pushDataLayerEvent(
                          'cta_click',
                          { cta_label: 'view_institution_details', institution_id: inst.id },
                          { requireAnalyticsConsent: true }
                        );
                      }}
                      className="inline-flex min-h-11 items-center rounded-md text-sm font-semibold text-brand-teal underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal focus-visible:ring-offset-2"
                    >
                      Pathway Details
                    </button>
                    <button
                      type="button"
                      aria-label={`Request info about ${inst.name}`}
                      onClick={() => {
                        onEnquireInstitution(inst.name);
                        pushDataLayerEvent(
                          'cta_click',
                          { cta_label: 'enquire_institution', institution_id: inst.id },
                          { requireAnalyticsConsent: true }
                        );
                      }}
                      className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-brand-teal px-3.5 text-sm font-semibold text-white transition hover:bg-brand-teal-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal focus-visible:ring-offset-2"
                    >
                      <span>Request Info</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-7 flex items-start gap-2.5 text-xs leading-relaxed text-brand-muted">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-brand-teal" aria-hidden="true" />
            <p>
              Images are illustrative. Programme structure, entry criteria and awarding arrangements vary by institution.
              Your adviser can help you review recognition for your intended use.
            </p>
          </div>
        </div>
      </div>

      <dialog
        ref={dialogRef}
        aria-labelledby="institution-modal-title"
        className="max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-xl overflow-auto rounded-3xl border border-brand-border bg-white shadow-2xl backdrop:bg-brand-obsidian/70 backdrop:backdrop-blur-sm"
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
        onClose={() => setModalInstitution(null)}
      >
        {modalInstitution && (
          <div className="p-5 sm:p-8">
            <div className="flex items-start justify-between gap-4 border-b border-brand-border pb-4">
              <div className="flex items-center gap-3.5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-mint text-brand-teal">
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
                onClick={() => dialogRef.current?.close()}
                aria-label="Close institution details"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-brand-muted hover:bg-brand-mist hover:text-brand-obsidian focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal"
              >
                <X className="h-5 w-5" aria-hidden="true" />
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
                onClick={() => dialogRef.current?.close()}
                className="min-h-11 rounded-xl border border-brand-border px-4 text-sm font-semibold text-brand-ink hover:bg-brand-mist focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal focus-visible:ring-offset-2"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  dialogRef.current?.close();
                  onEnquireInstitution(modalInstitution.name);
                }}
                className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-brand-amber px-4 text-sm font-bold text-brand-obsidian hover:bg-brand-amber-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal focus-visible:ring-offset-2"
              >
                <span>Enquire About {modalInstitution.monogram} Pathway</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
