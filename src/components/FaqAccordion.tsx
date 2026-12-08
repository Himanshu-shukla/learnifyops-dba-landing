'use client';

import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { SITE_CONFIG } from '@/config/siteConfig';
import { pushDataLayerEvent } from '@/lib/tracking';

export function FaqAccordion() {
  const [openId, setOpenId] = useState<string | null>(SITE_CONFIG.faqs[0].id);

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
    <section id="faq" className="border-t border-brand-border bg-brand-mist/70 py-16 sm:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-brand-teal">
            FREQUENTLY ASKED QUESTIONS
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-brand-obsidian sm:text-4xl">
            Clear Answers Before You Apply
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-brand-muted sm:text-base">
            Everything prospective DBA candidates typically ask about eligibility, recognition, study format, and
            tuition.
          </p>
        </div>

        <div className="mt-10 divide-y divide-brand-border overflow-hidden rounded-3xl border border-brand-border bg-white shadow-sm">
          {SITE_CONFIG.faqs.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            const buttonId = `faq-btn-${item.id}`;
            return (
              <div key={item.id}>
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(item.id, item.question)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition hover:bg-brand-mist/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-teal"
                  >
                    <span className="font-display text-sm font-bold text-brand-obsidian sm:text-base">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-brand-teal transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  hidden={!isOpen}
                  className="px-6 pb-5 pt-0.5 text-sm leading-relaxed text-brand-muted"
                >
                  {item.answer}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
