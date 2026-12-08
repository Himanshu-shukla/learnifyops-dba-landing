import crypto from 'crypto';
import { SITE_CONFIG } from '@/config/siteConfig';
import type { EnquiryInput } from '@/lib/validation';
import { sanitizePlainText } from '@/lib/validation';

export interface StoredLeadRecord {
  lead_id: string;
  full_name: string;
  email: string;
  phone_country_code: string;
  phone_number: string;
  programme_interest: string;
  institution_interest: string | null;
  lead_source: string;
  lead_status: string;
  landing_page_url: string | null;
  referring_url: string | null;
  utm_source: string | null;
  utm_medium: string | null;
  utm_campaign: string | null;
  utm_term: string | null;
  utm_content: string | null;
  gclid: string | null;
  gbraid: string | null;
  wbraid: string | null;
  consent_status: string;
  consent_timestamp: string;
  privacy_policy_version: string;
  marketing_opt_in: boolean;
  idempotency_key: string;
  crm_sync_status: 'PENDING' | 'SYNCED' | 'FAILED' | 'SKIPPED';
  email_notify_status: 'PENDING' | 'SENT' | 'FAILED' | 'SKIPPED';
  created_at: string;
  updated_at: string;
}

export interface SaveLeadResult {
  lead_id: string;
  conversion_id: string;
  duplicate: boolean;
  storage: 'common_backend';
}

export class LeadBackendError extends Error {
  status: number;
  code: string;
  fieldErrors?: Record<string, string>;

  constructor(
    message: string,
    options: { status?: number; code?: string; fieldErrors?: Record<string, string> } = {}
  ) {
    super(message);
    this.name = 'LeadBackendError';
    this.status = options.status ?? 502;
    this.code = options.code ?? 'BACKEND_ERROR';
    this.fieldErrors = options.fieldErrors;
  }
}

export function getCommonBackendBaseUrl(): string {
  const configured =
    process.env.COMMON_BACKEND_URL ||
    process.env.API_BASE_URL ||
    process.env.NEXT_PUBLIC_API_BASE_URL;

  if (configured && configured.trim()) {
    return configured.trim().replace(/\/+$/, '');
  }

  return process.env.NODE_ENV === 'development'
    ? 'http://localhost:4000'
    : 'https://api.britinstitute.uk';
}

export function getDbaLeadsEndpointUrl(): string {
  if (process.env.DBA_LEADS_API_URL && process.env.DBA_LEADS_API_URL.trim()) {
    return process.env.DBA_LEADS_API_URL.trim();
  }
  return `${getCommonBackendBaseUrl()}/api/dba-leads`;
}

function createConversionId(leadId: string): string {
  // Deterministic non-PII deduplication identifier derived from lead_id
  return `dba_${crypto.createHash('sha256').update(leadId).digest('hex').slice(0, 18)}`;
}

async function dispatchDownstreamHooks(record: StoredLeadRecord): Promise<void> {
  // 1. Optional CRM Webhook (safe failure; lead remains durably stored)
  if (process.env.CRM_WEBHOOK_URL) {
    try {
      await fetch(process.env.CRM_WEBHOOK_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(process.env.CRM_API_KEY ? { Authorization: `Bearer ${process.env.CRM_API_KEY}` } : {}),
        },
        body: JSON.stringify(record),
        signal: AbortSignal.timeout(5000),
      });
    } catch {
      console.error(`[learnifyops-dba] CRM sync failed for lead_id=${record.lead_id}; eligible for retry.`);
    }
  }

  // 2. Optional Admissions Email Notification Relay
  if (process.env.SMTP_WEBHOOK_URL) {
    try {
      await fetch(process.env.SMTP_WEBHOOK_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(process.env.SMTP_WEBHOOK_TOKEN
            ? { Authorization: `Bearer ${process.env.SMTP_WEBHOOK_TOKEN}` }
            : {}),
        },
        body: JSON.stringify({
          to: process.env.ADMISSIONS_NOTIFY_EMAIL || SITE_CONFIG.contact.email,
          subject: `New LearnifyOps Enquiry — ${record.programme_interest}`,
          lead_id: record.lead_id,
          programme_interest: record.programme_interest,
          institution_interest: record.institution_interest,
          lead_source: record.lead_source,
          created_at: record.created_at,
        }),
        signal: AbortSignal.timeout(5000),
      });
    } catch {
      console.error(`[learnifyops-dba] Admissions notification failed for lead_id=${record.lead_id}.`);
    }
  }
}

export async function saveEnquiryLead(input: EnquiryInput): Promise<SaveLeadResult> {
  const crmSyncStatus: StoredLeadRecord['crm_sync_status'] = process.env.CRM_WEBHOOK_URL
    ? 'PENDING'
    : 'SKIPPED';
  const emailNotifyStatus: StoredLeadRecord['email_notify_status'] = process.env.SMTP_WEBHOOK_URL
    ? 'PENDING'
    : 'SKIPPED';

  const sanitizedInput = {
    full_name: sanitizePlainText(input.full_name) || '',
    email: input.email,
    phone_country_code: input.phone_country_code,
    phone_number: input.phone_number,
    programme_interest: input.programme_interest,
    institution_interest: sanitizePlainText(input.institution_interest),
    lead_source: 'DBA Google Ads Landing Page',
    lead_status: 'New',
    landing_page_url: sanitizePlainText(input.landing_page_url),
    referring_url: sanitizePlainText(input.referring_url),
    utm_source: sanitizePlainText(input.utm_source),
    utm_medium: sanitizePlainText(input.utm_medium),
    utm_campaign: sanitizePlainText(input.utm_campaign),
    utm_term: sanitizePlainText(input.utm_term),
    utm_content: sanitizePlainText(input.utm_content),
    gclid: input.consent_status === 'granted' ? sanitizePlainText(input.gclid) : null,
    gbraid: input.consent_status === 'granted' ? sanitizePlainText(input.gbraid) : null,
    wbraid: input.consent_status === 'granted' ? sanitizePlainText(input.wbraid) : null,
    consent_status: input.consent_status,
    privacy_acknowledged: input.privacy_acknowledged,
    privacy_policy_version: SITE_CONFIG.legal.privacyPolicyVersion,
    marketing_opt_in: Boolean(input.marketing_opt_in),
    idempotency_key: input.idempotency_key,
    crm_sync_status: crmSyncStatus,
    email_notify_status: emailNotifyStatus,
  };

  let response: Response;
  try {
    response = await fetch(getDbaLeadsEndpointUrl(), {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(sanitizedInput),
      cache: 'no-store',
      signal: AbortSignal.timeout(10000),
    });
  } catch (err) {
    throw new LeadBackendError(
      'We could not submit your enquiry right now. Your details are still in the form—please try again or contact admissions on WhatsApp.',
      {
        status: 502,
        code: 'BACKEND_UNREACHABLE',
      }
    );
  }

  let body: {
    ok?: boolean;
    success?: boolean;
    lead_id?: string;
    conversion_id?: string;
    duplicate?: boolean;
    code?: string;
    message?: string;
    error?: string;
    fieldErrors?: Record<string, string>;
    data?: {
      lead_id?: string;
      consent_timestamp?: string;
      createdAt?: string;
      updatedAt?: string;
    };
  } | null = null;

  try {
    body = await response.json();
  } catch {
    body = null;
  }

  if (!response.ok || (!body?.ok && !body?.success) || !(body?.lead_id || body?.data?.lead_id)) {
    const status = response.status >= 400 && response.status < 500 ? response.status : 502;
    throw new LeadBackendError(
      body?.message ||
        'We could not submit your enquiry right now. Your details are still in the form—please try again or contact admissions on WhatsApp.',
      {
        status,
        code: body?.code || (status === 400 ? 'VALIDATION_ERROR' : 'BACKEND_ERROR'),
        fieldErrors: body?.fieldErrors,
      }
    );
  }

  const leadId = (body.lead_id || body.data?.lead_id) as string;
  const conversionId = body.conversion_id || createConversionId(leadId);
  const duplicate = Boolean(body.duplicate);

  if (!duplicate) {
    const now = new Date().toISOString();
    const record: StoredLeadRecord = {
      lead_id: leadId,
      full_name: sanitizedInput.full_name,
      email: sanitizedInput.email,
      phone_country_code: sanitizedInput.phone_country_code,
      phone_number: sanitizedInput.phone_number,
      programme_interest: sanitizedInput.programme_interest,
      institution_interest: sanitizedInput.institution_interest,
      lead_source: sanitizedInput.lead_source,
      lead_status: sanitizedInput.lead_status,
      landing_page_url: sanitizedInput.landing_page_url,
      referring_url: sanitizedInput.referring_url,
      utm_source: sanitizedInput.utm_source,
      utm_medium: sanitizedInput.utm_medium,
      utm_campaign: sanitizedInput.utm_campaign,
      utm_term: sanitizedInput.utm_term,
      utm_content: sanitizedInput.utm_content,
      gclid: sanitizedInput.gclid,
      gbraid: sanitizedInput.gbraid,
      wbraid: sanitizedInput.wbraid,
      consent_status: sanitizedInput.consent_status,
      consent_timestamp: body.data?.consent_timestamp || now,
      privacy_policy_version: sanitizedInput.privacy_policy_version,
      marketing_opt_in: sanitizedInput.marketing_opt_in,
      idempotency_key: sanitizedInput.idempotency_key,
      crm_sync_status: sanitizedInput.crm_sync_status,
      email_notify_status: sanitizedInput.email_notify_status,
      created_at: body.data?.createdAt || now,
      updated_at: body.data?.updatedAt || now,
    };

    void dispatchDownstreamHooks(record);
  }

  return {
    lead_id: leadId,
    conversion_id: conversionId,
    duplicate,
    storage: 'common_backend',
  };
}
