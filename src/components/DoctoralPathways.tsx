'use client';

import React from 'react';
import { ArrowRight } from 'lucide-react';
import { SITE_CONFIG, type DoctoralProgramme } from '@/config/siteConfig';

interface DoctoralPathwaysProps {
  onEnquire: (programme: DoctoralProgramme, source: string) => void;
}

export function DoctoralPathways({ onEnquire }: DoctoralPathwaysProps) {
  return (
    <section id="programme-overview" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="font-display text-3xl font-bold tracking-tight text-brand-obsidian sm:text-4xl">
          Compare the Three Pathways
        </h2>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-brand-muted">
          Explore a professional doctorate in business, a research doctorate in your discipline or honorary recognition for distinguished contributions.
        </p>

        <div className="mt-8 grid gap-5 lg:grid-cols-3">
          {SITE_CONFIG.doctoralPathways.map((pathway) => (
            <article
              key={pathway.id}
              className="flex flex-col rounded-3xl border border-brand-border border-t-4 border-t-brand-teal bg-brand-mist/40 p-6 shadow-editorial-card sm:p-8"
            >
              <p className="text-xs font-semibold text-brand-teal">{pathway.awardType}</p>
              <h3 className="mt-2 font-display text-xl font-bold text-brand-obsidian">
                {pathway.name}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-brand-muted">{pathway.description}</p>
              <dl className="mt-5 flex-1 space-y-4 border-t border-brand-border pt-5 text-sm leading-relaxed">
                <div>
                  <dt className="font-semibold text-brand-obsidian">Who it suits</dt>
                  <dd className="mt-1 text-brand-muted">{pathway.profile}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-brand-obsidian">Outcome</dt>
                  <dd className="mt-1 text-brand-muted">{pathway.outcome}</dd>
                </div>
              </dl>
              <button
                type="button"
                onClick={() => onEnquire(pathway.name, `pathway_${pathway.id}`)}
                className="mt-6 inline-flex min-h-11 items-center justify-between gap-2 rounded-xl bg-brand-teal px-4 py-3 text-left text-sm font-semibold text-white transition hover:bg-brand-teal-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal focus-visible:ring-offset-2"
              >
                {pathway.cta}
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
