'use client';

/**
 * Sozlamalar → Meta Conversions API: server `Lead` hodisasi uchun token.
 * Token hech qachon qaytarib ko'rsatilmaydi — faqat manba (admin/env) va oxirgi 4 belgi.
 * Saqlangan qiymat env'dan ustun, qayta deploy kerak emas.
 */

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { cn } from '@/lib/utils';

interface Source {
  source: 'admin' | 'env' | '';
  tail: string;
}

export interface MetaCapiStatus {
  pixelId: string;
  token: Source;
  testCode: Source;
  enabled: boolean;
}

const COPY = {
  uz: {
    title: 'Meta Conversions API (server Lead)',
    pixel: 'Pixel (dataset) ID',
    noPixel: 'Avval Integratsiyalar’da Meta Pixel ID kiriting',
    token: 'Access token',
    tokenHint: 'Events Manager → dataset → Settings → Conversions API → Generate access token',
    test: 'Test kodi (ixtiyoriy)',
    testHint: 'Events Manager → Test events → TEST12345. Tekshirib bo‘lgach o‘chiring — aks holda hodisalar jonli hisoblanmaydi',
    saved: 'saqlangan',
    fromEnv: 'env',
    fromAdmin: 'admin panel',
    none: 'kiritilmagan',
    save: 'Saqlash',
    working: 'Tekshirilmoqda…',
    okSave: 'Saqlandi',
    clearTest: 'Test kodini o‘chirish',
    clear: 'Tokenni o‘chirish',
    on: 'Yoqilgan: har bir qabul qilingan ariza Meta’ga Lead bo‘lib boradi',
    off: 'O‘chiq',
    errors: {
      bad_token: 'Token formati noto‘g‘ri',
      token_rejected: 'Meta tokenni qabul qilmadi (bu pixel uchun ruxsat yo‘q)',
      no_pixel: 'Avval Meta Pixel ID kiriting',
      bad_test_code: 'Test kodi TEST bilan boshlanadi (masalan TEST12345)',
      not_writable: 'Serverga yozib bo‘lmadi (Persistent Storage)',
      failed: 'Xato',
    },
  },
  ru: {
    title: 'Meta Conversions API (серверный Lead)',
    pixel: 'ID пикселя (набора данных)',
    noPixel: 'Сначала укажите Meta Pixel ID в Интеграциях',
    token: 'Маркер доступа',
    tokenHint: 'Events Manager → набор данных → Настройки → Conversions API → Сгенерировать маркер',
    test: 'Тестовый код (необязательно)',
    testHint: 'Events Manager → Тестовые события → TEST12345. После проверки удалите — иначе события не считаются живыми',
    saved: 'сохранён',
    fromEnv: 'env',
    fromAdmin: 'админ-панель',
    none: 'не задан',
    save: 'Сохранить',
    working: 'Проверяем…',
    okSave: 'Сохранено',
    clearTest: 'Удалить тестовый код',
    clear: 'Удалить маркер',
    on: 'Включено: каждая принятая заявка уходит в Meta как Lead',
    off: 'Выключено',
    errors: {
      bad_token: 'Неверный формат маркера',
      token_rejected: 'Meta не принял маркер (нет доступа к этому пикселю)',
      no_pixel: 'Сначала укажите Meta Pixel ID',
      bad_test_code: 'Тестовый код начинается с TEST (например TEST12345)',
      not_writable: 'Не удалось записать на сервер (Persistent Storage)',
      failed: 'Ошибка',
    },
  },
  en: {
    title: 'Meta Conversions API (server Lead)',
    pixel: 'Pixel (dataset) ID',
    noPixel: 'Set the Meta Pixel ID in Integrations first',
    token: 'Access token',
    tokenHint: 'Events Manager → dataset → Settings → Conversions API → Generate access token',
    test: 'Test code (optional)',
    testHint: 'Events Manager → Test events → TEST12345. Remove it after checking, otherwise events are not counted as live',
    saved: 'saved',
    fromEnv: 'env',
    fromAdmin: 'admin panel',
    none: 'not set',
    save: 'Save',
    working: 'Checking…',
    okSave: 'Saved',
    clearTest: 'Remove test code',
    clear: 'Remove token',
    on: 'On: every accepted lead is sent to Meta as a Lead',
    off: 'Off',
    errors: {
      bad_token: 'Invalid token format',
      token_rejected: 'Meta rejected the token (no access to this pixel)',
      no_pixel: 'Set the Meta Pixel ID first',
      bad_test_code: 'Test code starts with TEST (e.g. TEST12345)',
      not_writable: 'Could not write to the server (Persistent Storage)',
      failed: 'Error',
    },
  },
};

type Copy = (typeof COPY)['uz'];

function describe(c: Copy, s: Source): string {
  if (!s.source) return c.none;
  return `${c.saved} · …${s.tail} · ${s.source === 'admin' ? c.fromAdmin : c.fromEnv}`;
}

export function MetaCapiCard({ initial, locale }: { initial: MetaCapiStatus; locale: string }) {
  const c = COPY[(locale as keyof typeof COPY) in COPY ? (locale as keyof typeof COPY) : 'uz'];
  const router = useRouter();
  const [status, setStatus] = useState<MetaCapiStatus>(initial);
  const [token, setToken] = useState('');
  const [testCode, setTestCode] = useState('');
  const [state, setState] = useState<'idle' | 'working' | 'ok' | 'failed'>('idle');
  const [message, setMessage] = useState('');

  async function send(payload: Record<string, unknown>) {
    setState('working');
    setMessage('');
    try {
      const res = await fetch('/api/admin/meta-capi', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const json = (await res.json()) as {
        ok: boolean;
        data?: MetaCapiStatus;
        error?: { code?: keyof Copy['errors']; detail?: string };
      };
      if (json.data) setStatus(json.data);
      if (json.ok) {
        setState('ok');
        setMessage(c.okSave);
        setToken('');
        setTestCode('');
        router.refresh();
      } else {
        const code = json.error?.code;
        setState('failed');
        setMessage([code ? (c.errors[code] ?? code) : c.errors.failed, json.error?.detail].filter(Boolean).join(' — '));
      }
    } catch {
      setState('failed');
      setMessage(c.errors.failed);
    }
  }

  function save() {
    const payload: Record<string, unknown> = {};
    if (token.trim()) payload.token = token.trim();
    if (testCode.trim()) payload.testCode = testCode.trim();
    if (!Object.keys(payload).length) return;
    void send(payload);
  }

  const input =
    'h-10 w-full rounded-[10px] border border-line bg-white px-3 font-mono text-[13px] text-ink outline-none focus:border-ink';
  const busy = state === 'working';

  return (
    <section className="admin-card p-4 lg:col-span-2">
      <h2 className="mb-1 font-display text-[14px] font-semibold tracking-tight text-ink">{c.title}</h2>
      <p className={cn('mb-3 text-[12.5px]', status.enabled ? 'text-ok' : 'text-muted')}>
        {c.pixel}: <span className="font-mono">{status.pixelId || '—'}</span> · {status.enabled ? c.on : c.off}
        {!status.pixelId ? ` · ${c.noPixel}` : ''}
      </p>
      <div className="grid gap-4 md:grid-cols-2">
        <label className="grid gap-1.5 text-[13px]">
          <span className="text-ink">{c.token}</span>
          <input
            type="password"
            autoComplete="off"
            spellCheck={false}
            value={token}
            onChange={(e) => setToken(e.target.value)}
            placeholder={describe(c, status.token)}
            className={input}
          />
          <span className="text-[12px] text-muted">{c.tokenHint}</span>
        </label>
        <label className="grid gap-1.5 text-[13px]">
          <span className="text-ink">{c.test}</span>
          <input
            type="text"
            autoComplete="off"
            spellCheck={false}
            value={testCode}
            onChange={(e) => setTestCode(e.target.value)}
            placeholder={describe(c, status.testCode)}
            className={input}
          />
          <span className="text-[12px] text-muted">{c.testHint}</span>
        </label>
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={save}
          disabled={busy || (!token.trim() && !testCode.trim())}
          className="inline-flex h-10 items-center rounded-[10px] bg-navy px-4 text-[13.5px] font-medium text-white disabled:opacity-50"
        >
          {busy ? c.working : c.save}
        </button>
        {status.testCode.source === 'admin' ? (
          <button
            type="button"
            onClick={() => void send({ testCode: '' })}
            disabled={busy}
            className="inline-flex h-10 items-center rounded-[10px] border border-line px-4 text-[13.5px] font-medium text-ink disabled:opacity-50"
          >
            {c.clearTest}
          </button>
        ) : null}
        {status.token.source === 'admin' ? (
          <button
            type="button"
            onClick={() => void send({ token: '' })}
            disabled={busy}
            className="text-[12.5px] text-muted underline-offset-2 hover:underline disabled:opacity-50"
          >
            {c.clear}
          </button>
        ) : null}
        <span className={cn('text-[12.5px]', state === 'failed' ? 'text-error' : 'text-ok')}>{message}</span>
      </div>
    </section>
  );
}
