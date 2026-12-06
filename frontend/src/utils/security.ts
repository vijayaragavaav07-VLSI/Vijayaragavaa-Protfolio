/**
 * Security utilities for URL validation, input sanitization, and client-side rate limiting.
 */

const SAFE_PROTOCOLS = new Set(['https:', 'http:', 'mailto:']);

/**
 * Validates and sanitizes a URL before using it in href, src, or window.location.
 * Blocks javascript:, vbscript:, data:, file:, and other unsafe schemes.
 */
export function sanitizeUrl(
  rawUrl: string | undefined | null,
  options: { allowRelative?: boolean; allowBlob?: boolean; fallback?: string } = {}
): string {
  const { allowRelative = true, allowBlob = false, fallback = '#' } = options;
  if (!rawUrl || typeof rawUrl !== 'string') return fallback;

  const trimmed = rawUrl.trim();
  if (!trimmed || trimmed === '#') return fallback;

  // Reject control characters or whitespace-obfuscated schemes
  // eslint-disable-next-line no-control-regex
  if (/[\x00-\x1f\x7f]/.test(trimmed)) return fallback;

  if (allowRelative && trimmed.startsWith('/') && !trimmed.startsWith('//')) {
    return trimmed;
  }

  try {
    const parsed = new URL(trimmed);
    if (allowBlob && parsed.protocol === 'blob:') {
      return trimmed;
    }
    if (SAFE_PROTOCOLS.has(parsed.protocol)) {
      return parsed.toString();
    }
  } catch {
    return fallback;
  }

  return fallback;
}

/**
 * Strips control characters and HTML tag brackets from user-supplied text,
 * then enforces a maximum character length.
 */
export function sanitizeText(value: string, maxLength = 1000): string {
  if (typeof value !== 'string') return '';
  return value
    // eslint-disable-next-line no-control-regex
    .replace(/[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]/g, '')
    .replace(/[<>]/g, '')
    .trim()
    .slice(0, maxLength);
}

/**
 * Validates email syntax without catastrophic backtracking.
 */
export function isValidEmail(email: string): boolean {
  const trimmed = email.trim();
  if (trimmed.length < 5 || trimmed.length > 254) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed);
}

/**
 * Simple localStorage-backed cooldown rate limiter to deter automated form/login spam.
 * Returns { allowed: true, remainingMs: 0 } or { allowed: false, remainingMs }.
 */
export function checkRateLimit(
  key: string,
  cooldownMs: number
): { allowed: boolean; remainingSeconds: number } {
  try {
    const storageKey = `vv_rl_${key}`;
    const lastTs = Number(localStorage.getItem(storageKey) || '0');
    const now = Date.now();
    if (lastTs && now - lastTs < cooldownMs) {
      return {
        allowed: false,
        remainingSeconds: Math.ceil((cooldownMs - (now - lastTs)) / 1000),
      };
    }
    localStorage.setItem(storageKey, String(now));
    return { allowed: true, remainingSeconds: 0 };
  } catch {
    return { allowed: true, remainingSeconds: 0 };
  }
}
