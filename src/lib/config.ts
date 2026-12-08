/**
 * SAYT KONFIGURATSIYASI
 * ----------------------------------------------------------------
 * Barcha qiymatlar .env dan o'qiladi; yo'q bo'lsa — oqilona standart.
 * Hech qachon maxfiy kalitlarni NEXT_PUBLIC_ orqali ochmang.
 */

function str(key: string, fallback = ''): string {
  const v = process.env[key];
  return v && v.trim() ? v.trim() : fallback;
}

/**
 * Admin paneldan saqlangan sozlama (server-only `lib/runtime-secrets.ts` o'zini
 * `globalThis` ga ro'yxatdan o'tkazadi). Bu fayl klientga ham tushadi, shuning
 * uchun `node:fs` bu yerda import QILINMAYDI; klientda har doim ''.
 */
function runtimeSecret(key: string): string {
  const read = (globalThis as { __gffRuntimeSecrets?: () => Record<string, string> }).__gffRuntimeSecrets;
  const v = read?.()[key];
  return typeof v === 'string' ? v.trim() : '';
}

function num(key: string, fallback: number): number {
  const v = Number(process.env[key]);
  return Number.isFinite(v) && v > 0 ? v : fallback;
}

function bool(key: string, fallback = false): boolean {
  const v = process.env[key];
  if (v == null || v === '') return fallback;
  return ['1', 'true', 'yes', 'on'].includes(v.toLowerCase());
}

function trimSlash(url: string): string {
  return url.replace(/\/+$/, '');
}

/**
 * Production domeni — `NEXT_PUBLIC_SITE_URL` berilmasa (masalan Coolify build'ida
 * env/build-arg unutilsa) canonical, og:url, hreflang va JSON-LD `localhost:3000`
 * ga qurilib, Google sahifalarni indekslamas edi (2026-11-17 auditida aynan shu
 * topildi). Production build uchun xavfsiz zaxira — haqiqiy domen.
 */
const PRODUCTION_FALLBACK_URL = 'https://gulfflavours.uz';

const rawUrl = str(
  'NEXT_PUBLIC_SITE_URL',
  process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.NODE_ENV === 'production'
      ? PRODUCTION_FALLBACK_URL
      : 'http://localhost:3000',
);

export const SITE_URL = trimSlash(rawUrl);

export const siteConfig = {
  url: SITE_URL,
  name: str('NEXT_PUBLIC_SITE_NAME', 'GFF Uzbekistan'),
  brand: {
    short: 'GFF',
    full: 'Gulf Flavours & Fragrances',
    legal: 'Gulf Flavours & Fragrances FZCO',
    distributor: 'GFF Uzbekistan',
    /** O'zbekistondagi yuridik shaxs (yellowpages/goldenpages kartochkalaridagi kabi) */
    legalLocal: 'GULF FLAVOURS AND FRAGRANCES LLC',
    /** Ota kompaniya (FZCO) tashkil topgan yil — distribyutorniki EMAS */
    since: 2002,
  },

  /**
   * ALOQA — GFF_CLAUDE_CODE_PROMPT.md §15 dagi qiymatlar.
   * .env orqali o'zgartirish mumkin, lekin standart qiymatlar mijoz
   * bergan rasmiy kontaktlar.
   *
   * Katalog 2026 + mijoz javobi (2026-10-17):
   *   · manzil — Olmazor tumani, Qoraqamish 2/4 (Mirzo Ulug'bek EMAS);
   *   · e-mail — `sales-uzb@gff.co.ae` (ishlaydigan quti). `info@gulfflavours.uz`
   *     katalogda bor, lekin pochta qutisi hali ochilmagan — ochilgach
   *     NEXT_PUBLIC_EMAIL orqali yoqiladi (domen: gulfflavours.uz, Vercel).
   *   · ish vaqti — Du–Ju 09–18, Sha 10–15, Ya dam olish.
   */
  contact: {
    phonePrimary: str('NEXT_PUBLIC_PHONE_PRIMARY', '+998 97 570 77 60'),
    phoneSecondary: str('NEXT_PUBLIC_PHONE_SECONDARY', ''),
    phonePrimaryHref: `tel:${str('NEXT_PUBLIC_PHONE_PRIMARY', '+998 97 570 77 60').replace(/[^\d+]/g, '')}`,
    phoneSecondaryHref: `tel:${str('NEXT_PUBLIC_PHONE_SECONDARY', '').replace(/[^\d+]/g, '')}`,
    email: str('NEXT_PUBLIC_EMAIL', 'sales-uzb@gff.co.ae'),
    salesEmail: str('NEXT_PUBLIC_SALES_EMAIL', 'sales-uzb@gff.co.ae'),
    address: str(
      'NEXT_PUBLIC_ADDRESS',
      'Toshkent sh., Olmazor tumani, Qoraqamish massivi, 2/4-mavze, 25-uy, 1-xonadon',
    ),
    addressRu: str(
      'NEXT_PUBLIC_ADDRESS_RU',
      'г. Ташкент, Алмазарский район, массив Каракамыш, 2/4-квартал, дом 25, кв. 1',
    ),
    addressEn: str(
      'NEXT_PUBLIC_ADDRESS_EN',
      'Karakamysh 2/4, building 25, apt. 1, Olmazor district, Tashkent',
    ),
    /** Ish vaqti alohida qismlarda — formatlash dictionary orqali */
    hoursWeekFrom: str('NEXT_PUBLIC_HOURS_WEEK_FROM', '09:00'),
    hoursWeekTo: str('NEXT_PUBLIC_HOURS_WEEK_TO', '18:00'),
    hoursSatFrom: str('NEXT_PUBLIC_HOURS_SAT_FROM', '10:00'),
    hoursSatTo: str('NEXT_PUBLIC_HOURS_SAT_TO', '15:00'),
    hours: str('NEXT_PUBLIC_WORK_HOURS', 'Du–Ju 09:00–18:00, Sha 10:00–15:00'),
    hqAddress: 'P.O. Box 18129, Jebel Ali Free Zone, Dubai, United Arab Emirates',
    hqAddressShort: 'P.O. Box 18129, Jebel Ali Free Zone, Dubay, BAA',
    hqPhone: '+97148833923',
    hqPhoneLabel: '+971 4 883 3923',
    /**
     * ⚠ Brief §15 da HQ e-maili BERILMAGAN (faqat manzil va +971 4 883 3923).
     * Shuning uchun standart qiymat BO'SH — to'qilgan manzil ko'rsatilmaydi.
     * Mijoz bergach `NEXT_PUBLIC_HQ_EMAIL` orqali yoqiladi.
     */
    hqEmail: str('NEXT_PUBLIC_HQ_EMAIL', ''),
    mapsQuery: encodeURIComponent(
      str('NEXT_PUBLIC_MAPS_QUERY', 'Tashkent, Olmazor district, Karakamysh 2/4, 25'),
    ),
    mapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      str('NEXT_PUBLIC_MAPS_QUERY', 'Tashkent, Olmazor district, Karakamysh 2/4, 25'),
    )}`,
    // Qoraqamish-2/4 mavzesi (taxminiy markaz) — JSON-LD geo uchun
    lat: 41.3505,
    lng: 69.2063,
  },

  social: {
    telegram: str('NEXT_PUBLIC_TELEGRAM', 'https://t.me/GFF_uzb'),
    telegramHandle: str('NEXT_PUBLIC_TELEGRAM_HANDLE', '@GFF_uzb'),
    instagram: str('NEXT_PUBLIC_INSTAGRAM', 'https://instagram.com/gulfflavour.uz'),
    instagramHandle: str('NEXT_PUBLIC_INSTAGRAM_HANDLE', '@gulfflavour.uz'),
    linkedin: str('NEXT_PUBLIC_LINKEDIN'),
    facebook: str('NEXT_PUBLIC_FACEBOOK'),
    /** Ota-brend sayti (sameAs, JSON-LD) */
    parent: str('NEXT_PUBLIC_PARENT_SITE', 'https://gulfflavours.ae'),
    /**
     * Kompaniyaning ommaviy katalog profillari (egasi ochgan, jonli tekshirilgan).
     * JSON-LD `sameAs` va /llms.txt — AI qidiruv entity'ni shu manbalar bilan bog'laydi.
     * Yangi profil (2GIS, Yandex Business, Google Business) ochilsa — shu ro'yxatga.
     */
    profiles: [
      'https://www.yellowpages.uz/kompaniya/gulf-flavours-and-fragrances',
      'https://www.goldenpages.uz/company/?Id=125103',
    ],
  },

  business: {
    /** Client komponentlar uchun NEXT_PUBLIC_ orqali ham o'qiladi */
    sampleBoxMaxItems: num('NEXT_PUBLIC_SAMPLE_BOX_MAX', num('SAMPLE_BOX_MAX_ITEMS', 8)),
    sampleMaxVolume: num('SAMPLE_MAX_VOLUME', 100),
    sampleMinVolume: num('SAMPLE_MIN_VOLUME', 25),
    sampleDeliveryDays: num('SAMPLE_DELIVERY_DAYS', 3),
    minOrderKg: num('MIN_ORDER_KG', 5),
    discountThresholdKg: num('DISCOUNT_THRESHOLD_KG', 100),
    responseMinutes: num('RESPONSE_MINUTES', 30),
    volumeDiscountPct: num('VOLUME_DISCOUNT_PCT', 10),
  },

  stats: {
    founded: 2002,
    yearsExperience: new Date().getFullYear() - 2002,
    /** dizayn: "4000+ xomashyo bazasi" */
    rawMaterials: 4000,
    exportCountries: 12,
    uzRegions: 14,
    /**
     * ⚠ Soha yo'nalishlari soni BU YERDA saqlanmaydi: dizayn "14" deb
     * yozgan, ammo haqiqiy katalogda 18 ta yo'nalishda mahsulot bor.
     * §7.1 — sonlar MA'LUMOTDAN hisoblanadi:
     * `lib/design.ts → industriesWithData(locale).length`.
     */
  },

  analytics: {
    /** GTM konteyneri — GA4 va Meta Pixel shu orqali ulanadi (§12) */
    gtmId: str('NEXT_PUBLIC_GTM_ID'),
    ga4Id: str('NEXT_PUBLIC_GA4_ID'),
    yandexMetrikaId: str('NEXT_PUBLIC_YANDEX_METRIKA_ID'),
    turnstileSiteKey: str('NEXT_PUBLIC_TURNSTILE_SITE_KEY'),
  },

  /**
   * Katalog PDF va ishlab chiqarish videosi (§15 TODO).
   * Bo'sh yoki fayl mavjud bo'lmasa — tugma UMUMAN ko'rsatilmaydi
   * (`publicAssetExists` orqali tekshiriladi). O'lik havola yo'q.
   */
  /** Mijoz katalogi (UZ) — `scripts/build-brochure.mjs` joylashtiradi; flipbook: /brochure */
  catalogPdf: str('NEXT_PUBLIC_CATALOG_PDF', ''), // bo'sh → joriy tildagi broshyura PDF'i (lib/brochure)
  productionVideo: str('NEXT_PUBLIC_PRODUCTION_VIDEO', ''),

  seo: {
    defaultTitle: "GFF O‘zbekiston — oziq-ovqat aromatizatorlari va atirlar | Rasmiy distribyutor",
    titleTemplate: '%s — GFF O‘zbekiston',
    defaultDescription:
      'Gulf Flavours & Fragrances ning O‘zbekistondagi rasmiy va yagona distribyutori. 400+ oziq-ovqat aromatizatorlari va atir kompozitsiyalari. Bepul test box, halol sertifikati, Toshkentdagi ombor.',
    ogImage: '/images/og-home.jpg', // 1200×630 — buildMetadata shu o'lchamni e'lon qiladi
    twitterHandle: str('NEXT_PUBLIC_TWITTER_HANDLE'),
    keywords: [
      'aromatizatorlar', 'oziq-ovqat aromatizatorlari', 'пищевые ароматизаторы',
      'GFF', 'Gulf Flavours', 'atir kompozitsiyalari', 'парфюмерные композиции',
      'отдушки', 'halol aromatizator', 'vanil', 'Toshkent',
      'B2B yetkazib berish', 'test box', 'namuna',
    ],
  },
} as const;

/* ------------------------------------------------------------
   Server tomonidagi maxfiy sozlamalar
   ------------------------------------------------------------ */

export const serverConfig = {
  admin: {
    password: str('ADMIN_PASSWORD'),
    secret: str('ADMIN_SECRET'),
    cookieName: str('ADMIN_COOKIE_NAME', 'gff_admin'),
    sessionHours: num('ADMIN_SESSION_HOURS', 12),
    /** Standart parol o'rnatilmagan bo'lsa — panel bloklangan */
    get isConfigured(): boolean {
      return Boolean(this.password && this.secret && this.password !== "o'zgartiring-kuchli-parol");
    },
  },

  /**
   * Admin → Sozlamalar'da kiritilgan qiymat (DATA_DIR/secure, `lib/runtime-secrets.ts`)
   * env'dan USTUN turadi; admin'da bo'sh bo'lsa — env. Getter: saqlangandan keyin
   * qayta ishga tushirishsiz kuchga kiradi.
   */
  telegram: {
    get botToken(): string {
      return runtimeSecret('telegramBotToken') || str('TELEGRAM_BOT_TOKEN');
    },
    get chatIds(): string[] {
      return (runtimeSecret('telegramChatId') || str('TELEGRAM_CHAT_ID'))
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
    },
    get topicId(): string {
      return runtimeSecret('telegramTopicId') || str('TELEGRAM_TOPIC_ID');
    },
    get isEnabled(): boolean {
      return Boolean(this.botToken && this.chatIds.length);
    },
  },

  smtp: {
    host: str('SMTP_HOST'),
    port: num('SMTP_PORT', 587),
    secure: bool('SMTP_SECURE', false),
    user: str('SMTP_USER'),
    password: str('SMTP_PASSWORD'),
    /**
     * Yuboruvchi manzili. Standart — tasdiqlangan kontakt e-maili (§15);
     * to'qilgan domen (no-reply@gff.uz) ISHLATILMAYDI, chunki SPF/DKIM
     * bo'lmasa xatlar spam'ga tushadi. Real domen bilan almashtiring.
     */
    from: str('SMTP_FROM', `GFF Uzbekistan <${str('NEXT_PUBLIC_EMAIL', 'sales-uzb@gff.co.ae')}>`),
    to: str('LEAD_EMAIL_TO')
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean),
    get isEnabled(): boolean {
      return Boolean(this.host && this.user && this.password && this.to.length);
    },
  },

  webhook: {
    url: str('LEAD_WEBHOOK_URL'),
    secret: str('LEAD_WEBHOOK_SECRET'),
    get isEnabled(): boolean {
      return Boolean(this.url);
    },
  },

  antispam: {
    turnstileSecret: str('TURNSTILE_SECRET_KEY'),
    get turnstileEnabled(): boolean {
      return Boolean(this.turnstileSecret && siteConfig.analytics.turnstileSiteKey);
    },
    /** §11.2: bir IP dan 5 ta so'rov / 10 minut (600 s). */
    rateLimitMax: num('RATE_LIMIT_MAX', 5),
    rateLimitWindowSec: num('RATE_LIMIT_WINDOW_SECONDS', 600),
    duplicateGuardSec: num('DUPLICATE_GUARD_SECONDS', 120),
  },

  storage: {
    driver: str('LEAD_STORAGE_DRIVER', 'file'),
    path: str('LEAD_STORAGE_PATH', './data/leads'),
  },

  isProduction: process.env.NODE_ENV === 'production',
} as const;

/** Lead yig'ish kanallari sozlanganmi (admin panelida ogohlantirish uchun) */
export function notificationChannels(): { telegram: boolean; email: boolean; webhook: boolean } {
  return {
    telegram: serverConfig.telegram.isEnabled,
    email: serverConfig.smtp.isEnabled,
    webhook: serverConfig.webhook.isEnabled,
  };
}
