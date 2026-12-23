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
  { id: 'bakery', src: '/images/stock/dough.webp', pos: 'object-center' },
  { id: 'confectionery', src: '/images/cake.jpg', pos: 'object-center' },
  { id: 'icecream', src: '/images/stock/popsicles.webp', pos: 'object-center' },
  { id: 'beverages', src: '/images/citrus-board.jpg', pos: 'object-center' },
  { id: 'dairy', src: '/images/stock/milk-cake.webp', pos: 'object-center' },
  { id: 'personal-care', src: '/images/cat-fragrances.jpg', pos: 'object-center' },
] as const;

/** Haqiqiy qadoq fotolari (kg) */
const PACKS = [1, 5, 10] as const;

const H2 = 'm-0 text-balance text-[clamp(30px,3.6vw,52px)] font-normal leading-[1.05] tracking-[-0.025em]';
/** Landing qisqa bo'lishi kerak — bo'lim orasi saytdagidan (80–128px) kichik */
const GAP = 'pt-[clamp(56px,6vw,88px)]';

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
      <Section gap={false} className="flex flex-wrap gap-3 max-tab:flex-col max-tab:gap-2">
        <div className="flex min-w-0 flex-[1.35] basis-[480px] flex-col overflow-hidden rounded-block bg-navy text-white max-tab:basis-auto">
          <div className="flex flex-col gap-4 p-[clamp(24px,3.6vw,52px)] max-tab:pb-5 tab:gap-5">
            <h1 className="m-0 text-balance text-[clamp(34px,4.7vw,68px)] font-normal leading-[1.02] tracking-[-0.03em]">
              {t('lp.title')}
            </h1>
            <p className="m-0 max-w-[32em] text-[clamp(16px,1.4vw,20px)] leading-normal text-on-navy">{t('lp.text', { days })}</p>
          </div>
          <div className="relative min-h-[110px] flex-1 tab:min-h-[220px]">
            <Image
              src="/images/hero-lab.jpg"
              alt=""
              fill
              priority
              sizes="(max-width: 767px) 94vw, 56vw"
              className="object-cover object-[55%_62%]"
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

      {/* ---- mijozlar ---- */}
      {clients.length ? (
        <Section gap={false} className="pt-8 tab:pt-10">
          <h2 className="m-0 pb-4 text-center text-[16px] font-medium text-body">{t('trust.title')}</h2>
          <ul className="m-0 flex list-none flex-wrap justify-center gap-2 p-0 tab:gap-3">
            {clients.map((c) => (
              <li
                key={c.id}
                className="relative h-[72px] basis-[calc((100%-24px)/4)] rounded-tile border border-line-soft bg-white tab:h-[96px] tab:flex-1 tab:basis-[130px]"
              >
                <span className="absolute inset-3 tab:inset-5">
                  <Image
                    src={c.logo}
                    alt={c.name}
                    fill
                    sizes="150px"
                    className="object-contain"
                    unoptimized={c.logo.includes('/api/media/')}
                  />
                </span>
              </li>
            ))}
          </ul>
        </Section>
      ) : null}

      {/* ---- sohalar ---- */}
      <Section gap={false} className={GAP}>
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-2 pb-6 tab:pb-8">
          <h2 className={H2}>{t('lp.tilesTitle')}</h2>
          <p className="m-0 text-body">{t('lp.tilesText')}</p>
        </div>
        <div className="grid grid-cols-2 gap-x-2 gap-y-5 tab:grid-cols-3 tab:gap-x-3 tab:gap-y-7">
          {TILES.map((x) => (
            <IndustryTile key={x.id} id={x.id} className="group block text-ink no-underline">
              <span className="relative block h-[clamp(150px,21vw,300px)] overflow-hidden rounded-card bg-panel max-tab:rounded-media">
                <Image
                  src={x.src}
                  alt=""
                  fill
                  sizes="(max-width: 767px) 47vw, 32vw"
                  className={`object-cover mix-blend-multiply ${x.pos} transition-transform duration-500 group-hover:scale-[1.03]`}
                />
              </span>
              <span className="block px-1.5 pt-3">
                <span className="block text-[clamp(18px,1.6vw,22px)] font-medium leading-tight">{t(`lp.ind.${x.id}` as DictKey)}</span>
                <span className="mt-1 block text-[15px] leading-snug text-body">{t(`lp.tile.${x.id}` as DictKey)}</span>
                <span className="mt-1.5 inline-block text-[15px] font-semibold text-copper-dark underline underline-offset-4">
                  {t('lp.tileCta')}
                </span>
              </span>
            </IndustryTile>
          ))}
        </div>
      </Section>

      {/* ---- quti + qadamlar ---- */}
      <Section gap={false} className={GAP}>
        <div className="grid overflow-hidden rounded-block bg-panel nav:grid-cols-[1.1fr_1fr]">
          <div className="flex flex-col">
            <div className="relative min-h-[240px] flex-1 tab:min-h-[420px]">
              <Image
                /* yaqin kadr: to'liq fotoda 14 flakon bor, taklif esa 8 tagacha */
                src="/images/stock/sample-box-close.webp"
                alt={t('lp.boxAlt')}
                fill
                sizes="(max-width: 1079px) 94vw, 50vw"
                className="object-cover"
              />
            </div>
            <dl className="m-0 grid grid-cols-3 bg-copper">
              {facts.map((f) => (
                <div key={f.l} className="flex flex-col-reverse justify-end px-[clamp(12px,1.9vw,28px)] py-[clamp(16px,1.7vw,24px)]">
                  <dt className="text-[clamp(13px,1.1vw,16px)] leading-snug text-on-copper">{f.l}</dt>
                  <dd className="m-0 text-[clamp(18px,2.1vw,30px)] leading-[1.2] tracking-[-0.02em]">{f.v}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="flex flex-col gap-6 p-[clamp(24px,3.6vw,52px)]">
            <h2 className={H2}>{t('lp.stepsTitle')}</h2>
            <ol className="m-0 mt-auto list-none p-0">
              {steps.map((s) => (
                <li key={s.n} className="flex gap-5 border-t border-line py-5 last:pb-0">
                  <span className="w-7 shrink-0 text-[34px] leading-none text-copper-dark" aria-hidden>
                    {s.n}
                  </span>
                  <span>
                    <h3 className="m-0 text-[20px] font-medium leading-tight">{s.title}</h3>
                    <p className="m-0 mt-1.5 text-body">{s.text}</p>
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Section>

      {/* ---- ombor + haqiqiy qadoqlar ---- */}
      <Section gap={false} className={GAP}>
        <h2 className={`${H2} max-w-[16em] pb-6 tab:pb-8`}>{t('lp.packsTitle')}</h2>
        <div className="grid grid-cols-3 gap-2 tab:gap-3 nav:grid-cols-[2.2fr_1fr_1fr_1fr]">
          <div className="relative col-span-3 h-[clamp(210px,28vw,400px)] overflow-hidden rounded-card nav:col-span-1">
            <Image
              src="/images/warehouse.jpg"
              alt={t('lp.whAlt')}
              fill
              sizes="(max-width: 1079px) 94vw, 42vw"
              className="object-cover"
            />
          </div>
          {PACKS.map((kg) => (
            <figure key={kg} className="relative m-0 h-[clamp(160px,28vw,400px)] overflow-hidden rounded-card max-tab:rounded-tile">
              <Image
                src={`/images/pack-${kg}kg.jpg`}
                alt={t('lp.packAlt', { kg })}
                fill
                sizes="(max-width: 1079px) 32vw, 20vw"
                className="object-cover"
              />
              <figcaption className="absolute bottom-2 left-2 rounded-pill bg-white px-3 py-1.5 text-[15px] font-medium leading-none tab:bottom-4 tab:left-4 tab:px-4 tab:py-2.5 tab:text-[17px]">
                {t('lp.packLabel', { kg })}
              </figcaption>
            </figure>
          ))}
        </div>
        <div className="grid gap-x-12 gap-y-4 pt-6 nav:grid-cols-[1.2fr_2fr] tab:pt-8">
          <p className="m-0 text-body">{t('lp.whText')}</p>
          <ul className="m-0 grid list-none gap-x-6 p-0 tab:grid-cols-3">
            {[t('lp.wh1', { year: siteConfig.brand.since }), t('lp.wh2'), t('lp.wh3')].map((x) => (
              <li key={x} className="border-t border-line py-3 font-medium leading-snug">
                {x}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* ---- savollar ---- */}
      <Section gap={false} className={`grid gap-x-10 gap-y-6 nav:grid-cols-[1fr_1.6fr] ${GAP}`}>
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
      <Section gap={false} className={GAP}>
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
