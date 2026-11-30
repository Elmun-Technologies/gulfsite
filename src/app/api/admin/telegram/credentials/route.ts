/**
 * /api/admin/telegram/credentials — bot tokeni va chat ID'ni admin'dan berish
 *   GET  — holat: manba (admin/env) va oxirgi 4 belgi; qiymatning o'zi QAYTARILMAYDI
 *   POST — { token?, chatId?, test? }:
 *          token  → avval getMe bilan tekshiriladi, keyin saqlanadi ('' — o'chirish)
 *          chatId → `-100…` yoki vergul bilan bir nechta ('' — o'chirish)
 *          test   → har bir chatga sinov xabari yuboriladi
 */

import { NextResponse } from 'next/server';
import { adminGuard } from '@/lib/admin-api';
import { saveRuntimeSecrets, secretSource } from '@/lib/runtime-secrets';
import { serverConfig } from '@/lib/config';
import { sanitizeLog } from '@/lib/utils';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const TOKEN_RE = /^\d{5,16}:[A-Za-z0-9_-]{30,64}$/;
const CHAT_RE = /^-?\d{5,20}(\s*,\s*-?\d{5,20})*$/;

function status() {
  return {
    token: secretSource('telegramBotToken', 'TELEGRAM_BOT_TOKEN'),
    chatId: secretSource('telegramChatId', 'TELEGRAM_CHAT_ID'),
    enabled: serverConfig.telegram.isEnabled,
  };
}

async function call(token: string, method: string, body: Record<string, unknown>) {
  try {
    const res = await fetch(`https://api.telegram.org/bot${token}/${method}`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(8000),
    });
    return (await res.json()) as { ok: boolean; result?: { username?: string }; description?: string };
  } catch (err) {
    // xato matnida URL (va token) bo'lishi mumkin — tokenni yashiramiz
    return { ok: false, description: sanitizeLog(String(err).replace(/bot\d+:[A-Za-z0-9_-]+/g, 'bot***')).slice(0, 200) };
  }
}

export async function GET(req: Request) {
  const denied = await adminGuard(req);
  if (denied) return denied;
  return NextResponse.json({ ok: true, data: status() });
}

export async function POST(req: Request) {
  const denied = await adminGuard(req, { mutating: true });
  if (denied) return denied;

  let body: { token?: unknown; chatId?: unknown; test?: unknown };
  try {
    body = (await req.json()) as typeof body;
  } catch {
    return NextResponse.json({ ok: false, error: { code: 'bad_json' } }, { status: 400 });
  }

  const patch: { telegramBotToken?: string; telegramChatId?: string } = {};
  let username: string | undefined;

  if (typeof body.token === 'string') {
    const token = body.token.trim();
    if (token) {
      if (!TOKEN_RE.test(token)) return NextResponse.json({ ok: false, error: { code: 'bad_token' } }, { status: 400 });
      const me = await call(token, 'getMe', {});
      if (!me.ok) {
        return NextResponse.json({ ok: false, error: { code: 'token_rejected', detail: me.description } }, { status: 400 });
      }
      username = me.result?.username;
    }
    patch.telegramBotToken = token;
  }

  if (typeof body.chatId === 'string') {
    const chatId = body.chatId.replace(/\s+/g, '');
    if (chatId && !CHAT_RE.test(chatId)) {
      return NextResponse.json({ ok: false, error: { code: 'bad_chat' } }, { status: 400 });
    }
    patch.telegramChatId = chatId;
  }

  if (Object.keys(patch).length) {
    try {
      saveRuntimeSecrets(patch);
    } catch (err) {
      console.error('[admin:telegram-credentials]', sanitizeLog(String(err)));
      return NextResponse.json({ ok: false, error: { code: 'not_writable' } }, { status: 500 });
    }
  }

  const sent: { chatId: string; ok: boolean; detail?: string }[] = [];
  if (body.test === true) {
    const cfg = serverConfig.telegram;
    if (!cfg.isEnabled) return NextResponse.json({ ok: false, error: { code: 'not_configured' }, data: status() }, { status: 400 });
    for (const chatId of cfg.chatIds) {
      const r = await call(cfg.botToken, 'sendMessage', {
        chat_id: chatId,
        text: 'GFF sayti: sinov xabari. Yangi arizalar shu chatga keladi.',
        ...(cfg.topicId ? { message_thread_id: Number(cfg.topicId) } : {}),
      });
      sent.push({ chatId, ok: r.ok, detail: r.ok ? undefined : r.description });
    }
  }

  const ok = sent.every((s) => s.ok);
  return NextResponse.json({ ok, data: { ...status(), username, sent } }, { status: ok ? 200 : 502 });
}
