'use client';

import React, { useState } from 'react';
import { DOCTORAL_PROGRAMMES, type DoctoralProgramme } from '@/config/siteConfig';
import { Header } from '@/components/Header';
import { HeroSection } from '@/components/HeroSection';
import { HighlightsBand } from '@/components/HighlightsBand';
import { PartnerInstitutions } from '@/components/PartnerInstitutions';
import { DoctoralPathways } from '@/components/DoctoralPathways';
import { DoctoralJourney } from '@/components/DoctoralJourney';
import { CandidateProfiles } from '@/components/CandidateProfiles';
import { AdmissionsAndLearnifyOps } from '@/components/AdmissionsAndLearnifyOps';
import { FaqAccordion } from '@/components/FaqAccordion';
import { FinalCtaSection } from '@/components/FinalCtaSection';
import { Footer } from '@/components/Footer';
import { FloatingContacts } from '@/components/FloatingContacts';
import { pushDataLayerEvent } from '@/lib/tracking';

export function DbaLandingClient() {
  const [selectedProgramme, setSelectedProgramme] = useState<DoctoralProgramme | ''>('');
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
    setSelectedProgramme(DOCTORAL_PROGRAMMES.dba);
    scrollToForm(`institution_${institutionName}`);
  };

  const handleProgrammeChange = (programme: DoctoralProgramme) => {
    setSelectedProgramme(programme);
    if (programme !== DOCTORAL_PROGRAMMES.dba) setSelectedInstitution(null);
  };

  const handleEnquireProgramme = (programme: DoctoralProgramme, source: string) => {
    handleProgrammeChange(programme);
    scrollToForm(source);
  };

  return (
    <div className="min-h-screen bg-white text-brand-ink [--landing-header-height:4rem] sm:[--landing-header-height:4.5rem]">
      <Header onScrollToForm={scrollToForm} />

      <main>
        <HeroSection
          selectedProgramme={selectedProgramme}
          selectedInstitution={selectedInstitution}
          onProgrammeChange={handleProgrammeChange}
          onClearInstitution={() => setSelectedInstitution(null)}
          onScrollToForm={scrollToForm}
          qaSimulateError={false}
        />

        <DoctoralPathways onEnquire={handleEnquireProgramme} />

        <PartnerInstitutions onEnquireInstitution={handleEnquireInstitution} />

        <HighlightsBand />

        <DoctoralJourney />

        <CandidateProfiles onScrollToForm={(source) => handleEnquireProgramme(DOCTORAL_PROGRAMMES.dba, source)} />

        <AdmissionsAndLearnifyOps />

        <FaqAccordion />

        <FinalCtaSection onScrollToForm={scrollToForm} />
      </main>

      <Footer />

      <FloatingContacts onScrollToForm={scrollToForm} />
    </div>
  );
}
