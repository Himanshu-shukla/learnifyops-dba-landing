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
      'LearnifyOps supports candidates exploring DBA study, PhD research and Honorary Doctorate recognition.',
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
    headline: 'Explore DBA, PhD &',
    headlineAccent: 'Honorary Doctorate',
    headlineEnd: 'Pathways',
    supportingText:
      'LearnifyOps helps professionals and aspiring scholars understand eligibility, discover the right doctoral pathway, get admissions support, and take clear, confident next steps.',
    primaryCta: 'Request a Free Profile Review',
    secondaryCta: 'Speak to an Adviser',
    formHeading: 'Tell us about your goals',
    formSubheading:
      'Share a little about your background to start your free profile review. You can also ask us about a PhD or honorary recognition.',
    formSubmitLabel: 'Request My Free Profile Review',
  },

  doctoralPathways: [
    {
      id: 'dba',
      name: DOCTORAL_PROGRAMMES.dba,
      shortName: 'DBA',
      awardType: 'Earned professional doctorate',
      description: 'Investigate a significant business or management problem and develop evidence that can inform professional practice.',
      profile: 'Experienced leaders, managers, founders and consultants with a question grounded in their work.',
      outcome: 'An original contribution to business or management practice through assessed doctoral research.',
      stages: [
        { title: 'Define a practical problem', detail: 'Identify a management or organisational issue and turn it into a researchable question.' },
        { title: 'Design an applied study', detail: 'Choose a methodology, plan access to evidence and address ethics requirements with your supervisor.' },
        { title: 'Present your findings', detail: 'Submit an applied dissertation or institutional equivalent and complete the required assessment.' },
      ],
      preparation: [
        'Your qualifications and a summary of your leadership or specialist experience.',
        'A business problem you can study and why it matters to your organisation or industry.',
        'Your preferred study format and the time you can commit to research.',
      ],
      institutionGuidance: 'Compare the featured institutions by applied research focus, supervision, delivery format and awarding arrangements.',
      cta: 'Enquire About a DBA',
    },
    {
      id: 'phd',
      name: DOCTORAL_PROGRAMMES.phd,
      shortName: 'PhD',
      awardType: 'Earned research doctorate',
      description: 'Investigate an original question in your discipline through sustained independent research and academic supervision.',
      profile: 'Candidates with an academic or professional background relevant to a defined area of research.',
      outcome: 'A thesis that makes an original contribution to knowledge in your discipline.',
      stages: [
        { title: 'Identify the research gap', detail: 'Frame a question in the context of existing scholarship and explain what your study could contribute.' },
        { title: 'Develop the proposal and conduct research', detail: 'Refine your methods with academic supervision and complete the research and progress milestones required by the institution.' },
        { title: 'Submit and defend the thesis', detail: 'Submit your thesis for examination and complete an oral defence where the institution requires one.' },
      ],
      preparation: [
        'Your academic CV, qualifications and any relevant research or writing experience.',
        'A provisional topic, a research question and the gap you want to address.',
        'The discipline, department or areas of supervision relevant to your proposed work.',
      ],
      institutionGuidance: 'Discuss institutions with relevant research expertise and confirm supervision, proposal requirements and available study modes.',
      cta: 'Enquire About a PhD',
    },
    {
      id: 'honorary',
      name: DOCTORAL_PROGRAMMES.honorary,
      shortName: 'Honorary Doctorate',
      awardType: 'Institutional honour',
      description: 'Recognition for distinguished contributions to a profession, discipline or community, conferred through an institution’s honours process.',
      profile: 'Individuals whose sustained contribution and wider impact can be documented and independently evidenced.',
      outcome: 'An honorary award when the institution approves the nomination and confers the honour.',
      stages: [
        { title: 'Establish the contribution', detail: 'Document the work, its beneficiaries and the impact that distinguishes it in the relevant field or community.' },
        { title: 'Review nomination criteria', detail: 'Check who can nominate, what evidence is accepted and how the institution considers proposals.' },
        { title: 'Institutional decision and conferral', detail: 'The institution evaluates the nomination under its own policy and determines whether, when and how to confer the honour.' },
      ],
      preparation: [
        'A short professional biography and a summary of your most significant contributions.',
        'Evidence of reach and impact, such as public records, independent recognition or documented outcomes.',
        'Any institutional nomination criteria you already have, including rules on who may nominate.',
      ],
      institutionGuidance: 'Review the conferring institution’s criteria, nomination rules and evidence requirements before proceeding.',
      cta: 'Enquire About Honorary Recognition',
    },
  ] as const,

  images: {
    heroPortrait: {
      src: '/assets/dba-commencement.webp',
      alt: 'A smiling graduate wearing a black cap and gown at a commencement ceremony',
    },
    heroExecutive: {
      src: 'https://learnifyops.com/assets/dba-program-hero-v2.webp',
      alt: 'Senior business executives engaged in doctoral-level strategic discussion',
    },
    admissionsConsultation: {
      src: 'https://learnifyops.com/assets/dba-admissions-hero-v2.webp',
      alt: 'One-to-one consultation with an education adviser',
    },
    academicAchievement: {
      src: 'https://learnifyops.com/assets/Globally-Recognised-Degree.webp',
      alt: 'Illustrative academic achievement imagery representing doctoral progression',
    },
  },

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

  admissionsSteps: [
    {
      step: '01',
      title: 'Start with your profile',
      description: 'Tell us which pathway interests you. An adviser will review your academic and professional background, research interests or record of contribution.',
    },
    {
      step: '02',
      title: 'Review the institution and its criteria',
      description: 'For DBA and PhD study, review entry requirements, supervision, study commitments and costs. For honorary recognition, discuss the institution’s nomination routes and evidence requirements.',
    },
    {
      step: '03',
      title: 'Plan the formal next step',
      description: 'Get guidance on the documents the institution may request and how to proceed with its formal application or nomination process.',
    },
  ],

  faqGroups: [
    {
      title: 'Doctor of Business Administration',
      items: [
        {
          id: 'dba-entry',
          question: 'Who is suited to a DBA?',
          answer: 'A DBA is suited to experienced professionals who want to study a business or management problem through original research. Institutions assess academic qualifications, professional experience and the fit of your proposed topic under their own entry criteria.',
        },
        {
          id: 'work-full-time',
          question: 'Can I pursue a DBA while working?',
          answer: 'Some featured institutions offer online or part-time DBA options. Ask about scheduled sessions, supervision, research access and the expected study commitment before choosing a format.',
        },
        {
          id: 'research-process',
          question: 'What could I research for a DBA?',
          answer: 'A DBA project might examine how a company manages post-merger integration, how a service redesign affects outcomes, or how a governance policy shapes decisions. A suitable question connects an important practical issue to evidence you can collect and analyse.',
        },
      ],
    },
    {
      title: 'Doctor of Philosophy',
      items: [
        {
          id: 'phd-entry',
          question: 'Do I need a PhD research proposal?',
          answer: 'Requirements depend on the department and route. Some PhD programmes ask for a proposal with the application, while others advertise defined research projects and ask for different materials. Start by clarifying your topic, the research gap and a possible approach.',
        },
        {
          id: 'phd-supervision',
          question: 'How do I assess PhD supervision?',
          answer: 'Look at the department’s research areas and the relevant supervisors’ expertise. Check whether the institution expects you to contact a supervisor before applying and confirm availability through its formal admissions process.',
        },
        {
          id: 'phd-format',
          question: 'How long does a PhD take?',
          answer: 'Duration depends on the discipline, institution, project and study mode. Check the expected registration period, progress milestones and thesis submission requirements for the specific programme.',
        },
      ],
    },
    {
      title: 'Honorary Doctorate',
      items: [
        {
          id: 'honorary-doctorate',
          question: 'What does an Honorary Doctorate recognise?',
          answer: 'It recognises distinguished contributions to a profession, field or community. The conferring institution defines its criteria and assesses the significance and evidence of the contribution.',
        },
        {
          id: 'honorary-consideration',
          question: 'Can I nominate myself for an Honorary Doctorate?',
          answer: 'The institution determines who can nominate. Some institutions restrict nominations to eligible third parties and exclude self-nominations. Check its published policy before preparing or sending a nomination.',
        },
        {
          id: 'honorary-timing',
          question: 'Who decides whether an Honorary Doctorate is conferred?',
          answer: 'The conferring institution reviews the nomination, decides whether to grant the honour and determines the timing and form of conferral. A LearnifyOps profile review helps you understand the relevant process.',
        },
      ],
    },
    {
      title: 'Profile review and recognition',
      items: [
        {
          id: 'dba-vs-phd',
          question: 'How do the three options differ?',
          answer: 'A DBA is an earned professional doctorate based on applied business research. A PhD is an earned research doctorate that contributes original knowledge to a discipline. An Honorary Doctorate is conferred through an institutional honours process in recognition of distinguished contributions.',
        },
        {
          id: 'accreditation-recognition',
          question: 'How should I check recognition?',
          answer: 'Start by identifying the awarding or conferring institution and the exact award. Check its status and acceptance with the relevant employer, university, professional body or authority for the purpose you have in mind.',
        },
        {
          id: 'admissions-assessment',
          question: 'What happens during the complimentary profile review?',
          answer: 'An adviser discusses your goals and background, helps you identify the institution-specific requirements to check, and explains the next steps for the option you selected.',
        },
      ],
    },
  ] satisfies { title: string; items: FaqItem[] }[],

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
