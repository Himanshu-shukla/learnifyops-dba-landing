import { Info } from 'lucide-react';
import { SITE_CONFIG } from '@/config/siteConfig';

export function AdmissionsAndLearnifyOps() {
  return (
    <section id="admissions" aria-labelledby="admissions-title" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <h2 id="admissions-title" className="font-display text-3xl font-bold tracking-tight text-brand-obsidian sm:text-4xl">
              What to Expect from LearnifyOps
            </h2>
            <p className="mt-3 text-base leading-relaxed text-brand-muted">
              A complimentary, one-to-one review gives you a chance to discuss your goals and understand the relevant
              requirements before you approach an institution.
            </p>
            <div className="mt-6 overflow-hidden rounded-3xl border border-brand-border bg-brand-mist shadow-editorial-card">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={SITE_CONFIG.images.admissionsConsultation.src}
                alt={SITE_CONFIG.images.admissionsConsultation.alt}
                loading="lazy"
                className="aspect-video w-full object-cover"
              />
            </div>
          </div>
          <ol className="space-y-3 lg:col-span-7">
            {SITE_CONFIG.admissionsSteps.map((item) => (
              <li key={item.step} className="flex items-start gap-4 rounded-2xl border border-brand-border bg-brand-mist/40 p-5 sm:p-6">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-teal text-sm font-bold text-white" aria-hidden="true">
                  {item.step}
                </span>
                <div>
                  <h3 className="font-display text-base font-bold text-brand-obsidian sm:text-lg">{item.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-brand-muted">{item.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div id="why-learnifyops" className="mt-8 flex items-start gap-3 rounded-2xl border border-brand-teal/20 bg-brand-mint/55 p-5 text-sm leading-relaxed text-brand-teal-deep">
          <Info className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
          <p>{SITE_CONFIG.brand.awardingDisclosure}</p>
        </div>
      </div>
    </section>
  );
}
