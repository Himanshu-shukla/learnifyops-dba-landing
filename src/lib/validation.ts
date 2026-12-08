import { z } from 'zod';
import { DOCTORAL_PROGRAMMES } from '@/config/siteConfig';

export const COUNTRY_CODES = [
  { code: '+44', label: 'UK (+44)' },
  { code: '+91', label: 'India (+91)' },
  { code: '+1', label: 'US / Canada (+1)' },
  { code: '+971', label: 'UAE (+971)' },
  { code: '+65', label: 'Singapore (+65)' },
  { code: '+61', label: 'Australia (+61)' },
  { code: '+49', label: 'Germany (+49)' },
  { code: '+353', label: 'Ireland (+353)' },
  { code: '+966', label: 'Saudi Arabia (+966)' },
  { code: '+27', label: 'South Africa (+27)' },
  { code: '+234', label: 'Nigeria (+234)' },
] as const;

export const enquirySchema = z.object({
  full_name: z
    .string()
    .trim()
    .min(2, 'Please enter your full name (at least 2 characters).')
    .max(120, 'Name must be 120 characters or fewer.')
    .regex(/^[\p{L}\p{M}\s'\-.]+$/u, 'Please enter a valid name without special symbols.'),
  email: z
    .string()
    .trim()
    .toLowerCase()
    .email('Please enter a valid email address.')
    .max(160, 'Email address is too long.'),
  phone_country_code: z
    .string()
    .trim()
    .regex(/^\+[1-9]\d{0,3}$/, 'Select a valid international country code.'),
  phone_number: z
    .string()
    .trim()
    .transform((val) => val.replace(/[\s\-().]/g, ''))
    .refine((val) => /^\d{6,15}$/.test(val), {
      message: 'Enter a valid phone or WhatsApp number (6–15 digits, without country code).',
    }),
  programme_interest: z.enum(
    [
      DOCTORAL_PROGRAMMES.dba,
      DOCTORAL_PROGRAMMES.phd,
      DOCTORAL_PROGRAMMES.honorary,
      'Honorary Doctorate (Honorary DBA)',
      'Masters',
      'Bachelors',
    ],
    { errorMap: () => ({ message: 'Please select the option you’d like to enquire about.' }) }
  ),
  institution_interest: z.string().trim().max(120).optional().nullable(),
  privacy_acknowledged: z.literal(true, {
    errorMap: () => ({
      message: 'Please acknowledge the Privacy Policy so our admissions team can process your enquiry.',
    }),
  }),
  marketing_opt_in: z.boolean().optional().default(false),
  // Anti-spam fields
  website_hp: z.string().max(0, 'Spam check failed.').optional().default(''),
  form_rendered_at: z.number().optional(),
  idempotency_key: z.string().min(8).max(120),
  // Attribution & Consent metadata
  consent_status: z.enum(['granted', 'denied', 'essential_only']).default('essential_only'),
  landing_page_url: z.string().max(500).optional().nullable(),
  referring_url: z.string().max(500).optional().nullable(),
  utm_source: z.string().max(120).optional().nullable(),
  utm_medium: z.string().max(120).optional().nullable(),
  utm_campaign: z.string().max(180).optional().nullable(),
  utm_term: z.string().max(180).optional().nullable(),
  utm_content: z.string().max(180).optional().nullable(),
  gclid: z.string().max(180).optional().nullable(),
  gbraid: z.string().max(180).optional().nullable(),
  wbraid: z.string().max(180).optional().nullable(),
});

export type EnquiryInput = z.infer<typeof enquirySchema>;

export function sanitizePlainText(value: string | null | undefined): string | null {
  if (!value) return null;
  return value.replace(/[<>]/g, '').trim().slice(0, 500);
}
