# Image Assets & Licensing Record

All currently linked visual assets originate directly from the existing approved LearnifyOps production domain (`https://learnifyops.com/assets/`):

| Asset Key | Source URL | Usage Section | Attribution / Compliance Note |
| --- | --- | --- | --- |
| `heroExecutive` | `https://learnifyops.com/assets/dba-program-hero-v2.webp` | Hero backdrop & OG image | Existing LearnifyOps asset; illustrative only |
| `doctoralResearch` | `https://learnifyops.com/assets/dba-home-research-v2.webp` | Why Pursue a DBA split | Existing LearnifyOps asset |
| `admissionsConsultation` | `https://learnifyops.com/assets/dba-admissions-hero-v2.webp` | 5-Step Admissions Process | Existing LearnifyOps asset |
| `academicAchievement` | `https://learnifyops.com/assets/Globally-Recognised-Degree.webp` | Final CTA subtle backdrop | Illustrative only; not presented as proof of accreditation |
| `professionalCommunity` | `https://learnifyops.com/assets/featuredPath.webp` | Featured Pathway teal banner | Existing LearnifyOps asset |
| `researchMethodology` | `https://learnifyops.com/assets/research.webp` | Candidate Profiles detail card | Existing LearnifyOps asset |

### Recommended Production Hardening
For zero third-party asset dependency, copy these 6 `.webp` files into `public/assets/` and update the URLs in `src/config/siteConfig.ts` from `https://learnifyops.com/assets/...` to `/assets/...`.
