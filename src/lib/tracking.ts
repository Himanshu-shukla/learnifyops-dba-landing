'use client';

export type ConsentState = {
  necessary: true;
  analytics: boolean;
  advertising: boolean;
  decided: boolean;
  updatedAt: string | null;
};

export interface AttributionData {
  landing_page_url: string;
  referring_url: string;
  utm_source: string | null;
  utm_medium: string | null;
  utm_campaign: string | null;
  utm_term: string | null;
  utm_content: string | null;
  gclid: string | null;
  gbraid: string | null;
  wbraid: string | null;
}

export interface TrackedEventLog {
  id: string;
  timestamp: string;
  event: string;
  payload: Record<string, unknown>;
}

const CONSENT_STORAGE_KEY = 'learnifyops_dba_consent_v1';
const ATTRIBUTION_STORAGE_KEY = 'learnifyops_dba_attribution_v1';
const CONVERSION_RECEIPT_KEY = 'learnifyops_dba_conversion_receipt_v1';

// Forbidden keys to enforce zero raw PII in dataLayer
const FORBIDDEN_PII_KEYS = new Set([
  'email',
  'full_name',
  'name',
  'phone',
  'phone_number',
  'whatsapp',
  'address',
]);

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
    gtag?: (...args: unknown[]) => void;
    __learnifyOpsEventBus?: TrackedEventLog[];
  }
}

export function getStoredConsent(): ConsentState {
  if (typeof window === 'undefined') {
    return { necessary: true, analytics: false, advertising: false, decided: false, updatedAt: null };
  }
  try {
    const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (!raw) {
      return { necessary: true, analytics: false, advertising: false, decided: false, updatedAt: null };
    }
    const parsed = JSON.parse(raw) as Partial<ConsentState>;
    return {
      necessary: true,
      analytics: Boolean(parsed.analytics),
      advertising: Boolean(parsed.advertising),
      decided: Boolean(parsed.decided),
      updatedAt: parsed.updatedAt || null,
    };
  } catch {
    return { necessary: true, analytics: false, advertising: false, decided: false, updatedAt: null };
  }
}

export function persistConsent(consent: ConsentState): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(consent));
  } catch {
    // Ignore storage errors in private browsing modes
  }

  // Update Google Consent Mode v2
  const updatePayload = {
    ad_storage: consent.advertising ? 'granted' : 'denied',
    ad_user_data: consent.advertising ? 'granted' : 'denied',
    ad_personalization: consent.advertising ? 'granted' : 'denied',
    analytics_storage: consent.analytics ? 'granted' : 'denied',
  };

  window.dataLayer = window.dataLayer || [];
  if (typeof window.gtag === 'function') {
    window.gtag('consent', 'update', updatePayload);
  } else {
    window.dataLayer.push({
      event: 'consent_update',
      ...updatePayload,
    });
  }

  // Clear advertising click IDs if advertising consent is revoked
  if (!consent.advertising) {
    try {
      const existing = getCapturedAttribution(false);
      if (existing) {
        window.sessionStorage.setItem(
          ATTRIBUTION_STORAGE_KEY,
          JSON.stringify({ ...existing, gclid: null, gbraid: null, wbraid: null })
        );
      }
    } catch {
      // Ignore
    }
  }
}

export function captureAttributionFromUrl(allowAdClickIds: boolean): AttributionData | null {
  if (typeof window === 'undefined') return null;
  try {
    const params = new URLSearchParams(window.location.search);
    const existingRaw = window.sessionStorage.getItem(ATTRIBUTION_STORAGE_KEY);
    const existing = existingRaw ? (JSON.parse(existingRaw) as AttributionData) : null;

    const captured: AttributionData = {
      landing_page_url: existing?.landing_page_url || window.location.href.split('#')[0],
      referring_url: existing?.referring_url || document.referrer || '',
      utm_source: params.get('utm_source') || existing?.utm_source || null,
      utm_medium: params.get('utm_medium') || existing?.utm_medium || null,
      utm_campaign: params.get('utm_campaign') || existing?.utm_campaign || null,
      utm_term: params.get('utm_term') || existing?.utm_term || null,
      utm_content: params.get('utm_content') || existing?.utm_content || null,
      gclid: allowAdClickIds ? params.get('gclid') || existing?.gclid || null : null,
      gbraid: allowAdClickIds ? params.get('gbraid') || existing?.gbraid || null : null,
      wbraid: allowAdClickIds ? params.get('wbraid') || existing?.wbraid || null : null,
    };

    window.sessionStorage.setItem(ATTRIBUTION_STORAGE_KEY, JSON.stringify(captured));
    return captured;
  } catch {
    return null;
  }
}

export function getCapturedAttribution(allowAdClickIds: boolean): AttributionData | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.sessionStorage.getItem(ATTRIBUTION_STORAGE_KEY);
    if (!raw) return captureAttributionFromUrl(allowAdClickIds);
    const parsed = JSON.parse(raw) as AttributionData;
    if (!allowAdClickIds) {
      return { ...parsed, gclid: null, gbraid: null, wbraid: null };
    }
    return parsed;
  } catch {
    return null;
  }
}

function stripPii(payload: Record<string, unknown>): Record<string, unknown> {
  const safe: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(payload)) {
    if (!FORBIDDEN_PII_KEYS.has(key.toLowerCase())) {
      safe[key] = value;
    }
  }
  return safe;
}

export function pushDataLayerEvent(
  event: string,
  payload: Record<string, unknown> = {},
  options: { requireAnalyticsConsent?: boolean } = {}
): void {
  if (typeof window === 'undefined') return;
  const consent = getStoredConsent();
  const safePayload = stripPii(payload);

  // Always record in local QA event bus so QA Inspector can audit behaviour
  const entry: TrackedEventLog = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    timestamp: new Date().toISOString(),
    event,
    payload: {
      ...safePayload,
      consent_analytics: consent.analytics ? 'granted' : 'denied',
      consent_advertising: consent.advertising ? 'granted' : 'denied',
    },
  };
  window.__learnifyOpsEventBus = [entry, ...(window.__learnifyOpsEventBus || [])].slice(0, 50);
  window.dispatchEvent(new CustomEvent('learnifyops:tracking', { detail: entry }));

  if (options.requireAnalyticsConsent && !consent.analytics && !consent.advertising) {
    return;
  }

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event,
    ...safePayload,
  });
}

export interface ConversionReceipt {
  conversionId: string;
  programmeInterest: string;
  institutionInterest: string | null;
  submittedAt: string;
  conversionFired: boolean;
}

export function saveConversionReceipt(receipt: Omit<ConversionReceipt, 'conversionFired'>): void {
  if (typeof window === 'undefined') return;
  try {
    const fullReceipt: ConversionReceipt = { ...receipt, conversionFired: false };
    window.sessionStorage.setItem(CONVERSION_RECEIPT_KEY, JSON.stringify(fullReceipt));
  } catch {
    // Ignore
  }
}

export function consumeConversionReceipt(): ConversionReceipt | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.sessionStorage.getItem(CONVERSION_RECEIPT_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as ConversionReceipt;
  } catch {
    return null;
  }
}

export function markConversionReceiptFired(conversionId: string): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const raw = window.sessionStorage.getItem(CONVERSION_RECEIPT_KEY);
    if (!raw) return false;
    const receipt = JSON.parse(raw) as ConversionReceipt;
    if (receipt.conversionId !== conversionId || receipt.conversionFired) {
      return false; // Deduplicated: already fired
    }
    receipt.conversionFired = true;
    window.sessionStorage.setItem(CONVERSION_RECEIPT_KEY, JSON.stringify(receipt));
    return true;
  } catch {
    return false;
  }
}
