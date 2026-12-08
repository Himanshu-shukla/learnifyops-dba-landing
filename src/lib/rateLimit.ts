type Bucket = {
  count: number;
  resetAt: number;
};

const buckets = new Map<string, Bucket>();

const MAX_REQUESTS = Number(process.env.RATE_LIMIT_MAX || 8);
const WINDOW_MS = Number(process.env.RATE_LIMIT_WINDOW_MS || 10 * 60 * 1000);

export function checkRateLimit(identifier: string): { allowed: boolean; retryAfterSec: number } {
  const now = Date.now();
  const current = buckets.get(identifier);

  if (!current || now > current.resetAt) {
    buckets.set(identifier, { count: 1, resetAt: now + WINDOW_MS });
    return { allowed: true, retryAfterSec: 0 };
  }

  if (current.count >= MAX_REQUESTS) {
    return {
      allowed: false,
      retryAfterSec: Math.max(1, Math.ceil((current.resetAt - now) / 1000)),
    };
  }

  current.count += 1;
  buckets.set(identifier, current);
  return { allowed: true, retryAfterSec: 0 };
}
