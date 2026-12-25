'use client';

/**
 * Sozlamalar → amoCRM: saytdagi har bir ariza CRM'da sdelka bo'lib ochiladi.
 * Token hech qachon qaytarib ko'rsatilmaydi — faqat manba (admin/env) va oxirgi 4 belgi.
 * Ulangandan keyin voronka, bosqich va mas'ul xodim tanlanadi.
 */

import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';

interface Source {
  source: 'admin' | 'env' | '';
  tail: string;
}

export interface AmoStatus {
  host: string;
  token: Source;
  pipelineId: number | null;
  statusId: number | null;
  responsibleUserId: number | null;
  enabled: boolean;
  pending: number;
  account: string;
  pipelines: { id: number; name: string; isMain: boolean; statuses: { id: number; name: string }[] }[];
  users: { id: number; name: string }[];
  error: string;
}

const COPY = {
  uz: {
    title: 'amoCRM (saytdagi arizalar → sdelka)',
    subdomain: 'amoCRM manzili (subdomen)',
    subdomainHint: 'Masalan: gulfflavouruz (yoki gulfflavouruz.amocrm.ru)',
    token: 'Uzoq muddatli token',
    tokenHint: 'amoМаркет → ⋯ → Создать интеграцию → saqlash → Ключи и доступы → Сгенерировать долгосрочный токен',
    connect: 'Ulash',
    working: 'Tekshirilmoqda…',
    saved: 'saqlangan',
    none: 'kiritilmagan',
    fromEnv: 'env',
    fromAdmin: 'admin panel',
    on: 'Ulangan',
    off: 'Ulanmagan',
    pipeline: 'Voronka',
    status: 'Bosqich',
    user: 'Mas’ul xodim',
    def: 'Standart (amoCRM o‘zi tanlaydi)',
    first: 'Birinchi bosqich',
    saveRouting: 'Saqlash',
    okSave: 'Saqlandi',
    pending: (n: number) => `Oxirgi 14 kunda CRM’ga tushmagan arizalar: ${n}`,
    resend: 'Qayta yuborish',
    resent: (s: number, f: number) => `Yuborildi: ${s}${f ? ` · xato: ${f}` : ''}`,
    disconnect: 'Uzish',
    errors: {
      bad_subdomain: 'Subdomen noto‘g‘ri',
      no_token: 'Tokenni kiriting',
      bad_token: 'Token formati noto‘g‘ri',
      token_rejected: 'amoCRM tokenni qabul qilmadi',
      unauthorized: 'Token yaroqsiz yoki muddati tugagan',
      not_configured: 'Avval ulang',
      not_writable: 'Serverga yozib bo‘lmadi (Persistent Storage)',
      bad_id: 'Noto‘g‘ri tanlov',
      failed: 'Xato',
    },
  },
  ru: {
    title: 'amoCRM (заявки с сайта → сделка)',
    subdomain: 'Адрес amoCRM (поддомен)',
    subdomainHint: 'Например: gulfflavouruz (или gulfflavouruz.amocrm.ru)',
    token: 'Долгосрочный токен',
    tokenHint: 'amoМаркет → ⋯ → Создать интеграцию → сохранить → Ключи и доступы → Сгенерировать долгосрочный токен',
    connect: 'Подключить',
    working: 'Проверяем…',
    saved: 'сохранён',
    none: 'не задан',
    fromEnv: 'env',
    fromAdmin: 'админ-панель',
    on: 'Подключено',
    off: 'Не подключено',
    pipeline: 'Воронка',
    status: 'Этап',
    user: 'Ответственный',
    def: 'По умолчанию (решает amoCRM)',
    first: 'Первый этап',
    saveRouting: 'Сохранить',
    okSave: 'Сохранено',
    pending: (n: number) => `Заявки за 14 дней, не попавшие в CRM: ${n}`,
    resend: 'Отправить повторно',
    resent: (s: number, f: number) => `Отправлено: ${s}${f ? ` · ошибок: ${f}` : ''}`,
    disconnect: 'Отключить',
    errors: {
      bad_subdomain: 'Неверный поддомен',
      no_token: 'Введите токен',
      bad_token: 'Неверный формат токена',
      token_rejected: 'amoCRM не принял токен',
      unauthorized: 'Токен недействителен или истёк',
      not_configured: 'Сначала подключите',
      not_writable: 'Не удалось записать на сервер (Persistent Storage)',
      bad_id: 'Неверный выбор',
      failed: 'Ошибка',
    },
  },
  en: {
    title: 'amoCRM (site leads → deals)',
    subdomain: 'amoCRM address (subdomain)',
    subdomainHint: 'For example: gulfflavouruz (or gulfflavouruz.amocrm.ru)',
    token: 'Long-lived token',
    tokenHint: 'amoMarket → ⋯ → Create integration → save → Keys and scopes → Generate long-lived token',
    connect: 'Connect',
    working: 'Checking…',
    saved: 'saved',
    none: 'not set',
    fromEnv: 'env',
    fromAdmin: 'admin panel',
    on: 'Connected',
    off: 'Not connected',
    pipeline: 'Pipeline',
    status: 'Stage',
    user: 'Responsible user',
    def: 'Default (amoCRM decides)',
    first: 'First stage',
    saveRouting: 'Save',
    okSave: 'Saved',
    pending: (n: number) => `Leads from the last 14 days not in CRM: ${n}`,
    resend: 'Resend',
    resent: (s: number, f: number) => `Sent: ${s}${f ? ` · failed: ${f}` : ''}`,
    disconnect: 'Disconnect',
    errors: {
      bad_subdomain: 'Invalid subdomain',
      no_token: 'Enter the token',
      bad_token: 'Invalid token format',
      token_rejected: 'amoCRM rejected the token',
      unauthorized: 'Token is invalid or expired',
      not_configured: 'Connect first',
      not_writable: 'Could not write to the server (Persistent Storage)',
      bad_id: 'Invalid choice',
      failed: 'Error',
    },
  },
};

type Copy = (typeof COPY)['uz'];
type ErrCode = keyof Copy['errors'];

export function AmoCrmCard({ initial, locale }: { initial: AmoStatus; locale: string }) {
  const c = COPY[(locale as keyof typeof COPY) in COPY ? (locale as keyof typeof COPY) : 'uz'];
  const [status, setStatus] = useState<AmoStatus>(initial);
  const [subdomain, setSubdomain] = useState(initial.host ? initial.host.replace(/\.amocrm\.ru$/, '') : 'gulfflavouruz');
  const [token, setToken] = useState('');
  const [pipelineId, setPipelineId] = useState(initial.pipelineId ? String(initial.pipelineId) : '');
  const [statusId, setStatusId] = useState(initial.statusId ? String(initial.statusId) : '');
  const [userId, setUserId] = useState(initial.responsibleUserId ? String(initial.responsibleUserId) : '');
  const [state, setState] = useState<'idle' | 'working' | 'ok' | 'failed'>('idle');
  const [message, setMessage] = useState('');

  // Voronka/foydalanuvchilar ro'yxati server render'da yuklanmagan bo'lsa — bir marta olib kelamiz
  useEffect(() => {
    if (!initial.enabled) return;
    let alive = true;
    fetch('/api/admin/amocrm')
      .then((r) => r.json())
      .then((j: { ok: boolean; data?: AmoStatus }) => {
        if (alive && j.data) setStatus(j.data);
      })
      .catch(() => undefined);
    return () => {
      alive = false;
    };
  }, [initial.enabled]);

  function errText(code?: string, detail?: string): string {
    const known = code && code in c.errors ? c.errors[code as ErrCode] : undefined;
    const det = detail && detail in c.errors ? c.errors[detail as ErrCode] : detail;
    return [known ?? code ?? c.errors.failed, det].filter(Boolean).join(' — ');
  }

  async function send(payload: Record<string, unknown>, okText?: (d: AmoStatus & { sent?: number; failed?: number }) => string) {
    setState('working');
    setMessage('');
    try {
      const res = await fetch('/api/admin/amocrm', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const json = (await res.json()) as {
        ok: boolean;
        data?: AmoStatus & { sent?: number; failed?: number };
        error?: { code?: string; detail?: string };
      };
      if (json.data) {
        setStatus(json.data);
        setPipelineId(json.data.pipelineId ? String(json.data.pipelineId) : '');
        setStatusId(json.data.statusId ? String(json.data.statusId) : '');
        setUserId(json.data.responsibleUserId ? String(json.data.responsibleUserId) : '');
      }
      if (json.ok) {
        setState('ok');
        setMessage(okText && json.data ? okText(json.data) : c.okSave);
        setToken('');
      } else {
        setState('failed');
        setMessage(errText(json.error?.code, json.error?.detail));
      }
    } catch {
      setState('failed');
      setMessage(c.errors.failed);
    }
  }

  const input =
    'h-10 w-full rounded-[10px] border border-line bg-white px-3 font-mono text-[13px] text-ink outline-none focus:border-ink';
  const select = 'h-10 w-full rounded-[10px] border border-line bg-white px-3 text-[13px] text-ink outline-none focus:border-ink';
  const busy = state === 'working';
  const pipeline = status.pipelines.find((p) => String(p.id) === pipelineId);
  const tokenPlaceholder = status.token.source
    ? `${c.saved} · …${status.token.tail} · ${status.token.source === 'admin' ? c.fromAdmin : c.fromEnv}`
    : c.none;

  return (
    <section className="admin-card p-4 lg:col-span-2">
      <h2 className="mb-1 font-display text-[14px] font-semibold tracking-tight text-ink">{c.title}</h2>
      <p className={cn('mb-3 text-[12.5px]', status.enabled && !status.error ? 'text-ok' : 'text-muted')}>
        {status.enabled ? `${c.on}: ${status.account || status.host}` : c.off}
        {status.error ? <span className="text-error"> · {errText(status.error)}</span> : null}
      </p>

      <div className="grid gap-4 md:grid-cols-2">
        <label className="grid gap-1.5 text-[13px]">
          <span className="text-ink">{c.subdomain}</span>
          <input
            type="text"
            autoComplete="off"
            spellCheck={false}
            value={subdomain}
            onChange={(e) => setSubdomain(e.target.value)}
            className={input}
          />
          <span className="text-[12px] text-muted">{c.subdomainHint}</span>
        </label>
        <label className="grid gap-1.5 text-[13px]">
          <span className="text-ink">{c.token}</span>
          <input
            type="password"
            autoComplete="off"
            spellCheck={false}
            value={token}
            onChange={(e) => setToken(e.target.value)}
            placeholder={tokenPlaceholder}
            className={input}
          />
          <span className="text-[12px] text-muted">{c.tokenHint}</span>
        </label>
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => void send({ subdomain: subdomain.trim(), ...(token.trim() ? { token: token.trim() } : {}) })}
          disabled={busy || !subdomain.trim() || (!token.trim() && !status.token.source)}
          className="inline-flex h-10 items-center rounded-[10px] bg-navy px-4 text-[13.5px] font-medium text-white disabled:opacity-50"
        >
          {busy ? c.working : c.connect}
        </button>
        {status.token.source === 'admin' ? (
          <button
            type="button"
            onClick={() => void send({ disconnect: true })}
            disabled={busy}
            className="text-[12.5px] text-muted underline-offset-2 hover:underline disabled:opacity-50"
          >
            {c.disconnect}
          </button>
        ) : null}
      </div>

      {status.enabled && status.pipelines.length ? (
        <div className="mt-5 border-t border-line pt-4">
          <div className="grid gap-4 md:grid-cols-3">
            <label className="grid gap-1.5 text-[13px]">
              <span className="text-ink">{c.pipeline}</span>
              <select
                value={pipelineId}
                onChange={(e) => {
                  setPipelineId(e.target.value);
                  setStatusId('');
                }}
                className={select}
              >
                <option value="">{c.def}</option>
                {status.pipelines.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name}
                  </option>
                ))}
              </select>
            </label>
            <label className="grid gap-1.5 text-[13px]">
              <span className="text-ink">{c.status}</span>
              <select
                value={statusId}
                onChange={(e) => setStatusId(e.target.value)}
                disabled={!pipeline}
                className={cn(select, 'disabled:opacity-50')}
              >
                <option value="">{c.first}</option>
                {(pipeline?.statuses ?? []).map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name}
                  </option>
                ))}
              </select>
            </label>
            <label className="grid gap-1.5 text-[13px]">
              <span className="text-ink">{c.user}</span>
              <select value={userId} onChange={(e) => setUserId(e.target.value)} className={select}>
                <option value="">{c.def}</option>
                {status.users.map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.name}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => void send({ pipelineId, statusId, responsibleUserId: userId })}
              disabled={busy}
              className="inline-flex h-10 items-center rounded-[10px] bg-navy px-4 text-[13.5px] font-medium text-white disabled:opacity-50"
            >
              {busy ? c.working : c.saveRouting}
            </button>
          </div>
        </div>
      ) : null}

      {status.enabled ? (
        <div className="mt-4 flex flex-wrap items-center gap-3 text-[12.5px] text-slate">
          <span>{c.pending(status.pending)}</span>
          {status.pending ? (
            <button
              type="button"
              onClick={() => void send({ action: 'resend' }, (d) => c.resent(d.sent ?? 0, d.failed ?? 0))}
              disabled={busy}
              className="inline-flex h-9 items-center rounded-[10px] border border-line px-3 text-[13px] font-medium text-ink disabled:opacity-50"
            >
              {c.resend}
            </button>
          ) : null}
        </div>
      ) : null}

      <p className={cn('mt-3 text-[12.5px]', state === 'failed' ? 'text-error' : 'text-ok')}>{message}</p>
    </section>
  );
}
