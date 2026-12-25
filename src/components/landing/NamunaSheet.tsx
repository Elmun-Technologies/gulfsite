'use client';

/**
 * /namuna — PASTDAN OCHILADIGAN LID FORMASI (dizayn 3)
 * ----------------------------------------------------------------
 * Sahifadagi har qanday `<a href="#forma">` (yoki `#forma-<soha>`)
 * shu oynani ochadi. Qadamlar:
 *   1. Soha (rasmli plitkalar) — "Shoshyapsizmi?" havolasi tezkor yo'lga
 *   2. Ta'mlar (katalogdan, mashhurligi bo'yicha) yoki "Texnolog tanlasin"
 *   3. Oylik hajm
 *   4. Korxona, hudud, ism, telefon, rozilik
 *   q. Tezkor yo'l: faqat ism + telefon (lead turi `callback`)
 *   ok. KATTA yakuniy ekran: ariza raqami, odam yozgan ism va telefon
 *       (xato bo'lsa "Tuzatish"), sotuv bo'limi raqamlari.
 *
 * Yuborish mavjud oqim bilan: POST /api/leads → Telegram, amoCRM, admin,
 * Meta CAPI (server) → muvaffaqiyatdan keyin `track.leadAccepted()`
 * (piksel `Lead`, eventID = ariza raqami).
 *
 * Lead turi: ta'm tanlangan → `sample` (haqiqiy SKU'lar bilan),
 * "Texnolog tanlasin" → `quote`, tezkor yo'l → `callback`.
 * "Tuzatish" bilan qayta yuborilgan ariza xabarida avvalgi raqam yoziladi.
 * Antispam: honeypot `website_url` + `formStartedAt`.
 */

import Image from 'next/image';
import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { fillVars } from '@/i18n/translator';
import { track } from '@/lib/analytics';
import { fpIds } from '@/lib/fp-tracker';
import { metaClickIds } from '@/lib/meta-click';
import { getConsent } from '@/components/layout/CookieConsent';
import { apiUrl } from '@/lib/api-base';
import { isValidUzPhone, maskUzPhone } from '@/lib/utils';
import { readUtm } from '@/components/lead/GffLeadForm';

export interface SheetFlavour {
  sku: string;
  slug: string;
  name: { uz: string; ru: string; en: string };
  label: string;
}

export interface SheetSoha {
  id: string;
  label: string;
  image: string | null;
  businessType: string;
  interest: string[];
  count: number;
  flavours: SheetFlavour[];
}

type Labels = Record<
  | 'dialog'
  | 'close'
  | 'step'
  | 'q1'
  | 'q1Text'
  | 'quick'
  | 'q2'
  | 'q2Text'
  | 'techPick'
  | 'err2'
  | 'q3'
  | 'q3Text'
  | 'volUnknown'
  | 'err3'
  | 'q4'
  | 'q4Text'
  | 'company'
  | 'companyPh'
  | 'region'
  | 'regionPh'
  | 'name'
  | 'phone'
  | 'consent'
  | 'consentEmpty'
  | 'privacy'
  | 'err4'
  | 'errPhone'
  | 'errServer'
  | 'back'
  | 'next'
  | 'submit'
  | 'sending'
  | 'note'
  | 'quickTitle'
  | 'quickText'
  | 'quickConsent'
  | 'quickConsentEmpty'
  | 'quickSubmit'
  | 'errQuick'
  | 'okTitle'
  | 'okRef'
  | 'okMine'
  | 'okFix'
  | 'okText'
  | 'okNow'
  | 'okRole'
  | 'sumSoha'
  | 'sumFlavours'
  | 'sumVolume'
  | 'sumCompany'
  | 'msgSoha'
  | 'msgFlavours'
  | 'msgVolume'
  | 'msgSource'
  | 'msgQuick'
  | 'msgFix'
  | 'callAria',
  string
>;

interface Props {
  locale: 'uz' | 'ru' | 'en';
  sohas: SheetSoha[];
  volumes: { id: string; label: string }[];
  regions: { id: string; label: string }[];
  managers: { phone: string; href: string }[];
  hours: string;
  telegram: string;
  privacyHref: string;
  labels: Labels;
}

type Step = '1' | '2' | '3' | '4' | 'q' | 'ok';
const STEP_NO: Record<Step, number> = { '1': 1, '2': 2, '3': 3, '4': 4, q: 4, ok: 4 };
const PREV: Partial<Record<Step, Step>> = { '2': '1', '3': '2', '4': '3', q: '1' };
const VOL_UNKNOWN = 'unknown';

const HASH = '#forma';
function subscribeHash(cb: () => void) {
  window.addEventListener('hashchange', cb);
  return () => window.removeEventListener('hashchange', cb);
}
const getHash = () => window.location.hash;
const getServerHash = () => '';

export function NamunaSheet({ locale, sohas, volumes, regions, managers, hours, telegram, privacyHref, labels: L }: Props) {
  const sheetRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const startedAt = useRef(0);

  const [open, setOpen] = useState(false);
  const [step, setStep] = useState<Step>('1');
  const [sohaId, setSohaId] = useState('');
  const [picked, setPicked] = useState<string[]>([]);
  const [techPick, setTechPick] = useState(false);
  const [volume, setVolume] = useState('');
  const [company, setCompany] = useState('');
  const [region, setRegion] = useState('');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('+998 ');
  const [consent, setConsent] = useState(false);
  const [honeypot, setHoneypot] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [okRef, setOkRef] = useState('');
  const [fixOf, setFixOf] = useState('');
  const [sent, setSent] = useState<{ name: string; phone: string; rows: [string, string][]; from: Step } | null>(null);

  const soha = sohas.find((s) => s.id === sohaId) ?? null;

  const goStep = (next: Step) => {
    setStep(next);
    setError('');
    bodyRef.current?.scrollTo({ top: 0 });
  };

  const pickSoha = (id: string) => {
    if (id !== sohaId) {
      setPicked([]);
      setTechPick(false);
    }
    setSohaId(id);
    goStep('2');
  };

  /** `#forma` / `#forma-<soha>` → oynani ochish (faqat holat; render paytida ham chaqiriladi) */
  const openState = (h: string) => {
    if (!h.startsWith(HASH)) return '';
    const id = h.startsWith(`${HASH}-`) ? h.slice(HASH.length + 1) : '';
    setOpen(true);
    if (step === 'ok') return id;
    if (id && sohas.some((s) => s.id === id)) {
      if (id !== sohaId) {
        setPicked([]);
        setTechPick(false);
      }
      setSohaId(id);
      setStep('2');
      setError('');
    }
    return id;
  };

  /** havola bosilganda: holat + analitika */
  const openFrom = (h: string) => {
    const id = openState(h);
    bodyRef.current?.scrollTo({ top: 0 });
    track.cta(id ? `namuna-${id}` : 'namuna', 'namuna');
  };

  /* manzilda kelgan hash (reklama havolasi `.../namuna#forma`) — render paytida moslanadi */
  const hash = useSyncExternalStore(subscribeHash, getHash, getServerHash);
  const [seenHash, setSeenHash] = useState('');
  if (hash !== seenHash) {
    setSeenHash(hash);
    openState(hash);
  }

  /* sahifadagi CTA havolalari: hash'ga o'tmasdan oynani ochadi */
  useEffect(() => {
    startedAt.current = Date.now();
  }, []);
  const openRef = useRef(openFrom);
  useEffect(() => {
    openRef.current = openFrom;
  });
  useEffect(() => {
    const onClick = (ev: MouseEvent) => {
      if (ev.defaultPrevented || ev.button !== 0 || ev.metaKey || ev.ctrlKey) return;
      const a = (ev.target as Element | null)?.closest<HTMLAnchorElement>('a[href^="#forma"]');
      if (!a) return;
      ev.preventDefault();
      openRef.current(a.getAttribute('href') ?? HASH);
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  /* ochiq paytda: sahifa aylanmaydi, Esc yopadi, fokus oynaga */
  useEffect(() => {
    if (!open) return;
    const html = document.documentElement;
    html.style.overflow = 'hidden';
    html.dataset.nlSheet = '1';
    document.getElementById('nl-stk')?.classList.remove('is-on');
    const prevFocus = document.activeElement as HTMLElement | null;
    sheetRef.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      html.style.overflow = '';
      delete html.dataset.nlSheet;
      window.removeEventListener('keydown', onKey);
      if (window.location.hash.startsWith(HASH)) {
        history.replaceState(null, '', window.location.pathname + window.location.search);
      }
      prevFocus?.focus({ preventScroll: true });
    };
  }, [open]);

  /* ------------------------------------------------------------ */

  const toggleFlavour = (sku: string) => {
    setTechPick(false);
    setPicked((cur) => (cur.includes(sku) ? cur.filter((x) => x !== sku) : [...cur, sku]));
  };

  const flavourNames = (soha?.flavours ?? []).filter((f) => picked.includes(f.sku)).map((f) => f.label);
  const volumeLabel = volume === VOL_UNKNOWN ? L.volUnknown : (volumes.find((v) => v.id === volume)?.label ?? '');
  const regionLabel = regions.find((r) => r.id === region)?.label ?? '';
  const phoneOk = isValidUzPhone(phone);

  const consentText =
    step === 'q'
      ? phoneOk
        ? fillVars(L.quickConsent, { phone: phone.trim() })
        : L.quickConsentEmpty
      : company.trim().length >= 2 && phoneOk
        ? fillVars(L.consent, { company: company.trim(), phone: phone.trim() })
        : L.consentEmpty;

  const next = () => {
    if (step === '2') {
      if (!picked.length && !techPick) return setError(L.err2);
      return goStep('3');
    }
    if (step === '3') {
      if (!volume) return setError(L.err3);
      return goStep('4');
    }
    if (step === '4' || step === 'q') void submit();
  };

  const submit = async () => {
    if (busy) return;
    const quick = step === 'q';
    if (quick) {
      if (fullName.trim().length < 2 || !consent) {
        setError(L.errQuick);
        track.formError('namuna', 'quick');
        return;
      }
    } else if (!soha || company.trim().length < 2 || !region || fullName.trim().length < 2 || !consent) {
      setError(L.err4);
      track.formError('namuna', 'step4');
      return;
    }
    if (!phoneOk) {
      setError(L.errPhone);
      track.formError('namuna', 'phone');
      return;
    }
    setError('');
    setBusy(true);

    const products = quick
      ? []
      : (soha?.flavours ?? [])
          .filter((f) => picked.includes(f.sku))
          .map((f) => ({ sku: f.sku, slug: f.slug, name: f.name }));
    const type = quick ? 'callback' : products.length ? 'sample' : 'quote';
    const lines = quick
      ? [L.msgQuick]
      : [
          fillVars(L.msgSoha, { value: soha?.label ?? '' }),
          fillVars(L.msgFlavours, { value: products.length ? flavourNames.join(', ') : L.techPick }),
          fillVars(L.msgVolume, { value: volumeLabel }),
          L.msgSource,
        ];
    if (fixOf) lines.push(fillVars(L.msgFix, { ref: fixOf }));

    const payload = {
      type,
      contact: { fullName: fullName.trim(), phone: phone.replace(/[^\d+]/g, '') },
      company: quick ? {} : { name: company.trim(), type: soha?.businessType },
      location: quick ? {} : { region },
      request: {
        products: products.length ? products : undefined,
        volume: !quick && volume !== VOL_UNKNOWN ? volume : undefined,
        interest: !quick && soha?.interest.length ? soha.interest : undefined,
        message: lines.join('\n'),
      },
      consent,
      source: {
        locale,
        page: window.location.pathname + window.location.search,
        referrer: document.referrer,
        utm: readUtm(),
        visitorId: fpIds()?.vid,
        sessionId: fpIds()?.sid,
        ...metaClickIds(),
        url: window.location.href.slice(0, 1000),
        cookieConsent: getConsent() ?? undefined,
      },
      website_url: honeypot,
      formStartedAt: startedAt.current,
    };

    try {
      const res = await fetch(apiUrl('/api/leads'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const json = (await res.json()) as {
        ok: boolean;
        data?: { ref?: string; suppressed?: boolean; duplicate?: boolean };
        error?: { code?: string; message?: string };
      };
      if (!res.ok || !json.ok) {
        setError(json.error?.message ?? L.errServer);
        track.formError('namuna', undefined, json.error?.code);
        return;
      }
      const rows: [string, string][] = quick
        ? []
        : [
            [L.sumSoha, soha?.label ?? ''],
            [L.sumFlavours, products.length ? flavourNames.join(', ') : L.techPick],
            [L.sumVolume, volumeLabel],
            [L.sumCompany, [company.trim(), regionLabel].filter(Boolean).join(', ')],
          ];
      setOkRef(json.data?.ref ?? '');
      setSent({ name: fullName.trim(), phone: phone.trim(), rows, from: step });
      track.leadAccepted(type, products.length, json.data);
      goStep('ok');
    } catch {
      setError(L.errServer);
      track.formError('namuna', undefined, 'network');
    } finally {
      setBusy(false);
    }
  };

  /** "Raqam xatomi? Tuzatish" — oxirgi qadamga qaytadi, qayta yuborilsa avvalgi raqam xabarga yoziladi */
  const fix = () => {
    if (!sent) return;
    setFixOf(okRef);
    setConsent(false);
    goStep(sent.from);
  };

  const close = () => setOpen(false);

  /* ------------------------------------------------------------ */

  const stepNo = STEP_NO[step];
  const showFoot = step !== '1' && step !== 'ok';
  const nextLabel = busy ? L.sending : step === '4' ? L.submit : step === 'q' ? L.quickSubmit : L.next;
  const stepLabel = fillVars(L.step, { n: stepNo, total: 4 });

  const contactFields = (
    <>
      <div>
        <label className="nl-fl" htmlFor="nl-name">
          {L.name}
        </label>
        <input
          className="nl-in"
          id="nl-name"
          autoComplete="name"
          value={fullName}
          maxLength={120}
          onChange={(e) => setFullName(e.target.value)}
          aria-invalid={error && fullName.trim().length < 2 ? true : undefined}
        />
      </div>
      <div>
        <label className="nl-fl" htmlFor="nl-phone">
          {L.phone}
        </label>
        <input
          className="nl-in"
          id="nl-phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          value={phone}
          onChange={(e) => setPhone(maskUzPhone(e.target.value))}
          aria-invalid={error && !phoneOk ? true : undefined}
        />
      </div>
    </>
  );

  const consentBox = (
    <label className="nl-consent">
      <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} />
      <span>
        {consentText}{' '}
        <a href={privacyHref} target="_blank" rel="noopener">
          {L.privacy}
        </a>
      </span>
    </label>
  );

  return (
    <>
      <div className={`nl-sbg${open ? ' is-on' : ''}`} onClick={close} aria-hidden="true" />
      <div
        ref={sheetRef}
        className={`nl-sheet${open ? ' is-on' : ''}${step === 'ok' ? ' is-ok' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label={L.dialog}
        aria-hidden={open ? undefined : true}
        tabIndex={-1}
        id="forma"
      >
        <div className="nl-grab" aria-hidden="true" />
        <div className="nl-sh-top">
          <span className="nl-sh-lg">
            <Image src="/images/monogram-copper.png" alt="" width={30} height={32} />
            GULF FLAVOURS
          </span>
          <button type="button" className="nl-x" onClick={close} aria-label={L.close} />
        </div>
        {step !== 'ok' ? (
          <div className="nl-segs" aria-hidden="true">
            {[1, 2, 3, 4].map((n) => (
              <i key={n} className={n <= stepNo ? 'is-on' : undefined} />
            ))}
          </div>
        ) : null}

        <form
          style={{ display: 'contents' }}
          noValidate
          onSubmit={(e) => {
            e.preventDefault();
            next();
          }}
        >
          <div className="nl-sh-body" ref={bodyRef} aria-live="polite">
            {step === '1' ? (
              <div key="s1" className="nl-qs">
                <div className="nl-qn">{stepLabel}</div>
                <h2>{L.q1}</h2>
                <p className="nl-sub">{L.q1Text}</p>
                <div className="nl-tiles">
                  {sohas
                    .filter((s) => s.image)
                    .map((s) => (
                      <button key={s.id} type="button" className="nl-tile" onClick={() => pickSoha(s.id)}>
                        <Image src={s.image!} alt="" fill sizes="(min-width: 900px) 260px, 50vw" />
                        <span>{s.label}</span>
                      </button>
                    ))}
                </div>
                {sohas
                  .filter((s) => !s.image)
                  .map((s) => (
                    <button key={s.id} type="button" className="nl-other" onClick={() => pickSoha(s.id)}>
                      {s.label}
                    </button>
                  ))}
                <button type="button" className="nl-quick" onClick={() => goStep('q')}>
                  {L.quick} →
                </button>
              </div>
            ) : null}

            {step === '2' && soha ? (
              <div key="s2" className="nl-qs">
                <div className="nl-qn">{stepLabel}</div>
                <h2>{fillVars(L.q2, { soha: soha.label })}</h2>
                <p className="nl-sub">{L.q2Text}</p>
                <div className="nl-opts">
                  {soha.flavours.map((f) => (
                    <label key={f.sku} className="nl-opt">
                      <input type="checkbox" checked={picked.includes(f.sku)} onChange={() => toggleFlavour(f.sku)} />
                      <span>{f.label}</span>
                    </label>
                  ))}
                  <label className="nl-opt">
                    <input
                      type="checkbox"
                      checked={techPick}
                      onChange={(e) => {
                        setTechPick(e.target.checked);
                        if (e.target.checked) setPicked([]);
                      }}
                    />
                    <span>{L.techPick}</span>
                  </label>
                </div>
              </div>
            ) : null}

            {step === '3' ? (
              <div key="s3" className="nl-qs">
                <div className="nl-qn">{stepLabel}</div>
                <h2>{L.q3}</h2>
                <p className="nl-sub">{L.q3Text}</p>
                <div className="nl-rows" role="radiogroup" aria-label={L.q3}>
                  {[...volumes, { id: VOL_UNKNOWN, label: L.volUnknown }].map((v) => (
                    <label key={v.id} className="nl-row">
                      <input
                        type="radio"
                        name="nl-volume"
                        value={v.id}
                        checked={volume === v.id}
                        onChange={() => setVolume(v.id)}
                      />
                      <span>{v.label}</span>
                    </label>
                  ))}
                </div>
              </div>
            ) : null}

            {step === '4' ? (
              <div key="s4" className="nl-qs">
                <div className="nl-qn">{stepLabel}</div>
                <h2>{L.q4}</h2>
                <p className="nl-sub">{L.q4Text}</p>
                <div className="nl-g2">
                  <div>
                    <label className="nl-fl" htmlFor="nl-company">
                      {L.company}
                    </label>
                    <input
                      className="nl-in"
                      id="nl-company"
                      autoComplete="organization"
                      placeholder={L.companyPh}
                      value={company}
                      maxLength={120}
                      onChange={(e) => setCompany(e.target.value)}
                      aria-invalid={error && company.trim().length < 2 ? true : undefined}
                    />
                  </div>
                  <div>
                    <label className="nl-fl" htmlFor="nl-region">
                      {L.region}
                    </label>
                    <select
                      className="nl-in"
                      id="nl-region"
                      value={region}
                      onChange={(e) => setRegion(e.target.value)}
                      aria-invalid={error && !region ? true : undefined}
                    >
                      <option value="">{L.regionPh}</option>
                      {regions.map((r) => (
                        <option key={r.id} value={r.id}>
                          {r.label}
                        </option>
                      ))}
                    </select>
                  </div>
                  {contactFields}
                </div>
                {consentBox}
                <p className="nl-fine">{L.note}</p>
              </div>
            ) : null}

            {step === 'q' ? (
              <div key="sq" className="nl-qs">
                <h2>{L.quickTitle}</h2>
                <p className="nl-sub">{L.quickText}</p>
                {contactFields}
                {consentBox}
              </div>
            ) : null}

            {step === 'ok' && sent ? (
              <div key="ok" className="nl-qs nl-okv">
                <div className="nl-ok-ring" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="40" height="40">
                    <path
                      d="M5 12.5l4.5 4.5L19 7.5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <h2 className="nl-ok-h">{L.okTitle}</h2>
                {okRef ? <span className="nl-ref">{fillVars(L.okRef, { ref: okRef })}</span> : null}
                <div className="nl-me">
                  <div className="nl-me-l">{L.okMine}</div>
                  <div className="nl-me-n">{sent.name}</div>
                  <div className="nl-me-t">{sent.phone}</div>
                  <button type="button" className="nl-me-fix" onClick={fix}>
                    {L.okFix}
                  </button>
                </div>
                <p className="nl-ok-w">{L.okText}</p>
                {managers.length ? (
                  <div className="nl-now">
                    <div className="nl-now-h">{L.okNow}</div>
                    {managers.map((m) => (
                      <a
                        key={m.href}
                        className="nl-call"
                        href={m.href}
                        onClick={() => track.phoneClick('namuna-ok', m.phone)}
                        aria-label={fillVars(L.callAria, { phone: m.phone })}
                      >
                        <span className="nl-call-r">{L.okRole}</span>
                        <span className="nl-call-n">{m.phone}</span>
                      </a>
                    ))}
                    <div className="nl-now-f">
                      {hours} · Telegram: {telegram}
                    </div>
                  </div>
                ) : null}
                {sent.rows.length ? (
                  <dl className="nl-sum">
                    {sent.rows.map(([k, v]) => (
                      <div key={k}>
                        <dt>{k}</dt>
                        <dd>{v}</dd>
                      </div>
                    ))}
                  </dl>
                ) : null}
                <button type="button" className="nl-ok-close" onClick={close}>
                  {L.close}
                </button>
              </div>
            ) : null}

            {error ? (
              <p className="nl-err" role="alert">
                {error}
              </p>
            ) : null}

            {/* honeypot: odam ko'rmaydi */}
            <div className="nl-hp" aria-hidden="true">
              <input
                tabIndex={-1}
                autoComplete="off"
                name="website_url"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
              />
            </div>
          </div>

          {showFoot ? (
            <div className="nl-sh-foot">
              <button
                type="button"
                className="nl-back"
                onClick={() => {
                  const prev = PREV[step];
                  if (prev) goStep(prev);
                }}
              >
                {L.back}
              </button>
              <button type="submit" className="nl-btn" disabled={busy}>
                {nextLabel}
              </button>
            </div>
          ) : null}
        </form>
      </div>
    </>
  );
}
