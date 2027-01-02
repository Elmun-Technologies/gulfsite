/**
 * POST /api/meta/pv — reklama lid sahifasi ko'rilganini Meta CAPI'ga uzatish
 * ----------------------------------------------------------------
 * Faqat `/(uz|ru|en)/namuna` sahifalari uchun (reklama trafigi). Botlar va
 * ortiqcha so'rovlar tashlanadi. Javob har doim 204 — brauzerda xato chiqmasin.
 * Batafsil: lib/leads/meta-capi.ts → sendPageViewToMeta.
 */

import { preflight, withCors } from '@/lib/cors';
import { clientIp } from '@/lib/leads/antispam';
import { isBot } from '@/lib/analytics-store';
import { SITE_URL } from '@/lib/config';
import { sanitizeLog } from '@/lib/utils';
import { consentFromCookie, cookieValue, sendPageViewToMeta } from '@/lib/leads/meta-capi';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const NO_CONTENT = () => new Response(null, { status: 204 });
const LANDING_RE = /^\/(uz|ru|en)\/namuna\/?$/;

/* daqiqasiga 20 so'rov / IP */
const BUCKETS = new Map<string, { n: number; reset: number }>();
function allowed(ip: string): boolean {
  const now = Date.now();
  if (BUCKETS.size > 20_000) BUCKETS.clear();
  const b = BUCKETS.get(ip);
  if (!b || b.reset < now) {
    BUCKETS.set(ip, { n: 1, reset: now + 60_000 });
    return true;
  }
  b.n += 1;
  return b.n <= 20;
}

function str(v: unknown, max: number): string | undefined {
  return typeof v === 'string' && v.length <= max ? v : undefined;
}

async function handlePost(req: Request): Promise<Response> {
  const ua = req.headers.get('user-agent') ?? '';
  if (isBot(ua)) return NO_CONTENT();
  const ip = clientIp(req.headers);
  if (!allowed(ip)) return NO_CONTENT();

  let body: Record<string, unknown>;
  try {
    const text = await req.text();
    if (text.length > 4_000) return NO_CONTENT();
    body = JSON.parse(text) as Record<string, unknown>;
  } catch {
    return NO_CONTENT();
  }

  const url = str(body.url, 1000);
  let path = '';
  try {
    if (url && url.startsWith(SITE_URL)) path = new URL(url).pathname;
  } catch {
    path = '';
  }
  if (!LANDING_RE.test(path)) return NO_CONTENT();

  const cookies = req.headers.get('cookie');
  const bodyConsent = body.consent;
  const res = await sendPageViewToMeta({
    eventId: str(body.eventId, 60) ?? '',
    eventSourceUrl: url,
    fbc: str(body.fbc, 600) || cookieValue(cookies, '_fbc'),
    fbp: str(body.fbp, 100) || cookieValue(cookies, '_fbp'),
    // split deploy'da (Vercel → fly) cookie kelmaydi — rozilik body'dan, bo'lmasa cookie'dan
    consent: bodyConsent === 'all' || bodyConsent === 'necessary' ? bodyConsent : consentFromCookie(cookies),
    ip,
    userAgent: ua.slice(0, 500),
  });
  if (!res.ok && !res.skipped) console.warn('[api/meta/pv] Meta CAPI:', sanitizeLog(res.detail ?? ''));
  return NO_CONTENT();
}

export async function POST(req: Request): Promise<Response> {
  return withCors(req, await handlePost(req));
}

export function OPTIONS(req: Request) {
  return preflight(req);
}
