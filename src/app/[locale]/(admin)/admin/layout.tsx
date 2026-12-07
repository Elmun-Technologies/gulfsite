/**
 * ADMIN LAYOUT (tashqi)
 * ----------------------------------------------------------------
 * Metadata: panel qidiruv tizimlariga kirmasligi kerak.
 * Asosiy qobiq `(panel)/layout.tsx` da — shunda `/admin/login` sahifasi
 * qobiqsiz, mustaqil ochiladi.
 *
 * To'liq lug'at: `[locale]/layout.tsx` klientga faqat qisqa lug'at beradi
 * (§4.4), admin klient komponentlari esa `useI18n().t` bilan ko'p kalit
 * o'qiydi — shu yerda ichki provider to'liq lug'atni beradi.
 */

import type { Metadata } from 'next';
import { getDictionary, normalizeLocale } from '@/i18n';
import { I18nProvider } from '@/components/i18n/I18nProvider';

export const metadata: Metadata = {
  robots: { index: false, follow: false },
  title: 'Admin — GFF Uzbekistan',
};

export default async function AdminLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const locale = normalizeLocale((await params).locale);
  return (
    <I18nProvider locale={locale} dict={getDictionary(locale)}>
      {children}
    </I18nProvider>
  );
}
