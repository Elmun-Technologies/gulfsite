'use client';

/**
 * Sozlamalar → Telegram arizalari: bot tokeni va chat ID'ni admin'dan kiritish.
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

export interface CredentialsStatus {
  token: Source;
  chatId: Source;
  enabled: boolean;
}

const COPY = {
  uz: {
    title: 'Telegram arizalari (bot va guruh)',
    token: 'Bot tokeni',
    tokenHint: '@BotFather → /mybots → bot → API Token',
    chat: 'Guruh / chat ID',
    chatHint: 'Masalan -1001234567890; bir nechta bo‘lsa vergul bilan',
    saved: 'saqlangan',
    fromEnv: 'Coolify env',
    fromAdmin: 'admin panel',
    none: 'kiritilmagan',
    save: 'Saqlash',
    test: 'Sinov xabari',
    working: 'Bajarilmoqda…',
    okSave: 'Saqlandi',
    okTest: 'Sinov xabari yuborildi — guruhni tekshiring',
    clear: 'O‘chirish',
    errors: {
      bad_token: 'Token formati noto‘g‘ri',
      token_rejected: 'Telegram tokenni qabul qilmadi',
      bad_chat: 'Chat ID formati noto‘g‘ri (raqam, odatda -100…)',
      not_configured: 'Avval token va chat ID kiriting',
      not_writable: 'Serverga yozib bo‘lmadi (Persistent Storage)',
      failed: 'Xato',
    },
    note: 'Kiritilgan qiymat Coolify env’dan ustun turadi va darhol kuchga kiradi. Token boshqa joyda ko‘rsatilmaydi.',
  },
  ru: {
    title: 'Заявки в Telegram (бот и группа)',
    token: 'Токен бота',
    tokenHint: '@BotFather → /mybots → бот → API Token',
    chat: 'ID группы / чата',
    chatHint: 'Например -1001234567890; несколько — через запятую',
    saved: 'сохранён',
    fromEnv: 'Coolify env',
    fromAdmin: 'админ-панель',
    none: 'не задан',
    save: 'Сохранить',
    test: 'Тестовое сообщение',
    working: 'Выполняется…',
    okSave: 'Сохранено',
    okTest: 'Тестовое сообщение отправлено — проверьте группу',
    clear: 'Удалить',
    errors: {
      bad_token: 'Неверный формат токена',
      token_rejected: 'Telegram не принял токен',
      bad_chat: 'Неверный формат ID чата (число, обычно -100…)',
      not_configured: 'Сначала укажите токен и ID чата',
      not_writable: 'Не удалось записать на сервер (Persistent Storage)',
      failed: 'Ошибка',
    },
    note: 'Значение из панели важнее Coolify env и действует сразу. Токен нигде не показывается.',
  },
  en: {
    title: 'Telegram lead alerts (bot and group)',
    token: 'Bot token',
    tokenHint: '@BotFather → /mybots → bot → API Token',
    chat: 'Group / chat ID',
    chatHint: 'E.g. -1001234567890; several separated by commas',
    saved: 'saved',
    fromEnv: 'Coolify env',
    fromAdmin: 'admin panel',
    none: 'not set',
    save: 'Save',
    test: 'Send test message',
    working: 'Working…',
    okSave: 'Saved',
    okTest: 'Test message sent — check the group',
    clear: 'Remove',
    errors: {
      bad_token: 'Invalid token format',
      token_rejected: 'Telegram rejected the token',
      bad_chat: 'Invalid chat ID (a number, usually -100…)',
      not_configured: 'Enter the token and chat ID first',
      not_writable: 'Could not write to the server (Persistent Storage)',
      failed: 'Error',
    },
    note: 'A value set here overrides Coolify env and applies immediately. The token is never shown.',
  },
};

type Copy = (typeof COPY)['uz'];

function describe(c: Copy, s: Source): string {
  if (!s.source) return c.none;
  return `${c.saved} · …${s.tail} · ${s.source === 'admin' ? c.fromAdmin : c.fromEnv}`;
}

export function TelegramCredentialsCard({ initial, locale }: { initial: CredentialsStatus; locale: string }) {
  const c = COPY[(locale as keyof typeof COPY) in COPY ? (locale as keyof typeof COPY) : 'uz'];
  const router = useRouter();
  const [status, setStatus] = useState<CredentialsStatus>(initial);
  const [token, setToken] = useState('');
  const [chatId, setChatId] = useState('');
  const [state, setState] = useState<'idle' | 'working' | 'ok' | 'failed'>('idle');
  const [message, setMessage] = useState('');

  async function send(payload: Record<string, unknown>, okText: string) {
    setState('working');
    setMessage('');
    try {
      const res = await fetch('/api/admin/telegram/credentials', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const json = (await res.json()) as {
        ok: boolean;
        data?: CredentialsStatus & { username?: string; sent?: { ok: boolean; detail?: string }[] };
        error?: { code?: keyof Copy['errors']; detail?: string };
      };
      if (json.data) setStatus({ token: json.data.token, chatId: json.data.chatId, enabled: json.data.enabled });
      if (json.ok) {
        setState('ok');
        setMessage(json.data?.username ? `${okText} · @${json.data.username}` : okText);
        setToken('');
        setChatId('');
        router.refresh();
      } else {
        const code = json.error?.code;
        const sentErr = json.data?.sent?.find((s) => !s.ok)?.detail;
        setState('failed');
        setMessage(
          [code ? (c.errors[code] ?? code) : c.errors.failed, json.error?.detail ?? sentErr].filter(Boolean).join(' — '),
        );
      }
    } catch {
      setState('failed');
      setMessage(c.errors.failed);
    }
  }

  function save() {
    const payload: Record<string, unknown> = {};
    if (token.trim()) payload.token = token.trim();
    if (chatId.trim()) payload.chatId = chatId.trim();
    if (!Object.keys(payload).length) return;
    void send(payload, c.okSave);
  }

  const input =
    'h-10 w-full rounded-[10px] border border-line bg-white px-3 font-mono text-[13px] text-ink outline-none focus:border-ink';
  const busy = state === 'working';

  return (
    <section className="admin-card p-4 lg:col-span-2">
      <h2 className="mb-3 font-display text-[14px] font-semibold tracking-tight text-ink">{c.title}</h2>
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
          <span className="text-ink">{c.chat}</span>
          <input
            type="text"
            inputMode="numeric"
            autoComplete="off"
            value={chatId}
            onChange={(e) => setChatId(e.target.value)}
            placeholder={describe(c, status.chatId)}
            className={input}
          />
          <span className="text-[12px] text-muted">{c.chatHint}</span>
        </label>
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={save}
          disabled={busy || (!token.trim() && !chatId.trim())}
          className="inline-flex h-10 items-center rounded-[10px] bg-navy px-4 text-[13.5px] font-medium text-white disabled:opacity-50"
        >
          {busy ? c.working : c.save}
        </button>
        <button
          type="button"
          onClick={() => void send({ test: true }, c.okTest)}
          disabled={busy || !status.enabled}
          className="inline-flex h-10 items-center rounded-[10px] border border-line px-4 text-[13.5px] font-medium text-ink disabled:opacity-50"
        >
          {c.test}
        </button>
        {status.token.source === 'admin' || status.chatId.source === 'admin' ? (
          <button
            type="button"
            onClick={() => void send({ token: '', chatId: '' }, c.okSave)}
            disabled={busy}
            className="text-[12.5px] text-muted underline-offset-2 hover:underline disabled:opacity-50"
          >
            {c.clear}
          </button>
        ) : null}
        <span className={cn('text-[12.5px]', state === 'failed' ? 'text-error' : 'text-ok')}>{message}</span>
      </div>
      <p className="mt-2 text-[12px] text-muted">{c.note}</p>
    </section>
  );
}
