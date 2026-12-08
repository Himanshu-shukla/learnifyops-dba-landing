'use client';

import React from 'react';
import {
  BookOpen,
  BriefcaseBusiness,
  Globe,
  GraduationCap,
  Laptop,
  Microscope,
} from 'lucide-react';
import { SITE_CONFIG } from '@/config/siteConfig';

const ICON_MAP: Record<string, React.ReactNode> = {
  briefcase: <BriefcaseBusiness className="h-5 w-5" aria-hidden="true" />,
  microscope: <Microscope className="h-5 w-5" aria-hidden="true" />,
  graduation: <GraduationCap className="h-5 w-5" aria-hidden="true" />,
  laptop: <Laptop className="h-5 w-5" aria-hidden="true" />,
  globe: <Globe className="h-5 w-5" aria-hidden="true" />,
  book: <BookOpen className="h-5 w-5" aria-hidden="true" />,
};

export function HighlightsBand() {
  return (
    <>
      {/* Section 3: LearnifyOps Warm-Sand Metric Strip with Dark Obsidian Tiles */}
      <section aria-label="Programme highlights" className="border-b border-brand-border bg-brand-sand py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-brand-teal">
              AT A GLANCE
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-brand-obsidian sm:text-3xl">
              Clarity for a defining professional decision.
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-5 lg:gap-4">
            {SITE_CONFIG.highlightsStrip.map((item) => (
              <div
                key={item.metric}
                className="flex flex-col justify-between rounded-2xl bg-brand-charcoal px-5 py-5 text-white shadow-sm ring-1 ring-white/5"
              >
                <p className="font-display text-xl font-bold tracking-tight text-white sm:text-2xl">
                  {item.metric}
                </p>
                <p className="mt-2 text-xs leading-snug text-white/75">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5 (Positioned in Golden Gate Executive Split Rhythm): Why Pursue a DBA? */}
      <section id="why-dba" className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Editorial Copy + 6 Benefits */}
            <div className="lg:col-span-7">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-brand-teal">
                WHY PURSUE A DBA
              </p>
              <h2 className="mt-2.5 font-display text-3xl font-bold tracking-tight text-brand-obsidian sm:text-4xl">
                Go Beyond Experience. Create Original Business Knowledge.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-brand-muted">
                A Doctor of Business Administration bridges decades of leadership judgement with formal empirical
                research—enabling you to investigate complex strategic challenges with academic rigour.
              </p>

              <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
                {SITE_CONFIG.whyDbaBenefits.map((benefit) => (
                  <div
                    key={benefit.id}
                    className="rounded-2xl border border-brand-border bg-brand-mist/45 p-5 transition hover:border-brand-teal/35 hover:bg-white hover:shadow-subtle-lift"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-mint text-brand-teal">
                      {ICON_MAP[benefit.icon]}
                    </div>
                    <h3 className="mt-3.5 font-display text-base font-bold text-brand-obsidian">
                      {benefit.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-brand-muted">
                      {benefit.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column: Large Executive Research Editorial Photography */}
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-3xl border border-brand-border bg-brand-obsidian shadow-editorial-card">
                <div className="relative aspect-[4/5] w-full">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={SITE_CONFIG.images.doctoralResearch.src}
                    alt={SITE_CONFIG.images.doctoralResearch.alt}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-obsidian/90 via-brand-obsidian/20 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                    <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-brand-amber">
                      APPLIED RESEARCH FOCUS
                    </p>
                    <p className="mt-2 font-display text-xl font-bold leading-snug">
                      Turn live organisational questions into peer-reviewed executive insight.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
