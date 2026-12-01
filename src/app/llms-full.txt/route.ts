/**
 * LLMS-FULL.TXT — to'liq katalog AI yordamchilar (ChatGPT, Claude, Perplexity, Gemini)
 * uchun bitta matn faylida: har pozitsiya — nomi (ru/en/uz), URL, shakl, qadoq,
 * mavjudlik, qo'llanish va (bo'lsa) texnik tavsif.
 *
 * Nega: `/llms.txt` faqat kategoriya/guruhlarga havola beradi; "где купить ванилин
 * в Ташкенте" kabi savolga javob berish uchun AI 600+ sahifani ochishi kerak edi.
 * Bu fayl bitta so'rovda butun assortimentni beradi (llmstxt.org konvensiyasi).
 *
 * Faqat ma'lumotdan (katalog, taksonomiya, product-facts) — qo'lda yozilgan
 * raqam/da'vo yo'q (§7.1). Sertifikat belgilari (features) ATAYIN chiqarilmaydi:
 * `build-catalog.mjs` ularni kategoriya shabloni sifatida beradi.
 * Doza faqat haqiqiy bo'lsa (`doseRange`, lib/dosage.ts); aroma kimyosida shakl ham shablon.
 */

import { SITE_URL, siteConfig } from '@/lib/config';
import { allProducts } from '@/lib/catalog';
import { ensureCatalog } from '@/lib/catalog-live';
import { doseRange } from '@/lib/dosage';
import { productFacts } from '@/lib/product-facts';
import { flavourGroupNote } from '@/lib/flavour-group-notes';
import { fragranceGroupNote } from '@/lib/fragrance-group-notes';
import { clipText } from '@/lib/seo';
import { ALL_GROUPS, APPLICATIONS, AVAILABILITY, CATEGORIES, FORMS, tr } from '@/lib/taxonomy';
import type { CatalogProduct } from '@/lib/types';

export const revalidate = 3600;

/** Bu kategoriyalarda `form` manbada yo'q — build-catalog shabloni (vanilin, kumarin "suyuq" emas) */
const TEMPLATE_FORM = new Set(['aroma-chemicals']);

const label = (list: { id: string; name: Record<'uz' | 'ru' | 'en', string> }[], id: string): string =>
  tr(list.find((x) => x.id === id)?.name, 'ru', id);

function productLine(p: CatalogProduct): string[] {
  const names = [p.name.ru, p.name.en, p.name.uz].filter((n, i, a) => n && a.indexOf(n) === i).join(' / ');
  const attrs: string[] = [`SKU ${p.sku}`];
  if (!TEMPLATE_FORM.has(p.category)) attrs.push(`форма: ${label(FORMS, p.form).toLowerCase()}`);
  if (p.packaging.length) attrs.push(`фасовка: ${p.packaging.join(' · ')} кг`);
  const dose = doseRange(p);
  if (dose) attrs.push(`дозировка ${dose}`);
  attrs.push(label(AVAILABILITY, p.availability).toLowerCase());
  const apps = p.applications.slice(0, 4).map((a) => label(APPLICATIONS, a).toLowerCase());
  if (apps.length) attrs.push(`применение: ${apps.join(', ')}`);

  const out = [`- [${names}](${SITE_URL}/ru/catalog/${p.slug}) — ${attrs.join('; ')}`];
  const about = p.description?.ru?.trim() || productFacts(p.slug, 'ru');
  if (about) out.push(`  ${clipText(about, 260)}`);
  return out;
}

export async function GET(): Promise<Response> {
  await ensureCatalog();
  const products = allProducts();
  const c = siteConfig.contact;
  const lines: string[] = [];

  lines.push(`# ${siteConfig.brand.distributor} — полный каталог (${products.length} позиций)`);
  lines.push('');
  lines.push(
    `> Официальный и единственный дистрибьютор ${siteConfig.brand.full} (Дубай, JAFZA) в Узбекистане. ` +
      `B2B-поставки пищевых ароматизаторов, парфюмерных композиций (отдушек), эфирных масел, ароматических веществ, ` +
      `пищевых добавок и сырья. Цены не публикуются — рассчитываются по запросу. ` +
      `Бесплатные образцы: до 8 позиций в одной коробке (25/50/100 г).`,
  );
  lines.push('');
  lines.push('## Как заказать');
  lines.push(`- Бесплатные образцы: ${SITE_URL}/ru/samples`);
  lines.push(`- Запрос цены (RFQ): ${SITE_URL}/ru/quote`);
  lines.push(`- Телефон: ${c.phonePrimary} · Telegram: ${siteConfig.social.telegram} · E-mail: ${c.salesEmail}`);
  lines.push(`- Адрес: ${c.addressEn}`);
  lines.push(`- Краткая версия: ${SITE_URL}/llms.txt · узбекская версия страниц: замените /ru/ на /uz/, английская — на /en/`);
  lines.push('');

  const catOrder = [...CATEGORIES.map((x) => x.id), ...new Set(products.map((p) => p.category))];
  const groupOrder = new Map(ALL_GROUPS.map((g, i) => [g.id, i]));
  for (const cat of new Set(catOrder)) {
    const inCat = products.filter((p) => p.category === cat);
    if (!inCat.length) continue;
    lines.push(`## ${label(CATEGORIES, cat)} (${inCat.length})`);
    lines.push('');
    const groups = [...new Set(inCat.map((p) => p.group))].sort(
      (a, b) => (groupOrder.get(a) ?? 999) - (groupOrder.get(b) ?? 999),
    );
    for (const g of groups) {
      const inGroup = inCat.filter((p) => p.group === g).sort((a, b) => a.order - b.order);
      lines.push(`### ${label(ALL_GROUPS, g)} (${inGroup.length})`);
      const note = flavourGroupNote(cat, g, 'ru') ?? fragranceGroupNote(cat, g, 'ru');
      if (note) lines.push(note, '');
      for (const p of inGroup) lines.push(...productLine(p));
      lines.push('');
    }
  }

  return new Response(lines.join('\n'), {
    headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'public, max-age=3600' },
  });
}
