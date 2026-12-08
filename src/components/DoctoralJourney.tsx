import { SITE_CONFIG } from '@/config/siteConfig';

export function DoctoralJourney() {
  return (
    <section id="curriculum" className="bg-brand-forest py-16 text-white sm:py-24" aria-labelledby="journey-title">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 id="journey-title" className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
          How Each Pathway Works
        </h2>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-white/80">
          The DBA and PhD follow academic milestones. Honorary recognition follows the institution’s nomination and conferral process.
          The stages below show what to expect and what to confirm with the institution.
        </p>
        <div className="mt-8 grid gap-5 lg:grid-cols-3">
          {SITE_CONFIG.doctoralPathways.map((pathway) => (
            <article key={pathway.id} className="rounded-3xl border border-white/15 bg-white/5 p-6 sm:p-8">
              <h3 className="font-display text-xl font-bold text-brand-amber">{pathway.shortName}</h3>
              <ol className="mt-5 list-decimal space-y-4 pl-5 text-sm leading-relaxed marker:font-semibold marker:text-brand-amber">
                {pathway.stages.map((stage) => (
                  <li key={stage.title} className="pl-1">
                    <p className="font-semibold text-white">{stage.title}</p>
                    <p className="mt-1 text-white/80">{stage.detail}</p>
                  </li>
                ))}
              </ol>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
