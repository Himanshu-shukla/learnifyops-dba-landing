'use client';

import React from 'react';
import { ArrowRight } from 'lucide-react';
import { SITE_CONFIG } from '@/config/siteConfig';

interface ComparisonAndOverviewProps {
  onScrollToForm: (source: string) => void;
}

export function ComparisonAndOverview({ onScrollToForm }: ComparisonAndOverviewProps) {
  return (
    <section id="programme-overview" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Signature LearnifyOps Deep-Teal Angled Split Feature Banner */}
        <div className="overflow-hidden rounded-3xl bg-brand-teal text-white shadow-editorial-card">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="flex flex-col justify-center p-8 sm:p-10 lg:col-span-6 lg:p-12">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-brand-amber">
                FEATURED PATHWAY
              </p>
              <h2 className="mt-3 font-display text-2xl font-bold leading-tight sm:text-3xl lg:text-4xl">
                Build research that changes how business moves.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-white/80 sm:text-base">
                Compare flexible international DBA pathways built around executive calendars, structured research
                supervision, and transparent institutional guidance.
              </p>
              <div className="mt-6">
                <button
                  type="button"
                  onClick={() => onScrollToForm('featured_pathway_banner')}
                  className="inline-flex items-center gap-2 rounded-xl bg-brand-amber px-5 py-3 text-xs font-bold text-brand-obsidian transition hover:bg-brand-amber-hover sm:text-sm"
                >
                  <span>Check My DBA Eligibility</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
            <div className="relative min-h-[240px] lg:col-span-6">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={SITE_CONFIG.images.professionalCommunity.src}
                alt={SITE_CONFIG.images.professionalCommunity.alt}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Programme Overview Compact Information Panel */}
        <div className="mt-16 sm:mt-20">
          <div className="max-w-2xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-brand-teal">
              PROGRAMME OVERVIEW
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-brand-obsidian">
              Structured Around Working Professionals
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 divide-y divide-brand-border overflow-hidden rounded-3xl border border-brand-border bg-brand-mist/40 md:grid-cols-3 md:divide-x md:divide-y-0">
            {SITE_CONFIG.programmeOverviewRows.map((row, idx) => (
              <div
                key={row.label}
                className={`p-5 sm:p-6 ${idx >= 3 ? 'md:border-t md:border-brand-border' : ''}`}
              >
                <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-brand-teal">
                  {row.label}
                </p>
                <p className="mt-1.5 text-sm font-semibold leading-snug text-brand-obsidian">
                  {row.value}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Golden Gate-Inspired Full-Width Emerald-Header Comparison Table: DBA vs PhD */}
        <div className="mt-16 sm:mt-20">
          <div className="max-w-2xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-brand-teal">
              DOCTORAL COMPARISON
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-brand-obsidian">
              Executive DBA vs. Traditional PhD
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-brand-muted">
              Understand how an applied Doctor of Business Administration compares with a research-intensive PhD.
            </p>
          </div>

          <div className="mt-7 overflow-x-auto rounded-3xl border border-brand-border bg-white shadow-sm">
            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
              <thead>
                <tr className="bg-brand-teal text-white">
                  <th scope="col" className="px-6 py-4 font-display text-xs font-bold uppercase tracking-[0.12em]">
                    Dimension
                  </th>
                  <th scope="col" className="px-6 py-4 font-display text-xs font-bold uppercase tracking-[0.12em]">
                    Doctor of Business Administration (DBA)
                  </th>
                  <th scope="col" className="px-6 py-4 font-display text-xs font-bold uppercase tracking-[0.12em] text-white/85">
                    Traditional PhD in Business
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-brand-border">
                {SITE_CONFIG.dbaVsPhdRows.map((row, index) => (
                  <tr
                    key={row.dimension}
                    className={index % 2 === 0 ? 'bg-white' : 'bg-brand-mist/50'}
                  >
                    <th scope="row" className="px-6 py-4 font-semibold text-brand-obsidian align-top">
                      {row.dimension}
                    </th>
                    <td className="px-6 py-4 font-medium text-brand-ink align-top">
                      {row.dba}
                    </td>
                    <td className="px-6 py-4 text-brand-muted align-top">{row.phd}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
