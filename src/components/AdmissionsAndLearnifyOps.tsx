import React from 'react';
import { CheckCircle2, Info } from 'lucide-react';
import { SITE_CONFIG } from '@/config/siteConfig';

export function AdmissionsAndLearnifyOps() {
  return (
    <>
      {/* Section 10: Five-Step Admissions Process */}
      <section id="admissions" className="border-y border-brand-border bg-brand-mist py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-brand-teal">
                ADMISSIONS PROCESS
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-brand-obsidian sm:text-4xl">
                Your Doctoral Journey Starts with a Conversation.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-brand-muted sm:text-base">
                A clear, consultative five-step process designed to give you full institutional clarity before
                submitting a formal application.
              </p>

              <div className="mt-7 overflow-hidden rounded-3xl border border-brand-border bg-white shadow-editorial-card">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={SITE_CONFIG.images.admissionsConsultation.src}
                  alt={SITE_CONFIG.images.admissionsConsultation.alt}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>

              <p className="mt-4 text-xs leading-relaxed text-brand-muted">
                Final admission decisions remain solely subject to the formal academic requirements of the selected
                partner institution.
              </p>
            </div>

            <div className="lg:col-span-7">
              <ol className="space-y-4">
                {SITE_CONFIG.admissionsSteps.map((item) => (
                  <li
                    key={item.step}
                    className="flex items-start gap-4 rounded-2xl border border-brand-border bg-white p-5 shadow-sm transition hover:border-brand-teal/35"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-teal font-display text-sm font-bold text-white">
                      {item.step}
                    </span>
                    <div>
                      <h3 className="font-display text-base font-bold text-brand-obsidian sm:text-lg">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-brand-muted">{item.description}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* Section 11: Why Choose LearnifyOps? */}
      <section id="why-learnifyops" className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-brand-teal">
                WHY LEARNIFYOPS
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-brand-obsidian sm:text-4xl">
                Independent Guidance Built Around Executive Decisions.
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm leading-relaxed text-brand-muted">
                Choosing a doctoral pathway is a significant professional and academic commitment. LearnifyOps helps
                you compare institutions objectively before you commit.
              </p>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {SITE_CONFIG.whyLearnifyOpsPillars.map((pillar) => (
              <div
                key={pillar.title}
                className="rounded-2xl border border-brand-border bg-brand-mist/40 p-6 transition hover:border-brand-teal/35 hover:bg-white hover:shadow-subtle-lift"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-mint text-brand-teal">
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-display text-base font-bold text-brand-obsidian">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-muted">{pillar.description}</p>
              </div>
            ))}
          </div>

          {/* Awarding Institution Distinction Disclosure */}
          <div className="mt-8 flex items-start gap-3 rounded-2xl border border-brand-teal/20 bg-brand-mint/55 p-5 text-sm leading-relaxed text-brand-teal-deep">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-brand-teal" aria-hidden="true" />
            <p>{SITE_CONFIG.brand.awardingDisclosure}</p>
          </div>
        </div>
      </section>
    </>
  );
}
