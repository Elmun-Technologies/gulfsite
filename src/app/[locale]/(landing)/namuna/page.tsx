/**
 * /namuna — REKLAMA UCHUN LID SAHIFASI (dizayn 3, 2026-12-25 tasdiqlangan)
 * ----------------------------------------------------------------
 * Meta reklamasidan keladigan odam uchun bitta maqsadli sahifa:
 * nima sotamiz, kimga, qancha tez — va "Bepul namuna olish".
 *
 * Mobil birinchi: sahifa server komponent (JS deyarli yo'q), rasmlar
 * next/image bilan, harakat — CSS. Klientda faqat ikki kichik orol:
 *   · NamunaFx    — header foni, pastki panel, so'z almashinuvi, paydo bo'lish
 *   · NamunaSheet — pastdan ochiladigan 4 qadamli forma + katta yakuniy ekran
 * Barcha CTA oddiy `<a href="#forma">` (yoki `#forma-<soha>`): forma
 * shu havolalarni ushlab ochiladi; JS bo'lmasa ham sahifa o'qiladi.
 *
 * Arizalar mavjud oqim bilan: POST /api/leads → Telegram, amoCRM,
 * admin, Meta CAPI; brauzerda piksel `Lead` (eventID = ariza raqami).
 *
 * Sonlar qo'lda yozilmaydi: katalogdan (pozitsiyalar, omborda, soha
 * bo'yicha ta'mlar) va `siteConfig` dan hisoblanadi.
 */

import type { Metadata } from 'next';
import Image from 'next/image';
import { LOCALES, makeT, normalizeLocale, type AppLocale } from '@/i18n';
import { siteConfig } from '@/lib/config';
import { buildMetadata } from '@/lib/seo';
import { allProducts, catalogStats } from '@/lib/catalog';
import { ensureCatalog } from '@/lib/catalog-live';
import { contactPeople, visibleClients } from '@/lib/content';
import { formatPhone, telHref } from '@/lib/contacts';
import { UZ_REGIONS, tr } from '@/lib/taxonomy';
import type { CatalogProduct } from '@/lib/types';
import { NamunaFx } from '@/components/landing/NamunaFx';
import { NamunaSheet, type SheetSoha } from '@/components/landing/NamunaSheet';
import './namuna.css';

interface Props {
  params: Promise<{ locale: string }>;
}

export const dynamicParams = true;

export async function generateStaticParams() {
  await ensureCatalog();
  return LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  await ensureCatalog();
  const { locale: raw } = await params;
  const locale = normalizeLocale(raw);
  const t = makeT(locale);
  const biz = siteConfig.business;
  return buildMetadata({
    locale,
    title: t('seo.namuna.title'),
    description: t('seo.namuna.description', {
      max: biz.sampleBoxMaxItems,
      minutes: biz.responseMinutes,
      days: biz.sampleDeliveryDays,
    }),
    path: '/namuna',
    image: '/images/sample-box.jpg',
    keywords: ['bepul namuna aromatizator', 'образцы ароматизаторов бесплатно', 'free flavour samples Uzbekistan'],
  });
}

/** Sahifadagi sohalar: rasm, /api/leads `company.type` va `request.interest` */
const SOHAS: { id: string; apps: string[]; image: string | null; businessType: string }[] = [
  { id: 'confectionery', apps: ['confectionery'], image: '/images/stock/macarons.webp', businessType: 'confectionery' },
  { id: 'bakery', apps: ['bakery'], image: '/images/namuna/bakery.webp', businessType: 'bakery-chain' },
  { id: 'dairy', apps: ['dairy', 'icecream'], image: '/images/icecream.jpg', businessType: 'dairy' },
  { id: 'beverages', apps: ['beverages'], image: '/images/stock/smoothie.webp', businessType: 'beverage' },
  { id: 'other', apps: [], image: null, businessType: 'other' },
];

/** Formada har bir sohaga ko'rsatiladigan ta'mlar soni */
const FLAVOURS_PER_SOHA = 6;

const byPopularity = (a: CatalogProduct, b: CatalogProduct) => b.popularity - a.popularity;

const ICON_CALL = (
  <svg viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" />
  </svg>
);
const ICON_ARROW = (
  <svg viewBox="0 0 24 24" fill="none" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
);

export default async function NamunaPage({ params }: Props) {
  await ensureCatalog();
  const { locale: raw } = await params;
  const locale: AppLocale = normalizeLocale(raw);
  const t = makeT(locale);
  const biz = siteConfig.business;
  const st = siteConfig.stats;
  const c = siteConfig.contact;

  /* ---- katalogdan hisoblanadigan sonlar ---- */
  const products = allProducts();
  const flavours = products.filter((p) => p.category === 'flavours');
  const fragrances = products.filter((p) => p.category === 'fragrances');
  const inStock = catalogStats(locale).inStock;
  const flavourSizes = [...new Set(flavours.flatMap((p) => p.packaging))].sort((a, b) => a - b).join(', ');

  const sohas: SheetSoha[] = SOHAS.map((s) => {
    const list = flavours.filter((p) => !s.apps.length || p.applications.some((a) => s.apps.includes(a)));
    return {
      id: s.id,
      label: t(`namuna.soha.${s.id}` as 'namuna.soha.other'),
      image: s.image,
      businessType: s.businessType,
      interest: s.apps,
      count: list.length,
      flavours: list
        .slice()
        .sort(byPopularity)
        .slice(0, FLAVOURS_PER_SOHA)
        .map((p) => ({ sku: p.sku, slug: p.slug, name: p.name, label: tr(p.name, locale) })),
    };
  });
  const tiles = sohas.filter((s) => s.image);

  /* ---- kontaktlar (admin paneldan) ---- */
  const people = await contactPeople();
  const managers = people.managers.map((m) => ({ phone: formatPhone(m.phone), href: telHref(m.phone) }));
  const mainPhone = managers[0] ?? { phone: formatPhone(c.phonePrimary), href: telHref(c.phonePrimary) };
  const hours = `${t('contact.hoursWeek', { from: c.hoursWeekFrom, to: c.hoursWeekTo })}, ${t('contact.hoursSat', {
    from: c.hoursSatFrom,
    to: c.hoursSatTo,
  })}`;
  const address = locale === 'ru' ? c.addressRu : locale === 'en' ? c.addressEn : c.address;
  const clients = await visibleClients();

  return (
    <div className="nl nl-nojs" id="nl">
      {/* ---------------- header ---------------- */}
      <header className="nl-hd" id="nl-hd">
        <div className="nl-wrap nl-hd-in">
          <a className="nl-logo" href={`/${locale}`}>
            <Image src="/images/monogram-copper.png" alt="" width={42} height={44} priority />
            <span>
              <b>GULF FLAVOURS &amp; FRAGRANCES</b>
              <small>UZBEKISTAN</small>
            </span>
          </a>
          <div className="nl-hd-r">
            <nav className="nl-hd-lang" aria-label="Language">
              {LOCALES.map((l) => (
                <a key={l} href={`/${l}/namuna`} hrefLang={l} aria-current={l === locale ? 'page' : undefined}>
                  {l.toUpperCase()}
                </a>
              ))}
            </nav>
            <a className="nl-hd-tel" href={mainPhone.href} data-call="header">
              {mainPhone.phone}
            </a>
            <a className="nl-hd-open" href="#forma">
              {t('namuna.headerCta')}
            </a>
            <a
              className="nl-hd-call"
              href={mainPhone.href}
              data-call="header"
              aria-label={t('namuna.callAria', { phone: mainPhone.phone })}
            >
              {ICON_CALL}
            </a>
          </div>
        </div>
      </header>

      {/* ---------------- hero ---------------- */}
      <div className="nl-hero">
        <div className="nl-hero-bg">
          <Image src="/images/hero-vanilla.jpg" alt="" fill priority sizes="100vw" />
        </div>
        <div className="nl-wrap nl-hero-in">
          <div className="nl-badges">
            <span className="nl-badge">{t('namuna.badge1')}</span>
            <span className="nl-badge2">{t('namuna.badge2')}</span>
          </div>
          <h1>
            {t('namuna.h1Before')}{' '}
            <span className="nl-rot" id="nl-rot">
              {[1, 2, 3, 4, 5].map((n) => (
                <span key={n} className={n === 1 ? 'is-on' : undefined} aria-hidden={n === 1 ? undefined : true}>
                  {t(`namuna.word.${n}` as 'namuna.word.1')}
                </span>
              ))}
            </span>
            <br />
            {t('namuna.h1After')}
          </h1>
          <p className="nl-lead">{t('namuna.lead', { max: biz.sampleBoxMaxItems })}</p>
          <div className="nl-cta">
            <a className="nl-btn" href="#forma">
              {t('namuna.cta')}
              {ICON_ARROW}
            </a>
            <a
              className="nl-callb"
              href={mainPhone.href}
              data-call="hero"
              aria-label={t('namuna.callAria', { phone: mainPhone.phone })}
            >
              {ICON_CALL}
            </a>
          </div>
          {clients.length ? (
            <div className="nl-trust">
              <small>{t('namuna.clients')}</small>
              <div>
                {clients.map((cl) => (
                  <span key={cl.id}>{cl.name}</span>
                ))}
              </div>
            </div>
          ) : null}
        </div>
      </div>

      {/* ---------------- raqamlar ---------------- */}
      <div className="nl-wrap">
        <div className="nl-strip">
          <div>
            <b>{t('namuna.stat1Value', { max: biz.sampleBoxMaxItems })}</b>
            <span>{t('namuna.stat1Text', { from: biz.sampleMinVolume, to: biz.sampleMaxVolume })}</span>
          </div>
          <div>
            <b>{t('namuna.stat2Value', { minutes: biz.responseMinutes })}</b>
            <span>{t('namuna.stat2Text')}</span>
          </div>
          <div>
            <b>{t('namuna.stat3Value', { days: biz.sampleDeliveryDays })}</b>
            <span>{t('namuna.stat3Text')}</span>
          </div>
          <div>
            <b>{inStock}</b>
            <span>{t('namuna.stat4Text')}</span>
          </div>
        </div>
      </div>

      {/* ---------------- mijoz logotiplari ---------------- */}
      {clients.length ? (
        <div className="nl-logos" aria-label={t('namuna.clients')}>
          <div className="nl-mq">
            <div className="nl-mq-in">
              {[0, 1].map((copy) =>
                clients.map((cl) => (
                  <div key={`${copy}-${cl.id}`} aria-hidden={copy ? true : undefined}>
                    <Image src={cl.logo} alt={copy ? '' : cl.name} fill sizes="150px" />
                  </div>
                )),
              )}
            </div>
          </div>
        </div>
      ) : null}

      {/* ---------------- nima sotamiz ---------------- */}
      <section className="nl-s">
        <div className="nl-wrap">
          <div className="nl-sh">
            <div className="nl-eyebrow nl-rv">{t('namuna.what.label')}</div>
            <h2 className="nl-rv">{t('namuna.what.title')}</h2>
            <p className="nl-rv">{t('namuna.what.text')}</p>
          </div>
          <div className="nl-packs">
            <a className="nl-pack nl-rv" href="#forma">
              <div className="nl-pack-im">
                <Image src="/images/pack-10kg.jpg" alt="" fill sizes="(min-width: 900px) 50vw, 100vw" />
              </div>
              <div className="nl-pack-t">
                <h3>{t('namuna.pack.flavours')}</h3>
                <div className="nl-pack-k">
                  {t('namuna.pack.count', { count: flavours.length })} · {t('namuna.pack.sizes', { sizes: flavourSizes })}
                </div>
                <p>{t('namuna.pack.flavoursText')}</p>
                <span className="nl-ask">{t('namuna.pack.ask')} →</span>
              </div>
            </a>
            <a className="nl-pack nl-rv" href="#forma-other">
              <div className="nl-pack-im">
                <Image src="/images/stock/perfume-pink.webp" alt="" fill sizes="(min-width: 900px) 50vw, 100vw" />
              </div>
              <div className="nl-pack-t">
                <h3>{t('namuna.pack.fragrances')}</h3>
                <div className="nl-pack-k">{t('namuna.pack.count', { count: fragrances.length })}</div>
                <p>{t('namuna.pack.fragrancesText')}</p>
                <span className="nl-ask">{t('namuna.pack.ask')} →</span>
              </div>
            </a>
          </div>
          <div className="nl-miss nl-rv">
            <div>
              <h3>{t('namuna.miss.title')}</h3>
              <p>{t('namuna.miss.text', { raw: st.rawMaterials })}</p>
            </div>
            <a className="nl-btn" href="#forma">
              {t('namuna.miss.cta')}
            </a>
          </div>
        </div>
      </section>

      {/* ---------------- sohalar ---------------- */}
      <section className="nl-s">
        <div className="nl-wrap">
          <div className="nl-sh">
            <div className="nl-eyebrow nl-rv">{t('namuna.sohas.label')}</div>
            <h2 className="nl-rv">{t('namuna.sohas.title')}</h2>
          </div>
          <div className="nl-inds">
            {tiles.map((s) => (
              <a key={s.id} className="nl-ind nl-rv" href={`#forma-${s.id}`}>
                <Image src={s.image!} alt="" fill sizes="(min-width: 1100px) 25vw, 50vw" />
                <div className="nl-ind-o">
                  <h3>{s.label}</h3>
                  <div className="nl-ind-n">{t('namuna.sohas.count', { count: s.count })}</div>
                  <p>
                    {s.flavours
                      .slice(0, 5)
                      .map((f) => f.label)
                      .join(', ')}
                  </p>
                  <span className="nl-go">{t('namuna.cta')} →</span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- taqqoslash ---------------- */}
      <section className="nl-s">
        <div className="nl-wrap">
          <div className="nl-sh">
            <div className="nl-eyebrow nl-rv">{t('namuna.cmp.label')}</div>
            <h2 className="nl-rv">{t('namuna.cmp.title')}</h2>
          </div>
          <div className="nl-cmp">
            <div className="nl-cmp-a nl-rv">
              <h3>{t('namuna.cmp.usual')}</h3>
              <ul>
                <li>{t('namuna.cmp.u1')}</li>
                <li>{t('namuna.cmp.u2')}</li>
                <li>{t('namuna.cmp.u3')}</li>
                <li>{t('namuna.cmp.u4')}</li>
              </ul>
            </div>
            <div className="nl-cmp-b nl-rv">
              <h3>{t('namuna.cmp.gulf')}</h3>
              <ul>
                <li>{t('namuna.cmp.g1')}</li>
                <li>{t('namuna.cmp.g2')}</li>
                <li>{t('namuna.cmp.g3', { max: biz.sampleBoxMaxItems, from: biz.sampleMinVolume, to: biz.sampleMaxVolume })}</li>
                <li>{t('namuna.cmp.g4')}</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- qanday ishlaydi ---------------- */}
      <section className="nl-s">
        <div className="nl-wrap">
          <div className="nl-sh">
            <div className="nl-eyebrow nl-rv">{t('namuna.how.label')}</div>
            <h2 className="nl-rv">{t('namuna.how.title')}</h2>
          </div>
          <div className="nl-tl nl-rv">
            <span className="nl-tl-line" aria-hidden="true">
              <i />
            </span>
            <div className="nl-st">
              <div className="nl-st-num">1</div>
              <h3>{t('namuna.how.1.title')}</h3>
              <p>{t('namuna.how.1.text')}</p>
              <span className="nl-st-w">{t('namuna.how.1.meta')}</span>
            </div>
            <div className="nl-st">
              <div className="nl-st-num">2</div>
              <h3>{t('namuna.how.2.title')}</h3>
              <p>{t('namuna.how.2.text', { max: biz.sampleBoxMaxItems })}</p>
              <span className="nl-st-w">{t('namuna.how.2.meta', { minutes: biz.responseMinutes })}</span>
            </div>
            <div className="nl-st">
              <div className="nl-st-num">3</div>
              <h3>{t('namuna.how.3.title')}</h3>
              <p>
                {t('namuna.how.3.text', {
                  days: biz.sampleDeliveryDays,
                  min: biz.minOrderKg,
                  kg: biz.discountThresholdKg,
                  pct: biz.volumeDiscountPct,
                })}
              </p>
              <span className="nl-st-w">{t('namuna.how.3.meta')}</span>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- ishonch ---------------- */}
      <section className="nl-s">
        <div className="nl-wrap">
          <div className="nl-sh">
            <div className="nl-eyebrow nl-rv">{t('namuna.proof.label')}</div>
            <h2 className="nl-rv">{t('namuna.proof.title')}</h2>
          </div>
          <div className="nl-proof">
            <div className="nl-ph nl-rv">
              <Image src="/images/warehouse.jpg" alt="" fill sizes="(min-width: 1000px) 55vw, 100vw" />
              <div className="nl-ph-o">
                <h3>{t('namuna.proof.whTitle')}</h3>
                <p>{t('namuna.proof.whText')}</p>
              </div>
            </div>
            <div className="nl-nums">
              <div className="nl-nb nl-rv">
                <b>{st.founded}</b>
                <p>{t('namuna.proof.founded')}</p>
              </div>
              <div className="nl-nb nl-rv">
                <b>
                  {st.rawMaterials}
                  <small>+</small>
                </b>
                <p>{t('namuna.proof.raw')}</p>
              </div>
              <div className="nl-nb nl-rv">
                <b>{st.exportCountries}</b>
                <p>{t('namuna.proof.export')}</p>
              </div>
              <div className="nl-nb nl-rv">
                <b>{st.uzRegions}</b>
                <p>{t('namuna.proof.regions')}</p>
              </div>
              <div className="nl-docs nl-rv">
                <h3>{t('namuna.proof.docs')}</h3>
                <div className="nl-chips">
                  <span>{t('namuna.proof.doc.decl')}</span>
                  <span>{t('certs.halal')}</span>
                  <span>{t('certs.iso')}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- savollar ---------------- */}
      <section className="nl-s">
        <div className="nl-wrap">
          <div className="nl-sh">
            <h2 className="nl-rv">{t('namuna.faq.title')}</h2>
          </div>
          <div className="nl-faq">
            <details className="nl-rv" open>
              <summary>
                {t('faq.q1')}
                <b aria-hidden="true" />
              </summary>
              <p>{t('faq.a1')}</p>
            </details>
            <details className="nl-rv">
              <summary>
                {t('namuna.faq.qWho')}
                <b aria-hidden="true" />
              </summary>
              <p>{t('namuna.faq.aWho', { telegram: siteConfig.social.telegramHandle })}</p>
            </details>
            <details className="nl-rv">
              <summary>
                {t('faq.q2')}
                <b aria-hidden="true" />
              </summary>
              <p>{t('faq.a2', { min: biz.minOrderKg })}</p>
            </details>
            <details className="nl-rv">
              <summary>
                {t('faq.q6')}
                <b aria-hidden="true" />
              </summary>
              <p>{t('faq.a6')}</p>
            </details>
          </div>
        </div>
      </section>

      {/* ---------------- yakuniy chaqiriq ---------------- */}
      <section className="nl-s">
        <div className="nl-wrap">
          <div className="nl-final nl-rv">
            <Image src="/images/sample-box.jpg" alt="" fill sizes="100vw" />
            <div>
              <h2>{t('namuna.final.title')}</h2>
              <p>{t('namuna.final.text', { minutes: biz.responseMinutes })}</p>
              <a className="nl-btn" href="#forma">
                {t('namuna.cta')}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- aloqa ---------------- */}
      <section className="nl-s">
        <div className="nl-wrap">
          <div className="nl-ct nl-rv">
            <div>
              <div className="nl-eyebrow">{t('namuna.ct.label')}</div>
              <h2>{t('namuna.ct.title')}</h2>
              {managers.map((m) => (
                <a key={m.href} className="nl-ctel" href={m.href} data-call="contacts">
                  {m.phone}
                </a>
              ))}
              <p>
                {hours} · {t('namuna.ct.telegram', { handle: siteConfig.social.telegramHandle })}
              </p>
              <p>{address}</p>
            </div>
            <a className="nl-btn" href="#forma">
              {t('namuna.ct.cta')}
            </a>
          </div>
        </div>
      </section>

      <footer className="nl-wrap">
        <div className="nl-ft">
          <span>© Gulf Flavours &amp; Fragrances Uzbekistan</span>
          <a href={`/${locale}/privacy`}>{t('namuna.quiz.privacy')}</a>
        </div>
      </footer>

      {/* ---------------- pastki panel (telefon) ---------------- */}
      <div className="nl-sticky" id="nl-stk">
        <a
          className="nl-callb"
          href={mainPhone.href}
          data-call="sticky"
          aria-label={t('namuna.callAria', { phone: mainPhone.phone })}
        >
          {ICON_CALL}
        </a>
        <a className="nl-btn" href="#forma">
          {t('namuna.cta')}
        </a>
      </div>

      <NamunaFx />

      <NamunaSheet
        locale={locale}
        sohas={sohas}
        volumes={[1, 2, 3, 4, 5].map((n) => ({
          id: String(n),
          label: t(`form.volumeOptions.${n}` as 'form.volumeOptions.1'),
        }))}
        regions={UZ_REGIONS.map((r) => ({ id: r.id, label: tr(r.name, locale) }))}
        managers={managers}
        hours={hours}
        telegram={siteConfig.social.telegramHandle}
        privacyHref={`/${locale}/privacy`}
        labels={{
          dialog: t.raw('namuna.quiz.dialog'),
          close: t.raw('namuna.quiz.close'),
          step: t.raw('namuna.quiz.step'),
          q1: t.raw('namuna.quiz.q1'),
          q1Text: t.raw('namuna.quiz.q1Text'),
          quick: t.raw('namuna.quiz.quick'),
          q2: t.raw('namuna.quiz.q2'),
          q2Text: t.raw('namuna.quiz.q2Text'),
          techPick: t.raw('namuna.quiz.techPick'),
          err2: t.raw('namuna.quiz.err2'),
          q3: t.raw('namuna.quiz.q3'),
          q3Text: t.raw('namuna.quiz.q3Text'),
          volUnknown: t.raw('namuna.quiz.volUnknown'),
          err3: t.raw('namuna.quiz.err3'),
          q4: t.raw('namuna.quiz.q4'),
          q4Text: t.raw('namuna.quiz.q4Text'),
          company: t.raw('namuna.quiz.company'),
          companyPh: t.raw('namuna.quiz.companyPh'),
          region: t.raw('namuna.quiz.region'),
          regionPh: t.raw('namuna.quiz.regionPh'),
          name: t.raw('namuna.quiz.name'),
          phone: t.raw('namuna.quiz.phone'),
          consent: t.raw('namuna.quiz.consent'),
          consentEmpty: t.raw('namuna.quiz.consentEmpty'),
          privacy: t.raw('namuna.quiz.privacy'),
          err4: t.raw('namuna.quiz.err4'),
          errPhone: t.raw('namuna.quiz.errPhone'),
          errServer: t.raw('namuna.quiz.errServer'),
          back: t.raw('namuna.quiz.back'),
          next: t.raw('namuna.quiz.next'),
          submit: t.raw('namuna.quiz.submit'),
          sending: t.raw('namuna.quiz.sending'),
          note: t.raw('namuna.quiz.note'),
          quickTitle: t.raw('namuna.quiz.quickTitle'),
          quickText: t.raw('namuna.quiz.quickText'),
          quickConsent: t.raw('namuna.quiz.quickConsent'),
          quickConsentEmpty: t.raw('namuna.quiz.quickConsentEmpty'),
          quickSubmit: t.raw('namuna.quiz.quickSubmit'),
          errQuick: t.raw('namuna.quiz.errQuick'),
          okTitle: t.raw('namuna.quiz.okTitle'),
          okRef: t.raw('namuna.quiz.okRef'),
          okMine: t.raw('namuna.quiz.okMine'),
          okFix: t.raw('namuna.quiz.okFix'),
          okText: t('namuna.quiz.okText', { minutes: biz.responseMinutes }),
          okNow: t.raw('namuna.quiz.okNow'),
          okRole: t.raw('namuna.quiz.okRole'),
          sumSoha: t.raw('namuna.quiz.sumSoha'),
          sumFlavours: t.raw('namuna.quiz.sumFlavours'),
          sumVolume: t.raw('namuna.quiz.sumVolume'),
          sumCompany: t.raw('namuna.quiz.sumCompany'),
          msgSoha: t.raw('namuna.quiz.msgSoha'),
          msgFlavours: t.raw('namuna.quiz.msgFlavours'),
          msgVolume: t.raw('namuna.quiz.msgVolume'),
          msgSource: t.raw('namuna.quiz.msgSource'),
          msgQuick: t.raw('namuna.quiz.msgQuick'),
          msgFix: t.raw('namuna.quiz.msgFix'),
          callAria: t.raw('namuna.callAria'),
        }}
      />
    </div>
  );
}

