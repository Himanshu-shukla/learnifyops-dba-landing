'use client';

import React, { useState } from 'react';
import { SITE_CONFIG } from '@/config/siteConfig';
import { Header } from '@/components/Header';
import { HeroSection } from '@/components/HeroSection';
import { HighlightsBand } from '@/components/HighlightsBand';
import { PartnerInstitutions } from '@/components/PartnerInstitutions';
import { ComparisonAndOverview } from '@/components/ComparisonAndOverview';
import { DoctoralJourney } from '@/components/DoctoralJourney';
import { CandidateProfiles } from '@/components/CandidateProfiles';
import { AdmissionsAndLearnifyOps } from '@/components/AdmissionsAndLearnifyOps';
import { FaqAccordion } from '@/components/FaqAccordion';
import { FinalCtaSection } from '@/components/FinalCtaSection';
import { Footer } from '@/components/Footer';
import { FloatingContacts } from '@/components/FloatingContacts';
import { pushDataLayerEvent } from '@/lib/tracking';

export function DbaLandingClient() {
  const [selectedProgramme, setSelectedProgramme] = useState<
    (typeof SITE_CONFIG.programmeOptions)[number]
  >(SITE_CONFIG.programmeOptions[0]);
  const [selectedInstitution, setSelectedInstitution] = useState<string | null>(null);

  const scrollToForm = (source: string) => {
    pushDataLayerEvent('cta_click', { cta_source: source }, { requireAnalyticsConsent: true });
    const el = document.getElementById('enquiry-form');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      const firstInput = el.querySelector<HTMLInputElement>('input[name="full_name"]');
      if (firstInput) {
        window.setTimeout(() => firstInput.focus({ preventScroll: true }), 450);
      }
    }
  };

  const handleEnquireInstitution = (institutionName: string) => {
    setSelectedInstitution(institutionName);
    setSelectedProgramme('Doctor of Business Administration (DBA)');
    scrollToForm(`institution_${institutionName}`);
  };

  return (
    <div className="min-h-screen bg-white text-brand-ink">
      <Header onScrollToForm={scrollToForm} />

      <main>
        <HeroSection
          selectedProgramme={selectedProgramme}
          selectedInstitution={selectedInstitution}
          onProgrammeChange={setSelectedProgramme}
          onClearInstitution={() => setSelectedInstitution(null)}
          onScrollToForm={scrollToForm}
          qaSimulateError={false}
        />

        <HighlightsBand />

        <PartnerInstitutions onEnquireInstitution={handleEnquireInstitution} />

        <ComparisonAndOverview onScrollToForm={scrollToForm} />

        <DoctoralJourney />

        <CandidateProfiles onScrollToForm={scrollToForm} />

        <AdmissionsAndLearnifyOps />

        <FaqAccordion />

        <FinalCtaSection onScrollToForm={scrollToForm} />
      </main>

      <Footer />

      <FloatingContacts onScrollToForm={scrollToForm} />
    </div>
  );
}
