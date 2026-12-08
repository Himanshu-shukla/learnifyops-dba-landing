export interface PartnerInstitution {
  id: string;
  name: string;
  monogram: string;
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

export const SITE_CONFIG = {
  brand: {
    name: 'LearnifyOps',
    legalName: 'LearnifyOps Private Limited',
    // PRODUCTION LAUNCH BLOCKER: Confirm official Companies House number & registered address before paid ads launch
    companyRegistrationNumber: null as string | null,
    registeredAddress: null as string | null,
    mainWebsiteUrl: 'https://learnifyops.com/',
    subdomainUrl: process.env.NEXT_PUBLIC_SITE_URL || 'https://dba.learnifyops.com',
    tagline:
      'International executive education advisory, DBA pathway comparison, and admissions onboarding support for experienced professionals.',
    awardingDisclosure:
      'LearnifyOps provides DBA pathway comparison, admissions guidance, and onboarding support. Academic qualifications are awarded according to the arrangements of the selected institution.',
  },

  contact: {
    phoneDisplay: '+44 7447 177848',
    phoneHref: 'tel:+447447177848',
    whatsappNumberRaw: '447447177848',
    whatsappPrefillMessage:
      'Hello LearnifyOps, I am interested in exploring your Doctor of Business Administration pathways. I would like to discuss eligibility, fees and suitable university options.',
    email: 'info@learnifyops.com',
    emailHref: 'mailto:info@learnifyops.com',
    // PRODUCTION LAUNCH BLOCKER: Populate verified official URLs; do not fabricate social handles
    linkedinUrl: null as string | null,
    instagramUrl: null as string | null,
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
    eyebrow: 'INTERNATIONAL DOCTORAL PATHWAYS',
    headline: 'Turn Your Executive Experience into Doctoral Expertise.',
    supportingText:
      'Explore flexible Doctor of Business Administration pathways designed for experienced professionals, business leaders, and entrepreneurs. Compare international institutions and receive personalised guidance before choosing your doctoral programme.',
    primaryCta: 'Check My DBA Eligibility',
    secondaryCta: 'Speak to an Admissions Adviser',
    formHeading: 'Enquire Now',
    formSubheading:
      'Takes 45 seconds. No spam — ever.',
    formSubmitLabel: 'Request My Free Profile Review',
    advantages: [
      '24–48 month flexible DBA pathways',
      'Online and executive-friendly study options',
      'Six international partner institutions',
      'Complimentary 1:1 profile assessment',
      'Eligibility response within 24 hours',
    ],
  },

  programmeOptions: [
    'Doctor of Business Administration (DBA)',
    'Doctor of Philosophy (PhD)',
    'Honorary Doctorate (Honorary DBA)',
    'Masters',
    'Bachelors',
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
      alt: 'One-to-one DBA admissions consultation with an academic adviser',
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
    { metric: '24–48 Months', label: 'Flexible doctoral pathways' },
    { metric: '6 Institutions', label: 'International partner network' },
    { metric: '1:1 Guidance', label: 'Personalised admissions assessment' },
    { metric: 'Online', label: 'Executive-friendly study options' },
    { metric: '24 Hours', label: 'Eligibility response target' },
  ],

  partnerInstitutions: [
    {
      id: 'kennedy-university',
      name: 'Kennedy University',
      monogram: 'KU',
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
        'Programme structure, awarding arrangements, duration, tuition, and institutional recognition are reviewed in detail for your jurisdiction during your profile assessment.',
    },
    {
      id: 'birchwood-university',
      name: 'Birchwood University',
      monogram: 'BU',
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
        'Programme structure, awarding arrangements, duration, tuition, and institutional recognition vary by pathway and are confirmed prior to application.',
    },
    {
      id: 'florida-coastal-university',
      name: 'Florida Coastal University',
      monogram: 'FCU',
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
        'Institutional structure, recognition considerations, fees, and entry requirements are verified individually during admissions consultation.',
    },
    {
      id: 'london-school-of-business-and-science',
      name: 'London School of Business and Science',
      monogram: 'LSBS',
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
        'Awarding arrangements, academic requirements, fees, and recognition vary by programme and must be evaluated for your intended use.',
    },
    {
      id: 'dunster-business-school',
      name: 'Dunster Business School',
      monogram: 'DBS',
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
        'Exact curriculum structure, awarding details, tuition, and jurisdictional recognition are confirmed transparently before enrolment.',
    },
    {
      id: 'emit',
      name: 'EMIT',
      monogram: 'EMIT',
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

  dbaVsPhdRows: [
    {
      dimension: 'Primary Academic Focus',
      dba: 'Applied business & management research solving real organisational challenges',
      phd: 'Theoretical research expanding foundational academic literature',
    },
    {
      dimension: 'Typical Candidate Profile',
      dba: 'Experienced managers, executives, founders, and senior practitioners',
      phd: 'Aspiring full-time university researchers and academic faculty',
    },
    {
      dimension: 'Study Format & Pacing',
      dba: 'Flexible online or part-time pathways built around active careers',
      phd: 'Predominantly full-time, campus-resident academic cohorts',
    },
    {
      dimension: 'Indicative Duration',
      dba: '24–48 months, depending on selected institution and research pace',
      phd: 'Typically 4–6 years full-time',
    },
    {
      dimension: 'Research Output',
      dba: 'Applied doctoral dissertation addressing executive or industry problems',
      phd: 'Theoretical thesis contributing new abstract models to academia',
    },
    {
      dimension: 'Career Context',
      dba: 'Designed to integrate with ongoing executive, consulting, or board work',
      phd: 'Primarily structured around academic tenure-track progression',
    },
  ],

  programmeOverviewRows: [
    { label: 'Qualification', value: 'Doctor of Business Administration (DBA)' },
    { label: 'Duration', value: '24–48 months, depending on selected institution' },
    { label: 'Study Format', value: 'Flexible online or part-time options, where available' },
    { label: 'Language of Study', value: 'Confirmed per selected institution requirements' },
    { label: 'Academic Focus', value: 'Applied business and management research' },
    { label: 'Candidate Profile', value: 'Experienced professionals, leaders, and entrepreneurs' },
    { label: 'Final Assessment', value: 'Institution-specific doctoral dissertation & review requirements' },
    { label: 'Awarding Institution', value: 'Selected partner institution, subject to confirmed arrangements' },
    { label: 'Admissions Entry', value: 'Complimentary 1:1 profile review & eligibility assessment' },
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
      description: 'Share your contact details and primary interest through our short profile review form.',
    },
    {
      step: '02',
      title: 'Complimentary Profile Review',
      description: 'Speak 1:1 with a LearnifyOps admissions adviser to discuss your leadership background and research goals.',
    },
    {
      step: '03',
      title: 'Compare Suitable Pathways',
      description: 'Evaluate relevant partner institutions side by side across research focus, pacing, and delivery format.',
    },
    {
      step: '04',
      title: 'Review Eligibility, Recognition & Fees',
      description: 'Examine entry requirements, awarding arrangements, jurisdictional recognition considerations, and total tuition.',
    },
    {
      step: '05',
      title: 'Institutional Application & Enrolment',
      description: 'Proceed with guided documentation and onboarding through the selected institution’s formal admissions process.',
    },
  ],

  whyLearnifyOpsPillars: [
    {
      title: 'Personalised Admissions Guidance',
      description: 'Dedicated 1:1 conversations focused on matching your career stage and research direction rather than generic scripts.',
    },
    {
      title: 'International Pathway Comparison',
      description: 'Compare six partner institutions objectively across research focus, study format, and admissions criteria in one place.',
    },
    {
      title: 'Programme & Research Alignment',
      description: 'Clarify whether your proposed management topic aligns with a specific institution’s supervisory and methodological scope.',
    },
    {
      title: 'Transparent Fee & Recognition Discussions',
      description: 'Open conversations about total tuition, instalments, awarding structures, and jurisdiction-specific recognition checks.',
    },
    {
      title: 'Built for Working Professionals',
      description: 'Responsive scheduling and practical admissions support tailored to executives balancing demanding work calendars.',
    },
    {
      title: 'Guided Application & Onboarding',
      description: 'Structured checklist support from initial profile assessment through formal submission to your chosen institution.',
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
        'While both are doctoral pathways involving structured research and a dissertation, a PhD typically centres on theoretical contributions for full-time academic careers, whereas a DBA focuses on applied business research designed to fit around senior professional practice.',
    },
    {
      id: 'work-full-time',
      question: 'Can I pursue a DBA while working full-time?',
      answer:
        'Yes. The partner pathways featured through LearnifyOps offer flexible online or part-time structures designed specifically for working executives, business owners, and senior managers. Exact weekly study commitments vary by institution and research stage.',
    },
    {
      id: 'duration',
      question: 'How long does the programme take?',
      answer:
        'Depending on the selected institution, prior academic background, and your individual research pace, DBA pathways typically span between 24 and 48 months.',
    },
    {
      id: 'entry-requirements',
      question: 'What are the entry requirements?',
      answer:
        'Entry criteria vary by partner institution. Candidates are generally assessed on a combination of prior academic qualifications, senior managerial or leadership experience, English language proficiency, and alignment of a preliminary research interest. Professional experience alone does not guarantee admission; final decisions always rest with the relevant institution.',
    },
    {
      id: 'need-mba',
      question: "Do I need an MBA or master's degree?",
      answer:
        "Many partner institutions require a recognised master's degree or MBA, while certain pathways may consider candidates with an undergraduate degree alongside substantial senior executive experience subject to institutional academic review. Our profile review clarifies which options fit your specific qualifications.",
    },
    {
      id: 'which-institutions',
      question: 'Which institutions can I choose from?',
      answer:
        'LearnifyOps helps you compare six international partner institutions: Kennedy University, Birchwood University, Florida Coastal University, London School of Business and Science, Dunster Business School, and EMIT. Programme structure, research focus, fees, and eligibility differ across each institution.',
    },
    {
      id: 'who-awards',
      question: 'Who awards the DBA qualification?',
      answer:
        'LearnifyOps does not directly award doctoral degrees. LearnifyOps provides DBA pathway comparison, admissions guidance, and onboarding support; academic qualifications are awarded according to the formal arrangements of the partner institution you select and enrol with.',
    },
    {
      id: 'accreditation-recognition',
      question: 'Is the qualification accredited or internationally recognised?',
      answer:
        'Accreditation status, awarding authority, academic recognition, and professional or regulatory acceptance vary significantly by institution and by country or employer. We do not offer blanket recognition assurances. During your consultation, we encourage and assist you in verifying the specific accreditation and recognition standing of your chosen institution for your target jurisdiction and purpose.',
    },
    {
      id: 'total-cost',
      question: 'What is the total programme cost?',
      answer:
        'Total tuition fees depend on the specific partner institution, study duration, and currency. Verified total tuition figures—and any mandatory administrative, supervision, or assessment costs—are shared transparently in a personalised fee breakdown during your admissions consultation.',
    },
    {
      id: 'monthly-instalments',
      question: 'Are monthly instalments available?',
      answer:
        'Flexible instalment plans are available on selected pathways, subject to the payment terms of the chosen institution. During your profile review, we clearly distinguish total tuition from deposit requirements and monthly instalment schedules.',
    },
    {
      id: 'research-process',
      question: 'What does the doctoral research process involve?',
      answer:
        'While exact modules vary by institution, candidates typically progress through academic foundations, qualitative and quantitative research methodology, a formal research proposal, applied data collection and analysis, and final dissertation submission and review or defence where required.',
    },
    {
      id: 'admissions-assessment',
      question: 'How does the admissions assessment work?',
      answer:
        'After you submit your enquiry, a LearnifyOps admissions adviser conducts a complimentary 1:1 profile review covering your career background, qualifications, and research goals, then presents suitable partner pathways and guides you through the chosen institution’s formal application requirements.',
    },
    {
      id: 'discuss-eligibility',
      question: 'Can I discuss my eligibility before applying?',
      answer:
        'Yes. Checking your eligibility and comparing institutions before committing to a formal application is the core purpose of our complimentary profile review.',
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
