'use client';

/**
 * META REKLAMA KLIK ID (fbclid) — Conversions API uchun
 * ----------------------------------------------------------------
 * Reklamadan kelgan tashrif URL'ida `?fbclid=…` bo'ladi. Pixel yuklanmagan
 * bo'lsa (cookie roziligi berilmagan / bloker) `_fbc` cookie yaratilmaydi va
 * ariza qaysi reklamadan kelgani yo'qoladi. Shuning uchun fbclid'ni sessiya
 * davomida (sessionStorage) saqlaymiz va ariza bilan serverga yuboramiz.
 * Server uni Meta'ga `fbc` sifatida beradi (lib/leads/meta-capi.ts).
 */

const KEY = 'gff_fbc';

function readCookie(name: string): string | undefined {
  if (typeof document === 'undefined') return undefined;
  const m = new RegExp(`(?:^|;\\s*)${name}=([^;]+)`).exec(document.cookie);
  return m?.[1] ? decodeURIComponent(m[1]) : undefined;
}

/** Sahifa ochilganda chaqiriladi: URL'da fbclid bo'lsa — saqlab qo'yamiz */
export function captureFbclid(): void {
  if (typeof window === 'undefined') return;
  try {
    const id = new URLSearchParams(window.location.search).get('fbclid');
    if (id && /^[\w-]{10,500}$/.test(id)) {
      window.sessionStorage.setItem(KEY, `fb.1.${Date.now()}.${id}`);
    }
  } catch {
    /* sessionStorage bloklangan bo'lishi mumkin */
  }
}

/** Ariza bilan yuboriladigan Meta identifikatorlari */
export function metaClickIds(): { fbc?: string; fbp?: string } {
  let stored: string | undefined;
  try {
    stored = window.sessionStorage.getItem(KEY) ?? undefined;
  } catch {
    stored = undefined;
  }
  return { fbc: readCookie('_fbc') ?? stored, fbp: readCookie('_fbp') };
}

/**
 * PageView uchun umumiy eventID — brauzer Pixel'i va server (CAPI) bitta
 * sahifa ko'rishini ikki marta sanamasligi uchun. Har manzil uchun bitta ID.
 */
let pvCache: { path: string; id: string } | null = null;
export function pageviewEventId(path: string = typeof window === 'undefined' ? '' : window.location.pathname): string {
  if (pvCache && pvCache.path === path) return pvCache.id;
  const rnd =
    typeof crypto !== 'undefined' && 'randomUUID' in crypto
      ? crypto.randomUUID().replace(/-/g, '')
      : `${Date.now().toString(36)}${Math.random().toString(36).slice(2)}`;
  pvCache = { path, id: `pv-${rnd.slice(0, 24)}` };
  return pvCache.id;
}
