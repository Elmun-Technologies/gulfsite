/**
 * /api/admin/amocrm — amoCRM ulanishini admin'dan sozlash
 *   GET  — holat (token QAYTARILMAYDI, faqat oxirgi 4 belgi) + ulangan bo'lsa voronkalar va foydalanuvchilar
 *   POST — { subdomain?, token? }                       → avval /api/v4/account bilan tekshiriladi, keyin saqlanadi
 *          { pipelineId?, statusId?, responsibleUserId? } → sdelka qaysi voronka/bosqichga, kimga tushadi ('' — standart)
 *          { action: 'resend' }                         → oxirgi 14 kunda CRM'ga tushmagan arizalarni qayta yuborish
 *          { disconnect: true }                          → token va sozlamalarni o'chirish
 */

import { NextResponse } from 'next/server';
import { adminGuard } from '@/lib/admin-api';
import { readRuntimeSecrets, saveRuntimeSecrets, secretSource, type RuntimeSecretKey } from '@/lib/runtime-secrets';
import { AMO_MAX_SPAM, amoConfig, amoPipelines, amoUsers, normalizeAmoHost, syncLeadToAmo, verifyAmo } from '@/lib/leads/amocrm';
import { readAllLeads } from '@/lib/leads/store';
import { sanitizeLog } from '@/lib/utils';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export const maxDuration = 300;

const TOKEN_RE = /^[A-Za-z0-9._-]{40,4000}$/;
const ID_RE = /^\d{1,12}$/;

async function status() {
  const cfg = amoConfig();
  const base = {
    host: cfg.host,
    token: secretSource('amocrmToken', 'AMOCRM_TOKEN'),
    pipelineId: cfg.pipelineId ?? null,
    statusId: cfg.statusId ?? null,
    responsibleUserId: cfg.responsibleUserId ?? null,
    enabled: cfg.enabled,
    pending: pendingLeads().length,
  };
  if (!cfg.enabled) return { ...base, account: '', pipelines: [], users: [], error: '' };
  const check = await verifyAmo(cfg.host, cfg.token);
  if (!check.ok) return { ...base, account: '', pipelines: [], users: [], error: check.detail ?? 'failed' };
  const [pipelines, users] = await Promise.all([amoPipelines(cfg).catch(() => []), amoUsers(cfg).catch(() => [])]);
  return { ...base, account: check.account ?? '', pipelines, users, error: '' };
}

/** Oxirgi 14 kunda CRM'ga tushmagan (spam emas) arizalar */
function pendingLeads() {
  const since = Date.now() - 14 * 86400_000;
  return readAllLeads().filter(
    (l) =>
      l.notifications?.amocrm !== true &&
      (l.spamScore ?? 0) < AMO_MAX_SPAM &&
      l.status !== 'spam' &&
      new Date(l.createdAt).getTime() >= since,
  );
}

export async function GET(req: Request) {
  const denied = await adminGuard(req);
  if (denied) return denied;
  return NextResponse.json({ ok: true, data: await status() });
}

export async function POST(req: Request) {
  const denied = await adminGuard(req, { mutating: true });
  if (denied) return denied;

  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false, error: { code: 'bad_json' } }, { status: 400 });
  }

  if (body.action === 'resend') {
    if (!amoConfig().enabled) return NextResponse.json({ ok: false, error: { code: 'not_configured' } }, { status: 400 });
    const leads = pendingLeads()
      .sort((a, b) => a.createdAt.localeCompare(b.createdAt))
      .slice(0, 50);
    let sent = 0;
    let failed = 0;
    for (const lead of leads) {
      const r = await syncLeadToAmo(lead);
      if (r.ok) sent++;
      else if (!r.skipped) failed++;
    }
    return NextResponse.json({ ok: true, data: { ...(await status()), sent, failed } });
  }

  const patch: Partial<Record<RuntimeSecretKey, string>> = {};

  if (body.disconnect === true) {
    Object.assign(patch, {
      amocrmToken: '',
      amocrmSubdomain: '',
      amocrmPipelineId: '',
      amocrmStatusId: '',
      amocrmResponsibleUserId: '',
    });
  } else {
    // Ulanish: subdomen va/yoki token
    if (typeof body.subdomain === 'string' || typeof body.token === 'string') {
      const host = normalizeAmoHost(
        typeof body.subdomain === 'string' && body.subdomain.trim() ? body.subdomain : amoConfig().host,
      );
      if (!host) return NextResponse.json({ ok: false, error: { code: 'bad_subdomain' } }, { status: 400 });
      const token =
        typeof body.token === 'string' && body.token.trim()
          ? body.token.trim()
          : readRuntimeSecrets().amocrmToken || (process.env.AMOCRM_TOKEN ?? '').trim();
      if (!token) return NextResponse.json({ ok: false, error: { code: 'no_token' } }, { status: 400 });
      if (!TOKEN_RE.test(token)) return NextResponse.json({ ok: false, error: { code: 'bad_token' } }, { status: 400 });
      const check = await verifyAmo(host, token);
      if (!check.ok) {
        return NextResponse.json(
          { ok: false, error: { code: 'token_rejected', detail: check.detail } },
          { status: 400 },
        );
      }
      patch.amocrmSubdomain = host;
      if (typeof body.token === 'string' && body.token.trim()) patch.amocrmToken = token;
    }
    // Voronka / bosqich / mas'ul
    for (const [field, key] of [
      ['pipelineId', 'amocrmPipelineId'],
      ['statusId', 'amocrmStatusId'],
      ['responsibleUserId', 'amocrmResponsibleUserId'],
    ] as const) {
      const v = body[field];
      if (v === undefined || v === null) continue;
      const s = String(v).trim();
      if (s && !ID_RE.test(s)) return NextResponse.json({ ok: false, error: { code: 'bad_id' } }, { status: 400 });
      patch[key] = s;
    }
    // Voronka almashsa, eski bosqich unga tegishli emas — tozalaymiz
    if (patch.amocrmPipelineId !== undefined && body.statusId === undefined) patch.amocrmStatusId = '';
  }

  if (Object.keys(patch).length) {
    try {
      saveRuntimeSecrets(patch);
    } catch (err) {
      console.error('[admin:amocrm]', sanitizeLog(String(err)));
      return NextResponse.json({ ok: false, error: { code: 'not_writable' } }, { status: 500 });
    }
  }

  return NextResponse.json({ ok: true, data: await status() });
}
