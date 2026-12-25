/**
 * ADMIN PANELDAN KIRITILADIGAN MAXFIY SOZLAMALAR (server-only)
 * ----------------------------------------------------------------
 * Telegram bot tokeni va chat ID'ni Coolify env'ga kirmasdan, admin →
 * Sozlamalar'dan berish uchun. Fayl: `<DATA_DIR>/secure/settings.json`
 * (0600). `content/` dan ALOHIDA — ommaviy `/api/content/public` va media
 * yo'llari unga hech qachon tegmaydi.
 *
 * `config.ts` klientga ham tushadi, shuning uchun u bu modulni import
 * qilmaydi: modul import qilinganda `globalThis.__gffRuntimeSecrets`
 * o'quvchisini ro'yxatdan o'tkazadi, `serverConfig.telegram` getter'lari
 * shu orqali o'qiydi. Telegram bilan ishlaydigan har bir server modul
 * (`telegram.ts`, `leads/notify.ts`, `leads/telegram-link.ts`) shu faylni
 * side-effect sifatida import qiladi.
 */

import { chmodSync, mkdirSync, readFileSync, renameSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { DATA_DIR } from './data-dir';

export type RuntimeSecretKey =
  | 'telegramBotToken'
  | 'telegramChatId'
  | 'telegramTopicId'
  | 'metaCapiToken'
  | 'metaCapiTestCode'
  | 'amocrmSubdomain'
  | 'amocrmToken'
  | 'amocrmPipelineId'
  | 'amocrmStatusId'
  | 'amocrmResponsibleUserId';

const DIR = join(DATA_DIR, 'secure');
const FILE = join(DIR, 'settings.json');

let cache: { mtimeMs: number; data: Record<string, string> } | null = null;

export function readRuntimeSecrets(): Record<string, string> {
  try {
    const { mtimeMs } = statSync(FILE);
    if (cache && cache.mtimeMs === mtimeMs) return cache.data;
    const parsed = JSON.parse(readFileSync(FILE, 'utf8')) as unknown;
    const data: Record<string, string> = {};
    if (parsed && typeof parsed === 'object') {
      for (const [k, v] of Object.entries(parsed as Record<string, unknown>)) {
        if (typeof v === 'string' && v.trim()) data[k] = v.trim();
      }
    }
    cache = { mtimeMs, data };
    return data;
  } catch {
    cache = null;
    return {};
  }
}

/** Bo'sh qiymat — kalitni o'chiradi (env'ga qaytadi) */
export function saveRuntimeSecrets(patch: Partial<Record<RuntimeSecretKey, string>>): void {
  const next = { ...readRuntimeSecrets() };
  for (const [k, v] of Object.entries(patch)) {
    if (typeof v !== 'string') continue;
    if (v.trim()) next[k] = v.trim();
    else delete next[k];
  }
  mkdirSync(DIR, { recursive: true, mode: 0o700 });
  const tmp = `${FILE}.${process.pid}.tmp`;
  writeFileSync(tmp, JSON.stringify(next, null, 2), { mode: 0o600 });
  renameSync(tmp, FILE);
  try {
    chmodSync(FILE, 0o600);
  } catch {
    /* ba'zi FS'larda chmod yo'q */
  }
  cache = null;
}

/** Admin UI uchun: qiymatning o'zi emas, faqat manba va oxirgi 4 belgi */
export function secretSource(key: RuntimeSecretKey, envKey: string): { source: 'admin' | 'env' | ''; tail: string } {
  const admin = readRuntimeSecrets()[key] ?? '';
  const env = (process.env[envKey] ?? '').trim();
  const value = admin || env;
  return { source: admin ? 'admin' : env ? 'env' : '', tail: value ? value.slice(-4) : '' };
}

(globalThis as { __gffRuntimeSecrets?: () => Record<string, string> }).__gffRuntimeSecrets = readRuntimeSecrets;
