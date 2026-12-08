'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { SITE_CONFIG } from '@/config/siteConfig';
import { pushDataLayerEvent } from '@/lib/tracking';

export function FaqAccordion() {
  const [openId, setOpenId] = useState<string | null>(null);

  const toggleItem = (id: string, question: string) => {
    const next = openId === id ? null : id;
    setOpenId(next);
    if (next) {
      pushDataLayerEvent(
        'faq_expand',
        { faq_id: id, faq_question: question.slice(0, 80) },
        { requireAnalyticsConsent: true }
      );
    }
  };

  return (
    <section id="faq" aria-labelledby="faq-title" className="border-t border-brand-border bg-brand-mist/70 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 id="faq-title" className="font-display text-3xl font-bold tracking-tight text-brand-obsidian sm:text-4xl">
          Questions Before You Enquire
        </h2>

        <div className="mt-8 grid items-start gap-5 md:grid-cols-2">
          {SITE_CONFIG.faqGroups.map((group) => (
            <div key={group.title} className="overflow-hidden rounded-3xl border border-brand-border bg-white shadow-sm">
              <h3 className="border-b border-brand-border px-5 py-4 font-display text-lg font-bold text-brand-obsidian sm:px-6">
                {group.title}
              </h3>
              <div className="divide-y divide-brand-border">
                {group.items.map((item) => {
                  const isOpen = openId === item.id;
                  const panelId = `faq-panel-${item.id}`;
                  const buttonId = `faq-btn-${item.id}`;
                  return (
                    <div key={item.id}>
                      <h4>
                        <button
                          id={buttonId}
                          type="button"
                          aria-expanded={isOpen}
                          aria-controls={panelId}
                          onClick={() => toggleItem(item.id, item.question)}
                          className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition hover:bg-brand-mist/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-teal sm:px-6"
                        >
                          <span className="text-sm font-semibold text-brand-ink">{item.question}</span>
                          <ChevronDown
                            className={`h-4 w-4 shrink-0 text-brand-teal ${isOpen ? 'rotate-180' : ''}`}
                            aria-hidden="true"
                          />
                        </button>
                      </h4>
                      <div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        hidden={!isOpen}
                        className="px-5 pb-5 text-sm leading-relaxed text-brand-muted sm:px-6"
                      >
                        {item.answer}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
