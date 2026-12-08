'use client';

import React, { useState } from 'react';
import { ArrowRight, BriefcaseBusiness, CheckCircle2 } from 'lucide-react';
import { SITE_CONFIG } from '@/config/siteConfig';

interface CandidateProfilesProps {
  onScrollToForm: (source: string) => void;
}

export function CandidateProfiles({ onScrollToForm }: CandidateProfilesProps) {
  const [selectedId, setSelectedId] = useState(SITE_CONFIG.candidateProfiles[0].id);
  const activeProfile =
    SITE_CONFIG.candidateProfiles.find((p) => p.id === selectedId) || SITE_CONFIG.candidateProfiles[0];

  return (
    <section id="who-should-apply" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-brand-teal">
            WHO SHOULD APPLY
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-brand-obsidian sm:text-4xl">
            Designed for Professionals Ready for Their Next Chapter.
          </h2>
          <p className="mt-3 text-base leading-relaxed text-brand-muted">
            Select a leadership profile below to see how applied doctoral research aligns with your career context.
            Note that admissions eligibility depends on each institution’s academic and experience requirements.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Interactive Profile Directory List */}
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:col-span-6 lg:grid-cols-1">
            {SITE_CONFIG.candidateProfiles.map((profile) => {
              const isSelected = profile.id === activeProfile.id;
              return (
                <button
                  key={profile.id}
                  type="button"
                  onClick={() => setSelectedId(profile.id)}
                  aria-pressed={isSelected}
                  className={`flex items-center justify-between gap-4 rounded-2xl border px-5 py-4 text-left transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal ${
                    isSelected
                      ? 'border-brand-teal bg-brand-teal text-white shadow-sm'
                      : 'border-brand-border bg-brand-mist/50 text-brand-obsidian hover:border-brand-teal/40 hover:bg-white'
                  }`}
                >
                  <div>
                    <p className="font-display text-sm font-bold sm:text-base">{profile.title}</p>
                    <p
                      className={`mt-0.5 text-xs ${
                        isSelected ? 'text-white/75' : 'text-brand-muted'
                      }`}
                    >
                      {profile.subtitle}
                    </p>
                  </div>
                  <ArrowRight
                    className={`h-4 w-4 shrink-0 transition-transform ${
                      isSelected ? 'translate-x-0.5 text-brand-amber' : 'text-brand-muted'
                    }`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>

          {/* Selected Profile Editorial Detail Card */}
          <div className="lg:col-span-6">
            <div className="flex h-full flex-col justify-between rounded-3xl border border-brand-border bg-brand-mist/45 p-7 sm:p-9">
              <div>
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-mint text-brand-teal">
                  <BriefcaseBusiness className="h-6 w-6" aria-hidden="true" />
                </div>
                <p className="mt-5 text-[11px] font-bold uppercase tracking-[0.14em] text-brand-teal">
                  {activeProfile.subtitle}
                </p>
                <h3 className="mt-1 font-display text-2xl font-bold text-brand-obsidian">
                  {activeProfile.title}
                </h3>
                <p className="mt-4 text-base leading-relaxed text-brand-ink">
                  {activeProfile.relevance}
                </p>

                <div className="mt-6 rounded-2xl border border-brand-border bg-white p-5">
                  <p className="flex items-start gap-2.5 text-sm leading-relaxed text-brand-muted">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-teal" aria-hidden="true" />
                    <span>{activeProfile.researchAngle}</span>
                  </p>
                </div>

                {/* Supporting Visual */}
                <div className="mt-6 overflow-hidden rounded-2xl border border-brand-border">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={SITE_CONFIG.images.researchMethodology.src}
                    alt={SITE_CONFIG.images.researchMethodology.alt}
                    loading="lazy"
                    className="h-44 w-full object-cover"
                  />
                </div>
              </div>

              <div className="mt-7 border-t border-brand-border pt-5">
                <button
                  type="button"
                  onClick={() => onScrollToForm(`profile_cta_${activeProfile.id}`)}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand-amber px-6 py-3.5 text-sm font-bold text-brand-obsidian transition hover:bg-brand-amber-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal focus-visible:ring-offset-2"
                >
                  <span>Find Out Whether a DBA Is Right for You</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
