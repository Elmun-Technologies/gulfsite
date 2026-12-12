/**
 * GURUH LANDING — /[locale]/category/<kategoriya>/<guruh>
 * (SEO long-tail: "клубничные ароматизаторы", "цитрусовые эфирные масла", …)
 */

import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getDictionary, LOCALES, makeT, normalizeLocale, type AppLocale, type DictKey } from '@/i18n';
import { buildMetadata, breadcrumbLd, clipText, collectionPageLd, faqLd } from '@/lib/seo';
import { CATEGORY_IMAGE, groupImage } from '@/lib/design';
import { categoryIdsWithData, categoryName, fitTitle, groupName, groupsFor } from '@/lib/category-pages';
import { tr, type Locale } from '@/lib/taxonomy';
import { JsonLdGroup } from '@/components/seo/JsonLd';
import { CategoryLanding, categoryFaq, categoryLdItems } from '@/components/catalog/CategoryLanding';
import { ensureCatalog } from '@/lib/catalog-live';
import { queryCatalog } from '@/lib/catalog';

interface Props {
  params: Promise<{ locale: string; category: string; group: string }>;
}

// admin qo'shgan guruh ham sahifaga ega bo'ladi (ustida loading.tsx yo'q — haqiqiy 404)
export const dynamicParams = true;
export const revalidate = 3600;

export async function generateStaticParams() {
  await ensureCatalog();
  return LOCALES.flatMap((locale) =>
    categoryIdsWithData().flatMap((category) =>
      groupsFor(category, 'uz').map((g) => ({ locale, category, group: g.id })),
    ),
  );
}

/**
 * Title: avval kategoriyaga xos qidiruv shakli ("Ароматизаторы «Хлеб и выпечка» оптом"),
 * sig'masa — qisqa shakli, keyin umumiy "{group} · {category}", oxiri — guruh nomi.
 * Admin qo'shgan (lug'atda matni yo'q) kategoriya uchun to'g'ridan-to'g'ri umumiy shakl.
 */
function groupMetaTitle(locale: AppLocale, category: string, grp: string, cat: string): string {
  const t = makeT(locale);
  const dict = getDictionary(locale) as unknown as Record<string, string>;
  const generic = fitTitle(t('catseo.groupTitle', { group: grp, category: cat }), grp);
  const long = `catseo.${category}.groupTitle`;
  const short = `catseo.${category}.groupTitleShort`;
  if (!(long in dict) || !(short in dict)) return generic;
  return fitTitle(t(long as DictKey, { group: grp }), fitTitle(t(short as DictKey, { group: grp }), generic));
}

/**
 * Guruh tavsifi (meta + CollectionPage JSON-LD): qidiruv shakli ("Ароматизаторы «Фруктовые»"),
 * to'g'ri ko'plik ("33 позиции", avval "33 позиций") va sahifadagi FAQ bilan bir xil 3 ta mashhur
 * pozitsiya — 27 × 3 guruh tavsifi shablon bo'lmasin. "Со склада" da'vosi yo'q (16 ta "yangi" pozitsiya bor).
 */
function groupDescription(locale: AppLocale, category: string, group: string, grp: string, cat: string): string {
  const t = makeT(locale);
  const L = locale as Locale;
  const dict = getDictionary(locale) as unknown as Record<string, string>;
  const short = `catseo.${category}.groupTitleShort`;
  const kind = short in dict ? t(short as DictKey, { group: grp }) : `${grp} (${cat})`;
  const res = queryCatalog({ categories: [category], groups: [group], sort: 'popular' }, L, 3);
  const examples = res.cards.map((c) => tr(c.name, L)).join(', ');
  return t('catseo.groupDescription', { kind, positions: t.tp('plural.positions', res.total), examples });
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  await ensureCatalog();
  const { locale: raw, category, group } = await params;
  const locale = normalizeLocale(raw);
  const L = locale as Locale;
  const cat = categoryName(category, L);
  const grp = groupName(group, L);
  return buildMetadata({
    locale,
    title: groupMetaTitle(locale, category, grp, cat),
    description: clipText(groupDescription(locale, category, group, grp, cat), 155),
    path: `/category/${category}/${group}`,
    image: groupImage(group) ?? CATEGORY_IMAGE[category],
  });
}

export default async function GroupPage({ params }: Props) {
  await ensureCatalog();
  const { locale: raw, category, group } = await params;
  const locale: AppLocale = normalizeLocale(raw);
  const L = locale as Locale;
  if (!groupsFor(category, L).some((g) => g.id === group)) notFound();
  const t = makeT(locale);
  const cat = categoryName(category, L);
  const grp = groupName(group, L);

  return (
    <>
      <JsonLdGroup
        items={[
          breadcrumbLd(
            [
              { name: t('nav.home'), path: '/' },
              { name: t('nav.catalog'), path: '/catalog' },
              { name: cat, path: `/category/${category}` },
              { name: grp, path: `/category/${category}/${group}` },
            ],
            locale,
          ),
          collectionPageLd(
            locale,
            `${grp} · ${cat}`,
            groupDescription(locale, category, group, grp, cat),
            `/category/${category}/${group}`,
            categoryLdItems(category, group, locale),
          ),
          faqLd(categoryFaq(t, locale, category, group)),
        ]}
      />
      <CategoryLanding locale={locale} t={t} category={category} group={group} />
    </>
  );
}
