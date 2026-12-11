'use client';

import Image from 'next/image';
import { ArrowDown, ArrowRight, ChartNoAxesColumnIncreasing, GraduationCap } from 'lucide-react';
import { buildWhatsAppUrl, SITE_CONFIG, type DoctoralProgramme } from '@/config/siteConfig';
import { ConsentBanner } from '@/components/ConsentManager';
import { EnquiryForm } from '@/components/EnquiryForm';
import { WhatsAppIcon } from '@/components/Icons';
import { pushDataLayerEvent } from '@/lib/tracking';
import styles from './HeroSection.module.css';

interface HeroSectionProps {
  selectedProgramme: DoctoralProgramme | '';
  selectedInstitution: string | null;
  onProgrammeChange: (programme: DoctoralProgramme) => void;
  onClearInstitution: () => void;
  onScrollToForm: (source: string) => void;
  qaSimulateError: boolean;
}

export function HeroSection({
  selectedProgramme,
  selectedInstitution,
  onProgrammeChange,
  onClearInstitution,
  onScrollToForm,
  qaSimulateError,
}: HeroSectionProps) {
  const { hero, images } = SITE_CONFIG;

  return (
    <section id="top" aria-labelledby="hero-title" className={styles.hero}>
      <div className={styles.layout}>
        <div className={styles.story}>
          <div className={styles.visual}>
            <div className={styles.photo}>
              <Image
                src={images.heroPortrait.src}
                alt={images.heroPortrait.alt}
                fill
                priority
                unoptimized
                className={styles.image}
              />
            </div>

            <a href="#admissions" className={`${styles.topic} ${styles.admissions}`}>
              <GraduationCap aria-hidden="true" />
              <span>Admissions<br /> Guidance</span>
            </a>
            <a href="#programme-overview" className={`${styles.topic} ${styles.research}`}>
              <ChartNoAxesColumnIncreasing aria-hidden="true" />
              <span>Research<br /> Pathways</span>
            </a>
          </div>

          <div className={styles.content}>
            <h1 id="hero-title" className={styles.title}>
              <span>{hero.headline}</span>{' '}
              <span className={styles.accent}>{hero.headlineAccent}</span>{' '}
              <span>{hero.headlineEnd}</span>
            </h1>
            <p className={styles.description}>{hero.supportingText}</p>

            <div className={styles.actions}>
              <button
                type="button"
                onClick={() => onScrollToForm('hero_primary_cta')}
                className={styles.primary}
              >
                {hero.primaryCta}
                <ArrowRight aria-hidden="true" />
              </button>

              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  pushDataLayerEvent(
                    'whatsapp_click',
                    { placement: 'hero_secondary_cta' },
                    { requireAnalyticsConsent: true }
                  )
                }
                className={styles.secondary}
              >
                <WhatsAppIcon className="h-5 w-5 shrink-0 text-[#54dc6d]" />
                {hero.secondaryCta}
              </a>

              <a href="#programme-overview" aria-label="Explore doctoral pathways" className={styles.scroll}>
                <ArrowDown aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <ConsentBanner inline className={styles.notice} />

        <div className={styles.form}>
          <EnquiryForm
            selectedProgramme={selectedProgramme}
            selectedInstitution={selectedInstitution}
            onProgrammeChange={onProgrammeChange}
            onClearInstitution={onClearInstitution}
            qaSimulateError={qaSimulateError}
          />
        </div>
      </div>
    </section>
  );
}
