/**
 * META CONVERSIONS API — server tomonidan `Lead` hodisasi
 * ----------------------------------------------------------------
 * Nega kerak: brauzer Pixel'i faqat cookie roziligi ("Qabul qilish")dan keyin
 * yuklanadi, reklama blokerlari ham uni to'xtatadi. Natijada Meta arizalarni
 * ko'rmaydi va "Lead" konversiyasiga optimallasha olmaydi. Server hodisasi
 * `/api/leads` arizani QABUL QILGANDAN keyin yuboriladi — bloker ta'sir qilmaydi.
 *
 * Deduplikatsiya: `event_id` = ariza raqami (GFF-…). Brauzer Pixel'i ham
 * `Lead` ni shu `eventID` bilan yuboradi (lib/analytics.ts) — Meta ikkalasini
 * bitta hodisa deb sanaydi.
 *
 * Sifat filtri: spam bahosi yuqori arizalar Meta'ga YUBORILMAYDI — reklama
 * algoritmi keraksiz arizalarga emas, haqiqiy arizalarga o'rgansin.
 *
 * Shaxsiy ma'lumot:
 *   · cookie roziligi `necessary` (faqat zarurlari) — hodisa umuman yuborilmaydi;
 *   · rozilik `all` — telefon va ism SHA-256 xeshda (Meta talabi bo'yicha) qo'shiladi;
 *   · rozilik tanlanmagan — faqat IP, brauzer va reklama klik ID (fbclid) ketadi.
 *
 * Sozlash: admin → Sozlamalar → "Meta Conversions API" (yoki env META_CAPI_TOKEN).
 * Token: Events Manager → dataset → Settings → Conversions API → Generate access token.
 */

import { createHash } from 'node:crypto';
import '../runtime-secrets';
import { effectiveIntegrations, getContent } from '../content';
import { SITE_URL } from '../config';
import { sanitizeLog } from '../utils';
import type { LeadRecord } from '../types';

const GRAPH_VERSION = 'v21.0';
/** Shu va undan yuqori spam bahosi — Meta'ga yuborilmaydi */
export const CAPI_MAX_SPAM = 50;

type ConsentValue = 'all' | 'necessary' | null;

export interface MetaClientSignals {
  /** `_fbc` cookie yoki fbclid'dan tuzilgan `fb.1.<ms>.<fbclid>` */
  fbc?: string;
  /** `_fbp` cookie (Pixel yuklangan bo'lsa) */
  fbp?: string;
  /** Ariza yuborilgan sahifaning to'liq manzili */
  eventSourceUrl?: string;
  consent: ConsentValue;
}

export interface CapiResult {
  ok: boolean;
  skipped?: string;
  detail?: string;
}

function runtimeSecret(key: string): string {
  const read = (globalThis as { __gffRuntimeSecrets?: () => Record<string, string> }).__gffRuntimeSecrets;
  return (read?.()[key] ?? '').trim();
}

export function capiConfig(): { pixelId: string; token: string; testCode: string; enabled: boolean } {
  let pixelId = '';
  try {
    pixelId = effectiveIntegrations(getContent().integrations).metaPixelId;
  } catch {
    pixelId = (process.env.NEXT_PUBLIC_META_PIXEL_ID ?? '').trim();
  }
  const token = runtimeSecret('metaCapiToken') || (process.env.META_CAPI_TOKEN ?? '').trim();
  const testCode = runtimeSecret('metaCapiTestCode') || (process.env.META_CAPI_TEST_CODE ?? '').trim();
  return { pixelId, token, testCode, enabled: Boolean(pixelId && token) };
}

const sha = (v: string) => createHash('sha256').update(v).digest('hex');

/** Meta formati: faqat raqamlar, mamlakat kodi bilan (998…) */
export function normalizePhoneForMeta(raw: string): string {
  let d = raw.replace(/\D/g, '');
  if (d.length === 9) d = `998${d}`;
  return d;
}

/** Cookie sarlavhasidan rozilikni o'qish (CookieConsent.tsx yozadi) */
export function consentFromCookie(cookieHeader: string | null | undefined): ConsentValue {
  const m = /(?:^|;\s*)gff_cookie_consent=(all|necessary)(?:;|$)/.exec(cookieHeader ?? '');
  return (m?.[1] as ConsentValue) ?? null;
}

export function cookieValue(cookieHeader: string | null | undefined, name: string): string | undefined {
  const re = new RegExp(`(?:^|;\\s*)${name}=([^;]+)`);
  const m = re.exec(cookieHeader ?? '');
  return m?.[1] ? decodeURIComponent(m[1]) : undefined;
}

const FBC_RE = /^fb\.\d\.\d{10,14}\.[\w-]{10,500}$/;
const FBP_RE = /^fb\.\d\.\d{10,14}\.\d{5,25}$/;

export function buildLeadEvent(lead: LeadRecord, s: MetaClientSignals) {
  const user: Record<string, unknown> = {
    client_ip_address: lead.source.ip && lead.source.ip !== 'unknown' ? lead.source.ip : undefined,
    client_user_agent: lead.source.userAgent || undefined,
    fbc: s.fbc && FBC_RE.test(s.fbc) ? s.fbc : undefined,
    fbp: s.fbp && FBP_RE.test(s.fbp) ? s.fbp : undefined,
    external_id: lead.source.visitorId ? [sha(lead.source.visitorId)] : undefined,
  };
  if (s.consent === 'all') {
    const phone = normalizePhoneForMeta(lead.contact.phoneRaw || lead.contact.phone || '');
    if (phone.length >= 11) user.ph = [sha(phone)];
    const first = (lead.contact.fullName ?? '').trim().split(/\s+/)[0]?.toLowerCase();
    if (first) user.fn = [sha(first)];
    if (lead.contact.email) user.em = [sha(lead.contact.email.trim().toLowerCase())];
    user.country = [sha('uz')];
  }
  for (const k of Object.keys(user)) if (user[k] === undefined) delete user[k];

  const page = lead.source.page && lead.source.page.startsWith('/') ? lead.source.page : '/';
  return {
    event_name: 'Lead',
    event_time: Math.floor(new Date(lead.createdAt ?? Date.now()).getTime() / 1000),
    event_id: lead.ref,
    action_source: 'website',
    event_source_url: s.eventSourceUrl?.startsWith('http') ? s.eventSourceUrl.slice(0, 1000) : `${SITE_URL}${page}`,
    user_data: user,
    custom_data: {
      content_name: lead.type === 'sample' ? 'sample_request' : lead.type,
      lead_type: lead.type,
      ...(lead.request.products?.length ? { num_items: lead.request.products.length } : {}),
    },
  };
}

/** Arizani Meta'ga yuborish. Hech qachon xato tashlamaydi. */
export async function sendLeadToMeta(lead: LeadRecord, s: MetaClientSignals): Promise<CapiResult> {
  const cfg = capiConfig();
  if (!cfg.enabled) return { ok: false, skipped: 'not_configured' };
  if (s.consent === 'necessary') return { ok: false, skipped: 'no_consent' };
  if ((lead.spamScore ?? 0) >= CAPI_MAX_SPAM) return { ok: false, skipped: 'spam' };

  const body: Record<string, unknown> = { data: [buildLeadEvent(lead, s)] };
  if (cfg.testCode) body.test_event_code = cfg.testCode;

  try {
    const res = await fetch(
      `https://graph.facebook.com/${GRAPH_VERSION}/${encodeURIComponent(cfg.pixelId)}/events?access_token=${encodeURIComponent(cfg.token)}`,
      {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(body),
        signal: AbortSignal.timeout(5000),
      },
    );
    const json = (await res.json().catch(() => ({}))) as { events_received?: number; error?: { message?: string } };
    if (res.ok && (json.events_received ?? 0) > 0) return { ok: true };
    return { ok: false, detail: sanitizeLog(json.error?.message ?? `HTTP ${res.status}`).slice(0, 200) };
  } catch (err) {
    // xato matnida token bo'lishi mumkin — yashiramiz
    return { ok: false, detail: sanitizeLog(String(err).replace(/access_token=[^&\s]+/g, 'access_token=***')).slice(0, 200) };
  }
}

/**
 * Tokenni saqlashdan oldin tekshirish.
 * Events Manager bergan token faqat hodisa YUBORADI — `GET /{pixel}` unga "(#100) Missing Permission"
 * qaytaradi. Shuning uchun aynan `/events` ga 30 kunlik hodisa yuboramiz: Meta 7 kundan eski hodisani
 * butun so'rov bilan rad etadi va hech narsa yozmaydi, lekin ruxsatni oldin tekshiradi. Demak:
 * ruxsat xatosi — token yaroqsiz; parametr (sana) xatosi — token yaroqli.
 */
export async function verifyCapiToken(pixelId: string, token: string): Promise<{ ok: boolean; detail?: string }> {
  const probe = {
    data: [
      {
        event_name: 'TokenCheck',
        event_time: Math.floor(Date.now() / 1000) - 30 * 86400,
        action_source: 'website',
        event_source_url: SITE_URL,
        user_data: { client_user_agent: 'gff-token-check' },
      },
    ],
  };
  try {
    const res = await fetch(
      `https://graph.facebook.com/${GRAPH_VERSION}/${encodeURIComponent(pixelId)}/events?access_token=${encodeURIComponent(token)}`,
      {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(probe),
        signal: AbortSignal.timeout(8000),
      },
    );
    if (res.ok) return { ok: true };
    const json = (await res.json().catch(() => ({}))) as {
      error?: { message?: string; code?: number; error_subcode?: number };
    };
    const e = json.error;
    // subcode 33 — obyekt yo'q yoki ruxsat yo'q
    const denied = e?.error_subcode === 33 || /permission|does not exist/i.test(e?.message ?? '');
    if (e?.code === 100 && !denied) return { ok: true };
    return { ok: false, detail: sanitizeLog(e?.message ?? `HTTP ${res.status}`).slice(0, 200) };
  } catch (err) {
    return { ok: false, detail: sanitizeLog(String(err).replace(/access_token=[^&\s]+/g, 'access_token=***')).slice(0, 200) };
  }
}

/* ------------------------------------------------------------------ */
/* PageView — reklama lid sahifalari uchun server hodisasi             */
/* ------------------------------------------------------------------ */

export interface PageViewSignals extends MetaClientSignals {
  /** Brauzer Pixel'i bilan bir xil ID (lib/meta-click.ts → pageviewEventId) */
  eventId: string;
  ip?: string;
  userAgent?: string;
}

const PV_ID_RE = /^pv-[a-z0-9]{8,40}$/i;

/**
 * Lid sahifasi ko'rilganini Meta'ga server orqali yuborish.
 * Nega: Pixel faqat "Qabul qilish"dan keyin yuklanadi — reklamadan kelganlarning
 * ko'pi uni bosmaydi, Meta esa ularni ko'rmaydi (landing page view juda kam chiqadi).
 * Shaxsiy ma'lumot yuborilmaydi: faqat IP, brauzer va reklama klik ID (fbc).
 * "Faqat zaruriylar" tanlangan bo'lsa — umuman yuborilmaydi (Lead bilan bir xil qoida).
 * Hech qachon xato tashlamaydi.
 */
export async function sendPageViewToMeta(s: PageViewSignals): Promise<CapiResult> {
  const cfg = capiConfig();
  if (!cfg.enabled) return { ok: false, skipped: 'not_configured' };
  if (s.consent === 'necessary') return { ok: false, skipped: 'no_consent' };
  if (!PV_ID_RE.test(s.eventId)) return { ok: false, skipped: 'bad_event_id' };
  const url = s.eventSourceUrl?.startsWith(SITE_URL) ? s.eventSourceUrl.slice(0, 1000) : undefined;
  if (!url) return { ok: false, skipped: 'bad_url' };

  const user: Record<string, unknown> = {
    client_ip_address: s.ip && s.ip !== 'unknown' ? s.ip : undefined,
    client_user_agent: s.userAgent || undefined,
    fbc: s.fbc && FBC_RE.test(s.fbc) ? s.fbc : undefined,
    fbp: s.fbp && FBP_RE.test(s.fbp) ? s.fbp : undefined,
  };
  for (const k of Object.keys(user)) if (user[k] === undefined) delete user[k];
  if (!user.client_user_agent) return { ok: false, skipped: 'no_user_agent' };

  const body: Record<string, unknown> = {
    data: [
      {
        event_name: 'PageView',
        event_time: Math.floor(Date.now() / 1000),
        event_id: s.eventId,
        action_source: 'website',
        event_source_url: url,
        user_data: user,
      },
    ],
  };
  if (cfg.testCode) body.test_event_code = cfg.testCode;

  try {
    const res = await fetch(
      `https://graph.facebook.com/${GRAPH_VERSION}/${encodeURIComponent(cfg.pixelId)}/events?access_token=${encodeURIComponent(cfg.token)}`,
      {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(body),
        signal: AbortSignal.timeout(5000),
      },
    );
    const json = (await res.json().catch(() => ({}))) as { events_received?: number; error?: { message?: string } };
    if (res.ok && (json.events_received ?? 0) > 0) return { ok: true };
    return { ok: false, detail: sanitizeLog(json.error?.message ?? `HTTP ${res.status}`).slice(0, 200) };
  } catch (err) {
    return { ok: false, detail: sanitizeLog(String(err).replace(/access_token=[^&\s]+/g, 'access_token=***')).slice(0, 200) };
  }
}
