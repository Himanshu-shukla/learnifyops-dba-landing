'use client';

import React, { useEffect, useId, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { AlertCircle, ArrowRight, CheckCircle2, Loader2, Lock } from 'lucide-react';
import { SITE_CONFIG, type DoctoralProgramme } from '@/config/siteConfig';
import { COUNTRY_CODES, enquirySchema } from '@/lib/validation';
import {
  getCapturedAttribution,
  pushDataLayerEvent,
  saveConversionReceipt,
} from '@/lib/tracking';
import { useConsent } from '@/components/ConsentManager';

interface EnquiryFormProps {
  selectedProgramme: DoctoralProgramme | '';
  selectedInstitution: string | null;
  onProgrammeChange: (programme: DoctoralProgramme) => void;
  onClearInstitution: () => void;
  qaSimulateError: boolean;
}

export function EnquiryForm({
  selectedProgramme,
  selectedInstitution,
  onProgrammeChange,
  onClearInstitution,
  qaSimulateError,
}: EnquiryFormProps) {
  const router = useRouter();
  const { consent } = useConsent();
  const formId = useId();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [countryCode, setCountryCode] = useState<string>('+44');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [privacyAccepted, setPrivacyAccepted] = useState(false);
  const [marketingOptIn, setMarketingOptIn] = useState(false);
  const [honeypot, setHoneypot] = useState('');

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formStarted, setFormStarted] = useState(false);

  const renderedAtRef = useRef<number>(Date.now());
  const idempotencyKeyRef = useRef<string>('');

  useEffect(() => {
    renderedAtRef.current = Date.now();
    idempotencyKeyRef.current =
      typeof crypto !== 'undefined' && 'randomUUID' in crypto
        ? crypto.randomUUID()
        : `idem_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
  }, []);

  const handleFirstInteraction = () => {
    if (!formStarted) {
      setFormStarted(true);
      pushDataLayerEvent(
        'form_start',
        { form_name: 'dba_profile_review', programme_interest: selectedProgramme || 'unspecified' },
        { requireAnalyticsConsent: true }
      );
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;

    setServerError(null);
    setFieldErrors({});

    const attribution = getCapturedAttribution(consent.advertising);
    const consentStatus = consent.advertising
      ? 'granted'
      : consent.analytics
      ? 'essential_only'
      : 'denied';

    const payload = {
      full_name: fullName,
      email,
      phone_country_code: countryCode,
      phone_number: phoneNumber,
      programme_interest: selectedProgramme,
      institution_interest: selectedInstitution,
      privacy_acknowledged: privacyAccepted as true,
      marketing_opt_in: marketingOptIn,
      website_hp: honeypot,
      form_rendered_at: renderedAtRef.current,
      idempotency_key: idempotencyKeyRef.current,
      consent_status: consentStatus as 'granted' | 'denied' | 'essential_only',
      landing_page_url: attribution?.landing_page_url || null,
      referring_url: attribution?.referring_url || null,
      utm_source: attribution?.utm_source || null,
      utm_medium: attribution?.utm_medium || null,
      utm_campaign: attribution?.utm_campaign || null,
      utm_term: attribution?.utm_term || null,
      utm_content: attribution?.utm_content || null,
      gclid: attribution?.gclid || null,
      gbraid: attribution?.gbraid || null,
      wbraid: attribution?.wbraid || null,
    };

    const validation = enquirySchema.safeParse(payload);
    if (!validation.success) {
      const errors: Record<string, string> = {};
      for (const issue of validation.error.issues) {
        const key = String(issue.path[0] || 'form');
        if (!errors[key]) errors[key] = issue.message;
      }
      setFieldErrors(errors);
      pushDataLayerEvent(
        'form_validation_error',
        {
          form_name: 'dba_profile_review',
          error_fields: Object.keys(errors).join(','),
        },
        { requireAnalyticsConsent: true }
      );
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch('/api/enquiries', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(qaSimulateError ? { 'x-qa-simulate-error': 'true' } : {}),
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok || !data.ok) {
        if (data.fieldErrors) {
          setFieldErrors(data.fieldErrors);
        }
        const message =
          data.message ||
          'We could not complete your enquiry right now. Your details are still saved below—please try again.';
        setServerError(message);

        // Refresh idempotency key on non-duplicate server failures so retry generates a clean request
        if (response.status >= 500) {
          idempotencyKeyRef.current =
            typeof crypto !== 'undefined' && 'randomUUID' in crypto
              ? crypto.randomUUID()
              : `idem_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
        }

        pushDataLayerEvent(
          'form_submission_failed',
          {
            form_name: 'dba_profile_review',
            error_code: data.code || String(response.status),
          },
          { requireAnalyticsConsent: true }
        );
        setIsSubmitting(false);
        return;
      }

      // Store non-PII conversion receipt for /thank-you deduplication; never place PII in URL
      saveConversionReceipt({
        conversionId: data.conversion_id,
        programmeInterest: selectedProgramme,
        institutionInterest: selectedInstitution,
        submittedAt: new Date().toISOString(),
      });

      router.push('/thank-you');
    } catch {
      setServerError(
        'Network error while submitting your enquiry. Your entered information is preserved—please try again.'
      );
      pushDataLayerEvent(
        'form_submission_failed',
        { form_name: 'dba_profile_review', error_code: 'NETWORK_ERROR' },
        { requireAnalyticsConsent: true }
      );
      setIsSubmitting(false);
    }
  };

  return (
    <div
      id="enquiry-form"
      className="scroll-mt-24 rounded-3xl border border-brand-border bg-white p-5 text-brand-ink shadow-editorial-card sm:px-6"
    >
      <div className="border-b border-brand-border pb-3">
        <h2 className="font-display text-2xl font-bold tracking-tight text-brand-obsidian">
          {SITE_CONFIG.hero.formHeading}
        </h2>
        <p className="mt-1.5 text-sm leading-relaxed text-brand-muted">
          {SITE_CONFIG.hero.formSubheading}
        </p>
      </div>

      {selectedInstitution && (
        <div className="mt-4 flex items-center justify-between gap-2 rounded-xl border border-brand-teal/25 bg-brand-mint/70 px-3.5 py-2 text-xs text-brand-teal-deep">
          <span>
            Pathway focus: <strong className="font-semibold">{selectedInstitution}</strong>
          </span>
          <button
            type="button"
            onClick={onClearInstitution}
            className="font-semibold underline underline-offset-2 hover:text-brand-obsidian"
          >
            Clear
          </button>
        </div>
      )}

      {serverError && (
        <div
          role="alert"
          className="mt-4 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-3.5 text-xs leading-relaxed text-red-800"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" aria-hidden="true" />
          <span>{serverError}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="mt-4 grid gap-3 lg:gap-2.5">
        {/* Honeypot anti-spam trap */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor={`${formId}-hp`}>Website</label>
          <input
            id={`${formId}-hp`}
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
          />
        </div>

        {/* 1. Full Name */}
        <div>
          <label htmlFor={`${formId}-name`} className="block text-xs font-semibold uppercase tracking-wide text-brand-ink">
            Full Name <span className="text-red-600">*</span>
          </label>
          <input
            id={`${formId}-name`}
            name="full_name"
            type="text"
            autoComplete="name"
            required
            value={fullName}
            onFocus={handleFirstInteraction}
            onChange={(e) => {
              setFullName(e.target.value);
              if (fieldErrors.full_name) setFieldErrors((p) => ({ ...p, full_name: '' }));
            }}
            placeholder="e.g. Dr. / Mr. / Ms. Full Name"
            aria-invalid={Boolean(fieldErrors.full_name)}
            aria-describedby={fieldErrors.full_name ? `${formId}-name-err` : undefined}
            className={`mt-1 min-h-11 w-full rounded-xl border bg-white px-3.5 py-2.5 text-base text-brand-obsidian placeholder:text-brand-muted/60 transition focus:outline-none focus:ring-2 focus:ring-brand-teal sm:text-sm ${
              fieldErrors.full_name ? 'border-red-400' : 'border-brand-border hover:border-brand-teal/50'
            }`}
          />
          {fieldErrors.full_name && (
            <p id={`${formId}-name-err`} className="mt-1 text-xs text-red-600">
              {fieldErrors.full_name}
            </p>
          )}
        </div>

        {/* 2. Email Address */}
        <div>
          <label htmlFor={`${formId}-email`} className="block text-xs font-semibold uppercase tracking-wide text-brand-ink">
            Email Address <span className="text-red-600">*</span>
          </label>
          <input
            id={`${formId}-email`}
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            required
            value={email}
            onFocus={handleFirstInteraction}
            onChange={(e) => {
              setEmail(e.target.value);
              if (fieldErrors.email) setFieldErrors((p) => ({ ...p, email: '' }));
            }}
            placeholder="name@company.com"
            aria-invalid={Boolean(fieldErrors.email)}
            aria-describedby={fieldErrors.email ? `${formId}-email-err` : undefined}
            className={`mt-1 min-h-11 w-full rounded-xl border bg-white px-3.5 py-2.5 text-base text-brand-obsidian placeholder:text-brand-muted/60 transition focus:outline-none focus:ring-2 focus:ring-brand-teal sm:text-sm ${
              fieldErrors.email ? 'border-red-400' : 'border-brand-border hover:border-brand-teal/50'
            }`}
          />
          {fieldErrors.email && (
            <p id={`${formId}-email-err`} className="mt-1 text-xs text-red-600">
              {fieldErrors.email}
            </p>
          )}
        </div>

        {/* 3. Phone / WhatsApp Number with Country Code */}
        <div>
          <label htmlFor={`${formId}-phone`} className="block text-xs font-semibold uppercase tracking-wide text-brand-ink">
            Phone / WhatsApp Number <span className="text-red-600">*</span>
          </label>
          <div className="mt-1 flex gap-2">
            <select
              aria-label="Country dialling code"
              value={countryCode}
              onFocus={handleFirstInteraction}
              onChange={(e) => setCountryCode(e.target.value)}
              className="min-h-11 w-28 shrink-0 rounded-xl border border-brand-border bg-brand-mist/60 px-2.5 py-2.5 text-base font-medium text-brand-obsidian transition focus:outline-none focus:ring-2 focus:ring-brand-teal sm:w-[126px] sm:text-sm"
            >
              {COUNTRY_CODES.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.label}
                </option>
              ))}
            </select>
            <input
              id={`${formId}-phone`}
              name="phone_number"
              type="tel"
              autoComplete="tel-national"
              inputMode="tel"
              required
              value={phoneNumber}
              onFocus={handleFirstInteraction}
              onChange={(e) => {
                setPhoneNumber(e.target.value);
                if (fieldErrors.phone_number) setFieldErrors((p) => ({ ...p, phone_number: '' }));
              }}
              placeholder="7447 177848"
              aria-invalid={Boolean(fieldErrors.phone_number)}
              aria-describedby={fieldErrors.phone_number ? `${formId}-phone-err` : undefined}
              className={`min-h-11 min-w-0 flex-1 rounded-xl border bg-white px-3.5 py-2.5 text-base text-brand-obsidian placeholder:text-brand-muted/60 transition focus:outline-none focus:ring-2 focus:ring-brand-teal sm:text-sm ${
                fieldErrors.phone_number ? 'border-red-400' : 'border-brand-border hover:border-brand-teal/50'
              }`}
            />
          </div>
          {fieldErrors.phone_number && (
            <p id={`${formId}-phone-err`} className="mt-1 text-xs text-red-600">
              {fieldErrors.phone_number}
            </p>
          )}
        </div>

        {/* 4. Programme Interest */}
        <div>
          <label
            htmlFor={`${formId}-programme`}
            className="block text-xs font-semibold uppercase tracking-wide text-brand-ink"
          >
            Enquiry Interest <span className="text-red-600">*</span>
          </label>
          <select
            id={`${formId}-programme`}
            name="programme_interest"
            value={selectedProgramme}
            required
            aria-invalid={Boolean(fieldErrors.programme_interest && !selectedProgramme)}
            aria-describedby={fieldErrors.programme_interest && !selectedProgramme ? `${formId}-programme-err` : undefined}
            onFocus={handleFirstInteraction}
            onChange={(e) => onProgrammeChange(e.target.value as DoctoralProgramme)}
            className="mt-1 min-h-11 w-full rounded-xl border border-brand-border bg-white px-3.5 py-2.5 text-base text-brand-obsidian transition hover:border-brand-teal/50 focus:outline-none focus:ring-2 focus:ring-brand-teal sm:text-sm"
          >
            <option value="" disabled>Select an option</option>
            {SITE_CONFIG.doctoralPathways.map((pathway) => (
              <option key={pathway.id} value={pathway.name}>
                {pathway.name}
              </option>
            ))}
          </select>
          {fieldErrors.programme_interest && !selectedProgramme && (
            <p id={`${formId}-programme-err`} className="mt-1 text-xs text-red-600">
              {fieldErrors.programme_interest}
            </p>
          )}
        </div>

        {/* Privacy Acknowledgement (Required) */}
        <div className="space-y-2">
          <label className="flex cursor-pointer items-start gap-2.5 text-xs/4 text-brand-muted">
            <input
              type="checkbox"
              checked={privacyAccepted}
              onChange={(e) => {
                setPrivacyAccepted(e.target.checked);
                if (fieldErrors.privacy_acknowledged) {
                  setFieldErrors((p) => ({ ...p, privacy_acknowledged: '' }));
                }
              }}
              className="mt-0.5 h-4 w-4 shrink-0 rounded border-brand-border text-brand-teal focus:ring-brand-teal"
            />
            <span>
              I acknowledge that LearnifyOps will process my details to respond to my enquiry in accordance with the{' '}
              <Link
                href={SITE_CONFIG.legal.privacyPolicyUrl}
                className="font-semibold text-brand-teal underline underline-offset-2 hover:text-brand-teal-deep"
              >
                Privacy Policy
              </Link>
              . <span className="text-red-600">*</span>
            </span>
          </label>
          {fieldErrors.privacy_acknowledged && (
            <p className="text-xs text-red-600">{fieldErrors.privacy_acknowledged}</p>
          )}

          {/* Optional Marketing Consent (Unchecked by default) */}
          <label className="flex cursor-pointer items-start gap-2.5 text-xs/4 text-brand-muted">
            <input
              type="checkbox"
              checked={marketingOptIn}
              onChange={(e) => setMarketingOptIn(e.target.checked)}
              className="mt-0.5 h-4 w-4 shrink-0 rounded border-brand-border text-brand-teal focus:ring-brand-teal"
            />
            <span>
              Keep me informed about doctoral programmes, honorary recognition and education briefings (optional).
            </span>
          </label>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-brand-amber px-4 py-3 text-sm font-bold text-brand-obsidian shadow-sm transition hover:bg-brand-amber-hover disabled:cursor-not-allowed disabled:opacity-70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal focus-visible:ring-offset-2"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>Submitting Your Enquiry...</span>
            </>
          ) : (
            <>
              <span>{SITE_CONFIG.hero.formSubmitLabel}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </>
          )}
        </button>

        <p className="flex items-center justify-center gap-1.5 text-center text-[11px] text-brand-muted">
          <Lock className="h-3.5 w-3.5 shrink-0 text-brand-teal" aria-hidden="true" />
          <span>Confidential assessment. No obligation and no account required.</span>
        </p>
      </form>
    </div>
  );
}
