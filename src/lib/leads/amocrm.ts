/**
 * amoCRM — saytdagi har bir arizani CRM'da yangi SDELKA qilib ochish
 * ----------------------------------------------------------------
 * Oqim (`/api/leads` arizani saqlab, Telegram'ga yuborgandan KEYIN, fon rejimida):
 *   1. Telefon bo'yicha mavjud kontakt qidiriladi (dubl kontakt ochilmasin).
 *   2. Sdelka yaratiladi: nom, voronka/bosqich, mas'ul, teglar, UTM maydonlari,
 *      kontakt (ism, telefon, e-mail, lavozim) va kompaniya bilan birga.
 *   3. Sdelkaga to'liq tafsilotli eslatma (примечание) qo'shiladi: ariza raqami,
 *      mahsulotlar, xabar, sahifa, UTM, admin havolasi.
 *
 * Ishonchlilik:
 *   · Telegram'ni HECH QACHON kutdirmaydi va to'smaydi — alohida, fon rejimida ishlaydi;
 *   · 429 / 5xx / tarmoq xatosida 3 martagacha qayta urinadi (1 s, 3 s);
 *   · natija arizaning `notifications.amocrm` maydoniga yoziladi (admin panelda ko'rinadi),
 *     yiqilganlarini admin → Sozlamalar → amoCRM → "Qayta yuborish" bilan yuborish mumkin;
 *   · spam bahosi yuqori (≥ 50) arizalar CRM'ga tushmaydi (Telegram'da baribir ko'rinadi).
 *
 * Sozlash: admin → Sozlamalar → amoCRM (yoki env AMOCRM_SUBDOMAIN + AMOCRM_TOKEN).
 * Token: amoCRM → amoМаркет → ⋯ → Создать интеграцию (внешняя) → saqlash →
 *        "Ключи и доступы" → "Сгенерировать долгосрочный токен".
 */

import '../runtime-secrets';
import { LEAD_TYPES, UZ_REGIONS, tr } from '../taxonomy';
import { SITE_URL } from '../config';
import { sanitizeLog } from '../utils';
import type { LeadRecord } from '../types';

/** Shu va undan yuqori spam bahosi — CRM'ga yuborilmaydi */
export const AMO_MAX_SPAM = 50;

export interface AmoConfig {
  host: string;
  token: string;
  pipelineId?: number;
  statusId?: number;
  responsibleUserId?: number;
  enabled: boolean;
}

export interface AmoResult {
  ok: boolean;
  skipped?: string;
  detail?: string;
  amoLeadId?: number;
}

function runtimeSecret(key: string): string {
  const read = (globalThis as { __gffRuntimeSecrets?: () => Record<string, string> }).__gffRuntimeSecrets;
  return (read?.()[key] ?? '').trim();
}

const HOST_RE = /^[a-z0-9][a-z0-9-]{0,62}\.(amocrm\.ru|amocrm\.com|kommo\.com)$/;

/** "gulfflavouruz", "gulfflavouruz.amocrm.ru" yoki to'liq URL → xavfsiz host (yoki '') */
export function normalizeAmoHost(input: string): string {
  let v = (input ?? '').trim().toLowerCase();
  if (!v) return '';
  v = v.replace(/^https?:\/\//, '').replace(/\/.*$/, '');
  if (!v.includes('.')) v = `${v}.amocrm.ru`;
  return HOST_RE.test(v) ? v : '';
}

const num = (v: string): number | undefined => {
  const n = Number(v);
  return Number.isInteger(n) && n > 0 ? n : undefined;
};

export function amoConfig(): AmoConfig {
  const host = normalizeAmoHost(runtimeSecret('amocrmSubdomain') || process.env.AMOCRM_SUBDOMAIN || '');
  const token = runtimeSecret('amocrmToken') || (process.env.AMOCRM_TOKEN ?? '').trim();
  return {
    host,
    token,
    pipelineId: num(runtimeSecret('amocrmPipelineId') || process.env.AMOCRM_PIPELINE_ID || ''),
    statusId: num(runtimeSecret('amocrmStatusId') || process.env.AMOCRM_STATUS_ID || ''),
    responsibleUserId: num(runtimeSecret('amocrmResponsibleUserId') || process.env.AMOCRM_RESPONSIBLE_USER_ID || ''),
    enabled: Boolean(host && token),
  };
}

/* ------------------------------------------------------------
   HTTP
   ------------------------------------------------------------ */

class AmoHttpError extends Error {
  constructor(
    public status: number,
    message: string,
  ) {
    super(message);
  }
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

async function amoFetch<T>(
  cfg: Pick<AmoConfig, 'host' | 'token'>,
  path: string,
  init: { method?: string; body?: unknown; retries?: number } = {},
): Promise<T | null> {
  const retries = init.retries ?? 2;
  let lastErr: unknown;
  for (let attempt = 0; attempt <= retries; attempt++) {
    if (attempt) await sleep(attempt === 1 ? 1000 : 3000);
    try {
      const res = await fetch(`https://${cfg.host}/api/v4${path}`, {
        method: init.method ?? 'GET',
        headers: {
          authorization: `Bearer ${cfg.token}`,
          'content-type': 'application/json',
          'user-agent': 'GFF-Uzbekistan-amoCRM/1.0',
        },
        body: init.body === undefined ? undefined : JSON.stringify(init.body),
        signal: AbortSignal.timeout(10000),
      });
      if (res.status === 204) return null;
      const text = await res.text();
      if (res.ok) return (text ? JSON.parse(text) : null) as T;
      const err = new AmoHttpError(res.status, `amoCRM ${res.status}: ${describeError(text)}`);
      // 429 va 5xx — vaqtinchalik; 4xx (401 token, 400 validatsiya) — qayta urinish befoyda
      if (res.status !== 429 && res.status < 500) throw err;
      lastErr = err;
    } catch (err) {
      if (err instanceof AmoHttpError && err.status !== 429 && err.status < 500) throw err;
      lastErr = err;
    }
  }
  throw lastErr instanceof Error ? lastErr : new Error(String(lastErr));
}

function describeError(text: string): string {
  try {
    const j = JSON.parse(text) as {
      title?: string;
      detail?: string;
      'validation-errors'?: { errors?: { path?: string; detail?: string }[] }[];
    };
    const v = j['validation-errors']?.[0]?.errors?.[0];
    return sanitizeLog([j.title, j.detail, v ? `${v.path}: ${v.detail}` : ''].filter(Boolean).join(' — ')).slice(0, 200);
  } catch {
    return sanitizeLog(text).slice(0, 200);
  }
}

/* ------------------------------------------------------------
   Admin uchun: ulanishni tekshirish, voronkalar, foydalanuvchilar
   ------------------------------------------------------------ */

export interface AmoPipeline {
  id: number;
  name: string;
  isMain: boolean;
  statuses: { id: number; name: string }[];
}

export async function verifyAmo(host: string, token: string): Promise<{ ok: boolean; account?: string; detail?: string }> {
  try {
    const acc = await amoFetch<{ name?: string; subdomain?: string }>({ host, token }, '/account', { retries: 0 });
    return { ok: true, account: acc?.name || acc?.subdomain || host };
  } catch (err) {
    const status = err instanceof AmoHttpError ? err.status : 0;
    return { ok: false, detail: status === 401 ? 'unauthorized' : String((err as Error).message ?? err).slice(0, 200) };
  }
}

export async function amoPipelines(cfg = amoConfig()): Promise<AmoPipeline[]> {
  const json = await amoFetch<{
    _embedded?: {
      pipelines?: {
        id: number;
        name: string;
        is_main?: boolean;
        _embedded?: { statuses?: { id: number; name: string; type?: number }[] };
      }[];
    };
  }>(cfg, '/leads/pipelines', { retries: 0 });
  return (json?._embedded?.pipelines ?? []).map((p) => ({
    id: p.id,
    name: p.name,
    isMain: Boolean(p.is_main),
    // 142/143 — "Успешно"/"Закрыто"; type 1 — "Неразобранное" (API orqali qo'yib bo'lmaydi)
    statuses: (p._embedded?.statuses ?? [])
      .filter((s) => s.id !== 142 && s.id !== 143 && s.type !== 1)
      .map((s) => ({ id: s.id, name: s.name })),
  }));
}

export async function amoUsers(cfg = amoConfig()): Promise<{ id: number; name: string }[]> {
  const json = await amoFetch<{ _embedded?: { users?: { id: number; name: string }[] } }>(cfg, '/users?limit=250', {
    retries: 0,
  });
  return (json?._embedded?.users ?? []).map((u) => ({ id: u.id, name: u.name }));
}

/* ------------------------------------------------------------
   Ariza → sdelka
   ------------------------------------------------------------ */

function phoneDigits(lead: LeadRecord): string {
  return (lead.contact.phoneRaw || lead.contact.phone || '').replace(/\D/g, '');
}

function phoneE164(lead: LeadRecord): string {
  const d = phoneDigits(lead);
  if (d.length === 9) return `+998${d}`;
  return d ? `+${d}` : lead.contact.phone;
}

function leadTitle(lead: LeadRecord): string {
  const type = LEAD_TYPES[lead.type as keyof typeof LEAD_TYPES];
  const who = lead.company.name || lead.contact.fullName;
  return `Sayt · ${tr(type?.name, 'uz', lead.type)} · ${who}`.slice(0, 250);
}

const UTM_CODES: Record<string, string> = {
  utm_source: 'UTM_SOURCE',
  utm_medium: 'UTM_MEDIUM',
  utm_campaign: 'UTM_CAMPAIGN',
  utm_content: 'UTM_CONTENT',
  utm_term: 'UTM_TERM',
};

/** amoCRM'ning standart "UTM" (статистика) maydonlari — field_code bo'yicha */
function trackingFields(lead: LeadRecord) {
  const out: { field_code: string; values: { value: string }[] }[] = [];
  for (const [k, v] of Object.entries(lead.source.utm ?? {})) {
    const code = UTM_CODES[k.toLowerCase()];
    if (code && v) out.push({ field_code: code, values: [{ value: String(v).slice(0, 250) }] });
  }
  if (lead.source.referrer) out.push({ field_code: 'REFERRER', values: [{ value: lead.source.referrer.slice(0, 250) }] });
  return out;
}

function noteText(lead: LeadRecord): string {
  const type = LEAD_TYPES[lead.type as keyof typeof LEAD_TYPES];
  const L: string[] = [];
  L.push(`Saytdan ariza ${lead.ref} — ${tr(type?.name, 'uz', lead.type)}`);
  L.push(`Vaqt: ${new Date(lead.createdAt).toLocaleString('ru-RU', { timeZone: 'Asia/Tashkent' })} (Toshkent)`);
  L.push('');
  L.push(`Ism: ${lead.contact.fullName}${lead.contact.position ? ` (${lead.contact.position})` : ''}`);
  L.push(`Telefon: ${lead.contact.phone}`);
  if (lead.contact.email) L.push(`E-mail: ${lead.contact.email}`);
  if (lead.contact.telegram) L.push(`Telegram: ${lead.contact.telegram}`);
  if (lead.company.name) L.push(`Kompaniya: ${lead.company.name}`);
  if (lead.company.inn) L.push(`STIR: ${lead.company.inn}`);
  if (lead.company.website) L.push(`Sayt: ${lead.company.website}`);
  if (lead.location.region || lead.location.city) {
    const region = UZ_REGIONS.find((r) => r.id === lead.location.region);
    const parts = [region ? tr(region.name, 'uz', '') : lead.location.region, lead.location.city, lead.location.address];
    L.push(`Manzil: ${parts.filter(Boolean).join(', ')}`);
  }

  const products = lead.request.products ?? [];
  if (products.length) {
    L.push('');
    L.push(`Mahsulotlar (${products.length}):`);
    for (const p of products.slice(0, 40)) {
      L.push(`• ${p.name.uz || p.name.ru || p.name.en || p.sku} [${p.sku}] — ${p.qty} ${p.unit}${p.note ? ` (${p.note.slice(0, 80)})` : ''}`);
    }
  }
  const r = lead.request;
  const details = [
    r.volume && `Hajm: ${r.volume}`,
    r.frequency && `Chastota: ${r.frequency}`,
    r.budget && `Byudjet: ${r.budget}`,
    r.deadline && `Muddat: ${r.deadline}`,
    r.preferredContact && `Aloqa usuli: ${r.preferredContact}`,
    r.interest?.length && `Qiziqish: ${r.interest.join(', ')}`,
  ].filter(Boolean) as string[];
  if (details.length) {
    L.push('');
    L.push(...details);
  }
  if (r.message) {
    L.push('');
    L.push(`Xabar: ${r.message.slice(0, 3000)}`);
  }
  L.push('');
  L.push(`Manba: ${lead.source.channel === 'telegram' ? 'Telegram Mini App' : 'sayt'} · ${lead.source.locale} · ${lead.source.page}`);
  if (lead.source.utm && Object.keys(lead.source.utm).length) {
    L.push(`UTM: ${Object.entries(lead.source.utm).map(([k, v]) => `${k}=${v}`).join(' ')}`);
  }
  if (lead.source.referrer) L.push(`Referrer: ${lead.source.referrer.slice(0, 300)}`);
  L.push(`Admin: ${SITE_URL}/uz/admin/leads/${lead.id}`);
  return L.join('\n').slice(0, 15000);
}

function contactPayload(lead: LeadRecord) {
  const fields: { field_code: string; values: Record<string, string>[] }[] = [
    { field_code: 'PHONE', values: [{ value: phoneE164(lead), enum_code: 'WORK' }] },
  ];
  if (lead.contact.email) fields.push({ field_code: 'EMAIL', values: [{ value: lead.contact.email, enum_code: 'WORK' }] });
  if (lead.contact.position) fields.push({ field_code: 'POSITION', values: [{ value: lead.contact.position.slice(0, 250) }] });
  return { name: lead.contact.fullName.slice(0, 250) || phoneE164(lead), custom_fields_values: fields };
}

async function findContactId(cfg: AmoConfig, lead: LeadRecord): Promise<number | undefined> {
  const digits = phoneDigits(lead);
  if (digits.length < 9) return undefined;
  const last9 = digits.slice(-9);
  try {
    const json = await amoFetch<{
      _embedded?: { contacts?: { id: number; custom_fields_values?: { field_code?: string; values?: { value?: string }[] }[] | null }[] };
    }>(cfg, `/contacts?query=${encodeURIComponent(last9)}&limit=10`);
    for (const c of json?._embedded?.contacts ?? []) {
      const phones = (c.custom_fields_values ?? [])
        .filter((f) => f.field_code === 'PHONE')
        .flatMap((f) => f.values ?? [])
        .map((v) => String(v.value ?? '').replace(/\D/g, ''));
      if (phones.some((p) => p.endsWith(last9))) return c.id;
    }
  } catch (err) {
    // qidiruv ishlamasa — yangi kontakt ochamiz, sdelka baribir tushadi
    console.warn('[amocrm] kontakt qidiruvi:', sanitizeLog(String(err)));
  }
  return undefined;
}

function baseLead(cfg: AmoConfig, lead: LeadRecord, withTracking: boolean) {
  const tags = [{ name: 'sayt' }, { name: lead.type }];
  if (lead.source.channel === 'telegram') tags.push({ name: 'telegram-mini-app' });
  if (lead.source.utm?.utm_source) tags.push({ name: String(lead.source.utm.utm_source).slice(0, 50) });
  const tracking = withTracking ? trackingFields(lead) : [];
  return {
    name: leadTitle(lead),
    ...(cfg.pipelineId ? { pipeline_id: cfg.pipelineId } : {}),
    ...(cfg.pipelineId && cfg.statusId ? { status_id: cfg.statusId } : {}),
    ...(cfg.responsibleUserId ? { responsible_user_id: cfg.responsibleUserId } : {}),
    ...(tracking.length ? { custom_fields_values: tracking } : {}),
    _embedded: { tags } as Record<string, unknown>,
  };
}

async function createDeal(cfg: AmoConfig, lead: LeadRecord, contactId: number | undefined, withTracking: boolean): Promise<number> {
  const body = baseLead(cfg, lead, withTracking);
  if (contactId) {
    body._embedded.contacts = [{ id: contactId, is_main: true }];
    const json = await amoFetch<{ _embedded?: { leads?: { id: number }[] } }>(cfg, '/leads', {
      method: 'POST',
      body: [body],
    });
    const id = json?._embedded?.leads?.[0]?.id;
    if (!id) throw new Error('amoCRM: sdelka ID qaytmadi');
    return id;
  }
  body._embedded.contacts = [
    { ...contactPayload(lead), ...(cfg.responsibleUserId ? { responsible_user_id: cfg.responsibleUserId } : {}) },
  ];
  if (lead.company.name) body._embedded.companies = [{ name: lead.company.name.slice(0, 250) }];
  const json = await amoFetch<{ id: number }[]>(cfg, '/leads/complex', { method: 'POST', body: [body] });
  const id = json?.[0]?.id;
  if (!id) throw new Error('amoCRM: sdelka ID qaytmadi');
  return id;
}

/** Arizani amoCRM'ga yuborish. Hech qachon xato tashlamaydi. */
export async function sendLeadToAmo(lead: LeadRecord): Promise<AmoResult> {
  const cfg = amoConfig();
  if (!cfg.enabled) return { ok: false, skipped: 'not_configured' };
  if ((lead.spamScore ?? 0) >= AMO_MAX_SPAM) return { ok: false, skipped: 'spam' };

  try {
    const contactId = await findContactId(cfg, lead);
    let dealId: number;
    try {
      dealId = await createDeal(cfg, lead, contactId, true);
    } catch (err) {
      // Hisobda UTM (статистика) maydonlari bo'lmasa — 400; ularsiz qayta yuboramiz (UTM eslatmada qoladi)
      if (err instanceof AmoHttpError && err.status === 400 && trackingFields(lead).length) {
        dealId = await createDeal(cfg, lead, contactId, false);
      } else {
        throw err;
      }
    }
    try {
      await amoFetch(cfg, `/leads/${dealId}/notes`, {
        method: 'POST',
        body: [{ note_type: 'common', params: { text: noteText(lead) } }],
      });
    } catch (err) {
      // sdelka bor — eslatma tushmasa ham lid yo'qolmagan
      console.warn('[amocrm] eslatma:', sanitizeLog(String(err)));
    }
    return { ok: true, amoLeadId: dealId };
  } catch (err) {
    const status = err instanceof AmoHttpError ? err.status : 0;
    const detail = status === 401 ? 'amoCRM 401: token yaroqsiz yoki muddati tugagan' : String((err as Error).message ?? err);
    return { ok: false, detail: sanitizeLog(detail).slice(0, 200) };
  }
}

/* ------------------------------------------------------------
   Fon rejimida yuborish + natijani arizaga yozish
   ------------------------------------------------------------ */

const inFlight = new Set<string>();

export async function syncLeadToAmo(lead: LeadRecord): Promise<AmoResult> {
  if (inFlight.has(lead.id)) return { ok: false, skipped: 'in_flight' };
  inFlight.add(lead.id);
  try {
    const res = await sendLeadToAmo(lead);
    if (res.skipped === 'not_configured') return res;
    const { updateLead } = await import('./store');
    await updateLead(lead.id, {
      notifications: { amocrm: res.ok ? true : (res.skipped ?? res.detail ?? false) },
      ...(res.ok ? { note: { text: `amoCRM: sdelka #${res.amoLeadId} ochildi`, author: 'system' } } : {}),
    });
    if (!res.ok && !res.skipped) console.error(`[amocrm] ${lead.ref} yuborilmadi:`, res.detail);
    return res;
  } catch (err) {
    console.error('[amocrm] kutilmagan xato:', sanitizeLog(String(err)));
    return { ok: false, detail: String(err).slice(0, 200) };
  } finally {
    inFlight.delete(lead.id);
  }
}

/** Javobni kechiktirmasdan (Telegram'ni ham kutdirmasdan) yuborish */
export function syncLeadToAmoInBackground(lead: LeadRecord): void {
  if (!amoConfig().enabled) return;
  void syncLeadToAmo(lead);
}
