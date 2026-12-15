#!/usr/bin/env node
/**
 * Build xeshi — jonli saytda QAYSI kod ishlayotganini tekshirish uchun.
 *
 *   node scripts/build-hash.mjs          # xeshni chiqaradi (CI: kutilgan qiymat)
 *   node scripts/build-hash.mjs --write  # public/version.txt ga yozadi (build: prepare:assets)
 *
 * Nega: Coolify deploy bir necha marta jim to'xtadi (main'dagi o'zgarish kunlab jonli
 * bo'lmadi, IndexNow esa eski sahifalarni yuborardi). `.github/workflows/indexnow.yml`
 * merge'dan keyin `https://gulfflavours.uz/version.txt` shu xeshga teng bo'lishini kutadi:
 * teng bo'lmasa workflow QIZIL (deploy to'xtagan signali) va IndexNow yuborilmaydi.
 *
 * Xesh `src/` dagi fayllar (yo'l + mazmun) bo'yicha. Docker konteksti `.git` siz
 * keladi, shuning uchun git commit emas, fayl mazmuni. Chiqarib tashlanadi:
 * `src/data/catalog.json` (build qayta yaratadi — generatedAt), `*.md` (.dockerignore).
 */
import { createHash } from 'node:crypto';
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(fileURLToPath(new URL('.', import.meta.url)), '..');
const SKIP = new Set(['src/data/catalog.json']);

function walk(dir, out = []) {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) walk(p, out);
    else if (e.isFile()) out.push(relative(root, p).split(sep).join('/'));
  }
  return out;
}

function buildHash() {
  const files = walk(join(root, 'src'))
    .filter((f) => !SKIP.has(f) && !f.endsWith('.md') && !f.endsWith('.DS_Store'))
    .sort();
  const h = createHash('sha256');
  for (const f of files) {
    h.update(f).update('\0').update(readFileSync(join(root, f))).update('\0');
  }
  return h.digest('hex').slice(0, 16);
}

const hash = buildHash();
if (process.argv.includes('--write')) {
  writeFileSync(join(root, 'public', 'version.txt'), `${hash}\n`, 'utf8');
  console.log(`public/version.txt: ${hash}`);
} else {
  console.log(hash);
}
