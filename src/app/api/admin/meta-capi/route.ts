/**
 * /api/admin/meta-capi — Meta Conversions API tokenini admin'dan berish
 *   GET  — holat: pixel ID, token manbasi (admin/env) va oxirgi 4 belgi; token QAYTARILMAYDI
 *   POST — { token?, testCode? }:
 *          token    → avval pixel'ning `/events` manzilida tekshiriladi (`verifyCapiToken`), keyin saqlanadi ('' — o'chirish)
 *          testCode → Events Manager → Test events kodi (TEST…); '' — o'chirish (jonli rejim)
 */

import { NextResponse } from 'next/server';
import { adminGuard } from '@/lib/admin-api';
import { saveRuntimeSecrets, secretSource } from '@/lib/runtime-secrets';
import { capiConfig, verifyCapiToken } from '@/lib/leads/meta-capi';
import { sanitizeLog } from '@/lib/utils';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const TOKEN_RE = /^[A-Za-z0-9]{40,600}$/;
const TEST_RE = /^TEST\d{3,10}$/;

function status() {
  const cfg = capiConfig();
  return {
    pixelId: cfg.pixelId,
    token: secretSource('metaCapiToken', 'META_CAPI_TOKEN'),
    testCode: secretSource('metaCapiTestCode', 'META_CAPI_TEST_CODE'),
    enabled: cfg.enabled,
  };
}

export async function GET(req: Request) {
  const denied = await adminGuard(req);
  if (denied) return denied;
  return NextResponse.json({ ok: true, data: status() });
}

export async function POST(req: Request) {
  const denied = await adminGuard(req, { mutating: true });
  if (denied) return denied;

  let body: { token?: unknown; testCode?: unknown };
  try {
    body = (await req.json()) as typeof body;
  } catch {
    return NextResponse.json({ ok: false, error: { code: 'bad_json' } }, { status: 400 });
  }

  const patch: { metaCapiToken?: string; metaCapiTestCode?: string } = {};

  if (typeof body.token === 'string') {
    const token = body.token.trim();
    if (token) {
      if (!TOKEN_RE.test(token)) return NextResponse.json({ ok: false, error: { code: 'bad_token' } }, { status: 400 });
      const { pixelId } = capiConfig();
      if (!pixelId) return NextResponse.json({ ok: false, error: { code: 'no_pixel' } }, { status: 400 });
      const check = await verifyCapiToken(pixelId, token);
      if (!check.ok) {
        return NextResponse.json(
          { ok: false, error: { code: 'token_rejected', detail: check.detail } },
          { status: 400 },
        );
      }
    }
    patch.metaCapiToken = token;
  }

  if (typeof body.testCode === 'string') {
    const code = body.testCode.trim().toUpperCase();
    if (code && !TEST_RE.test(code)) return NextResponse.json({ ok: false, error: { code: 'bad_test_code' } }, { status: 400 });
    patch.metaCapiTestCode = code;
  }

  if (Object.keys(patch).length) {
    try {
      saveRuntimeSecrets(patch);
    } catch (err) {
      console.error('[admin:meta-capi]', sanitizeLog(String(err)));
      return NextResponse.json({ ok: false, error: { code: 'not_writable' } }, { status: 500 });
    }
  }

  return NextResponse.json({ ok: true, data: status() });
}
