import { z } from 'zod';
import { DOCTORAL_PROGRAMMES } from '@/config/siteConfig';

export const COUNTRY_CODES = [
  { code: '+44', name: 'UK', flags: ['gb'] },
  { code: '+91', name: 'India', flags: ['in'] },
  { code: '+1', name: 'US / Canada', flags: ['us', 'ca'] },
  { code: '+971', name: 'UAE', flags: ['ae'] },
  { code: '+65', name: 'Singapore', flags: ['sg'] },
  { code: '+61', name: 'Australia', flags: ['au'] },
  { code: '+49', name: 'Germany', flags: ['de'] },
  { code: '+353', name: 'Ireland', flags: ['ie'] },
  { code: '+966', name: 'Saudi Arabia', flags: ['sa'] },
  { code: '+27', name: 'South Africa', flags: ['za'] },
  { code: '+234', name: 'Nigeria', flags: ['ng'] },
] as const;

export type CountryCode = (typeof COUNTRY_CODES)[number]['code'];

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
