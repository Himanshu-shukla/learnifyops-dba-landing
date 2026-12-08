# Analytics, GTM & Google Ads Event Mapping

## Consent Mode v2
- Default state runs `beforeInteractive` in `src/app/layout.tsx` with `ad_storage`, `ad_user_data`, `ad_personalization`, and `analytics_storage` set to `'denied'`.
- `ConsentManager.tsx` updates consent dynamically via `gtag('consent', 'update', ...)`.
- Click identifiers (`gclid`, `gbraid`, `wbraid`) are persisted only when advertising consent is granted.

## Live `dataLayer` Events (Zero Raw PII Enforced)
| Event Name | Trigger | Key Parameters | Notes |
| --- | --- | --- | --- |
| `page_view` | Initial page load | `page_path`, `page_title` | Respects Consent Mode v2 |
| `cta_click` | Primary/header/institution CTAs | `cta_source` / `cta_label`, `institution_id` | Tracks conversion funnel entry |
| `form_start` | First focus inside enquiry form | `form_name`, `programme_interest` | Fires once per session load |
| `form_validation_error` | Client-side validation failure | `form_name`, `error_fields` | Never sends field values |
| `form_submission_failed` | Server 4xx/5xx or network failure | `form_name`, `error_code` | Never fires `generate_lead` |
| `generate_lead` | `/thank-you` after confirmed DB save | `conversion_id`, `programme_interest`, `institution_interest`, `currency` | **Primary Google Ads Conversion.** Deduplicated via `sessionStorage`; ignored on refresh or direct visit |
| `whatsapp_click` | Hero, final CTA, floating, or thank-you WhatsApp links | `placement` | Secondary micro-conversion |
| `email_click` | Footer or thank-you `mailto:` links | `placement` | Contact intent |
| `phone_click` | Header or footer `tel:` links | `placement` | Contact intent |
| `faq_expand` | Opening an FAQ accordion item | `faq_id`, `faq_question` | Engagement metric |
| `pricing_cta_click` | Tuition section breakdown CTA | `placement` | High-intent pricing signal |

## Future Offline CRM Conversion Events (Server-to-Server / Google Ads API)
Map the persisted `gclid` / `gbraid` / `wbraid` + `lead_id` stored in `dba_leads` to upload offline milestones:
- `qualified_lead`
- `consultation_booked`
- `application_started`
- `enrollment_completed`
