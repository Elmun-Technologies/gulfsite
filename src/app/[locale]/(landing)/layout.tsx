/**
 * REKLAMA LANDINGI QOBIG'I — (landing) route guruhi
 * ----------------------------------------------------------------
 * Sayt menyusi va footer ATAYLAB yo'q: reklamadan kelgan mijoz uchun yagona
 * harakat — ariza qoldirish. Cookie banneri SHART — Meta Pixel faqat
 * rozilikdan keyin yuklanadi (§4.13a), usiz `Lead` hech qachon ketmaydi.
 */

import type { ReactNode } from 'react';
import Image from 'next/image';
import { makeT, normalizeLocale } from '@/i18n';
import { siteConfig } from '@/lib/config';
import { CookieBanner } from '@/components/layout/CookieConsent';
import { LocaleSwitcher } from '@/components/layout/LocaleSwitcher';
import { SiteTracker } from '@/components/layout/SiteTracker';
import { LandingContact } from '@/components/landing/LandingClient';

/** Logotiplar admin paneldan o'zgaradi — (site)/layout.tsx dagi kabi ISR zaxirasi */
export const revalidate = 600;

export default async function LandingLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale = normalizeLocale(raw);
  const t = makeT(locale);
  const c = siteConfig.contact;

  return (
    <div className="flex min-h-dvh flex-col">
      <a href="#main" className="skip-link">
        {t('common.skipToContent')}
      </a>

      <header className="container-page flex items-center justify-between gap-3 py-3 tab:py-4">
        <span className="flex items-center gap-3">
          <Image
            src="/images/monogram-copper.png"
            alt=""
            width={498}
            height={523}
            priority
            sizes="40px"
            className="block h-10 w-auto"
          />
          <span className="flex flex-col gap-[5px] font-semibold leading-none max-[359px]:hidden">
            <span className="text-[13px] tracking-[0.12em]">
              <span className="tab:hidden">GFF</span>
              <span className="max-tab:hidden">GULF FLAVOURS &amp; FRAGRANCES</span>
            </span>
            <span className="text-[10px] tracking-[0.2em] text-copper-dark">UZBEKISTAN</span>
          </span>
        </span>

        <span className="flex items-center gap-2 tab:gap-3">
          <LocaleSwitcher locale={locale} />
          <LandingContact
            kind="phone"
            href={c.phonePrimaryHref}
            value={c.phonePrimary}
            ariaLabel={t('lp.callAria', { phone: c.phonePrimary })}
            className="btn btn--outline btn--sm max-tab:h-11 max-tab:w-11 max-tab:px-0"
          />
        </span>
      </header>

      <main id="main" className="flex-1">
        {children}
      </main>

      <footer className="container-page flex flex-wrap justify-between gap-x-8 gap-y-1 pb-24 pt-8 text-[15px] text-body tab:pb-10">
        <span>{locale === 'ru' ? c.addressRu : locale === 'en' ? c.addressEn : c.address}</span>
        <span>
          {t('contact.hoursWeek', { from: c.hoursWeekFrom, to: c.hoursWeekTo })} ·{' '}
          {t('contact.hoursSat', { from: c.hoursSatFrom, to: c.hoursSatTo })}
        </span>
      </footer>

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
    </div>
  );
}
