import { CheckCircle2 } from 'lucide-react';
import { SITE_CONFIG } from '@/config/siteConfig';

export function ProfileReviewPreparation() {
  return (
    <section id="who-should-apply" className="bg-white py-16 sm:py-24" aria-labelledby="preparation-title">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[2fr_3fr] lg:gap-14 lg:px-8">
        <div>
          <h2 id="preparation-title" className="font-display text-3xl font-bold tracking-tight text-brand-obsidian sm:text-4xl">
            Prepare for Your Profile Review
          </h2>
          <p className="mt-3 max-w-md text-base leading-relaxed text-brand-muted">
            Start with a short summary of your background and goals. These points will help your adviser focus the conversation.
          </p>
        </div>
        <div className="divide-y divide-brand-border border-y border-brand-border">
          {SITE_CONFIG.doctoralPathways.map((pathway) => (
            <article key={pathway.id} className="grid gap-3 py-5 sm:grid-cols-[minmax(8rem,1fr)_3fr] sm:gap-5">
              <h3 className="font-display text-lg font-bold text-brand-obsidian">{pathway.shortName}</h3>
              <ul className="space-y-3 text-sm leading-relaxed text-brand-muted">
                {pathway.preparation.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-teal" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
