---
name: admin-panel-blueprint
description: >-
  Мастер-промпт для создания админ-панели сайта (Next.js App Router + TypeScript) по образцу
  проверенной в продакшене панели gulfsite: вход по паролю (HMAC-cookie), заявки с CRM-воронкой,
  своя аналитика без GA, клиенты, отчёт по заказам/образцам, управление каталогом через overrides,
  редактор контента, интеграции (пиксели и meta-верификация), настройки/статус системы, Telegram-бот.
  Использовать, когда просят «сделай админку», «админ-панель как в GFF», «панель заявок и аналитики».
---

# Мастер-промпт: админ-панель для сайта

> Документ собран по результатам полного разбора админки репозитория `gulfsite`
> (~12,6 тыс. строк: 13 страниц, 20 API-маршрутов, 15 компонентов, 20 lib-модулей).
> Всё, что помечено **[база]**, работает в продакшене. **[улучшение]** — то, чего в оригинале
> нет или сделано слабо; включать по умолчанию, если в §1 не сказано иное.

---

## 0. Как пользоваться

**Вариант A — разовый запуск.** Откройте Claude Code в новом проекте, заполните блок §1
и вставьте весь документ первым сообщением. Агент идёт по фазам из §20 и после каждой
отчитывается.

**Вариант B — как скилл.** Сохраните файл как `~/.claude/skills/admin-panel/SKILL.md`
(frontmatter уже есть). В любом проекте достаточно написать «сделай админку по скиллу
admin-panel» и дать параметры из §1.

**Вариант C — по частям.** Отдавайте агенту по одной фазе (§20): «Фаза 1 из
ADMIN_PANEL_BLUEPRINT.md». Удобно, если проект большой и хочется проверять каждый шаг.

---

## 1. Параметры проекта (заполнить перед запуском)

```yaml
project:
  brand: "ACME"                    # имя в шапке админки, в уведомлениях, в CSV
  site_url: "https://acme.uz"
  locales: [uz, ru, en]            # языки сайта; админка поддерживает те же
  default_locale: uz
  timezone_offset_hours: 5         # для графиков «по часам» и «по дням недели» (Ташкент = +5)
  admin_base: "/[locale]/admin"

modules:                           # true / false
  dashboard: true
  leads: true                      # заявки + воронка
  orders_report: true              # отчёт «что чаще просят» (образцы / товары в заявках)
  clients: true                    # клиенты, собранные из заявок
  analytics: true                  # своя аналитика без GA
  journeys: true                   # пути визитов (сессии)
  catalog: true                    # товары поверх базового каталога
  content: true                    # контакты, логотипы клиентов, видео
  integrations: true               # GTM / GA4 / Метрика / Meta Pixel / TikTok + meta-верификация
  settings: true                   # статус системы, секреты, экспорт
  telegram_bot: true               # уведомления, ответ клиенту, Mini App

leads:
  ref_prefix: "ACM"                # номер заявки: ACM-2026-346-0007
  types: [sample, quote, callback, contact]
  statuses: [new, contacted, qualified, sample_sent, proposal, won, lost, spam]
  required: [fullName, phone]
  duplicate_window_hours: 24
  rate_limit: { max: 5, window_sec: 600 }

storage:
  driver: file                     # file (JSONL, без зависимостей) | sqlite | postgres
  data_dir: "./data"               # в Docker — volume /app/data

notifications: [telegram, email, webhook]
deploy: single                     # single | split (frontend на Vercel + backend на VPS)
auth: single_password              # single_password [база] | users_roles [улучшение]

design:
  accent: "#4f46e5"                # indigo; остальные токены — §13
  font: system-ui
```

---

## 2. Роль и правила для агента

Ты — senior full-stack разработчик. Строишь внутреннюю админ-панель для сайта, на котором
уже есть публичная часть. Правила:

1. **Сначала разведка.** Прочитай `package.json`, структуру `src/app`, i18n, существующие
   формы, `CLAUDE.md`. Определи версию Next.js и прочитай её доки в
   `node_modules/next/dist/docs/` (в Next 16 middleware называется `proxy.ts`, `params`
   и `searchParams` — это Promise, `cookies()` асинхронный).
2. **Публичный сайт не ломать.** Админка изолирована: отдельная route group, отдельные
   тексты, отдельный провайдер словаря, `noindex`, свои стили внутри `.admin-ui`.
3. **Без тяжёлых зависимостей.** Графики — SVG руками; валидация — `zod`; картинки — `sharp`;
   крипто, файлы, HTTP — стандартная библиотека Node. UI-киты и chart-библиотеки не ставить.
4. **Данные только настоящие.** Каждое число на экране считается из хранилища. Нет данных —
   пустое состояние с подсказкой, а не нули или демо-цифры.
5. **Секреты** не попадают в клиентский бандл, git, ответы API и логи (в логах токены
   маскируются).
6. **Каждая фаза (§20) заканчивается проверками:** typecheck → lint (0 ошибок) → build →
   curl-проверки из §21 → коммит (Conventional Commits).
7. **Если что-то неясно**, выбери разумный вариант по умолчанию, запиши его в отчёт и
   продолжай без остановки.
8. **В конце** — отчёт по форме §24.

---

## 3. Карта модулей

| Группа | Раздел | URL | Что делает | Источник |
|---|---|---|---|---|
| — | Вход | `/admin/login` | пароль → cookie; если не настроено — подсказка по env | `ADMIN_PASSWORD`, `ADMIN_SECRET` |
| Продажи | Дашборд | `/admin` | KPI за 7 дней, график 30 дней, воронка, последние заявки, топ товаров | leads + analytics |
| Продажи | Заявки | `/admin/leads` | таблица с фильтрами в URL, пагинация, CSV | leads |
| Продажи | Карточка заявки | `/admin/leads/[id]` | всё о заявке, статус, заметки, путь визита, ответ в Telegram | leads + analytics |
| Продажи | Образцы / заказы | `/admin/samples` | что чаще просят: топ, по категориям, по размерам | leads |
| Продажи | Клиенты | `/admin/clients` | заявки, сгруппированные по телефону: повторные, сделки | leads |
| Аналитика | Обзор | `/admin/analytics` | посетители, источники, UTM, устройства, страницы, события, воронка, онлайн | analytics |
| Аналитика | Пути визитов | `/admin/analytics/sessions` | лента сессий: страницы и события по шагам | analytics |
| Сайт | Товары | `/admin/products` | правка, скрытие, новые товары, категории и группы, фото | catalog overrides |
| Сайт | Контент | `/admin/content` | контакты (директор, менеджеры), логотипы клиентов, видео | content |
| Сайт | Интеграции | `/admin/integrations` | GTM, GA4, Метрика, Pixel, TikTok, meta-верификация, свой код | content.integrations |
| Сайт | Настройки | `/admin/settings` | статус системы, Telegram-токен, бот, безопасность, экспорт | runtime secrets + health |

В сайдбаре у пункта «Дашборд» — бейдж с числом заявок в статусе `new`.

---

## 4. Структура файлов

```
src/
  proxy.ts                                 # защита /admin, нижний регистр, редиректы split deploy
  app/[locale]/(admin)/admin/
    layout.tsx                             # noindex + полный словарь в I18nProvider, без шапки сайта
    login/page.tsx                         # форма входа или подсказка «не настроено»
    (panel)/layout.tsx                     # requireAdmin() + getStats() → <AdminShell>
    (panel)/page.tsx                       # дашборд
    (panel)/leads/page.tsx                 # список заявок
    (panel)/leads/[id]/page.tsx            # карточка заявки
    (panel)/samples/page.tsx               # отчёт по образцам/заказам
    (panel)/clients/page.tsx               # клиенты
    (panel)/analytics/page.tsx             # аналитика
    (panel)/analytics/sessions/page.tsx    # пути визитов
    (panel)/products/page.tsx              # каталог
    (panel)/content/page.tsx               # контент
    (panel)/integrations/page.tsx          # интеграции
    (panel)/settings/page.tsx              # настройки
  app/api/
    leads/route.ts                         # ПУБЛИЧНЫЙ приём заявок (§9)
    t/route.ts                             # ПУБЛИЧНЫЙ приём аналитики (§11)
    media/[name]/route.ts                  # отдача загруженных картинок
    content/public/route.ts                # публичный контент (для split deploy)
    catalog/overrides/route.ts             # публичные overrides каталога (для split deploy)
    revalidate/route.ts                    # приём сигнала «обнови кэш» (split deploy)
    health/route.ts                        # мониторинг; подробности — только с admin-cookie
    telegram/webhook/route.ts              # апдейты бота
    admin/login/route.ts                   # POST вход, GET статус
    admin/logout/route.ts
    admin/stats/route.ts
    admin/leads/route.ts                   # GET список
    admin/leads/[id]/route.ts              # GET, PATCH (статус, заметка, спам)
    admin/leads/[id]/telegram/route.ts     # POST ответ клиенту через бота
    admin/leads/export/route.ts            # CSV заявок
    admin/analytics/export/route.ts        # CSV сессий
    admin/content/route.ts                 # GET/PUT контента и интеграций
    admin/media/route.ts                   # POST загрузка картинки → WebP
    admin/catalog/route.ts                 # GET снимок, POST {action,…}
    admin/telegram/credentials/route.ts    # токен и chat ID из админки
    admin/telegram/setup/route.ts          # webhook + меню бота
  components/admin/
    AdminShell.tsx  AdminUi.tsx  AdminLoginForm.tsx  charts.tsx
    LeadsFilterBar.tsx  LeadActions.tsx  LeadBits.tsx  SessionCard.tsx
    CatalogManager.tsx  ContentEditor.tsx  IntegrationsEditor.tsx
    TelegramCredentialsCard.tsx  TelegramBotCard.tsx  TelegramReply.tsx
  lib/
    auth.ts  guard.ts  admin-api.ts  admin-period.ts  admin-copy.ts
    config.ts  data-dir.ts  runtime-secrets.ts  utils.ts  cors.ts  api-base.ts  frontend-sync.ts
    leads/schema.ts  leads/antispam.ts  leads/store.ts  leads/notify.ts
    leads/insights.ts  leads/telegram-link.ts
    analytics-store.ts  fp-tracker.ts
    content.ts  catalog-overrides.ts  catalog-live.ts  catalog-admin.ts  telegram.ts
```

Почему две вложенные группы: `admin/layout.tsx` общий для логина и панели (noindex,
словарь), а `(panel)/layout.tsx` добавляет проверку входа и оболочку только для
закрытых страниц. Страница логина не попадает под `requireAdmin()`.

---

## 5. Модель данных

### 5.1 Заявка (LeadRecord) [база]

```ts
type LeadStatus = 'new' | 'contacted' | 'qualified' | 'sample_sent' | 'proposal' | 'won' | 'lost' | 'spam';

interface LeadRecord {
  id: string;                         // makeId(): случайный, URL-safe
  ref: string;                        // ACM-2026-346-0007 = префикс-год-день года-порядковый номер
  type: string;                       // из leads.types
  status: LeadStatus;
  createdAt: string;                  // ISO
  updatedAt: string;
  contact: { fullName: string; position?: string; phone: string; phoneRaw?: string; email?: string; telegram?: string };
  company: { name: string; inn?: string; type?: string; website?: string; employees?: string };
  location: { region?: string; city?: string; address?: string };
  request: {
    products?: { sku: string; name?: string; size?: number; category?: string }[]; // обогащается из каталога
    volume?: string; frequency?: string; budget?: string; message?: string;
    interest?: string[]; preferredContact?: string; deadline?: string;
  };
  source: {
    locale: string; page: string; referrer?: string; utm?: Record<string, string>;
    userAgent?: string; ip?: string; country?: string;
    visitorId?: string; sessionId?: string;  // связь с аналитикой → «путь визита»
    channel?: 'web' | 'telegram';
  };
  telegram?: { id: number; username?: string; firstName?: string; lastName?: string }; // только после проверки подписи
  consent: boolean;
  spamScore: number;                  // 0–100
  notes: { at: string; text: string; author: 'admin' | 'system' | 'customer' | string }[];
  history: { at: string; from: string; to: string }[];          // смены статуса
  notifications: { telegram?: boolean | string; email?: boolean | string; webhook?: boolean | string }; // true или текст ошибки
}
```

Справочник статусов — один объект с подписью на всех языках, цветом и порядком:

```ts
export const LEAD_STATUSES = {
  new:         { name: { uz: 'Yangi', ru: 'Новая', en: 'New' },                color: '#2cc0a8', order: 1 },
  contacted:   { name: { uz: "Bog'lanildi", ru: 'Связались', en: 'Contacted' }, color: '#116a5c', order: 2 },
  qualified:   { name: { … }, color: '#d4a63c', order: 3 },
  sample_sent: { name: { … }, color: '#c4703a', order: 4 },
  proposal:    { name: { … }, color: '#9a7516', order: 5 },
  won:         { name: { … }, color: '#0e7c6b', order: 6 },
  lost:        { name: { … }, color: '#8c2f2f', order: 7 },
  spam:        { name: { … }, color: '#6b7a76', order: 8 },
} as const satisfies Record<string, { name: Record<Locale, string>; color: string; order: number }>;
```

**«Непросмотренные»** = заявки в статусе `new` (отдельного флага `seen` нет — смена статуса
и есть отметка «обработано»).

**Оценка качества** `scoreLead(lead) → 0–100`: заполненность компании, e-mail, объёма,
бюджета, наличие товаров, длина сообщения и т.п. Пороги: high ≥ 65, medium ≥ 35, иначе low.
Сортировка `quality` в списке использует эту оценку.

### 5.2 Хит аналитики [база]

```ts
interface Hit {
  t: 'pv' | 'ev' | 'leave';           // просмотр страницы / событие / уход со страницы
  ts: number;                         // серверное время, мс
  vid: string; sid: string;           // посетитель и сессия
  anon?: 1;                           // без согласия на cookie — id живёт только во вкладке
  path: string; title?: string;
  ref?: string;                       // домен внешнего referrer (при внутренних переходах пусто)
  utm?: { source?: string; medium?: string; campaign?: string };
  dev: 'm' | 't' | 'd'; br: string; os: string; lang: string; country?: string;
  ev?: string; p?: Record<string, string | number | boolean>;  // для t='ev'
  dur?: number;                       // секунды на странице, для t='leave'
}
```

IP в хитах **не хранится**: он нужен только для rate-limit в памяти.

### 5.3 Контент сайта [база]

```ts
interface SiteContent {
  people: ContactPerson[];
  clients: { id: string; name: string; logo: string /* /images/clients/… или /api/media/… */; url?: string; visible: boolean }[];
  videos: { id: string; url: string; title: string; visible: boolean }[];
  integrations: Integrations;
  videosSeeded: boolean;               // стартовые видео добавлены один раз; удалённые админом не возвращаются
  updatedAt: string | null;
}
// [база] — минимально: номер один, флаги показывают, есть ли на нём WhatsApp/Telegram
interface ContactPerson { role: 'director' | 'sales'; name: string; phone: string; whatsapp: boolean; telegram: boolean }
// [улучшение] — если нужно больше: должность и имя на всех языках, e-mail, фото, отдельные WA/TG
//   { id; role; name: Tri; position: Tri; phone; whatsapp?: string; telegram?: string; email?; photo?; visible }
type Tri = Partial<Record<Locale, string>>;

interface Integrations {
  googleVerification: string;   // <meta name="google-site-verification">
  yandexVerification: string;   // <meta name="yandex-verification">
  bingVerification: string;     // <meta name="msvalidate.01">
  facebookVerification: string; // <meta name="facebook-domain-verification">
  gtmId: string; ga4Id: string; yandexMetrikaId: string; metaPixelId: string; tiktokPixelId: string;
  customCode: string;           // произвольный HTML/скрипт на все страницы сайта
}
```

Порядок элементов = порядок в массиве (кнопки ↑↓ переставляют элементы). Файл
отсутствует или битый → используются значения по умолчанию из кода, сайт никогда не
остаётся пустым.

### 5.4 Overrides каталога [база]

Базовый каталог (`catalog.json` или таблица в БД) **не меняется**. Правки админа хранятся
отдельно и накладываются при чтении:

```ts
interface CatalogOverrides {
  products: Record<string /*sku*/, ProductPatch>;   // правки базовых товаров
  added: CatalogProduct[];                          // товары, добавленные в админке
  categories: { id: string; name: Tri; hint?: Tri; hidden?: boolean }[];
  groups: { id: string; category: string; name: Tri; hidden?: boolean }[];
  updatedAt?: string;
}
type ProductPatch = Partial<Pick<CatalogProduct,
  'slug' | 'name' | 'description' | 'category' | 'group' | 'form' | 'applications' | 'features' |
  'dosage' | 'packaging' | 'availability' | 'isNew' | 'isTop' | 'hidden' | 'image'>>;
```

Лимиты при санитизации: 5000 патчей, 2000 добавленных, 50 категорий, 300 групп.
SKU: `^[A-Z0-9][A-Z0-9-]{1,39}$`. Картинка — только `/api/media/<24 hex>.webp` или `/images/…`.

### 5.5 Секреты, которые меняют в рантайме [база]

```ts
interface RuntimeSecrets { telegramBotToken?: string; telegramChatId?: string; telegramTopicId?: string }
```

Файл `<DATA_DIR>/secure/settings.json`, права `0600`, лежит **отдельно** от `content/`,
поэтому публичный API его не отдаёт.

---

## 6. Хранилище

### 6.1 Каталог данных [база]

```
<DATA_DIR>/                       # env DATA_DIR, по умолчанию <cwd>/data; в Docker — volume /app/data
  leads/leads-YYYY-MM.jsonl       # одна заявка = одна строка JSON, файл на месяц
  leads/meta.json                 # счётчик порядковых номеров для ref
  analytics/YYYY-MM-DD.jsonl      # хиты за день (день считается по местному времени)
  content/site.json               # SiteContent
  content/media/<hash>.webp       # загруженные картинки
  catalog/overrides.json          # CatalogOverrides
  catalog/history/<ts>.json       # копия перед каждым сохранением, последние 20
  secure/settings.json            # RuntimeSecrets, 0600
```

**Важно для standalone-сборки Next:** `server.js` делает `chdir` в `.next/standalone`.
Стартовый скрипт должен превратить `DATA_DIR` в абсолютный путь **до** запуска сервера, иначе
данные запишутся внутрь сборки и пропадут при следующем build.

### 6.2 Правила записи [база]

1. **Атомарность:** запись во временный файл `file.tmp`, затем `rename` на место. Если
   rename не удался, временный файл переименовывается в `*.corrupt-<ts>`, а не удаляется.
2. **Очередь:** все изменения одной сущности идут через промис-цепочку, чтобы два PATCH
   подряд не перезаписали друг друга:
   ```ts
   let chain: Promise<unknown> = Promise.resolve();
   function serialized<T>(task: () => Promise<T> | T): Promise<T> {
     const run = chain.then(task, task);
     chain = run.catch(() => undefined);
     return run;
   }
   ```
3. **Новая заявка** дописывается строкой в файл месяца (append). **Изменение** заявки
   перезаписывает файл её месяца атомарно.
4. **Кэш чтения по mtime:** JSON-файлы (overrides, content) перечитываются, только если
   изменился `mtimeMs`.
5. **Проверка записи:** `isWritable()` пишет пробный файл и переименовывает его. Результат
   выводится в статусе системы (сайдбар + Настройки).
6. **Драйверы:** `file` (по умолчанию) и `memory` (тесты; serverless с read-only FS).
   С `memory` заявка помечается `durable: false`.
7. **Никаких тихих потерь:** если заявку нельзя сохранить на диск **и** ни один канал
   уведомлений её не доставил, API отвечает `503 delivery_failed`, а форма показывает
   «позвоните нам» вместо ложного «спасибо».

### 6.3 Интерфейс хранилища [улучшение]

В оригинале функции стора вызываются напрямую. Для переносимости сделай интерфейс, чтобы
JSONL можно было заменить на SQLite/Postgres без правки страниц:

```ts
interface LeadStore {
  create(input: NewLead): Promise<LeadRecord>;
  update(id: string, patch: LeadPatch): Promise<LeadRecord | null>;
  get(id: string): Promise<LeadRecord | null>;
  list(q: LeadQuery): Promise<{ items: LeadRecord[]; total: number; page: number; pages: number }>;
  stats(): Promise<LeadStats>;
  findRecentDuplicate(phone: string, type: string, skus: string[], hours: number): Promise<LeadRecord | null>;
  export(): AsyncIterable<LeadRecord>;
  health(): Promise<{ driver: string; writable: boolean; total: number }>;
}
```

Когда переходить на БД: больше ~20 тыс. заявок или больше одного инстанса сервера. В
оригинале каждый запрос списка читает все JSONL-файлы целиком (`readAllLeads`), а поиск
месяца заявки перебирает все файлы. Для маленького B2B-сайта это нормально, для крупного —
нет.

---

## 7. Авторизация и безопасность

### 7.1 Вход по паролю [база]

- Env: `ADMIN_PASSWORD`, `ADMIN_SECRET` (≥ 32 символов, `openssl rand -hex 32`),
  `ADMIN_COOKIE_NAME`, `ADMIN_SESSION_HOURS` (по умолчанию 12).
- **Токен:** `subject.expiry.signature`, подпись HMAC-SHA256 по `${subject}.${expiry}`
  ключом `ADMIN_SECRET`, base64url. Проверка: 3 части, срок не истёк, подпись совпадает через
  `timingSafeEqual` (при одинаковой длине).
- **Пароль:** сравниваются SHA-256 хэши обеих строк через `timingSafeEqual`. Длина хэшей
  всегда одинаковая, поэтому время ответа не выдаёт длину пароля. Пароль пустой — войти
  нельзя никому.
- **Cookie:** `httpOnly`, `sameSite: 'lax'`, `secure` в production, `path: '/'`,
  `maxAge = sessionHours × 3600`.
- В production без `ADMIN_SECRET` вход заблокирован (в dev используется временный ключ).

```ts
function sign(payload: string, expiry: number) {
  return createHmac('sha256', secret()).update(`${payload}.${expiry}`).digest('base64url');
}
export function createSessionToken(subject = 'admin') {
  const expiry = Math.floor(Date.now() / 1000) + SESSION_HOURS * 3600;
  return `${subject}.${expiry}.${sign(subject, expiry)}`;
}
export function verifySessionToken(token?: string | null): boolean {
  const [subject, exp, sig] = (token ?? '').split('.');
  const expiry = Number(exp);
  if (!subject || !sig || !Number.isFinite(expiry) || expiry * 1000 < Date.now()) return false;
  const a = Buffer.from(sig), b = Buffer.from(sign(subject, expiry));
  return a.length === b.length && timingSafeEqual(a, b);
}
```

### 7.2 Защита от перебора [база]

- В памяти: **6 неудачных попыток на IP за 15 минут** и **30 неудачных попыток всего за
  15 минут** (это защищает, даже если IP определить нельзя). Карту ограничить 5000 записей.
- Ответ при блокировке: `429 { error: { code: 'too_many_attempts' }, retryAfterSec }`.
  Форма показывает обратный отсчёт.
- IP берётся только из доверенного заголовка `TRUSTED_IP_HEADER` (`x-forwarded-for` за
  Traefik/Nginx, `cf-connecting-ip` за Cloudflare, `fly-client-ip` на fly.io). Всем
  остальным заголовкам не верить.
- **[улучшение]** При нескольких инстансах — rate-limit в Redis/БД, в памяти он не работает.

### 7.3 Три слоя защиты страниц [база]

1. **`proxy.ts`:** нет валидной cookie на `/[locale]/admin/**` (кроме login) → редирект на
   `/[locale]/admin/login?next=<путь>`. Залогиненного на странице login → сразу в `/admin`.
2. **`(panel)/layout.tsx`:** `await requireAdmin()` (при неудаче — `redirect` на login).
3. **Каждая страница тоже вызывает `requireAdmin()`.** Причина: при клиентской навигации
   между соседними страницами layout не перерендеривается, и проверка в нём одна недостаточна.

### 7.4 Защита API [база + улучшение]

```ts
export async function adminGuard(req: Request, opts: { mutating?: boolean } = {}) {
  const token = (await cookies()).get(AUTH_COOKIE.name)?.value;
  if (!verifySessionToken(token)) return json({ ok: false, error: { code: 'unauthorized' } }, 401);
  if (opts.mutating) {
    const origin = req.headers.get('origin');
    const host = req.headers.get('x-forwarded-host') ?? req.headers.get('host');
    if (origin && new URL(origin).host !== host) return json({ ok: false, error: { code: 'bad_origin' } }, 403);
  }
  return null; // доступ разрешён
}
```

- **Все** изменяющие admin-маршруты (POST/PUT/PATCH/DELETE) вызывают
  `adminGuard(req, { mutating: true })`. **[улучшение]** В оригинале PATCH
  `/api/admin/leads/[id]` проверял только сессию без Origin. Так делать нельзя: guard должен
  быть одинаковым везде.
- Параметр `next` после входа принимается, только если это путь того же сайта
  (`isSameOriginPath`: начинается с `/`, не с `//` и не с `/\`). Так закрывается open redirect.
  **[улучшение]** Сервер должен сам возвращать `redirect` с учётом `next` и локали (в оригинале
  всегда `/uz/admin`).

### 7.5 Прочее [база]

- Ко всем admin-ответам — `Cache-Control: no-store`. В layout админки —
  `robots: { index: false, follow: false }`. В `robots.txt` — `Disallow: /*/admin`.
- `/api/health` публично отдаёт только `{ ok, service, status, time, uptimeSec, node }` (для
  UptimeRobot/BetterStack). Подробности (заявки, каналы, хранилище, настроен ли админ) — только
  с `?detailed=1` **и** валидной admin-cookie.
- **Медиа:** загрузка ≤ 12 МБ (иначе 413 `too_large`), только картинки; `sharp` перекодирует в
  WebP (это заодно удаляет EXIF и вредоносную нагрузку); имя файла = хэш содержимого; отдача с
  `Cache-Control: public, max-age=31536000, immutable`, `X-Content-Type-Options: nosniff`,
  `Content-Security-Policy: default-src 'none'; style-src 'unsafe-inline'; sandbox` (скрипты
  внутри SVG не выполнятся). Имя в URL проверяется регэкспом
  `^[a-f0-9]{16,64}\.(webp|png|jpg|svg)$`, так что подставить путь вида `../` нельзя.
  **[улучшение]** Если загрузка всегда идёт через sharp, разрешайте в отдаче только `webp`.
- **Санитизация на сервере:** каждое сохранение проходит `sanitize*()`: обрезка длины,
  белые списки значений, URL только `https:`, пути логотипов только внутренние.
- **CSV:** защита от formula injection (§18).
- **Логи:** `sanitizeLog()` убирает переводы строк; токены Telegram маскируются (`bot***`).
- **Секреты в рантайме:** наружу отдаются только источник (`admin` / `env` / `none`) и последние
  4 символа.
- **[улучшение]** Аудит-лог действий админа (`data/audit/YYYY-MM.jsonl`: кто, что, когда,
  было/стало), отзыв всех сессий через версию сессии в `settings.json`, 2FA (TOTP) при режиме
  пользователей и ролей.

---

## 8. API-контракт

**Формат ответа везде:**

```ts
type ApiResult<T> =
  | { ok: true; data: T }
  | { ok: false; error: { code: string; message?: string; fields?: Record<string, string>; detail?: string } };
```

`code` — машинный ключ (`unauthorized`, `bad_origin`, `bad_json`, `not_found`, `slug_taken`,
`save_failed`…). Клиент переводит его через свой словарь ошибок (`errors[code] ?? errors.default`).
Ошибки полей формы — тоже ключи i18n, а не готовый текст.

| Метод и путь | Guard | Тело / query | Ответ |
|---|---|---|---|
| `POST /api/admin/login` | rate-limit | `{ password }` | `{ redirect }` + Set-Cookie; 401 / 429 `retryAfterSec` / 503 `not_configured` |
| `GET /api/admin/login` | — | — | `{ configured, authenticated }` |
| `POST /api/admin/logout` | — | — | cookie с `maxAge: 0` |
| `GET /api/admin/stats` | guard | — | LeadStats |
| `GET /api/admin/leads` | guard | `q,status,type,region,from,to,sort,page` | `{ items,total,page,pages }` |
| `GET /api/admin/leads/[id]` | guard | — | LeadRecord |
| `PATCH /api/admin/leads/[id]` | guard mutating | `{ status?, note?, spamScore? }` | LeadRecord |
| `POST /api/admin/leads/[id]/telegram` | guard mutating | `{ text }` | `{ sent }` + заметка в заявке |
| `GET /api/admin/leads/export` | guard | фильтры | `text/csv` |
| `GET /api/admin/analytics/export` | guard | `from,to` | `text/csv` |
| `GET/PUT /api/admin/content` | guard / mutating | SiteContent (PUT мержит с текущим) | SiteContent |
| `POST /api/admin/media` | guard mutating | multipart `file`, `kind=logo\|product` | `{ url }` |
| `GET /api/admin/catalog` | guard | — | снимок для админки |
| `POST /api/admin/catalog` | guard mutating | `{ action, … }` (§12.10) | новый снимок |
| `GET/POST /api/admin/telegram/credentials` | guard / mutating | `{ token?, chatId?, test? }` | статус без значений |
| `GET/POST /api/admin/telegram/setup` | guard / mutating | — | шаги настройки + статус бота |
| `POST /api/leads` | публичный pipeline (§9) | форма | 201 `{ ref }` |
| `POST /api/t` | публичный, rate-limit | Hit (text/plain) | всегда 204 |
| `GET /api/media/[name]` | публичный | — | image/webp |
| `GET /api/content/public` | публичный | — | контент без секретов |
| `GET /api/catalog/overrides` | публичный | — | overrides |
| `POST /api/revalidate` | заголовок `x-revalidate-secret` | `{ paths?, tags? }` | `{ revalidated }` |
| `GET /api/health` | публичный / admin | `?detailed=1` | статус |
| `POST /api/telegram/webhook` | заголовок secret token | Telegram Update | `{ ok }` |

Каждый route: `export const runtime = 'nodejs'; export const dynamic = 'force-dynamic';`

---

## 9. Публичный приём заявок (pipeline) [база]

`POST /api/leads` — порядок шагов важен:

1. **Rate-limit** по IP: `leads.rate_limit` (по умолчанию 5 за 10 минут) → 429.
2. **Лимит тела** 256 КБ → 413.
3. **Схема zod** (`leads/schema.ts`): ошибки отдаются как `fields: { phone: 'form.errPhone' }`
   (ключи i18n). Телефон нормализуется (`phoneRaw` хранит исходник). Для `type: 'sample'`
   нужен минимум 1 товар.
4. **Telegram initData** (если заявка пришла из Mini App): проверка подписи (§16). Если
   подпись не прошла, поле `telegram` не записывается.
5. **Honeypot** (скрытое поле, например `website_url`) заполнено → ответить `200` с
   успехом, ничего не сохраняя и не уведомляя. **[улучшение]** В оригинале ответ содержит
   `ref: 'GFF-HONEYPOT', suppressed: true`, и бот может это заметить. Отвечайте так же, как
   на настоящую заявку (правдоподобный ref, без флага).
6. **Turnstile** (если заданы ключи) — серверная проверка токена → 400 `captcha`.
7. **spamScore** 0–100: заполнение быстрее 3 секунд (клиент присылает `formStartedAt`),
   ссылки в сообщении, смесь алфавитов, одноразовые домены и т.п. При ≥ 80 заявка сохраняется
   сразу со статусом `spam` (не теряется, но и не мешает в работе).
8. **Дубль:** тот же телефон + тот же тип + те же SKU за `duplicate_window_hours` → вернуть ref
   существующей заявки, новую не создавать и не слать уведомления повторно.
9. **Обогащение:** по SKU подставить название и категорию из каталога; добавить
    `source.visitorId/sessionId` из тела, `country` из заголовка CDN.
10. **Сохранение** → `createLead()`.
11. **Уведомления** `notifyAll()` через `Promise.allSettled` (§10); результат каждого канала
    записывается в `lead.notifications`.
12. **Durable-проверка:** заявка не легла на диск и ни один канал не сработал →
    `discardUndelivered()` + `503 delivery_failed`.
13. Ответ `201 { ok: true, data: { ref } }`. Клиент шлёт событие аналитики `lead_submit`.

---

## 10. Уведомления [база]

| Канал | Env | Детали |
|---|---|---|
| Telegram | `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID` (можно несколько через запятую), `TELEGRAM_TOPIC_ID` — **или из админки** (§12.13) | HTML-сообщение: ref, тип, контакт, компания, товары, источник/UTM, ссылка на карточку в админке. Всё пользовательское — через `escapeHtml`. Таймаут 8 с |
| E-mail | SMTP (`SMTP_HOST/PORT/USER/PASS/FROM`, `LEAD_EMAIL_TO`) или Resend (`RESEND_API_KEY`) | простой HTML + текстовая версия |
| Webhook | `LEAD_WEBHOOK_URL`, `LEAD_WEBHOOK_SECRET` | POST `{ event: 'lead.created', sentAt, lead }`, заголовок `x-<brand>-signature: <hex HMAC-SHA256 всего тела>`, таймаут 10 с — для CRM, n8n, Make |

`notificationChannels()` → `{ telegram, email, webhook }`: показывается в сайдбаре
(индикатор), на дашборде и в Настройках. Если не настроен ни один канал, выводится видимое
предупреждение.

---

## 11. Своя аналитика без GA [база]

### 11.1 Клиентский трекер (`fp-tracker.ts`)

- `vid` (посетитель): при согласии на cookie хранится в `localStorage`, без согласия — в
  `sessionStorage` с флагом `anon: 1`.
- `sid` (сессия): новая после 30 минут бездействия.
- События: `pv` при каждой смене маршрута (подписка на pathname), `ev` через `trackEvent(name, params)`
  (та же функция, что шлёт события в GTM, поэтому одно событие попадает в оба места),
  `leave` с `dur` на `visibilitychange` (hidden) и `pagehide`.
- Отправка: `navigator.sendBeacon(url, new Blob([json], { type: 'text/plain;charset=UTF-8' }))`.
  Тип `text/plain` делает запрос «простым» для CORS, без preflight. Запасной вариант —
  `fetch(..., { keepalive: true })`.
- Внутри админки и на `/api` трекер ничего не шлёт.

### 11.2 Приём (`/api/t`)

- Ответ **всегда 204** (даже на ошибку), чтобы ничего не ломать на клиенте.
- Отсев ботов по UA: `/bot|crawl|spider|slurp|lighthouse|headless|preview|facebookexternalhit|embedly|monitor|curl|wget|python|axios|node-fetch|go-http/i`.
  В Playwright-тестах задавайте обычный UA, иначе хиты не засчитаются.
- Rate-limit 240 хитов в минуту на IP (в памяти). IP не сохраняется.
- Валидация и обрезка полей; `ts` ставит сервер; страна — из заголовка CDN, если его нет —
  по таймзоне браузера.
- Запись: append строки в `analytics/YYYY-MM-DD.jsonl`, день считается по местному времени
  (`ts + offset`).

### 11.3 Отчёт (`buildReport(from, to)`)

```ts
interface Report {
  totals: { visitors; newVisitors; sessions; pageviews; pagesPerSession; avgSessionSec;
            bounceRate; events; conversions; conversionRate };
  previous: { visitors; sessions; pageviews; conversions };   // такой же период перед выбранным → дельта %
  series: { day; visitors; sessions; pageviews; conversions }[];
  hours: number[24]; weekdays: number[7];                      // в местном времени
  pages: { key; value; visitors; avgSec }[]; entries; exits;
  sources;     // direct | search | social | referral | campaign | paid (по ref + utm + gclid/fbclid)
  referrers; campaigns; devices; browsers; os; languages; countries;
  events: { key; value }[];
  funnel: { sessions; viewedProduct; addedSample; openedForm; converted };
  realtime: { visitors; pages: { key; value }[] };             // последние 5 минут
}
```

- **Сессии** (`SessionSummary`): `start/end/durationSec`, список страниц и событий с метками
  времени, источник, устройство, `converted` (была заявка в этой сессии).
- **Связь с заявкой:** `lead.source.sessionId/visitorId` → в карточке заявки показывается путь
  визита (`SessionCard`): откуда пришёл, какие страницы смотрел и сколько времени, какие события.
- **Конверсия** = событие `lead_submit` или заявка с тем же `sessionId`.

---

## 12. Страницы — состав и поведение

Общие правила для всех страниц:

- Server component, `export const dynamic = 'force-dynamic'`, в начале `await requireAdmin()`.
- Фильтры, период и пагинация живут **в URL** (`searchParams`), чтобы ссылкой можно было
  поделиться, а кнопка «назад» работала.
- Заголовок страницы — `PageTitle` (h1 + подзаголовок + действия справа).
- Пустое состояние: иконка, одна фраза, что сделать дальше.

### 12.1 Вход [база]

- Карточка по центру: логотип, «Вход в панель», поле пароля с кнопкой «показать/скрыть»,
  автофокус, Enter отправляет форму, кнопка показывает загрузку.
- При 429 — обратный отсчёт «Попробуйте через 14:32», кнопка заблокирована.
- Пароль и секрет не заданы → вместо формы подсказка: что прописать в `.env` и
  `openssl rand -hex 32` для секрета, плюс кнопка «На сайт».
  **Не повторять ошибку оригинала:** в шаблонной строке было `$(...)` вместо `${...}`, и
  пользователь видел сырой код.

### 12.2 Оболочка (`AdminShell`) [база]

- **Десктоп:** сайдбар 248 px. Сверху бренд и монограмма, ниже группы навигации (§3) с
  иконками, активный пункт подсвечен (для «Аналитики» точное совпадение пути, иначе
  подсветится и «Пути визитов»). Внизу: индикатор статуса системы (зелёный, если хранилище
  пишется и есть хотя бы один канал уведомлений; иначе жёлтый со ссылкой в Настройки),
  «Открыть сайт» (новая вкладка), «Выйти».
- **Верхняя панель:** переключатель языка админки, кнопка «Скачать CSV» на страницах, где
  есть экспорт.
- **Мобильный:** сайдбар превращается в горизонтально прокручиваемую полосу пунктов под
  шапкой; таблицы прокручиваются по горизонтали внутри карточек.
- Корневой элемент с классом `.admin-ui` (§13).
- **[улучшение]** Ни одной строки в виде `locale === 'ru' ? … : …` прямо в JSX: все тексты
  только из `admin-copy.ts`.

### 12.3 Дашборд [база]

1. 4 карточки KPI: визиты за 7 дней · заявки за 7 дней · конверсия за 7 дней ·
   непросмотренные (+ «сейчас на сайте: N»). У каждой дельта к прошлым 7 дням (↑ зелёная,
   ↓ красная) и мини-спарклайн.
2. `DualChart` за 30 дней: визиты (область) и заявки (столбики) на одной оси времени,
   тултип при наведении.
3. Воронка (сессии → смотрели товар → добавили в корзину/образцы → открыли форму → заявка)
   и источники трафика (`BarList`).
4. Последние 7 заявок: ref, имя/компания, тип, статус, «5 мин назад»; клик открывает карточку.
5. Топ запрашиваемых товаров; распределения по типу, статусу, региону.
6. Нет ни заявок, ни визитов → один блок «Пока пусто: проверьте, что форма и трекер
   подключены» со ссылкой в Настройки.

### 12.4 Список заявок [база]

- **Панель фильтров (`LeadsFilterBar`, client):** поиск (debounce 350 мс; ищет по ref, имени,
  телефону, компании, e-mail, сообщению), период (от/до), сортировка (новые / старые /
  качество), чипы статусов и типов со счётчиками, «Сбросить (N)». Изменения идут через
  `router.replace` в `startTransition`, `page` при этом сбрасывается.
- **Таблица (server):** ref + время, контакт (имя, телефон), компания, тип (бейдж), товары
  (N шт.), регион, качество (точка high/medium/low), статус (цветной бейдж), отметка TG, если
  заявка из Mini App. Строка целиком — ссылка на карточку. Статус `new` выделяется жирным.
- **Пагинация** с многоточием: `1 … 4 5 [6] 7 8 … 20`; плюс «Показано 101–150 из 973».
- Кнопка «CSV» выгружает с текущими фильтрами.
- **[улучшение]** Чекбоксы и массовые действия (сменить статус, отметить спамом),
  ответственный менеджер (`assignee`), сохранённые фильтры.

### 12.5 Карточка заявки [база]

**Шапка:** ref (моноширинный, кнопка копирования), бейджи статуса, типа, качества и
spamScore (если > 0), бейдж «Telegram», дата и «N дней назад», кнопка «← К списку» (с
сохранением фильтров списка).

**Основная колонка (секции-карточки):**

1. Контакт: имя, должность, телефон (`tel:`), WhatsApp (`wa.me`), Telegram (`t.me`), e-mail
   (`mailto:`).
2. Компания: название, ИНН, тип бизнеса, сайт, размер.
3. Запрос: таблица товаров (SKU, название со ссылкой на сайт, категория, размер), объём,
   частота, бюджет, сроки, сообщение (с сохранением переносов строк).
4. Источник: язык, страница, referrer, UTM, канал, страна, IP, UA (свёрнуто).
5. Путь визита: `SessionCard` по `sessionId`, иначе по `visitorId`. Если трекера не было —
   «нет данных».
6. Уведомления: по каждому каналу ✓ или текст ошибки.
7. История: смены статусов (было → стало, когда).
8. Заметки: лента (автор, время, текст), у сообщений клиента своя метка.

**Sticky-сайдбар справа (`LeadActions`, client):** выбор статуса (сегменты с цветами в
порядке воронки), поле заметки + «Добавить», «Отметить спамом / Не спам», быстрые действия
(позвонить, WhatsApp, Telegram, e-mail). Каждое действие: PATCH → toast «Сохранено» →
`router.refresh()`.

**`TelegramReply`** (если есть `lead.telegram.id`): textarea + «Отправить». Сообщение уходит
клиенту от бота и сохраняется заметкой `author: 'admin'`. При ошибке показывается «возможно,
клиент заблокировал бота».

Нет такой заявки → `notFound()`.

### 12.6 Образцы / заказы (`samples`) [база]

- Период по умолчанию 30 дней (`PeriodPicker`).
- KPI: заявок с товарами, позиций всего, в среднем на заявку, уникальных SKU.
- Топ товаров (`BarList`, ссылка на товар), разбивка по категориям, по размерам упаковки,
  последние заявки с товарами.
- Источник — `sampleReport(leads, from, to)` в `leads/insights.ts`.

### 12.7 Клиенты [база]

- `clientList()`: заявки группируются по **последним 9 цифрам телефона** (так `+998 90…` и
  `90…` склеиваются), спам исключается.
- KPI: всего клиентов, повторных (больше одной заявки), запрашивали образцы, со сделкой (`won`).
- Таблица: имя / компания, телефон с быстрыми ссылками (tel / WA / TG), число заявок, первая и
  последняя дата, последний статус, регион. Поиск через обычную GET-форму.
- **[улучшение]** Отдельная карточка клиента со всеми его заявками и общей лентой заметок.

### 12.8 Аналитика [база]

- `PeriodPicker`: сегодня / вчера / 7д / 30д / 90д + свой диапазон `from–to` (не больше
  366 дней). Хранится в `?p=` или `?from&to`.
- KPI с дельтами: посетители (новые), сессии, просмотры, страниц за сессию, средняя
  длительность, отказы, конверсии и конверсия в %.
- **Онлайн:** «сейчас на сайте» + страницы за последние 5 минут.
- `TrendChart` по дням с переключением метрики.
- `ColumnBars`: по часам (0–23) и по дням недели.
- `BarList`: страницы (просмотры, посетители, среднее время), входа, выхода, источники,
  referrers, кампании UTM, устройства, браузеры, ОС, языки, страны, события.
- Воронка в процентах между шагами.
- «CSV сессий».

### 12.9 Пути визитов [база]

- Фильтры: «только с заявкой», источник, «посещал путь…», период. 30 на страницу.
- `SessionCard`: шапка (время, длительность, источник/UTM, устройство/браузер/ОС, страна,
  бейдж «заявка»), ниже вертикальный таймлайн страниц (+ сколько секунд) и событий между ними.

### 12.10 Товары (`CatalogManager`) [база]

**Вкладки:** «Товары» | «Категории и группы».

**Товары:**
- Поиск (SKU или название на любом языке), фильтр по категории (с числом товаров), чипы
  «Все / На сайте / Скрытые / Изменённые / Добавленные» со счётчиками; 40 на страницу.
- Таблица: миниатюра, название и SKU, категория/группа, бейджи (добавлен / изменён / скрыт,
  новинка, хит), переключатель «На сайте» (сохраняет сразу), «Редактировать», «Открыть на сайте».
- **Редактор — правая выезжающая панель** (`role="dialog"`, Esc закрывает, скролл body
  заблокирован):
  - фото: загрузка → `POST /api/admin/media kind=product` (1600 px WebP) → превью, «Убрать»;
  - название на всех языках (slug строится автоматически из EN или UZ, пока его не тронули
    руками), SKU (только у нового товара), slug с подсказкой формата;
  - категория → группа (зависимый список) + «+ Новая группа» прямо в редакторе;
  - форма выпуска, области применения (чипы), особенности (чипы), дозировка min–max, фасовка
    (через запятую), наличие, флаги «Новинка / Хит / Скрыть»;
  - описание на всех языках;
  - кнопки: «Сохранить», «Отмена», «Сбросить к исходному» (только изменённые базовые, с
    confirm), «Удалить» (только добавленные, с confirm).

**Категории и группы:** карточка на категорию (название, подсказка, число товаров,
«скрыть», «редактировать»), внутри список групп (переименовать, скрыть, удалить только
пустую добавленную), «+ категория», «+ группа».

**API `POST /api/admin/catalog`, действия:**

| action | Тело | Правила |
|---|---|---|
| `saveProduct` | `{ sku, patch }` | товар существует; slug не занят другим; у добавленного правится сам товар, у базового — патч |
| `addProduct` | `{ product }` | `buildProduct()` валиден; SKU и slug уникальны |
| `resetProduct` | `{ sku }` | удалить патч |
| `deleteProduct` | `{ sku }` | только добавленные (`only_custom`) |
| `saveCategory` | `{ category }` | id — slug; хотя бы одно название |
| `saveGroup` | `{ group }` | категория существует |
| `deleteGroup` | `{ id }` | группа пуста (`group_not_empty`) |

После каждого действия: `writeOverridesFile()` (копия в history, атомарная запись) →
`revalidatePath('/', 'layout')` → `notifyFrontend()` → ответ с новым снимком (клиент заменяет
состояние, второй запрос не нужен).

**Наложение на сайт (`catalog-live.ts`):**
- `ensureCatalog()` вызывается **в начале каждой страницы/route, которые трогают каталог**.
  Без этого покажется базовый список, и новые или скрытые товары молча пропадут.
- Подпись `updatedAt:added:patches:groups:categories`: если она не изменилась, повторно ничего
  не пересчитывается.
- Скрыта категория или группа → скрыты все её товары. Коллизия slug → `slug-sku`.
- Если в UI нужен неизвестный slug (новый товар без пересборки), у динамического сегмента
  `dynamicParams = true`, а настоящий 404 отдаёт `proxy.ts` через проверку существования
  (иначе получится soft-404 со статусом 200).

### 12.11 Контент (`ContentEditor`) [база]

- **Люди:** директор и менеджеры: имя, телефон, галочки «есть WhatsApp» и «есть Telegram»
  (ссылки строятся из того же номера), порядок ↑↓, добавить/удалить. Должности берутся из
  словаря по `role`. Расширенная модель — §5.3 [улучшение].
- **Логотипы «Нам доверяют»:** загрузка (`kind=logo` → обрезка полей, 480×240 WebP),
  название, ссылка, видимость, порядок.
- **Видео:** URL → `parseVideo()` распознаёт YouTube (встраивание через `youtube-nocookie`),
  Instagram, VK Video, LinkedIn, прямой `https://….mp4`. Неизвестная ссылка — ошибка прямо
  в форме. На сайте видео показывается фасадом: iframe грузится только по клику.
- **Одна sticky-панель «Сохранить»** внизу: «Есть несохранённые изменения», «Сохранить»,
  «Отменить». Один PUT на всё. Сервер мержит с текущим контентом, поэтому разделы не затирают
  друг друга.
- **[улучшение]** Предупреждение `beforeunload` и при уходе по ссылке, если есть
  несохранённое. В оригинале его нет (ни здесь, ни в редакторе товара: панель закрывается по
  Esc и клику на фон без вопроса).
- **Не повторять ошибку:** класс `admin-card/95` невалиден (модификатор прозрачности
  работает только для цветов). Нужно `bg-white/95 border rounded-…`.

### 12.12 Интеграции (`IntegrationsEditor`) [база]

- **Верификация:** Google, Yandex, Bing, Facebook (meta-теги в `generateMetadata` корневого
  layout сайта).
- **Аналитика:** GTM, GA4, Яндекс Метрика, Meta Pixel, TikTok Pixel.
- У каждого поля: формат-пример, «где взять» со ссылкой на кабинет сервиса, отметка
  «активно» и «берётся из env».
- `sanitizeIntegrations()`: можно вставить целый `<meta …>` или `<script>…</script>` — ID
  будет вытащен регэкспом и проверен по формату (`GTM-XXXX`, `G-XXXX`, цифры у Метрики…).
- `effectiveIntegrations()`: значение из админки, если пусто — из env.
- Скрипты на сайте грузятся **только после согласия на cookie и никогда в админке**.
- «Дополнительный код» (`customCode`) — с явным предупреждением: вставляется в SSR-HTML
  каждой страницы как есть (скрытый `<div hidden>` через `dangerouslySetInnerHTML`, поэтому
  скрипты выполняются), **без проверки согласия на cookie**. Это осознанное решение: поле
  только для админа.

### 12.13 Настройки / статус системы [база]

Список проверок (`Check`: ✓ / ⚠ / ✗ + пояснение и что сделать):

- запись в хранилище (driver, writable, число заявок, путь к DATA_DIR);
- каналы уведомлений (Telegram / e-mail / webhook);
- безопасность: задан ли `ADMIN_SECRET` и не короче ли 32 символов, `TRUSTED_IP_HEADER`,
  Turnstile, срок сессии;
- запуск/SEO: `SITE_URL` не localhost, verification-коды;
- объём аналитики (дней и хитов, размер на диске).

**`TelegramCredentialsCard`:** поле токена (type=password; при сохранении сервер проверяет
формат регэкспом и вызывает `getMe`) и поля chat ID (можно несколько через запятую),
показывает источник (админка/env) и `…abcd`, кнопки «Проверить — отправить тестовое
сообщение» (результат по каждому чату) и «Очистить». Значение админки **приоритетнее env**,
передеплой не нужен.

**`TelegramBotCard`:** статус бота (@username, URL webhook, последняя ошибка, очередь
апдейтов) и кнопка «Настроить бота» (§16).

**Экспорт:** «CSV заявок», «CSV сессий».

---

## 13. Дизайн-система админки

Все токены переопределяются внутри `.admin-ui`. Сайт может иметь свой бренд, а у админки
свой спокойный рабочий вид. Классы компонентов одни и те же, меняются только переменные:

```css
.admin-ui {
  --color-navy: #4f46e5;        /* основной акцент (кнопки, активные элементы) */
  --color-ink: #0f172a;         /* заголовки */
  --color-slate: #334155;
  --color-body: #475569;        /* текст */
  --color-muted: #64748b;       /* подписи */
  --color-panel: #f1f5f9;       /* фон hover и вложенных блоков */
  --color-line: #e2e8f0;
  --color-line-soft: #edf0f4;
  --color-copper: #6366f1;
  --color-copper-light: #c7d2fe;
  --color-copper-dark: #4338ca;
  --color-ok: #16a34a;
  --color-error: #dc2626;
  font-family: system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif; /* цифры в таблицах читаются лучше всего */
  background-color: #f5f6f8;
  color: var(--color-ink);
}
.admin-card { border: 1px solid var(--color-line); border-radius: 16px; background: #fff;
              box-shadow: 0 1px 2px rgb(15 23 42 / 0.04); }
```

**Компоненты (`AdminUi.tsx` и соседние):**

| Компонент | Назначение |
|---|---|
| `AdminCard` | карточка-секция с необязательным заголовком и действием справа |
| `PageTitle` | h1 + подзаголовок + слот действий |
| `Kpi` / `StatCard` | значение, подпись, дельта ↑↓ (`pctDelta(cur, prev)`), спарклайн |
| `PeriodPicker` | сегменты-ссылки + GET-форма с двумя `date` |
| `LeadStatusBadge`, `LeadTypeBadge`, `LeadQuality`, `SpamScoreBadge` | бейджи с цветом из справочника |
| чипы-фильтры | `h-9 rounded-full`, активный залит акцентом, счётчик полупрозрачный |
| таблица | `min-w-[760px]` внутри `overflow-x-auto`, sticky-шапка, hover строки |
| `Toggle` | switch с `aria-label` |
| `Empty` | иконка + фраза + действие |
| toast | правый нижний угол, исчезает через 3,5 с, `ok` / `err` |
| выезжающая панель | `fixed inset-y-0 right-0 w-[min(760px,100vw)]`, фон `ink/40` |
| sticky save bar | `sticky bottom-3`, белый с полупрозрачностью и blur |

**Правила:** радиусы 10 (поля, кнопки) / 14–16 (карточки); высота полей 40 px; область
нажатия ≥ 40 px; фокус — видимый outline; иконки — `lucide-react` (stroke 1.8–2); никаких
emoji в интерфейсе; числа через `toLocaleString(locale)`; даты — `formatDate` и
`timeAgo` («5 мин назад»).

---

## 14. Графики без библиотек [база]

Все графики — SVG-компоненты, примерно 380 строк на весь набор:

- `Sparkline` (server): `polyline` по нормализованным точкам, без осей.
- `TrendChart` (client): область + линия, 4 горизонтальные линии сетки, `niceMax()` округляет
  максимум оси (1, 2, 5 × 10ⁿ), подписи X прореживаются, при наведении — вертикальная линия
  и тултип.
- `ColumnBars` (client): столбики по часам или дням недели с подписью значения.
- `BarList` (client): горизонтальные полосы (ширина = value / max), подпись, значение,
  необязательная доля %, «Показать все».
- `DualChart` (client): визиты (область) + заявки (столбики) с двумя шкалами, общий тултип.

Требования: `viewBox` + `preserveAspectRatio="none"` для резиновой ширины, `role="img"` и
`aria-label` с текстовым итогом, цвета только из CSS-переменных.

---

## 15. Тексты и языки админки [база]

- Все тексты админки лежат в `lib/admin-copy.ts` (объект `{ uz, ru, en }` по разделам: `nav`,
  `period`, `kpi`, `realtime`, `chart`, `tables`, `sources`, `devices`, `funnel`, `events`,
  `session`, `clients`, `samples`, `content`, `settings`, `errors`) и в отдельных файлах для
  больших разделов (`admin-catalog-copy.ts`).
- **Не добавлять** тексты админки в словарь публичного сайта: тот уходит в клиентский бандл
  каждой страницы.
- Подстановка переменных — `fillVars('{from}–{to} / {total}', vars)`. Никакого `.replace()`
  вручную. Если в результате осталась `{x}`, это ошибка: в dev бросать исключение.
- Язык админки = `[locale]` из URL; переключатель в шапке меняет только префикс.
- `fmtDuration(sec)` → «2 мин 05 с» на языке интерфейса.

---

## 16. Telegram-бот (если `telegram_bot: true`) [база]

Один бот выполняет три задачи:

1. **Уведомления** о заявках в рабочий чат (`chatIds`, опционально `topicId`).
2. **Mini App-магазин** `/[locale]/tg`: каталог + корзина + форма. Заявка уходит в `/api/leads`
   с `tgInitData`.
3. **Переписка:** клиент пишет боту → текст добавляется заметкой (`author: 'customer'`) к его
   последней заявке и пересылается в рабочий чат. Менеджер отвечает из карточки заявки.

**Проверка `initData` (обязательно на сервере):**

```ts
export function verifyInitData(initData: string): TgUser | null {
  if (!botToken || !initData || initData.length > 4096) return null;
  const params = new URLSearchParams(initData);
  const hash = params.get('hash') ?? '';
  if (!/^[a-f0-9]{64}$/.test(hash)) return null;
  params.delete('hash');
  const check = [...params.entries()].sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0))
    .map(([k, v]) => `${k}=${v}`).join('\n');
  const secret = createHmac('sha256', 'WebAppData').update(botToken).digest();
  const expected = createHmac('sha256', secret).update(check).digest('hex');
  if (!timingSafeEqual(Buffer.from(expected), Buffer.from(hash))) return null;
  const authDate = Number(params.get('auth_date') ?? 0);
  if (!authDate || Date.now() / 1000 - authDate > 24 * 3600) return null;   // не старше суток
  const u = JSON.parse(params.get('user') ?? 'null');
  return u && typeof u.id === 'number' ? { id: u.id, username: u.username?.slice(0, 64), … } : null;
}
```

**Webhook:** `setWebhook` с `secret_token` (из `TELEGRAM_WEBHOOK_SECRET` или
`sha256('<brand>-webhook:' + token)`), `allowed_updates: ['message']`,
`drop_pending_updates: true`. Маршрут сверяет заголовок `X-Telegram-Bot-Api-Secret-Token`
через `timingSafeEqual` и обрабатывает **только личные чаты** (бот сидит и в рабочей
группе). На `/start`, `/shop`, `/menu`, пустое сообщение или устаревшую кнопку отвечает
приветствием с кнопкой «Открыть магазин» (web_app).

**«Настроить бота» (`setupBot(origin)`):** `getMe` → `setWebhook` → `setChatMenuButton`
(web_app) → `setMyCommands` для каждого языка → `setMyDescription`. Результат по шагам
показывается в карточке. С `localhost` настройка запрещена (`not_public`). При смене домена
кнопку нажать заново.

**CSP:** на `/[locale]/tg` убрать `X-Frame-Options` и поставить
`frame-ancestors https://web.telegram.org https://*.telegram.org` (Telegram Desktop и Web
открывают Mini App в iframe). Страницы `/tg` — `noindex`.

**Ключ из админки, а не из env:** `config.ts` попадает и в клиентский бандл, поэтому он не
импортирует `node:fs`. Серверный модуль `runtime-secrets.ts` при импорте кладёт геттер в
`globalThis.__runtimeSecrets`, а `serverConfig.telegram.botToken` — это getter: «значение из
админки || env». Любой серверный модуль, который читает `serverConfig.telegram`, обязан
сделать `import '@/lib/runtime-secrets'`.

---

## 17. Синхронизация с сайтом и split deploy [база]

- **Один сервер (`deploy: single`):** после сохранения контента или каталога вызвать
  `revalidatePath('/', 'layout')`. Публичный `(site)/layout.tsx` дополнительно держит
  `revalidate = 600` на случай, если сигнал потерялся.
- **Split (`deploy: split`):** frontend (Vercel) + backend с volume (VPS/fly):
  - `NEXT_PUBLIC_API_URL` — клиент шлёт заявки и аналитику на backend; CORS только для
    `CORS_ORIGINS`.
  - `BACKEND_URL` — frontend берёт контент и overrides по ISR (`next: { revalidate: 60,
    tags: ['site-content' | 'catalog'] }`), при сбое использует последнее удачное значение.
    `/admin` на frontend → 307 на backend.
  - `FRONTEND_URL` + `REVALIDATE_SECRET` — после сохранения backend вызывает
    `notifyFrontend()` → `POST {FRONTEND_URL}/api/revalidate` с секретом в заголовке
    (сверка через `timingSafeEqual`). Публичные страницы на backend → 308 на frontend.
  - Загруженные картинки (`/api/media/...`) лежат на backend, поэтому frontend делает их
    абсолютными (`BACKEND_URL + path`).

---

## 18. Экспорт CSV [база]

```ts
export function csvCell(v: unknown): string {
  let s = v == null ? '' : String(v);
  // formula injection: ячейка, начинающаяся с = + - @ TAB CR, исполняется Excel как формула
  if (/^[=+\-@\t\r]/.test(s) && !/^[+-]?[\d\s().-]+$/.test(s)) s = `'${s}`; // телефоны и числа не трогаем
  if (/[",;\n\r]/.test(s)) return `"${s.replace(/"/g, '""')}"`;
  return s;
}
export const toCsv = (rows: unknown[][]) =>
  '﻿' + rows.map((r) => r.map(csvCell).join(';')).join('\r\n') + '\r\n'; // BOM — для кириллицы в Excel; ';' — для локалей СНГ
```

Заголовки ответа: `Content-Type: text/csv; charset=utf-8`,
`Content-Disposition: attachment; filename="leads-2026-12-12.csv"`, `Cache-Control: no-store`.
Заявки — 32 колонки (ref, дата, статус, тип, контакт, компания, регион, товары одной строкой,
UTM, канал, spamScore, качество, последняя заметка…). Сессии — по строке на сессию.

---

## 19. Переменные окружения

| Переменная | Обяз. | Назначение |
|---|---|---|
| `ADMIN_PASSWORD` | да | пароль входа |
| `ADMIN_SECRET` | да | ключ подписи cookie, ≥ 32 символов |
| `ADMIN_COOKIE_NAME`, `ADMIN_SESSION_HOURS` | нет | по умолчанию `<brand>_admin`, 12 |
| `DATA_DIR` | да в Docker | каталог данных (volume) |
| `STORAGE_DRIVER` | нет | `file` / `memory` |
| `TRUSTED_IP_HEADER` | да в prod | `x-forwarded-for` / `cf-connecting-ip` / `fly-client-ip` |
| `NEXT_PUBLIC_SITE_URL` | да | канонический домен; задать и как build-аргумент |
| `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID`, `TELEGRAM_TOPIC_ID`, `TELEGRAM_WEBHOOK_SECRET` | нет | можно задать из админки |
| `SMTP_HOST/PORT/USER/PASS/FROM`, `LEAD_EMAIL_TO` или `RESEND_API_KEY` | нет | e-mail |
| `LEAD_WEBHOOK_URL`, `LEAD_WEBHOOK_SECRET` | нет | webhook в CRM |
| `RATE_LIMIT_MAX`, `RATE_LIMIT_WINDOW_SECONDS` | нет | 5 / 600 |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY` | нет | капча |
| `NEXT_PUBLIC_GTM_ID`, `NEXT_PUBLIC_GA4_ID`, … | нет | запасные значения для интеграций |
| `BACKEND_URL`, `FRONTEND_URL`, `REVALIDATE_SECRET`, `CORS_ORIGINS`, `NEXT_PUBLIC_API_URL` | только split | §17 |

Плюс `npm run env:check`: скрипт, который перед запуском печатает, чего не хватает (ошибки и
предупреждения), и падает с кодом 1 на блокирующих проблемах.

---

## 20. Фазы реализации

Каждая фаза: код → typecheck → lint → build → curl-проверки → коммит.

| # | Фаза | Состав | Готово, когда |
|---|---|---|---|
| 1 | Фундамент | `config`, `data-dir`, `auth`, `guard`, `admin-api`, `proxy` (защита), страница логина, `AdminShell`, `.admin-ui`, `admin-copy`, `utils` | без cookie → редирект на login; верный пароль → `/admin`; 6 неверных → 429; POST без Origin-совпадения → 403 |
| 2 | Заявки | `schema`, `antispam`, `store` (+ интерфейс), публичный `/api/leads`, `notify`, список, карточка, `LeadActions`, CSV | тестовая заявка → 201, видна в списке, статус меняется, история пишется, CSV открывается в Excel с кириллицей |
| 3 | Аналитика | `fp-tracker`, `/api/t`, `analytics-store`, страница аналитики, пути визитов, `SessionCard` в заявке, `charts` | переход по сайту → хиты в jsonl; отчёт показывает визит; у заявки виден путь |
| 4 | Дашборд, клиенты, отчёт по заказам | `insights`, дашборд, clients, samples | все числа сходятся с данными в файлах; пустое состояние выглядит нормально |
| 5 | Контент, медиа, интеграции | `content.ts`, `/api/admin/content`, `/api/admin/media`, `/api/media`, `ContentEditor`, `IntegrationsEditor`, подключение на сайте | сохранение сразу видно на сайте; логотип → WebP; пиксели грузятся только после согласия |
| 6 | Каталог | `catalog-overrides`, `catalog-live`, `catalog-admin`, `/api/admin/catalog`, `CatalogManager` | скрытый товар пропадает с сайта, новый открывается по URL без пересборки, неизвестный slug → 404 |
| 7 | Настройки и Telegram | `runtime-secrets`, credentials / setup / webhook, карточки, `TelegramReply`, `telegram-link`, health | токен из админки работает без деплоя; тестовое сообщение доходит; ответ клиенту сохраняется заметкой |
| 8 | Полировка и улучшения | unsaved-warning, массовые действия, аудит-лог, a11y, мобильная проверка (390 px), `env:check` | чек-лист §21 полностью зелёный |

---

## 21. Чек-лист приёмки (curl)

```bash
B=http://127.0.0.1:3000
# 1. Защита страниц
curl -s -o /dev/null -w '%{http_code} %{redirect_url}\n' $B/uz/admin            # 307 → /uz/admin/login?next=%2Fuz%2Fadmin
# 2. API без cookie
curl -s -o /dev/null -w '%{http_code}\n' $B/api/admin/leads                      # 401
# 3. Вход
curl -s -c /tmp/c -H 'content-type: application/json' -d '{"password":"WRONG"}' $B/api/admin/login   # 401
curl -s -c /tmp/c -H 'content-type: application/json' -d "{\"password\":\"$ADMIN_PASSWORD\"}" $B/api/admin/login  # 200 + Set-Cookie
# 4. Перебор: 7 неверных подряд → последний 429 с retryAfterSec
# 5. CSRF: изменение с чужим Origin
curl -s -o /dev/null -w '%{http_code}\n' -b /tmp/c -X PATCH -H 'origin: https://evil.example' \
  -H 'content-type: application/json' -d '{"status":"won"}' $B/api/admin/leads/<id>               # 403
# 6. Публичная заявка
curl -s -w '\n%{http_code}\n' -H 'content-type: application/json' -d '{…валидная форма…}' $B/api/leads   # 201 {ref}
# 7. Honeypot — ответ успешный, но заявки в списке нет
# 8. Аналитика
curl -s -o /dev/null -w '%{http_code}\n' -A 'Mozilla/5.0' -H 'content-type: text/plain' \
  -d '{"t":"pv","vid":"v1","sid":"s1","path":"/uz","dev":"d","br":"Chrome","os":"Mac","lang":"ru"}' $B/api/t   # 204
# 9. Health без cookie — без подробностей
curl -s "$B/api/health?detailed=1"                                                # только ok/service/status/time/uptimeSec/node
# 10. Медиа: попытка подставить путь
curl -s -o /dev/null -w '%{http_code}\n' "$B/api/media/..%2f..%2fetc%2fpasswd"    # 404
# 11. noindex
curl -s $B/uz/admin/login | grep -o '<meta name="robots"[^>]*>'                   # noindex, nofollow
# 12. Каталог: скрыть товар → на сайте 404/пропал из списка; несуществующий slug → 404
```

Плюс вручную: 390 px (мобильная навигация, таблицы со скроллом), клавиатура (Tab по всем
элементам, Esc закрывает панель), тёмная тема не нужна, поведение «назад» в фильтрах,
перезапуск сервера → данные на месте (volume).

---

## 22. Ошибки оригинала — не повторять

1. Шаблонная строка `$(...)` вместо `${...}` в подсказке на странице логина: пользователь
   видит сырой код.
2. Изменяющий маршрут без проверки Origin (PATCH заявки). Guard должен быть единым для всех
   изменяющих запросов.
3. Невалидный Tailwind-класс `admin-card/95`: прозрачность через `/` работает только для цветов.
4. Нет предупреждения о несохранённых изменениях (контент, редактор товара, интеграции).
5. Тексты прямо в JSX через тернарники по языку (в оболочке и части страниц) вместо `admin-copy`.
6. После входа всегда `/uz/admin`: не учитываются ни `next`, ни текущий язык.
7. Rate-limit в памяти: при двух и более инстансах или после рестарта он обнуляется.
8. Полное чтение всех JSONL на каждый запрос списка; поиск месяца заявки перебором файлов.
9. Один общий пароль: нет пользователей, ролей, журнала действий и отзыва сессий (только
   через смену секрета).
10. Нет удаления заявок (персональные данные по запросу клиента) и нет массовых действий.
11. `notFound()` внутри страницы в этом проекте не рисовал брендовую 404 (только
    `__next_error__`). Для публичных динамических сегментов проверять существование в
    `proxy.ts` и делать rewrite на несуществующий путь (тогда работает корневая
    `not-found.tsx`).
12. `dynamicParams = false` + revalidate после сохранения из админки давал 404 на статических
    страницах (`NoFallbackError`). Для страниц, которые админка ревалидирует, ставить
    `dynamicParams = true`, а 404 обеспечивать через proxy.
13. В build без `NEXT_PUBLIC_SITE_URL` canonical и og:url «застыли» на `localhost`. В production
    нужен запасной домен в `config.ts`, а сама переменная — build-аргументом.
14. В standalone `DATA_DIR` был относительным путём, и данные писались внутрь `.next/standalone`,
    после чего стирались следующим build.
15. Функции (`t`) нельзя передавать как props из server в client component (страница станет
    пустой при HTTP 200). Передавать шаблон `t.raw(key)`, а подставлять на клиенте `fillVars`.

---

## 23. Улучшения сверх оригинала (v2)

По приоритету; первые пять — включать по умолчанию:

1. **Единый `adminGuard` + аудит-лог** всех изменений (кто, что, было/стало), страница
   «Журнал» в Настройках.
2. **Предупреждение о несохранённом** во всех редакторах + `Ctrl/Cmd+S` для сохранения.
3. **Интерфейс хранилища** (§6.3) + драйвер SQLite (`better-sqlite3`): индексы по `createdAt`,
   `status`, `phone`; поиск через FTS.
4. **Массовые действия** в списке заявок и **ответственный** (`assignee`) + фильтр «мои».
5. **Удаление/анонимизация заявки** (для закона о персональных данных) с подтверждением и
   записью в аудит.
6. **Пользователи и роли** (`owner` / `manager` / `viewer`): пароли через `scrypt`,
   отдельная страница «Команда», 2FA TOTP для owner.
7. **Напоминания:** `nextActionAt` у заявки + блок «Сегодня позвонить» на дашборде +
   утренняя сводка в Telegram.
8. **Rate-limit в Redis** (или в SQLite-таблице) для нескольких инстансов.
9. **Ротация аналитики:** архивировать дни старше N месяцев в `.jsonl.gz`, хранить агрегаты
   по дням.
10. **Канбан-вид воронки** (перетаскивание между статусами) как вторая вкладка списка.
11. **Восстановление каталога** из `catalog/history` прямо в UI (сейчас только вручную).
12. **Командная палитра** `Cmd+K`: поиск заявки по ref/телефону из любого места.

---

## 24. Финальный отчёт агента (формат)

```
## Сделано
- Фазы 1–8: что реализовано (по пунктам, со ссылками file:line на ключевые места)

## Проверки
- typecheck / lint / build: результат
- чек-лист §21: каждый пункт ✓/✗ с выводом curl

## Решения по умолчанию
- что было неясно и как решено

## Нужно от владельца
- env-переменные, домен, токены, тексты — список

## Не сделано / риски
- честно, с причиной
```
