/**
 * REKLAMA LANDINGI — /[locale]/free-sample
 * ----------------------------------------------------------------
 * Meta/Telegram reklamasidan kelgan mijoz: taklif → qisqa forma (soha, ism,
 * telefon) → /api/leads (`callback` turi: kompaniya va hudud talab qilinmaydi).
 * Xabar boshida `[Landing: bepul namuna]` — menejer va admin shu bilan ajratadi.
 *
 * `noindex`: organik qidiruv uchun /samples bor, bu sahifa uning dublikati bo'lmasin.
 * Sonlar `siteConfig.business` dan (§7.1).
 */

import type { Metadata } from 'next';
import Image from 'next/image';
import { LOCALES, makeT, normalizeLocale, type DictKey } from '@/i18n';
import { siteConfig } from '@/lib/config';
import { visibleClients } from '@/lib/content';
import { buildMetadata } from '@/lib/seo';
import { Section } from '@/components/ui/SectionHeader';
import {
  IndustryTile,
  LandingContact,
  LandingForm,
  LandingProvider,
  LandingStickyCta,
} from '@/components/landing/LandingClient';

interface Props {
  params: Promise<{ locale: string }>;
}

export const dynamicParams = true;

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

const biz = siteConfig.business;

/** Formadagi sohalar: APPLICATIONS id'lari + `other` (xabarga yoziladi) */
const INDUSTRIES = ['bakery', 'confectionery', 'dairy', 'icecream', 'beverages', 'personal-care', 'other'] as const;

const TILES = [
  { id: 'bakery', src: '/images/stock/dough.webp' },
  { id: 'confectionery', src: '/images/stock/macarons.webp' },
  { id: 'icecream', src: '/images/icecream.jpg' },
  { id: 'beverages', src: '/images/stock/smoothie.webp' },
] as const;

const H2 = 'm-0 text-balance text-[clamp(32px,4vw,56px)] font-normal leading-[1.05] tracking-[-0.025em]';

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = normalizeLocale((await params).locale);
  const t = makeT(locale);
  return buildMetadata({
    locale,
    title: t('lp.metaTitle'),
    description: t('lp.metaDesc', { days: biz.sampleDeliveryDays }),
    path: '/free-sample',
    noIndex: true,
  });
}

export default async function FreeSamplePage({ params }: Props) {
  const locale = normalizeLocale((await params).locale);
  const t = makeT(locale);
  const clients = await visibleClients();
  const days = biz.sampleDeliveryDays;
  const minutes = biz.responseMinutes;

  const facts = [
    { v: t('lp.fact1', { max: biz.sampleBoxMaxItems }), l: t('lp.fact1Text') },
    { v: t('lp.fact2', { min: biz.sampleMinVolume, max: biz.sampleMaxVolume }), l: t('lp.fact2Text') },
    { v: t('lp.fact3', { days }), l: t('lp.fact3Text') },
    { v: t('lp.fact4'), l: t('lp.fact4Text') },
  ];
  const steps = [1, 2, 3].map((n) => ({
    n,
    title: t(`lp.step${n}` as DictKey),
    text: t(`lp.step${n}Text` as DictKey),
  }));
  const faq = [1, 2, 3].map((n) => ({ q: t(`lp.q${n}` as DictKey), a: t(`lp.a${n}` as DictKey) }));

  return (
    <LandingProvider>
      {/* ---- taklif + forma ---- */}
      <Section gap={false} className="flex flex-wrap gap-3 max-tab:flex-col">
        <div className="flex min-w-0 flex-[1.35] basis-[480px] flex-col gap-5 rounded-block bg-panel p-[clamp(24px,3.6vw,52px)] max-tab:basis-auto">
          <h1 className="m-0 text-balance text-[clamp(36px,5vw,72px)] font-normal leading-[1.02] tracking-[-0.03em]">
            {t('lp.title')}
          </h1>
          <p className="m-0 max-w-[34em] text-[clamp(17px,1.4vw,20px)] leading-normal text-body">{t('lp.text', { days })}</p>
          {/* telefonda rasm yo'q: forma birinchi ekranga chiqsin (`1px` — eng kichik variant) */}
          <div className="relative min-h-[170px] flex-1 overflow-hidden rounded-media max-tab:hidden">
            <Image
              src="/images/stock/vials.webp"
              alt={t('lp.photoAlt')}
              fill
              priority
              sizes="(max-width: 767px) 1px, 52vw"
              className="object-cover object-[60%_55%]"
            />
          </div>
        </div>

        <LandingForm
          type="callback"
          locale={locale}
          topic={t('lp.topic')}
          industries={INDUSTRIES.map((id) => ({ id, label: t(`lp.ind.${id}` as DictKey) }))}
          successLinks={[{ href: siteConfig.social.telegram, label: t('lp.thanksTelegram') }]}
          labels={{
            title: t('lp.formTitle'),
            text: t('lp.formText', { minutes }),
            submit: t('lp.cta'),
            industry: t('lp.industry'),
            name: t('home.form.name'),
            namePh: t('home.form.namePh'),
            phone: t('home.form.phone'),
            consent: t('form.consentShort'),
            privacy: t('form.consentLink'),
            thanks: t('contact.thanks'),
            thanksText: t('lp.thanksText', { minutes }),
            errName: t('form.errName'),
            errPhone: t('form.errPhone'),
            errConsent: t('form.errConsent'),
            errServer: t('form.errServer'),
          }}
        />
      </Section>

      {/* ---- shartlar ---- */}
      <Section gap={false} className="pt-3">
        <dl className="m-0 grid grid-cols-2 gap-px overflow-hidden rounded-card border border-line bg-line nav:grid-cols-4">
          {facts.map((f) => (
            <div key={f.l} className="flex flex-col-reverse justify-end bg-white px-[clamp(18px,2.1vw,30px)] py-[clamp(18px,1.9vw,26px)]">
              <dt className="text-[16px] leading-snug text-body">{f.l}</dt>
              <dd className="m-0 text-[clamp(25px,2.4vw,34px)] leading-[1.2] tracking-[-0.02em]">{f.v}</dd>
            </div>
          ))}
        </dl>
      </Section>

      {/* ---- sohalar ---- */}
      <Section>
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3 pb-8">
          <h2 className={H2}>{t('lp.tilesTitle')}</h2>
          <p className="m-0 text-body">{t('lp.tilesText')}</p>
        </div>
        <div className="grid grid-cols-2 gap-2 tab:gap-3 nav:grid-cols-4">
          {TILES.map((x) => (
            <IndustryTile
              key={x.id}
              id={x.id}
              className="group relative block h-[clamp(260px,27vw,380px)] overflow-hidden rounded-card text-ink no-underline"
            >
              <Image
                src={x.src}
                alt=""
                fill
                sizes="(max-width: 1079px) 48vw, 25vw"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <span className="absolute inset-x-2 bottom-2 rounded-tile bg-white px-4 py-3 leading-tight tab:inset-x-3.5 tab:bottom-3.5">
                <span className="block text-[17px] font-medium">{t(`lp.ind.${x.id}` as DictKey)}</span>
                <span className="mt-1 block text-[14px] text-body">{t(`lp.tile.${x.id}` as DictKey)}</span>
              </span>
            </IndustryTile>
          ))}
        </div>
      </Section>

      {/* ---- qadamlar ---- */}
      <Section>
        <h2 className={`${H2} pb-8`}>{t('lp.stepsTitle')}</h2>
        <ol className="m-0 grid list-none gap-3 p-0 tab:grid-cols-3">
          {steps.map((s) => (
            <li key={s.n} className="flex flex-col gap-2 rounded-card bg-panel p-[clamp(24px,2.1vw,30px)] tab:min-h-[240px]">
              <span className="mb-3 text-[clamp(40px,3.6vw,52px)] leading-none text-copper-dark tab:mb-10" aria-hidden>
                {s.n}
              </span>
              <h3 className="m-0 text-[21px] font-medium leading-tight">{s.title}</h3>
              <p className="m-0 text-body">{s.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* ---- ombor + mijozlar ---- */}
      <Section>
        <div className="grid gap-3 tab:grid-cols-2">
          <div className="relative min-h-[260px] overflow-hidden rounded-block tab:min-h-[480px]">
            <Image
              src="/images/warehouse.jpg"
              alt={t('lp.whAlt')}
              fill
              sizes="(max-width: 767px) 92vw, 48vw"
              className="object-cover"
            />
          </div>
          <div className="flex flex-col gap-5 rounded-block bg-navy p-[clamp(28px,3.6vw,52px)] text-white">
            <h2 className={H2}>{t('lp.whTitle')}</h2>
            <p className="m-0 text-on-navy">{t('lp.whText')}</p>
            <ul className="m-0 mt-auto list-none p-0 text-[18px]">
              {[t('lp.wh1', { year: siteConfig.brand.since }), t('lp.wh2'), t('lp.wh3')].map((x) => (
                <li key={x} className="border-t border-on-navy-line py-4">
                  {x}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {clients.length ? (
          <ul className="m-0 mt-3 flex list-none flex-wrap justify-center gap-2 p-0 tab:gap-3" aria-label={t('trust.title')}>
            {clients.map((c) => (
              <li
                key={c.id}
                className="relative h-[84px] basis-[calc((100%-16px)/3)] rounded-tile border border-line-soft bg-white tab:h-[104px] tab:flex-1 tab:basis-[150px]"
              >
                <span className="absolute inset-4 tab:inset-5">
                  <Image
                    src={c.logo}
                    alt={c.name}
                    fill
                    sizes="160px"
                    className="object-contain"
                    unoptimized={c.logo.includes('/api/media/')}
                  />
                </span>
              </li>
            ))}
          </ul>
        ) : null}
      </Section>

      {/* ---- savollar ---- */}
      <Section className="grid gap-x-10 gap-y-6 nav:grid-cols-[1fr_1.6fr]">
        <h2 className={H2}>{t('lp.faqTitle')}</h2>
        <dl className="m-0 border-t border-line">
          {faq.map((f) => (
            <div key={f.q} className="border-b border-line py-6">
              <dt className="text-[20px] font-medium leading-snug">{f.q}</dt>
              <dd className="m-0 mt-1.5 max-w-[40em] text-body">{f.a}</dd>
            </div>
          ))}
        </dl>
      </Section>

      {/* ---- yakun ---- */}
      <Section>
        <div className="flex flex-wrap items-center justify-between gap-7 rounded-block bg-copper p-[clamp(28px,5vw,72px)]">
          <div className="flex min-w-0 flex-1 basis-[420px] flex-col gap-3 max-tab:basis-full">
            <h2 className={H2}>{t('lp.endTitle')}</h2>
            <p className="m-0 text-on-copper">
              {t('lp.endText')}{' '}
              <LandingContact
                kind="telegram"
                href={siteConfig.social.telegram}
                value={siteConfig.social.telegramHandle}
                className="font-semibold text-ink underline underline-offset-2"
              />
            </p>
          </div>
          <a href="#ariza" data-landing-cta className="btn btn--primary btn--lg max-tab:w-full">
            {t('lp.cta')}
          </a>
        </div>
      </Section>

      <LandingStickyCta label={t('lp.cta')} />
    </LandingProvider>
  );
}
