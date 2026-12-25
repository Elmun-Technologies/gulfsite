/**
 * LID SAHIFALAR QOBIG'I — (landing) route guruhi
 * ----------------------------------------------------------------
 * Reklamadan keladigan odam uchun: sayt menyusi, footer va suzuvchi
 * messenjer tugmalari YO'Q (chalg'itmasin, sahifa tez ochilsin).
 * Qoladi: tashrif treki (SiteTracker) va cookie roziligi; piksel va
 * provider'lar umumiy `[locale]/layout.tsx` dan keladi.
 */

import type { ReactNode } from 'react';
import { makeT, normalizeLocale, type AppLocale } from '@/i18n';
import { CookieBanner } from '@/components/layout/CookieConsent';
import { SiteTracker } from '@/components/layout/SiteTracker';
import { ensureCatalog } from '@/lib/catalog-live';

/** Kontakt va katalog admin paneldan o'zgaradi — (site) bilan bir xil zaxira oraliq */
export const revalidate = 600;

interface Props {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}

export default async function LandingLayout({ children, params }: Props) {
  await ensureCatalog();
  const { locale: raw } = await params;
  const locale: AppLocale = normalizeLocale(raw);
  const t = makeT(locale);

  return (
    <>
      <a href="#main" className="skip-link">
        {t('common.skipToContent')}
      </a>
      <main id="main">{children}</main>
      <SiteTracker />
      <CookieBanner
        locale={locale}
        title={t('cookie.title')}
        body={t('cookie.body')}
        accept={t('cookie.accept')}
        decline={t('cookie.decline')}
        moreLabel={t('cookie.more')}
        privacyHref={`/${locale}/privacy`}
      />
    </>
  );
}
