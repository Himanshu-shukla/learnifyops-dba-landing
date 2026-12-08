import { NextRequest, NextResponse } from 'next/server';
import { enquirySchema } from '@/lib/validation';
import { checkRateLimit } from '@/lib/rateLimit';
import { saveEnquiryLead, LeadBackendError } from '@/lib/leadStore';

export async function POST(request: NextRequest) {
  try {
    // Allow QA Inspector to test recoverable server errors cleanly in non-production
    const simulateFailure = request.headers.get('x-qa-simulate-error') === 'true';
    if (simulateFailure && process.env.NODE_ENV !== 'production') {
      return NextResponse.json(
        {
          ok: false,
          code: 'SIMULATED_SERVER_ERROR',
          message:
            'Temporary admissions service interruption (QA simulation). Your entered details have been preserved—please try submitting again.',
        },
        { status: 503 }
      );
    }

    const forwardedFor = request.headers.get('x-forwarded-for');
    const clientIp = forwardedFor ? forwardedFor.split(',')[0].trim() : 'local';

    const rate = checkRateLimit(clientIp);
    if (!rate.allowed) {
      return NextResponse.json(
        {
          ok: false,
          code: 'RATE_LIMITED',
          message: `Too many requests from your network. Please wait ${rate.retryAfterSec} seconds or reach our admissions team directly via WhatsApp.`,
        },
        {
          status: 429,
          headers: { 'Retry-After': String(rate.retryAfterSec) },
        }
      );
    }

    const body = await request.json();
    const parsed = enquirySchema.safeParse(body);

    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] || 'form');
        if (!fieldErrors[key]) {
          fieldErrors[key] = issue.message;
        }
      }
      return NextResponse.json(
        {
          ok: false,
          code: 'VALIDATION_ERROR',
          message: 'Please review the highlighted fields and try again.',
          fieldErrors,
        },
        { status: 400 }
      );
    }

    // Fast-bot timing guard (reject sub-1200ms automated form dumps)
    if (parsed.data.form_rendered_at && Date.now() - parsed.data.form_rendered_at < 1200) {
      return NextResponse.json(
        {
          ok: false,
          code: 'SPAM_REJECTED',
          message: 'Submission flagged by automated protection. Please wait a moment and try again.',
        },
        { status: 400 }
      );
    }

    const saved = await saveEnquiryLead(parsed.data);

    // Safe non-PII operational log
    console.info(
      `[learnifyops-dba] lead_persisted lead_id=${saved.lead_id} duplicate=${saved.duplicate} storage=${saved.storage}`
    );

    return NextResponse.json(
      {
        ok: true,
        lead_id: saved.lead_id,
        conversion_id: saved.conversion_id,
        duplicate: saved.duplicate,
        redirect_to: '/thank-you',
      },
      { status: saved.duplicate ? 200 : 201 }
    );
  } catch (err) {
    if (err instanceof LeadBackendError) {
      console.error('[learnifyops-dba] enquiry_backend_error', err.code, err.status);
      return NextResponse.json(
        {
          ok: false,
          code: err.code,
          message: err.message,
          ...(err.fieldErrors ? { fieldErrors: err.fieldErrors } : {}),
        },
        { status: err.status }
      );
    }

    console.error('[learnifyops-dba] enquiry_submission_error', err instanceof Error ? err.message : 'unknown');
    return NextResponse.json(
      {
        ok: false,
        code: 'INTERNAL_ERROR',
        message:
          'We could not submit your enquiry right now. Your details are still in the form—please try again or contact admissions on WhatsApp.',
      },
      { status: 500 }
    );
  }
}
