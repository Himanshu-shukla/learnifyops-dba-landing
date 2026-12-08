import React from 'react';
import { SITE_CONFIG } from '@/config/siteConfig';

export function DoctoralJourney() {
  return (
    <section id="curriculum" className="bg-brand-teal py-16 text-white sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-brand-amber">
              DOCTORAL RESEARCH & CURRICULUM JOURNEY
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              From Business Challenges to Doctoral Research.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-white/80">
              An indicative five-stage progression illustrating how executive practitioners transition from
              management frameworks to an original applied dissertation.
            </p>
          </div>
          <div className="lg:col-span-5 lg:text-right">
            <p className="inline-block rounded-2xl border border-white/15 bg-white/10 px-4 py-3 text-left text-xs leading-relaxed text-white/85">
              Illustrative academic framework. Specific modules, milestones, supervisory structure, and defence
              requirements depend on the selected partner institution.
            </p>
          </div>
        </div>

        {/* Horizontal 5-Stage Timeline on Desktop, Vertical on Mobile */}
        <ol className="relative mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-5">
          {SITE_CONFIG.doctoralJourneyStages.map((item) => (
            <li
              key={item.stage}
              className="relative flex flex-col rounded-2xl border border-white/15 bg-brand-forest/70 p-6 backdrop-blur-sm"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-brand-amber font-display text-sm font-bold text-brand-obsidian">
                  {item.stage}
                </span>
                <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-white/55">
                  Stage {item.stage}
                </span>
              </div>
              <h3 className="mt-5 font-display text-lg font-bold text-white">{item.title}</h3>
              <ul className="mt-3 space-y-2 text-xs leading-relaxed text-white/80">
                {item.points.map((pt) => (
                  <li key={pt} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-amber" aria-hidden="true" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
