/**
 * SEO — metadata va strukturali ma'lumotlar (JSON-LD)
 */

import type { Metadata } from 'next';
import { LOCALE_META, type AppLocale } from '@/i18n';
import { siteConfig, SITE_URL } from './config';
import type { CatalogProduct } from './types';
import { tr, CATEGORIES, ALL_GROUPS, APPLICATIONS, FORMS, type Trilingual } from './taxonomy';
import { productDescription } from './catalog-copy';
import { productFacts } from './product-facts';
import { hasRealDosage } from './dosage';

const SITE = siteConfig;

export function absoluteUrl(path: string): string {
  if (/^https?:\/\//.test(path)) return path;
  return `${SITE_URL}${path.startsWith('/') ? '' : '/'}${path}`;
}

/**
 * Matnni SO'Z CHEGARASIDA qisqartirish (§13.1/§13.2).
 * ----------------------------------------------------------------
 * Nega `.slice(0, 155)` emas: qattiq kesish so'z o'rtasida tugaydi
 * ("…sut mahsul") va Google snippet'ida xunuk ko'rinadi. Bundan tashqari
 * HTML entitilar (`&` → `&amp;`) atribut uzunligini oshiradi, shuning
 * uchun chegarada bir necha belgi zaxira qoldiriladi.
 */
export function clipText(text: string, max: number): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max);
  // Avval GAP chegarasida (". ") kesamiz — "…" siz, to'liq jumla bilan tugaydi
  const lastSentence = Math.max(cut.lastIndexOf('. '), cut.lastIndexOf('! '), cut.lastIndexOf('? '));
  if (lastSentence > max * 0.5) return cut.slice(0, lastSentence + 1);
  const lastSpace = cut.lastIndexOf(' ');
  return `${cut.slice(0, lastSpace > max * 0.6 ? lastSpace : max).replace(/[\s,.\-–—]+$/, '')}…`;
}

/**
 * Sarlavhani "…" siz sig'dirish: nomzodlardan (uzundan qisqaga) `max` ga
 * sig'adigan birinchisini tanlaydi. Hech biri sig'masa — oxirgisini (odatda
 * faqat mahsulot nomi) so'z chegarasida qisqartiradi.
 */
export function fitTitle(candidates: string[], max: number): string {
  for (const c of candidates) if (c.length <= max) return c;
  return clipText(candidates[candidates.length - 1] ?? '', max);
}

export function localizedPath(locale: AppLocale, path = ''): string {
  let clean = path.startsWith('/') ? path : `/${path}`;
  // Idempotent: sahifa breadcrumb'lari `href: /${locale}/…` (Link uchun) beradi —
  // prefiks ikki marta qo'shilsa JSON-LD `…/uz/uz/catalog` (404) bo'lardi.
  if (clean === `/${locale}` || clean.startsWith(`/${locale}/`) || clean.startsWith(`/${locale}?`)) {
    clean = clean.slice(locale.length + 1) || '/';
  }
  const suffix = clean === '/' ? '' : clean.replace(/\/$/, '');
  return `/${locale}${suffix}`;
}

interface BuildMetadataOptions {
  locale: AppLocale;
  title: string;
  description?: string;
  path?: string;
  image?: string;
  keywords?: string[];
  noIndex?: boolean;
  type?: 'website' | 'article' | 'product';
  /** hreflang faqat shu tillarga (standart — hammasi). Blog: faqat uz/ru. */
  languages?: AppLocale[];
  /** article uchun: ISO sana */
  publishedTime?: string;
  modifiedTime?: string;
}

export function buildMetadata(opts: BuildMetadataOptions): Metadata {
  const { locale, title, description = SITE.seo.defaultDescription, path = '', image, keywords, noIndex, type = 'website', languages, publishedTime, modifiedTime } = opts;
  const url = absoluteUrl(localizedPath(locale, path));
  const ogImage = absoluteUrl(image ?? SITE.seo.ogImage);
  const meta = LOCALE_META[locale];

  const alternates: Metadata['alternates'] = {
    canonical: url,
    languages: {
      ...Object.fromEntries(
        (languages ?? (['uz', 'ru', 'en'] as AppLocale[])).map((l) => [l, absoluteUrl(localizedPath(l, path))]),
      ),
      // §13.5 — til aniqlanmagan foydalanuvchi uchun standart variant
      'x-default': absoluteUrl(localizedPath('uz', path)),
    },
  };

  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    keywords: [...(keywords ?? SITE.seo.keywords)],
    alternates,
    openGraph: {
      // Next.js OpenGraph turi faqat 'website'|'article' ni qabul qiladi;
      // mahsulot sahifalari uchun schema.org Product JSON-LD ishlatiladi.
      type: type === 'article' ? 'article' : 'website',
      ...(type === 'article' && publishedTime ? { publishedTime } : {}),
      ...(type === 'article' && modifiedTime ? { modifiedTime } : {}),
      // og:locale formati `uz_UZ` (meta.lang `uz-Latn-UZ` → replace `uz_Latn-UZ` beradi)
      locale: meta.tag,
      url,
      siteName: SITE.name,
      title,
      description,
      images: [{ url: ogImage, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImage],
      ...(SITE.seo.twitterHandle ? { site: SITE.seo.twitterHandle } : {}),
    },
    robots: noIndex
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
        },
  };
}

/* ------------------------------------------------------------
   JSON-LD
   ------------------------------------------------------------ */

const ENTITY_ALT_NAMES = [SITE.brand.full, 'GFF', 'GFF Uzbekistan', 'GFF.UZ', 'Gulf Flavours Uzbekistan'];

export function organizationLd(locale: AppLocale) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: SITE.brand.distributor,
    legalName: SITE.brand.legalLocal,
    alternateName: ENTITY_ALT_NAMES,
    url: SITE_URL,
    // Google logo talabi: ≥112×112, kvadratga yaqin, crawl qilinadigan rastr
    logo: absoluteUrl('/icons/icon-512.png'),
    image: absoluteUrl(SITE.seo.ogImage),
    description:
      locale === 'ru'
        ? 'Официальный и единственный дистрибьютор Gulf Flavours & Fragrances в Узбекистане.'
        : locale === 'en'
          ? 'The official and sole distributor of Gulf Flavours & Fragrances in Uzbekistan.'
          : 'Gulf Flavours & Fragrances kompaniyasining O‘zbekistondagi rasmiy va yagona distribyutori.',
    parentOrganization: {
      '@type': 'Organization',
      name: SITE.brand.legal,
      url: 'https://gulfflavours.ae',
      // 2002 — ota kompaniya (FZCO) yili; avval distribyutorga yozilgan edi (noto'g'ri fakt)
      foundingDate: String(SITE.brand.since),
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Jebel Ali Free Zone, P.O. Box 18129',
        addressLocality: 'Dubai',
        addressCountry: 'AE',
      },
    },
    address: {
      '@type': 'PostalAddress',
      streetAddress: SITE.contact.addressEn,
      addressLocality: 'Tashkent',
      addressCountry: 'UZ',
    },
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: SITE.contact.phonePrimary,
        contactType: 'sales',
        areaServed: 'UZ',
        availableLanguage: ['uz', 'ru', 'en'],
      },
      {
        '@type': 'ContactPoint',
        email: SITE.contact.salesEmail,
        contactType: 'customer support',
        areaServed: 'UZ',
        availableLanguage: ['uz', 'ru', 'en'],
      },
    ],
    sameAs: entitySameAs(),
  };
}

/** Organization va LocalBusiness uchun bir xil `sameAs` (entity mosligi). */
function entitySameAs(): string[] {
  return [
    'https://gulfflavours.ae',
    'https://gulfflavours.ru',
    SITE.social.telegram,
    SITE.social.instagram,
    SITE.social.linkedin,
    SITE.social.facebook,
    ...SITE.social.profiles,
  ].filter(Boolean);
}

export function localBusinessLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': `${SITE_URL}/#localbusiness`,
    name: SITE.brand.distributor,
    legalName: SITE.brand.legalLocal,
    alternateName: ENTITY_ALT_NAMES,
    sameAs: entitySameAs(),
    image: absoluteUrl(SITE.seo.ogImage),
    url: SITE_URL,
    telephone: SITE.contact.phonePrimary,
    email: SITE.contact.email,
    priceRange: '$$$',
    address: {
      '@type': 'PostalAddress',
      streetAddress: SITE.contact.addressEn,
      addressLocality: 'Tashkent',
      addressCountry: 'UZ',
    },
    geo: { '@type': 'GeoCoordinates', latitude: SITE.contact.lat, longitude: SITE.contact.lng },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '09:00',
        closes: '18:00',
      },
      { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Saturday', opens: '10:00', closes: '15:00' },
    ],
    areaServed: { '@type': 'Country', name: 'Uzbekistan' },
  };
}

export function breadcrumbLd(items: { name: string; path: string }[], locale: AppLocale) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: absoluteUrl(localizedPath(locale, item.path)),
    })),
  };
}

export interface ProductLdOptions {
  categoryName?: string;
  /**
   * Turli nom ("Ароматизатор «Вишня»") — title bilan bir xil. RU/UZ katalog
   * nomi faqat ta'm/hid ("Вишня", "Говядина"): JSON-LD'da yolg'iz turganda
   * AI/qidiruv uni meva yoki go'sht mahsuloti deb tushunadi.
   */
  name?: string;
  /** Sahifada ko'rinadigan tavsif (admin tavsifi ustuvor) — JSON-LD bilan mos */
  description?: string;
}

export function productLd(product: CatalogProduct, locale: AppLocale, opts: ProductLdOptions = {}) {
  const cat = CATEGORIES.find((c) => c.id === product.category);
  const group = ALL_GROUPS.find((g) => g.id === product.group);
  const plainName = tr(product.name, locale);
  const name = opts.name || plainName;
  const description =
    opts.description ||
    productFacts(product.slug, locale) ||
    productDescription(product.category, plainName, product.applications, product.copyVariant, locale);
  // Boshqa tillardagi nomlar — "cherry flavour" / "olcha aromatizatori" so'rovlari
  // shu mahsulotga bog'lanishi uchun (entity matching)
  const alternateName = Array.from(
    new Set([plainName, product.name.ru, product.name.en, product.name.uz].map((n) => n?.trim()).filter(Boolean)),
  ).filter((n) => n !== name);
  const url = `${SITE_URL}/${locale}/catalog/${product.slug}`;

  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    // KANONIK manzil — `/catalog/<slug>` (eski `/product/<slug>` 308 bilan
    // shu yerga yo'naltirilgan), shuning uchun JSON-LD `@id` ham shu URL
    '@id': `${url}#product`,
    url,
    name,
    ...(alternateName.length ? { alternateName } : {}),
    description,
    sku: product.sku,
    mpn: product.sku,
    productID: product.sku,
    brand: { '@type': 'Brand', name: SITE.brand.full },
    manufacturer: {
      '@type': 'Organization',
      name: SITE.brand.legal,
      address: { '@type': 'PostalAddress', addressLocality: 'Dubai', addressCountry: 'AE' },
    },
    category: opts.categoryName ?? tr(cat?.name, locale),
    // Qiymatlar sahifa tilida (avval RU sahifada "liquid" — xom id)
    additionalProperty: [
      { '@type': 'PropertyValue', name: 'Group', value: tr(group?.name, locale) },
      { '@type': 'PropertyValue', name: 'Form', value: tr(FORMS.find((f) => f.id === product.form)?.name, locale, product.form) },
      // shablon doza (qo'shimcha, komoditi) JSON-LD'ga yozilmaydi — `lib/dosage.ts`
      ...(hasRealDosage(product)
        ? [{ '@type': 'PropertyValue' as const, name: 'Recommended dosage', value: `${product.dosage.min}-${product.dosage.max}%` }]
        : []),
      { '@type': 'PropertyValue', name: 'Shelf life', value: `${product.shelfLifeMonths} months` },
      // `features` (halol, ISO, termostabil…) ATAYIN yozilmaydi: build-catalog.mjs
      // ularni kategoriya shabloni sifatida beradi, mahsulotga tasdiqlanmagan —
      // AI/qidiruvga sertifikat da'vosi sifatida uzatilmasin (llms-full.txt bilan bir xil qoida)
    ],
    // `offers` yo'q: narx e'lon qilinmaydi (B2B), Offer esa `price` siz Google'da
    // "Missing field 'price'" xatosi beradi. Product offers'siz ham to'g'ri.
  };
}

/** ItemList uchun yetarli bo'lgan minimal ma'lumot */
export interface LdItem {
  slug: string;
  name: Trilingual;
}

export function itemListLd(products: LdItem[], locale: AppLocale, name: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name,
    numberOfItems: products.length,
    itemListElement: products.slice(0, 100).map((p, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      url: absoluteUrl(localizedPath(locale, `/catalog/${p.slug}`)),
      name: tr(p.name, locale),
    })),
  };
}

export function faqLd(items: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((i) => ({
      '@type': 'Question',
      name: i.q,
      acceptedAnswer: { '@type': 'Answer', text: i.a },
    })),
  };
}

/** Blog maqolasi (BlogPosting) */
export function articleLd(opts: {
  locale: AppLocale;
  path: string;
  headline: string;
  description: string;
  published: string;
  /** Matn qayta yozilgan sana (bo'lmasa — `published`) */
  modified?: string;
  /** Maqola ko'rsatgan katalog pozitsiyalari (`blog-products.ts`) — Product @id bilan bog'lanadi */
  mentions?: { name: string; path: string }[];
}) {
  const url = absoluteUrl(localizedPath(opts.locale, opts.path));
  const mentions = (opts.mentions ?? []).map((m) => {
    const u = absoluteUrl(localizedPath(opts.locale, m.path));
    return { '@type': 'Product', '@id': `${u}#product`, name: m.name, url: u };
  });
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': `${url}#article`,
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    headline: opts.headline,
    description: opts.description,
    inLanguage: LOCALE_META[opts.locale].htmlLang,
    datePublished: opts.published,
    dateModified: opts.modified ?? opts.published,
    image: [absoluteUrl(SITE.seo.ogImage)],
    author: { '@id': `${SITE_URL}/#organization` },
    publisher: { '@id': `${SITE_URL}/#organization` },
    ...(mentions.length ? { mentions } : {}),
  };
}

/** AboutPage — "kompaniya haqida" sahifasi uchun */
export function aboutLd(locale: AppLocale) {
  return {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    name: `${SITE.name} — ${locale === 'ru' ? 'о компании' : locale === 'en' ? 'about us' : 'kompaniya haqida'}`,
    url: absoluteUrl(localizedPath(locale, '/about')),
    inLanguage: LOCALE_META[locale].htmlLang,
    about: { '@id': `${SITE_URL}/#organization` },
    // Organization tugunining O'ZI layout'da bitta marta chiqadi — bu yerda
    // faqat havola (bir xil @id ostida ikki xil name/url/manzil bo'lmasin).
    mainEntity: { '@id': `${SITE_URL}/#organization` },
  };
}

export function websiteLd(locale: AppLocale) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: SITE_URL,
    name: SITE.name,
    inLanguage: LOCALE_META[locale].htmlLang,
    publisher: { '@id': `${SITE_URL}/#organization` },
    potentialAction: {
      '@type': 'SearchAction',
      target: { '@type': 'EntryPoint', urlTemplate: `${SITE_URL}/${locale}/catalog?q={search_term_string}` },
      'query-input': 'required name=search_term_string',
    },
  };
}

/**
 * Ixtiyoriy havolalar ro'yxati uchun ItemList (tarmoqlar, kategoriyalar).
 * `itemListLd` faqat mahsulotlar uchun — bu umumiy variant.
 */
export function linkListLd(items: { path: string; name: string }[], locale: AppLocale, name: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name,
    numberOfItems: items.length,
    itemListElement: items.slice(0, 100).map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      url: absoluteUrl(localizedPath(locale, it.path)),
      name: it.name,
    })),
  };
}

export function collectionPageLd(locale: AppLocale, title: string, description: string, path: string, products: LdItem[]) {
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: title,
      description,
      url: absoluteUrl(localizedPath(locale, path)),
      isPartOf: { '@id': `${SITE_URL}/#website` },
    },
    itemListLd(products, locale, title),
  ];
}

/** Bosh sahifa uchun barcha JSON-LD bloklari */
export function homeLd(locale: AppLocale) {
  // organizationLd — layout'da (har sahifada bir marta), bu yerda takrorlanmaydi
  return [localBusinessLd(), websiteLd(locale)];
}

export { APPLICATIONS };
