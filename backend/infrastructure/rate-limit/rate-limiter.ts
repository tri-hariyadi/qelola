import { RateLimitError } from '@domain/errors/app-error';
import { t } from '@lib/i18n';
import AppData from '@presentation/http/app-data';

interface Bucket {
  count: number;
  resetAt: number;
}

/**
 * Fixed-window, in-memory rate limiter keyed by an arbitrary string
 * (e.g. `${ip}:${route}`). Good enough for a single Next.js instance /
 * local dev. In a multi-instance production deployment, replace the
 * Map below with Redis (INCR + EXPIRE) — the checkRateLimit() call
 * signature at every call site would stay identical.
 */
const buckets = new Map<string, Bucket>();

export function checkRateLimit(key: string, limit: number, windowMs: number): void {
  const now = Date.now();
  const bucket = buckets.get(key);

  if (!bucket || bucket.resetAt < now) {
    buckets.set(key, { count: 1, resetAt: now + windowMs });
    return;
  }

  if (bucket.count >= limit) {
    throw new RateLimitError({
      message: t('failed_api_limit_desc'),
      data: AppData.apiLimit(),
    });
  }

  bucket.count += 1;
}
