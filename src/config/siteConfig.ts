export interface PartnerInstitution {
  id: string;
  name: string;
  monogram: string;
  image: { src: string; position?: string };
  category: 'strategy' | 'innovation';
  categoryLabel: string;
  location: string | null; // Display only when independently verified
  researchFocus: string;
  deliverySummary: string;
  highlights: string[];
  recognitionNote: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface CandidateProfile {
  id: string;
  title: string;
  subtitle: string;
  relevance: string;
  researchAngle: string;
}

export interface LaunchBlocker {
  id: string;
  severity: 'blocker' | 'verify';
  label: string;
  detail: string;
}

export const DOCTORAL_PROGRAMMES = {
  dba: 'Doctor of Business Administration (DBA)',
  phd: 'Doctor of Philosophy (PhD)',
  honorary: 'Honorary Doctorate',
} as const;

export type DoctoralProgramme = (typeof DOCTORAL_PROGRAMMES)[keyof typeof DOCTORAL_PROGRAMMES];

export const SITE_CONFIG = {
  brand: {
    name: 'LearnifyOps',
    legalName: 'LearnifyOps Pvt Ltd',
    companyRegistrationNumber: null as string | null,
    registeredAddress:
      'NX-One, Dsd Homes Tower-1, 308, Plot No - 17, Tech Zone IV, Amrapali Dream Valley, Greater Noida, Uttar Pradesh 201318' as string | null,
    mainWebsiteUrl: 'https://learnifyops.com/',
    subdomainUrl: process.env.NEXT_PUBLIC_SITE_URL || 'https://apply.learnifyops.com',
    tagline:
      'Personalised guidance on DBA and PhD programmes and Honorary Doctorate recognition.',
    awardingDisclosure:
      'LearnifyOps provides guidance on doctoral study and honorary recognition. The relevant institution sets its criteria and makes final decisions on admission and conferral.',
  },

  seo: {
    title: 'DBA, PhD & Honorary Doctorate Enquiries | LearnifyOps',
    description:
      'Explore Doctor of Business Administration (DBA) and Doctor of Philosophy (PhD) programmes, or enquire about Honorary Doctorate recognition. Request a free profile review from LearnifyOps.',
  },

  contact: {
    phoneDisplay: '+44 7447 177848',
    phoneHref: 'tel:+447447177848',
    whatsappNumberRaw: '447447177848',
    whatsappPrefillMessage:
      'Hello LearnifyOps, I would like guidance on DBA, PhD or Honorary Doctorate options. Could we discuss which pathway suits my background and goals?',
    email: 'info@learnifyops.com',
    emailHref: 'mailto:info@learnifyops.com',
    linkedinUrl: 'https://www.linkedin.com/company/learnifyops-private-limited' as string | null,
    instagramUrl: 'https://www.instagram.com/learnifyops/' as string | null,
  },

  legal: {
    privacyPolicyUrl: '/privacy-policy',
    termsUrl: '/terms',
    privacyPolicyVersion: '2026.1-draft',
    isLegalDocsVerified: false,
  },

  // Centrally configurable pricing & A/B testing copy
  pricing: {
    // PRODUCTION LAUNCH BLOCKER: Flip to true ONLY once verified tuition fees are confirmed
    isVerified: false,
    currencySymbol: '£',
    currencyCode: 'GBP',
    startingFee: null as number | null,
    monthlyInstalment: null as number | null,
    depositAmount: null as number | null,
    instalmentDurationMonths: null as number | null,
    // Preview values used exclusively when toggling "Preview Verified Pricing" inside the QA Inspector
    qaPreviewValues: {
      startingFee: 11500,
      monthlyInstalment: 350,
      depositAmount: 1500,
      instalmentDurationMonths: 24,
    },
    institutionVarianceNote:
      'Total tuition, deposit requirements, instalment schedules, and any mandatory academic or administrative fees vary by partner institution and study pathway.',
    additionalCostsNote:
      'All mandatory institutional, assessment, or graduation fees are disclosed transparently during your 1:1 profile review prior to application.',
  },

  operations: {
    // Confirm admissions team can reliably meet 24h SLA before displaying publicly
    is24HourResponseApproved: true,
    responseTargetLabel: '24 Hours',
    responseTargetSublabel: 'Eligibility response target',
  },

  hero: {
    headline: 'Explore DBA, PhD and Honorary Doctorate Options',
    supportingText:
      'Pursue applied business research through a DBA, investigate an original research question through a PhD, or enquire about honorary recognition for distinguished contributions. A LearnifyOps adviser can help you understand the criteria and next steps.',
    primaryCta: 'Request a Free Profile Review',
    secondaryCta: 'Speak to an Adviser',
    formHeading: 'Enquire About a Pathway',
    formSubheading:
      'Choose the option you’d like to discuss with an adviser.',
    formSubmitLabel: 'Request My Free Profile Review',
    advantages: [
      'Complimentary one-to-one profile review',
      'Guidance on institution-specific criteria',
    ],
  },

  doctoralPathways: [
    {
      id: 'dba',
      name: DOCTORAL_PROGRAMMES.dba,
      description: 'Apply doctoral research to a business or management challenge from your professional practice.',
      profile: 'Experienced leaders, managers, founders and consultants.',
      review: 'Discuss your experience, research idea and available study formats. Featured DBA pathways typically span 24–48 months, depending on the institution.',
      cta: 'Enquire About a DBA',
    },
    {
      id: 'phd',
      name: DOCTORAL_PROGRAMMES.phd,
      description: 'Investigate an original research question and contribute new knowledge to your field.',
      profile: 'Candidates interested in sustained, independent research in a chosen discipline.',
      review: 'Discuss your academic background, proposed research topic and how it aligns with available supervision and entry requirements.',
      cta: 'Enquire About a PhD',
    },
    {
      id: 'honorary',
      name: DOCTORAL_PROGRAMMES.honorary,
      description: 'An institutional honour that recognises distinguished achievements or contributions to a profession, field or community.',
      profile: 'Individuals with a documented record of significant professional, public or community impact.',
      review: 'Discuss your contributions and the institution’s criteria, evidence requirements and nomination process, where applicable.',
      cta: 'Enquire About Honorary Recognition',
    },
  ] as const,

  images: {
    heroExecutive: {
      src: 'https://learnifyops.com/assets/dba-program-hero-v2.webp',
      alt: 'Senior business executives engaged in doctoral-level strategic discussion',
    },
    doctoralResearch: {
      src: 'https://learnifyops.com/assets/dba-home-research-v2.webp',
      alt: 'Executive professional reviewing applied business research and academic literature',
    },
    admissionsConsultation: {
      src: 'https://learnifyops.com/assets/dba-admissions-hero-v2.webp',
      alt: 'One-to-one consultation with an education adviser',
    },
    academicAchievement: {
      src: 'https://learnifyops.com/assets/Globally-Recognised-Degree.webp',
      alt: 'Illustrative academic achievement imagery representing doctoral progression',
    },
    professionalCommunity: {
      src: 'https://learnifyops.com/assets/featuredPath.webp',
      alt: 'Working professionals collaborating in an international executive cohort',
    },
    researchMethodology: {
      src: 'https://learnifyops.com/assets/research.webp',
      alt: 'Structured applied research methodology and doctoral dissertation preparation',
    },
  },

  highlightsStrip: [
    { metric: '24–48 Months', label: 'Typical DBA duration' },
    { metric: '6 Institutions', label: 'Featured DBA institutions' },
    { metric: '1:1 Guidance', label: 'Personalised profile review' },
    { metric: 'Online', label: 'DBA study options where available' },
    { metric: '24 Hours', label: 'Enquiry response target' },
  ],

  partnerInstitutions: [
    {
      id: 'kennedy-university',
      name: 'Kennedy University',
      monogram: 'KU',
      image: { src: '/assets/universities/kennedy-university.webp' },
      category: 'strategy',
      categoryLabel: 'Strategy & Governance',
      location: null,
      researchFocus: 'Executive strategy, governance and applied management research.',
      deliverySummary: 'Flexible online doctoral pathway structured for working senior executives.',
      highlights: [
        'Applied executive governance & board-level strategy research',
        'Structured supervisory progression from proposal to dissertation',
        'Designed to accommodate full-time leadership schedules',
      ],
      recognitionNote:
        'Programme structure, awarding arrangements, duration, and institutional recognition are reviewed in detail for your jurisdiction during your profile assessment.',
    },
    {
      id: 'birchwood-university',
      name: 'Birchwood University',
      monogram: 'BU',
      image: { src: '/assets/universities/birchwood-university.webp' },
      category: 'innovation',
      categoryLabel: 'Innovation & Transformation',
      location: null,
      researchFocus: 'Innovation, entrepreneurship and organisational transformation.',
      deliverySummary: 'Practice-oriented online DBA suited to founders and change leaders.',
      highlights: [
        'Focus on organisational transformation and business model innovation',
        'Applied research tackling live enterprise challenges',
        'Flexible pacing for multi-market executives and entrepreneurs',
      ],
      recognitionNote:
        'Programme structure, awarding arrangements, duration, and institutional recognition vary by pathway and are confirmed prior to application.',
    },
    {
      id: 'florida-coastal-university',
      name: 'Florida Coastal University',
      monogram: 'FCU',
      image: { src: '/assets/universities/florida-coastal-university.webp', position: 'center 34%' },
      category: 'strategy',
      categoryLabel: 'Global Leadership',
      location: null,
      researchFocus: 'Global business, leadership and operational excellence.',
      deliverySummary: 'Executive-friendly online delivery focused on cross-border leadership.',
      highlights: [
        'Global operations, enterprise resilience, and strategic leadership',
        'Research methodology training grounded in real-world data',
        'Suitable for international managers and corporate directors',
      ],
      recognitionNote:
        'Institutional structure, recognition considerations, and entry requirements are verified individually during admissions consultation.',
    },
    {
      id: 'london-school-of-business-and-science',
      name: 'London School of Business and Science',
      monogram: 'LSBS',
      image: { src: '/assets/universities/london-school-of-business-and-science.webp' },
      category: 'strategy',
      categoryLabel: 'Executive Research',
      location: null,
      researchFocus: 'Applied leadership, business strategy and executive research.',
      deliverySummary: 'Flexible doctoral framework tailored to experienced business practitioners.',
      highlights: [
        'Strategic decision-making and evidence-based leadership research',
        'Practical research problem framing aligned with senior roles',
        'Guided onboarding and structured academic milestones',
      ],
      recognitionNote:
        'Awarding arrangements, academic requirements, and recognition vary by programme and must be evaluated for your intended use.',
    },
    {
      id: 'dunster-business-school',
      name: 'Dunster Business School',
      monogram: 'DBS',
      image: { src: '/assets/universities/dunster-business-school.webp' },
      category: 'strategy',
      categoryLabel: 'International Business',
      location: null,
      researchFocus: 'International business and executive leadership.',
      deliverySummary: 'Online doctoral pathway designed for internationally mobile leaders.',
      highlights: [
        'Cross-border business strategy and contemporary executive leadership',
        'Independent applied research supported by academic supervision',
        'Built for mid-to-senior professionals balancing career commitments',
      ],
      recognitionNote:
        'Exact curriculum structure, awarding details, and jurisdictional recognition are confirmed transparently before enrolment.',
    },
    {
      id: 'emit',
      name: 'EMIT',
      monogram: 'EMIT',
      image: { src: '/assets/universities/emit.webp' },
      category: 'innovation',
      categoryLabel: 'Technology & Enterprise',
      location: null,
      researchFocus: 'Technology management, digital transformation and enterprise systems.',
      deliverySummary: 'Applied doctoral pathway tailored to technology and transformation leaders.',
      highlights: [
        'Enterprise systems, digital operating models, and technology governance',
        'Research addressing modern digital transformation initiatives',
        'Ideal for CTOs, engineering leaders, and management consultants',
      ],
      recognitionNote:
        'Programme structure, awarding arrangements, duration, and recognition depend on the specific pathway selected.',
    },
  ] as PartnerInstitution[],

  whyDbaBenefits: [
    {
      id: 'leadership',
      title: 'Executive Leadership',
      description:
        'Develop research-led approaches to complex strategic business decisions across boards and senior teams.',
      icon: 'briefcase',
    },
    {
      id: 'research',
      title: 'Applied Business Research',
      description:
        'Investigate genuine organisational challenges using structured qualitative and quantitative research methodologies.',
      icon: 'microscope',
    },
    {
      id: 'authority',
      title: 'Professional Authority',
      description:
        'Strengthen your ability to evaluate evidence and communicate rigorous, data-backed business insights.',
      icon: 'graduation',
    },
    {
      id: 'flexibility',
      title: 'Flexible Executive Study',
      description:
        'Explore online and part-time doctoral pathways designed to fit around demanding professional responsibilities.',
      icon: 'laptop',
    },
    {
      id: 'perspective',
      title: 'Global Professional Perspective',
      description:
        'Engage with management frameworks and business challenges across international industries and markets.',
      icon: 'globe',
    },
    {
      id: 'thought-leadership',
      title: 'Original Thought Leadership',
      description:
        'Contribute original perspectives to your industry through disciplined enquiry, analysis, and critical writing.',
      icon: 'book',
    },
  ],

  doctoralJourneyStages: [
    {
      stage: '01',
      title: 'Academic Foundations',
      points: ['Doctoral research thinking', 'Management frameworks', 'Critical literature analysis'],
    },
    {
      stage: '02',
      title: 'Research Methodology',
      points: ['Qualitative research methods', 'Quantitative research methods', 'Research design & literature review'],
    },
    {
      stage: '03',
      title: 'Research Proposal',
      points: ['Define the business problem', 'Develop research questions', 'Establish formal methodology'],
    },
    {
      stage: '04',
      title: 'Applied Doctoral Research',
      points: ['Structured data collection', 'Evidence & thematic analysis', 'Synthesis of research findings'],
    },
    {
      stage: '05',
      title: 'Dissertation & Completion',
      points: ['Dissertation development', 'Academic supervisory review', 'Defence or final assessment, where required'],
    },
  ],

  candidateProfiles: [
    {
      id: 'senior-executives',
      title: 'Senior Managers & Executives',
      subtitle: 'VP, Director & C-Suite Leaders',
      relevance:
        'Translate years of operational leadership into structured, evidence-based frameworks for enterprise strategy and governance.',
      researchAngle: 'Typical research themes: corporate governance, strategic transformation, cross-border growth.',
    },
    {
      id: 'entrepreneurs',
      title: 'Entrepreneurs & Business Founders',
      subtitle: 'Scale-Up & Independent Owners',
      relevance:
        'Investigate market expansion, innovation pipelines, and organisational scaling challenges grounded in your own venture context.',
      researchAngle: 'Typical research themes: business model innovation, founder leadership, capital efficiency.',
    },
    {
      id: 'corporate-directors',
      title: 'Corporate Directors',
      subtitle: 'Board & Multi-Unit Leaders',
      relevance:
        'Bring doctoral-level analytical rigour to risk oversight, stakeholder strategy, and long-term institutional resilience.',
      researchAngle: 'Typical research themes: ESG strategy, enterprise risk governance, M&A integration.',
    },
    {
      id: 'consultants',
      title: 'Management & Strategy Consultants',
      subtitle: 'Advisory & Practice Leads',
      relevance:
        'Deepen methodological credibility and develop proprietary, research-backed client advisory frameworks.',
      researchAngle: 'Typical research themes: operational turnarounds, digital operating models, change management.',
    },
    {
      id: 'public-sector',
      title: 'Public Sector Leaders',
      subtitle: 'Policy, Civic & Institutional Heads',
      relevance:
        'Apply rigorous empirical analysis to public administration, institutional reform, and large-scale programme delivery.',
      researchAngle: 'Typical research themes: public-private partnerships, service modernisation, policy impact.',
    },
    {
      id: 'industry-professionals',
      title: 'Experienced Industry Professionals',
      subtitle: 'Functional & Domain Specialists',
      relevance:
        'Step back from day-to-day execution to examine systemic challenges in finance, technology, healthcare, or supply chains.',
      researchAngle: 'Typical research themes: enterprise AI adoption, supply chain resilience, workforce transformation.',
    },
    {
      id: 'academic-practitioners',
      title: 'Academic & Business Practitioners',
      subtitle: 'Executive Educators & Mentors',
      relevance:
        'Bridge real-world commercial experience with formal doctoral research methodology for executive teaching or publishing.',
      researchAngle: 'Typical research themes: executive pedagogy, applied leadership theory, industry case research.',
    },
  ] as CandidateProfile[],

  admissionsSteps: [
    {
      step: '01',
      title: 'Submit Your Enquiry',
      description: 'Select DBA, PhD or Honorary Doctorate and share your contact details.',
    },
    {
      step: '02',
      title: 'Complimentary Profile Review',
      description: 'Speak with an adviser about your background, your research interests or the contributions you’d like considered for honorary recognition.',
    },
    {
      step: '03',
      title: 'Review Institution Criteria',
      description: 'Discuss entry requirements and supervision for academic study, or the institution’s criteria and process for honorary recognition.',
    },
    {
      step: '04',
      title: 'Confirm the Awarding Arrangements',
      description: 'Check who confers the degree or honour and how it may be recognised for your intended use.',
    },
    {
      step: '05',
      title: 'Prepare Your Next Step',
      description: 'Your adviser can help you prepare documents for an academic application or an honorary nomination, where applicable.',
    },
  ],

  whyLearnifyOpsPillars: [
    {
      title: 'Personalised Guidance',
      description: 'Discuss your qualifications, professional experience, research interests or record of contribution in a one-to-one review.',
    },
    {
      title: 'Institution and Programme Options',
      description: 'Compare available academic pathways by research focus, study format and entry criteria.',
    },
    {
      title: 'Research Fit',
      description: 'Discuss how your proposed DBA or PhD topic aligns with an institution’s research areas and supervision.',
    },
    {
      title: 'Awarding Arrangements and Recognition',
      description: 'Identify the awarding institution and check how the degree or honour is recognised for your purpose.',
    },
    {
      title: 'Honorary Recognition Criteria',
      description: 'Learn what an institution considers and how to document your contributions for review.',
    },
    {
      title: 'Document Preparation',
      description: 'Get guidance on what to prepare for an academic application or honorary consideration.',
    },
  ],

  faqs: [
    {
      id: 'what-is-dba',
      question: 'What is a Doctor of Business Administration (DBA)?',
      answer:
        'A Doctor of Business Administration (DBA) is a doctoral-level business qualification designed for experienced professionals who want to apply rigorous research methodologies to complex organisational, strategic, and management challenges.',
    },
    {
      id: 'dba-vs-phd',
      question: 'How is a DBA different from a PhD?',
      answer:
        'Both are earned doctorates based on original research. A DBA applies research to business and management practice. A PhD contributes new knowledge to a discipline and may involve theoretical, empirical or applied research.',
    },
    {
      id: 'phd-entry',
      question: 'What should I prepare for a PhD enquiry?',
      answer:
        'Be ready to discuss your academic qualifications, research interests and a possible topic. Your adviser can help clarify whether the institution asks for a research proposal or other supporting documents, and what supervision is available.',
    },
    {
      id: 'honorary-doctorate',
      question: 'What is an Honorary Doctorate?',
      answer:
        'An Honorary Doctorate is an honour conferred by an institution for distinguished contributions to a profession, field or community. It is conferred through an institutional honours process. The DBA and PhD are earned academic degrees awarded after completing a doctoral programme.',
    },
    {
      id: 'honorary-consideration',
      question: 'How does Honorary Doctorate consideration work?',
      answer:
        'An adviser can help you understand the institution’s criteria, any nomination process and the evidence it may request. The institution assesses the contribution and makes the final decision on conferral.',
    },
    {
      id: 'work-full-time',
      question: 'Can I pursue a DBA while working full-time?',
      answer:
        'Yes. The partner pathways featured through LearnifyOps offer flexible online or part-time structures designed specifically for working executives, business owners, and senior managers. Exact weekly study commitments vary by institution and research stage.',
    },
    {
      id: 'duration',
      question: 'How long do DBA and PhD programmes take?',
      answer:
        'The featured DBA pathways typically span 24–48 months, depending on the institution and research pace. PhD timelines depend on the institution, discipline and study format. Ask your adviser about the expected timeline for the option you’re considering.',
    },
    {
      id: 'entry-requirements',
      question: 'What are the DBA entry requirements?',
      answer:
        'Entry criteria vary by partner institution. Candidates are generally assessed on a combination of prior academic qualifications, senior managerial or leadership experience, English language proficiency, and alignment of a preliminary research interest. Professional experience alone does not guarantee admission; final decisions always rest with the relevant institution.',
    },
    {
      id: 'need-mba',
      question: "Do I need an MBA or master's degree for a DBA?",
      answer:
        "Many partner institutions require a recognised master's degree or MBA, while certain pathways may consider candidates with an undergraduate degree alongside substantial senior executive experience subject to institutional academic review. Our profile review clarifies which options fit your specific qualifications.",
    },
    {
      id: 'which-institutions',
      question: 'Which institutions are featured for the DBA?',
      answer:
        'LearnifyOps helps you compare six international partner institutions: Kennedy University, Birchwood University, Florida Coastal University, London School of Business and Science, Dunster Business School, and EMIT. Programme structure, research focus, and eligibility differ across each institution.',
    },
    {
      id: 'who-awards',
      question: 'Who awards the degree or honour?',
      answer: 'Your adviser can confirm the awarding institution for the option you’re considering. The relevant institution makes final admission and conferral decisions according to its own policies.',
    },
    {
      id: 'accreditation-recognition',
      question: 'Is the qualification accredited or internationally recognised?',
      answer:
        'Accreditation status, awarding authority, academic recognition, and professional or regulatory acceptance vary significantly by institution and by country or employer. We do not offer blanket recognition assurances. During your consultation, we encourage and assist you in verifying the specific accreditation and recognition standing of your chosen institution for your target jurisdiction and purpose.',
    },
    {
      id: 'research-process',
      question: 'What does the DBA research process involve?',
      answer:
        'While exact modules vary by institution, candidates typically progress through academic foundations, qualitative and quantitative research methodology, a formal research proposal, applied data collection and analysis, and final dissertation submission and review or defence where required.',
    },
    {
      id: 'admissions-assessment',
      question: 'What happens during my free profile review?',
      answer:
        'A LearnifyOps adviser discusses your background and what you’re aiming for. For DBA or PhD enquiries, you can review academic requirements and research fit. For honorary recognition, you can review the institution’s criteria and any supporting evidence it may ask for.',
    },
  ] as FaqItem[],

  launchBlockers: [
    {
      id: 'pricing',
      severity: 'blocker',
      label: 'Verified Tuition & Instalment Pricing',
      detail: 'Populate SITE_CONFIG.pricing (startingFee, monthlyInstalment, depositAmount) and set isVerified: true before enabling paid Google Ads.',
    },
    {
      id: 'company-legal',
      severity: 'blocker',
      label: 'Company Registration Number & Registered Address',
      detail: 'Verify and populate companyRegistrationNumber and registeredAddress in src/config/siteConfig.ts.',
    },
    {
      id: 'legal-pages',
      severity: 'blocker',
      label: 'Approved Privacy Policy & Terms Content',
      detail: 'Replace development legal placeholders in /privacy-policy and /terms with approved company legal text.',
    },
    {
      id: 'social-urls',
      severity: 'verify',
      label: 'Official LinkedIn & Instagram URLs',
      detail: 'Add verified official social URLs in SITE_CONFIG.contact so footer links render live.',
    },
    {
      id: 'tracking-ids',
      severity: 'verify',
      label: 'Production GTM & Google Ads Conversion IDs',
      detail: 'Set NEXT_PUBLIC_GTM_ID and NEXT_PUBLIC_GOOGLE_ADS_ID in production .env and disable NEXT_PUBLIC_SHOW_QA_INSPECTOR.',
    },
  ] as LaunchBlocker[],
};

export function buildWhatsAppUrl(customMessage?: string): string {
  const text = encodeURIComponent(customMessage || SITE_CONFIG.contact.whatsappPrefillMessage);
  return `https://wa.me/${SITE_CONFIG.contact.whatsappNumberRaw}?text=${text}`;
}
