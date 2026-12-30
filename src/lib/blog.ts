/**
 * BLOG / MAQOLALAR (SEO kontent markazi)
 * ----------------------------------------------------------------
 * Maqsad: "pishiriq uchun aromatizator", "vanilin va vanil", "ta'm va hid" kabi
 * qidiruv so'rovlariga javob beruvchi sahifalar (katalog sahifalari B2B va
 * shablonli — bunday so'rovlarga mos kelmaydi).
 *
 * Qoidalar:
 *  - Faqat UZ va RU (asosiy qidiruv tillari). EN uchun blog yo'q — dublikat
 *    "zaxira" sahifa YARATILMAYDI; hreflang faqat mavjud tillarga beriladi.
 *  - Matnda to'qilgan raqam/da'vo yo'q: faqat umumiy soha bilimi. Aniq
 *    dozirovka, sertifikat va narx — katalog kartochkasi / so'rov bo'yicha.
 *  - Yangi maqola: `ARTICLES` ga qo'shing, `published` — haqiqiy sana
 *    (sitemap `lastmod` shundan olinadi). Slug kichik harf, lotin, defis.
 *  - Apostroflar: `o‘`/`g‘` = U+2018, tutuq belgisi `’` = U+2019.
 */

import type { Locale } from './taxonomy';
import { articleProductPaths } from './blog-products';
import { ARTICLES_2026_11 } from './blog-articles-2026-11';
import { ARTICLES_2026_11_B } from './blog-articles-2026-11-b';
import { ARTICLES_2026_11_C } from './blog-articles-2026-11-c';
import { ARTICLES_2026_11_D } from './blog-articles-2026-11-d';
import { ARTICLES_2026_11_E } from './blog-articles-2026-11-e';
import { ARTICLES_2026_11_F } from './blog-articles-2026-11-f';
import { ARTICLES_2026_11_G } from './blog-articles-2026-11-g';
import { ARTICLES_2026_11_H } from './blog-articles-2026-11-h';
import { ARTICLES_2026_11_I } from './blog-articles-2026-11-i';
import { ARTICLES_2026_11_J } from './blog-articles-2026-11-j';
import { ARTICLES_2026_11_K } from './blog-articles-2026-11-k';
import { ARTICLES_2026_11_L } from './blog-articles-2026-11-l';
import { ARTICLES_2026_11_M } from './blog-articles-2026-11-m';
import { ARTICLES_2026_11_N } from './blog-articles-2026-11-n';
import { ARTICLES_2026_12 } from './blog-articles-2026-12';
import { ARTICLES_2026_12_B } from './blog-articles-2026-12-b';
import { ARTICLES_2026_12_C } from './blog-articles-2026-12-c';
import { ARTICLES_2026_12_D } from './blog-articles-2026-12-d';
import { ARTICLES_2026_12_E } from './blog-articles-2026-12-e';
import { ARTICLES_2026_12_F } from './blog-articles-2026-12-f';
import { ARTICLES_2026_12_G } from './blog-articles-2026-12-g';
import { ARTICLES_2026_12_H } from './blog-articles-2026-12-h';
import { ARTICLES_2026_12_I } from './blog-articles-2026-12-i';
import { ARTICLES_2026_12_J } from './blog-articles-2026-12-j';
import { ARTICLES_2026_12_K } from './blog-articles-2026-12-k';
import { ARTICLES_2026_12_L } from './blog-articles-2026-12-l';
import { ARTICLES_2026_12_M } from './blog-articles-2026-12-m';
import { ARTICLES_2026_12_N } from './blog-articles-2026-12-n';
import { ARTICLES_2026_12_O } from './blog-articles-2026-12-o';
import { ARTICLES_2026_12_P } from './blog-articles-2026-12-p';

export const BLOG_LOCALES = ['uz', 'ru'] as const;
export type BlogLocale = (typeof BLOG_LOCALES)[number];

export interface BlogFaqItem {
  q: string;
  a: string;
}

/** `faq` — savol-javob bloki (sahifada FAQPage JSON-LD ham beriladi) */
export type BlogBlock = { h2: string } | { p: string } | { ul: string[] } | { faq: BlogFaqItem[] };

export interface BlogLink {
  /** `/uz`-siz yo'l: `/industries/bakery`, `/category/flavours` … */
  path: string;
  label: string;
}

export interface BlogText {
  title: string;
  /** meta description (≤ 155) */
  description: string;
  /** sahifa boshidagi qisqa kirish */
  intro: string;
  blocks: BlogBlock[];
  links: BlogLink[];
}

export interface BlogArticle {
  slug: string;
  /** YYYY-MM-DD — haqiqiy nashr sanasi */
  published: string;
  /** YYYY-MM-DD — matn sezilarli qayta yozilgan sana (dateModified, sitemap lastmod) */
  updated?: string;
  text: Record<BlogLocale, BlogText>;
}

export function hasBlog(locale: string): locale is BlogLocale {
  return (BLOG_LOCALES as readonly string[]).includes(locale);
}

const ALL_ARTICLES: BlogArticle[] = [
  /* ------------------------------------------------------------------ 1 */
  {
    slug: 'pishiriq-uchun-aromatizator-qanday-tanlanadi',
    published: '2026-11-18',
    updated: '2026-12-29',
    text: {
      uz: {
        title: 'Pishiriq uchun aromatizator: qanday tanlash',
        description:
          'Pishiriq uchun aromatizator tanlash: issiqqa chidamlilik, xamir, krem va glazurga qo‘shish bosqichi, dozani sinash tartibi, xatolar va bepul namuna.',
        intro:
          'Pishiriq uchun aromatizatorni to‘rt savol bo‘yicha tanlang: mahsulot qanday issiqlik ko‘radi (pech, qovurish yoki umuman ko‘rmaydi), aromatizator qaysi massaga qo‘shiladi (xamir, to‘ldirma, krem yoki glazur), qanday ta’m profili kerak va qaysi miqdorda u tabiiy seziladi. Javoblarni faqat o‘z retseptingizda sinov beradi: 2–3 ta pozitsiyani mahsulot kartochkasidagi dozirovka oralig‘ida, nazorat namunasi bilan yonma-yon pishirib solishtiring. Quyida — pechda ta’m nega yo‘qoladi, qaysi massaga qanday qo‘shish kerak, shakllar farqi, katalogdagi pishiriq yo‘nalishlari, sinov tartibi va ko‘p uchraydigan xatolar.',
        blocks: [
          { h2: 'Pechda ta’m nega yo‘qoladi' },
          {
            p: 'Aromatizator — uchuvchan moddalar aralashmasi. Xamir qizib, suv bug‘ga aylanganda eng yengil komponentlar u bilan birga chiqib ketadi: “yangi” mevali, gulli va spirtli notalar birinchi bo‘lib susayadi, og‘irroq vanil, karamel, sariyog‘ va yong‘oq notalari esa ko‘proq saqlanadi. Bunga qo‘shimcha ravishda pishirishning o‘zi qobiqda kuchli “pishgan non” ta’mini hosil qiladi va u yengil notalarni bosib ketadi. Shuning uchun xom xamirda yoqimli va yetarli tuyulgan miqdor tayyor mahsulotda sezilmay qolishi mumkin, ortiqchasi esa achchiq yoki kimyoviy ta’m beradi.',
          },
          {
            p: 'Ta’mning saqlanishi uch narsaga bog‘liq: harorat va pishirish vaqti (yupqa pechene tez, katta keks uzoq pishadi), massaning namligi va yog‘liligi (yog‘ uchuvchan moddalarni yaxshiroq ushlaydi) hamda aromatizatorning tarkibi va shakli. Ishlab chiqaruvchi pishiriq yoki issiq ishlov uchun mos deb ko‘rsatgan pozitsiyalardan boshlang va natijani har doim tayyor, sovigan mahsulotda baholang.',
          },
          { h2: 'Qaysi massaga, qaysi bosqichda qo‘shiladi' },
          {
            ul: [
              'Bisquit va keks xamiri — aromatizatorni tuxum-shakar yoki yog‘-shakar massasiga qo‘shing, un kiritilishidan oldin: shunda u massa bo‘ylab bir tekis taqsimlanadi va qo‘shimcha aralashtirish kerak bo‘lmaydi.',
              'Qumli xamir va pechene — sariyog‘ yoki margarinni shakar bilan ko‘pirtirish bosqichida; yog‘ fazasi notani ushlab turadi. Yupqa pechene tez pishadi, lekin yuzasi katta — ta’m tez uchadi, shuning uchun barqarorroq profillar ma’qul.',
              'Non va bulochka — suyuq faza (suv, sut) bilan birga, xamir qorishning boshida. Xamirturushli xamirda achish va pishirish uzoq davom etadi, shu sababli yengil notalar ko‘proq yo‘qoladi.',
              'Krem, to‘ldirma va qaymoqli massalar — tayyorlashning oxirida, massa sovigandan keyin. Bu yerda aromatizator issiqlik ko‘rmaydi, shuning uchun kamroq miqdor kerak bo‘ladi va har qanday profil ishlaydi.',
              'Glazur va shakar pomadasi — iliq yoki sovuq massaga, quyishdan oldin. Qaynoq siropga qo‘shsangiz, nota bug‘ bilan chiqib ketadi.',
              'Qovurilgan mahsulotlar (pishiriqlar, xvorost) — xamirga; qizigan yog‘ yuqori harorat beradi, shuning uchun sinovni haqiqiy qovurish rejimida o‘tkazing.',
            ],
          },
          { h2: 'Shakl: suyuq, emulsiya, pasta yoki kukun' },
          {
            ul: [
              'Suyuq aromatizator — dozalash va aralashtirish oson; krem, glazur, to‘ldirma va xamirning suyuq yoki yog‘ fazasi uchun qulay.',
              'Emulsiya va pasta — qovushqoq massalarda (xamir, bisquit) yaxshi taqsimlanadi, ko‘pincha issiqlikda barqarorroq.',
              'Kukun — quruq aralashmalar (premiks, un va shakar asosidagi aralashmalar) uchun; quruq komponentlar bilan birga aralashtiriladi.',
            ],
          },
          {
            p: 'Har bir pozitsiyaning shakli, qadoq variantlari va tavsiya etilgan dozirovka oralig‘i uning katalog kartochkasida ko‘rsatilgan. Boshqa shakl yoki qadoq kerak bo‘lsa, buni narx so‘rovida yozing.',
          },
          { h2: 'Ta’m yo‘nalishlari va katalogdagi pozitsiyalar' },
          {
            ul: [
              'Vanil — pishiriqning asosiy ta’mi: vanil, premium vanil, burbon va fransuz vanili, vanilli zavarnoy krem, sariyog‘-vanil. Vanil turlari haqida alohida maqola bor.',
              'Tayyor pishiriq obrazlari — pechenye, premium pechenye, Mari, Peti-ber va Lotus pechenyesi, tort, maffin, Red Velvet: tayyor mahsulot ta’mini to‘liq beradigan kompozitsiyalar.',
              'Pirog va ziravorli yo‘nalish — olma pirogi, limonli pirog, dolchinli pirog: meva va ziravor bilan “uy pishirig‘i” obrazi.',
              'Non va solod — non, malt (solod): non, krekker va galetlarda pishgan don va xamirturush notasini kuchaytirish uchun.',
              'Sut, karamel, shokolad, yong‘oq va mevali yo‘nalishlar — bisquit, to‘ldirma va kremlar uchun; ular alohida guruhlarda.',
            ],
          },
          {
            p: 'Bitta mahsulotda ikkitadan ortiq yetakchi yo‘nalishni aralashtirmang: vanil + sariyog‘ yoki olma + dolchin kabi juftliklar yaxshi ishlaydi, uch-to‘rt teng nota esa “umumiy shirin” ta’mga aylanadi.',
          },
          { h2: 'Dozirovka va sinov tartibi' },
          {
            ul: [
              'Aromatizatorsiz nazorat namunasini tayyorlang — farqni faqat u bilan solishtirib baholaysiz.',
              'Har bir tanlangan pozitsiyani kartochkadagi oraliqning past, o‘rta va yuqori nuqtasida, bir xil retsept va bir xil pishirish rejimida sinang.',
              'Baholashni mahsulot to‘liq sovigandan keyin o‘tkazing, keyin yana ertasi kuni: pishiriqda ta’m bir kun ichida o‘zgaradi.',
              'Qobiq va mag‘izni alohida tatib ko‘ring — ta’m ularda turlicha saqlanadi.',
              'Namunalarni raqamlar bilan belgilab, “ko‘r” usulda kamida 3–5 kishi bilan baholang.',
              'Tanlangan miqdor va qo‘shish bosqichini texnologik kartaga yozing; un, yog‘ yoki pech almashganda sinovni takrorlang.',
            ],
          },
          { h2: 'Ko‘p uchraydigan xatolar' },
          {
            ul: [
              'Xom xamirni hidlab miqdor tanlash — pishgandan keyin ta’m boshqacha bo‘ladi.',
              'Pechdagi yo‘qotishni “qoplash” uchun miqdorni keskin oshirish — natijada achchiq yoki kimyoviy ta’m qoladi; avval barqarorroq profil yoki boshqa qo‘shish bosqichini sinang.',
              'Krem uchun tanlangan profilni o‘zgartirmasdan xamirga qo‘yish va aksincha.',
              'Aromatizatorni qaynoq siropga yoki issiq massaga oxirgi daqiqada emas, qaynash paytida qo‘shish.',
              'Bir partiyada sinab, to‘g‘ridan-to‘g‘ri katta ishlab chiqarishga o‘tish — avval kichik partiyada takrorlang.',
            ],
          },
          { h2: 'Ko‘p beriladigan savollar' },
          {
            faq: [
              {
                q: 'Qaysi aromatizator pishirgandan keyin ham saqlanadi?',
                a: 'Vanil, sariyog‘, karamel, yong‘oq va tayyor pishiriq obrazlari (pechenye, tort, maffin) pechda yengil mevali va gulli notalarga qaraganda yaxshiroq saqlanadi. Lekin natija retsept, harorat va pishirish vaqtiga bog‘liq, shuning uchun 2–3 ta pozitsiyani o‘z mahsulotingizda sinab ko‘ring.',
              },
              {
                q: 'Pishiriq uchun aromatizator dozirovkasi qancha?',
                a: 'Har bir mahsulot kartochkasida tavsiya etilgan oraliq ko‘rsatilgan. Past chegaradan boshlang, uch xil miqdorni bir xil retseptda solishtiring va tayyor, sovigan mahsulotda baholang. Hisoblash tartibi dozirovka haqidagi alohida maqolada.',
              },
              {
                q: 'Aromatizatorni xamirga qachon qo‘shish kerak?',
                a: 'Bisquit va keksda — tuxum-shakar yoki yog‘-shakar massasiga, un kiritilishidan oldin; qumli xamirda — sariyog‘ni shakar bilan ko‘pirtirishda; nonda — suyuq faza bilan birga. Krem va glazurga esa massa sovigandan keyin qo‘shiladi.',
              },
              {
                q: 'Pishiriq aromatizatorini Toshkentda ulgurji qanday olish mumkin?',
                a: 'GFF Uzbekistan — Gulf Flavours & Fragrances’ning O‘zbekistondagi rasmiy distribyutori. Narx har bir so‘rov bo‘yicha pozitsiya, qadoq va hajmga qarab hisoblanadi. Avval bepul namuna qutisida bir nechta pozitsiyani o‘z retseptingizda sinab ko‘rishingiz mumkin.',
              },
            ],
          },
        ],
        links: [
          { path: '/industries/bakery', label: 'Nonvoyxona va pishiriq uchun aromatizatorlar' },
          { path: '/category/flavours/bakery', label: 'Pishiriq aromatizatorlari: keks, pechene, non, solod' },
          { path: '/blog/pechene-tort-va-solod-aromatizatorlari', label: 'Pechene, tort va solod aromatizatorlari' },
          { path: '/blog/vanilin-va-vanil-ekstrakti-farqi', label: 'Vanilin, vanil ekstrakti va vanil aromatizatori' },
          { path: '/blog/aromatizator-dozirovkasi-qanday-hisoblanadi', label: 'Aromatizator dozirovkasi qanday hisoblanadi' },
          { path: '/samples', label: 'Bepul namuna qutisi' },
          { path: '/quote', label: 'Narx so‘rash' },
        ],
      },
      ru: {
        title: 'Ароматизатор для выпечки: как выбрать',
        description:
          'Как выбрать ароматизатор для выпечки: термостойкость, этап внесения в тесто, крем и глазурь, проверка дозировки, частые ошибки и бесплатные образцы.',
        intro:
          'Ароматизатор для выпечки выбирают по четырём вопросам: какую термообработку проходит изделие (печь, жарка или без нагрева), в какую массу его вносят (тесто, начинка, крем или глазурь), какой нужен вкусовой профиль и при какой дозировке он звучит естественно. Ответ даёт только тест на собственной рецептуре: 2–3 позиции в диапазоне дозировки из карточки продукта, выпеченные рядом с контрольным образцом. Ниже — почему вкус теряется в печи, куда и на каком этапе вносить ароматизатор, чем отличаются формы, какие направления для выпечки есть в каталоге, порядок теста и частые ошибки.',
        blocks: [
          { h2: 'Почему вкус теряется в печи' },
          {
            p: 'Ароматизатор — смесь летучих веществ. Когда тесто нагревается и вода переходит в пар, самые лёгкие компоненты уходят вместе с ним: «свежие» фруктовые, цветочные и спиртовые ноты ослабевают первыми, а более тяжёлые ванильные, карамельные, сливочные и ореховые сохраняются лучше. Кроме того, сама выпечка создаёт в корке сильный вкус «печёного», который перекрывает лёгкие ноты. Поэтому дозировка, которая кажется достаточной в сыром тесте, в готовом изделии может не ощущаться, а избыток даёт горечь или химический привкус.',
          },
          {
            p: 'Сохранность вкуса зависит от трёх факторов: температуры и времени выпечки (тонкое печенье печётся быстро, крупный кекс — долго), влажности и жирности массы (жир лучше удерживает летучие вещества) и состава и формы ароматизатора. Начинайте с позиций, которые производитель рекомендует для выпечки или термообработки, и всегда оценивайте результат на готовом остывшем изделии.',
          },
          { h2: 'В какую массу и на каком этапе вносить' },
          {
            ul: [
              'Бисквитное и кексовое тесто — в яично-сахарную или масляно-сахарную массу до введения муки: так ароматизатор равномерно распределяется и не требует лишнего перемешивания.',
              'Песочное тесто и печенье — на этапе взбивания сливочного масла или маргарина с сахаром; жировая фаза удерживает ноту. Тонкое печенье печётся быстро, но у него большая поверхность — аромат уходит быстрее, поэтому лучше более стабильные профили.',
              'Хлеб и булочки — вместе с жидкой фазой (вода, молоко) в начале замеса. В дрожжевом тесте брожение и выпечка длятся дольше, поэтому лёгкие ноты теряются сильнее.',
              'Кремы, начинки и сливочные массы — в конце приготовления, после остывания. Здесь ароматизатор не нагревается, поэтому нужна меньшая дозировка и подходит любой профиль.',
              'Глазурь и помадка — в тёплую или холодную массу перед нанесением. При внесении в кипящий сироп нота уходит с паром.',
              'Изделия во фритюре (хворост, пончики) — в тесто; горячее масло даёт высокую температуру, поэтому тестируйте в реальном режиме жарки.',
            ],
          },
          { h2: 'Форма: жидкость, эмульсия, паста или порошок' },
          {
            ul: [
              'Жидкий ароматизатор — легко дозировать и смешивать; удобен для кремов, глазурей, начинок и жидкой или жировой фазы теста.',
              'Эмульсия и паста — хорошо распределяются в вязких массах (тесто, бисквит), часто стабильнее при нагреве.',
              'Порошок — для сухих смесей (премиксов, смесей на основе муки и сахара); смешивается с сухими компонентами.',
            ],
          },
          {
            p: 'Форма, варианты фасовки и рекомендуемый диапазон дозировки каждой позиции указаны в её карточке в каталоге. Если нужна другая форма или фасовка, укажите это в запросе цены.',
          },
          { h2: 'Вкусовые направления и позиции каталога' },
          {
            ul: [
              'Ваниль — главный вкус выпечки: ваниль, ваниль премиум-класса, бурбонская и французская ваниль, ванильный заварной крем, сливочно-ванильный. Разнице видов ванили посвящена отдельная статья.',
              'Готовые образы выпечки — печенье, печенье премиум-класса, «Мари», «Пети бёр» и «Лотус», торт, маффин, «Красный бархат»: композиции, которые дают вкус готового изделия целиком.',
              'Пироги и пряности — яблочный пирог, лимонный пирог, пирог с корицей: образ «домашней выпечки» с фруктами и пряностями.',
              'Хлеб и солод — хлеб, солод: усиливают ноту печёного зерна и дрожжей в хлебе, крекерах и галетах.',
              'Молочные, карамельные, шоколадные, ореховые и фруктовые направления — для бисквитов, начинок и кремов; они в отдельных группах каталога.',
            ],
          },
          {
            p: 'Не смешивайте в одном изделии больше двух ведущих направлений: пары вроде «ваниль + сливки» или «яблоко + корица» работают хорошо, а три-четыре равные ноты превращаются в «общий сладкий» вкус.',
          },
          { h2: 'Дозировка и порядок теста' },
          {
            ul: [
              'Приготовьте контрольный образец без ароматизатора — разницу оценивают только в сравнении с ним.',
              'Каждую выбранную позицию проверьте в нижней, средней и верхней точке диапазона из карточки — на одной рецептуре и в одном режиме выпечки.',
              'Оценивайте после полного остывания изделия и ещё раз на следующий день: вкус выпечки меняется в течение суток.',
              'Пробуйте корку и мякиш отдельно — вкус в них сохраняется по-разному.',
              'Пронумеруйте образцы и проведите слепую оценку минимум с 3–5 участниками.',
              'Запишите выбранную дозировку и этап внесения в технологическую карту; при смене муки, жира или печи повторите тест.',
            ],
          },
          { h2: 'Частые ошибки' },
          {
            ul: [
              'Подбирать дозировку по запаху сырого теста — после выпечки вкус другой.',
              'Резко увеличивать дозировку, чтобы «компенсировать» потери в печи, — остаётся горький или химический привкус; сначала попробуйте более стабильный профиль или другой этап внесения.',
              'Ставить в тесто профиль, подобранный для крема, без проверки — и наоборот.',
              'Вносить ароматизатор в кипящий сироп или горячую массу во время варки, а не в конце.',
              'Переходить в большое производство после одной пробной партии — сначала повторите тест на небольшой партии.',
            ],
          },
          { h2: 'Часто задаваемые вопросы' },
          {
            faq: [
              {
                q: 'Какой ароматизатор сохраняется после выпечки?',
                a: 'Ванильные, сливочные, карамельные, ореховые и готовые образы выпечки (печенье, торт, маффин) сохраняются в печи лучше лёгких фруктовых и цветочных нот. Но результат зависит от рецептуры, температуры и времени выпечки, поэтому проверьте 2–3 позиции на своём изделии.',
              },
              {
                q: 'Какая дозировка ароматизатора для выпечки?',
                a: 'В карточке каждого продукта указан рекомендуемый диапазон. Начните с нижней границы, сравните три уровня на одной рецептуре и оценивайте готовое остывшее изделие. Порядок расчёта — в отдельной статье о дозировке.',
              },
              {
                q: 'Когда добавлять ароматизатор в тесто?',
                a: 'В бисквит и кекс — в яично-сахарную или масляно-сахарную массу до введения муки; в песочное тесто — при взбивании масла с сахаром; в хлеб — вместе с жидкой фазой. В кремы и глазури — после остывания массы.',
              },
              {
                q: 'Где купить ароматизаторы для выпечки оптом в Ташкенте?',
                a: 'GFF Uzbekistan — официальный дистрибьютор Gulf Flavours & Fragrances в Узбекистане. Цена рассчитывается по запросу — по позиции, фасовке и объёму. Сначала можно сравнить несколько позиций на своей рецептуре с помощью бесплатного набора образцов.',
              },
            ],
          },
        ],
        links: [
          { path: '/industries/bakery', label: 'Ароматизаторы для хлебобулочных изделий и выпечки' },
          { path: '/category/flavours/bakery', label: 'Ароматизаторы для выпечки: кекс, печенье, хлеб, солод' },
          { path: '/blog/pechene-tort-va-solod-aromatizatorlari', label: 'Ароматизаторы печенья, торта и солода' },
          { path: '/blog/vanilin-va-vanil-ekstrakti-farqi', label: 'Ванилин, ванильный экстракт и ванильный ароматизатор' },
          { path: '/blog/aromatizator-dozirovkasi-qanday-hisoblanadi', label: 'Как рассчитать дозировку ароматизатора' },
          { path: '/samples', label: 'Бесплатный набор образцов' },
          { path: '/quote', label: 'Запросить цену' },
        ],
      },
    },
  },

  /* ------------------------------------------------------------------ 2 */
  {
    slug: 'vanilin-va-vanil-ekstrakti-farqi',
    published: '2026-11-18',
    updated: '2026-12-29',
    text: {
      uz: {
        title: 'Vanilin va vanil ekstrakti: farqi nimada',
        description:
          'Vanilin, etilvanilin, vanil ekstrakti va tayyor vanil aromatizatori farqi: ta’m, issiqqa chidamlilik, narx barqarorligi va mahsulot bo‘yicha tanlov.',
        intro:
          'Qisqa javob: vanil ekstrakti vanil loviyasidan olinadi va yuzlab hid komponentlari hisobiga chuqur, murakkab ta’m beradi, lekin qimmat va narxi beqaror; vanilin — vanil ta’mining asosiy molekulasi, arzon va barqaror, lekin ta’mi soddaroq. Ishlab chiqarishda ko‘pincha uchinchi variant ishlatiladi — tayyor vanil aromatizatori: vanilin va qaymoqli, karamelli yoki yog‘ochli notalar bilan to‘ldirilgan kompozitsiya, u ta’mni bir xil ushlab turadi va dozalash oson. Quyida uch variant farqi, etilvanilin nima, qaysi mahsulotga qaysi biri mos va ularni o‘z retseptingizda qanday solishtirish.',
        blocks: [
          { h2: 'Vanil ekstrakti nima' },
          {
            p: 'Vanil ekstrakti vanil orxideyasining fermentatsiya qilingan loviyalaridan spirtli eritma yordamida olinadi. Unda vanilindan tashqari yuzlab boshqa hid komponentlari bor — shuning uchun ta’mi murakkab, “iliq”, biroz yog‘ochli va qaymoqli bo‘ladi. Kamchiliklari: tabiiy vanil xomashyosi qimmat, hosil va narx yillar bo‘yicha keskin o‘zgaradi, ta’m esa loviyaning kelib chiqishi va partiyasiga qarab farq qiladi.',
          },
          { h2: 'Vanilin nima' },
          {
            p: 'Vanilin — vanil hidining asosiy molekulasi. Uni vanil loviyasidan ham, boshqa xomashyodan sintez yo‘li bilan ham olish mumkin; oziq-ovqat sanoatida ishlatiladigan vanilinning katta qismi aynan sintetik. Sintetik vanilin arzon, barqaror va dozalashga qulay, lekin yolg‘iz o‘zi “tekis”, bir qatlamli vanil ta’mini beradi — ekstraktdagi chuqurlik bo‘lmaydi. Ko‘p miqdorda esa achchiq yoki “dorixonaga xos” nota qoldiradi.',
          },
          { h2: 'Etilvanilin nima' },
          {
            p: 'Etilvanilin — vanilinga yaqin, lekin tabiatda uchramaydigan sintetik molekula. Uning hidi vanilindan bir necha barobar kuchli va biroz shirinroq, shuning uchun u ancha kam miqdorda ishlatiladi. Ikkalasining nisbiy kuchi va yorliqdagi talablarni yetkazib beruvchi hujjatlari bo‘yicha tekshiring.',
          },
          { h2: 'Tayyor vanil aromatizatori — uchinchi variant' },
          {
            p: 'Vanil aromatizatori — vanilinni asos qilib, unga qaymoqli, karamelli, yog‘ochli yoki ziravorli notalarni qo‘shgan tayyor kompozitsiya. U sof vanilinga qaraganda to‘liqroq ta’m beradi, ekstraktga qaraganda esa narxi va ta’mi barqarorroq. Suyuq shakldagi aromatizatorni dozalash va massaga bir tekis aralashtirish oson, profil esa aniq mahsulotga moslab tanlanadi: pishiriq uchun boshqa, muzqaymoq uchun boshqa.',
          },
          { h2: 'Uch variantni solishtirish' },
          {
            ul: [
              'Ta’m chuqurligi: ekstrakt — eng murakkab; vanil aromatizatori — o‘rta, profilga qarab boy; vanilin — eng sodda.',
              'Narx va uning barqarorligi: vanilin va aromatizator — barqaror; ekstrakt — qimmat va hosilga bog‘liq.',
              'Partiyadan partiyaga bir xillik: aromatizator va vanilin — yuqori; ekstrakt — xomashyoga bog‘liq.',
              'Dozalash: suyuq aromatizator — oson; kristall vanilin — eritish yoki quruq aralashmada bir tekis taqsimlash kerak; ekstrakt — ko‘proq miqdor talab qiladi.',
              'Yorliq: “tabiiy vanil ekstrakti”, “tabiiy aromatizator” va “aromatizator” turli tasnifni bildiradi — tarkibga mos yozing.',
            ],
          },
          { h2: 'Mahsulot bo‘yicha tanlov' },
          {
            ul: [
              'Ommabop pishiriq, bisquit, vafli, pechene — vanil aromatizatori yoki vanilin iqtisodiy jihatdan qulay; pechda barqarorroq, sariyog‘li yoki krem notali profillar yaxshi ishlaydi.',
              'Muzqaymoq va sut desertlari — qaymoqli va muzqaymoq profilidagi vanil aromatizatori; sovuqda ta’m sustroq seziladi, baholashni iste’mol haroratida o‘tkazing.',
              'Krem, zavarnoy krem va to‘ldirmalar — “krem” profilli vanil; issiqlik ko‘rmagani uchun nozik notalar ham saqlanadi.',
              'Qandolat, iris va karamel — vanilli iris kabi karamelli vanil profillari.',
              'Premium desertlar — ekstrakt yoki aromatizator bilan ekstraktning kombinatsiyasi chuqurroq ta’m beradi.',
              'Ichimliklar va sutli kokteyllar — oson eriydigan suyuq vanil aromatizatori.',
            ],
          },
          { h2: 'Katalogdagi vanil aromatizatorlari' },
          {
            ul: [
              'Vanil va premium vanil — klassik, universal vanil obrazi pishiriq, sut mahsulotlari, muzqaymoq va qandolat uchun.',
              'Burbon vanili va fransuz vanili — nomlari bilan tanilgan klassik vanil uslublari; desert, muzqaymoq va sut mahsulotlari uchun.',
              'Vanil-qaymoqli, vanil kremi, vanilli sariyog‘li krem, vanilli zavarnoy krem — sut-qaymoqli notalar bilan; krem, to‘ldirma va muzqaymoq uchun.',
              'Vanilli muzqaymoq — tayyor muzqaymoq obrazi.',
              'Sariyog‘-vanil — pishiriq va sut mahsulotlarida sariyog‘ notasi bilan.',
              'Vanilli iris — karamelli talqin qandolat va sut desertlari uchun.',
              'Ziravorli vanil va vanil-yalpiz — o‘ziga xos kombinatsiyalar pishiriq va ichimliklar uchun.',
            ],
          },
          {
            p: 'Saytdagi katalog tayyor aromatizatorlarga ixtisoslashgan: sof kristall vanilin u yerda yo‘q, vanil ta’mi uchun esa yuqoridagi profillar mavjud. Har bir pozitsiyaning shakli, qadoq variantlari va dozirovka oralig‘i uning kartochkasida.',
          },
          { h2: 'O‘z retseptingizda solishtiring' },
          {
            ul: [
              'Bir xil retseptda nazorat namunasi va 2–3 ta variantni tayyorlang (masalan, hozirgi vanilin va ikkita vanil aromatizatori).',
              'Har birini kartochkadagi oraliqning past va o‘rta nuqtasida sinang.',
              'Bir xil sharoitda pishiring yoki muzlating va tayyor mahsulotda baholang.',
              'Namunalarni raqamlab, “ko‘r” usulda tatib ko‘ring: ta’m chuqurligi, shirinlik taassuroti va ta’m qoldig‘ini alohida yozing.',
              'Natijaga qarab ta’m va xarajat o‘rtasidagi muvozanatni tanlang.',
            ],
          },
          { h2: 'Ko‘p beriladigan savollar' },
          {
            faq: [
              {
                q: 'Vanilin va vanil aromatizatori bir narsami?',
                a: 'Yo‘q. Vanilin — bitta molekula, vanil aromatizatori esa vanilin asosidagi tayyor kompozitsiya bo‘lib, unga qaymoqli, karamelli yoki yog‘ochli notalar qo‘shilgan. Shuning uchun aromatizator to‘liqroq ta’m beradi va aniq mahsulotga moslab tanlanadi.',
              },
              {
                q: 'Pishiriq uchun vanilin yaxshimi yoki vanil aromatizatori?',
                a: 'Ikkalasi ham ishlatiladi. Vanilin arzon, lekin ta’mi sodda; vanil aromatizatori to‘liqroq va pechda barqaror profillari bor. Eng to‘g‘ri yo‘l — hozirgi vanilin bilan 2 ta vanil aromatizatorini bir xil retseptda solishtirish.',
              },
              {
                q: 'Etilvanilin vanilindan nimasi bilan farq qiladi?',
                a: 'Etilvanilin — sintetik molekula, hidi vanilindan bir necha barobar kuchli va shirinroq, shuning uchun kamroq miqdor kerak. Tabiatda uchramaydi, yorliqdagi talablarni yetkazib beruvchi hujjatlari bo‘yicha tekshiring.',
              },
              {
                q: 'Toshkentda vanil aromatizatorini ulgurji qayerdan olish mumkin?',
                a: 'GFF Uzbekistan — Gulf Flavours & Fragrances’ning O‘zbekistondagi rasmiy distribyutori, katalogda bir nechta vanil profili bor. Narx so‘rov bo‘yicha hisoblanadi; avval bepul namuna qutisida profillarni o‘z retseptingizda solishtirishingiz mumkin. Halol va boshqa hujjatlar aniq pozitsiya bo‘yicha so‘rovda tasdiqlanadi.',
              },
            ],
          },
        ],
        links: [
          { path: '/category/flavours/sweet', label: 'Shirin aromatizatorlar: vanil, karamel, shokolad' },
          { path: '/industries/bakery', label: 'Pishiriq uchun aromatizatorlar' },
          { path: '/industries/confectionery', label: 'Konditer mahsulotlari uchun aromatizatorlar' },
          { path: '/blog/pishiriq-uchun-aromatizator-qanday-tanlanadi', label: 'Pishiriq uchun aromatizator: qanday tanlash' },
          { path: '/blog/aromatizator-turlari-tabiiy-va-sun-iy', label: 'Aromatizator turlari: tabiiy va sun’iy' },
          { path: '/samples', label: 'Bepul namuna qutisi' },
          { path: '/quote', label: 'Narx so‘rash' },
        ],
      },
      ru: {
        title: 'Ванилин и ванильный экстракт: разница',
        description:
          'Чем отличаются ванилин, этилванилин, ванильный экстракт и готовый ванильный ароматизатор: вкус, термостойкость, стабильность цены и выбор под продукт.',
        intro:
          'Коротко: ванильный экстракт получают из стручков ванили, за счёт сотен ароматических компонентов он даёт глубокий сложный вкус, но дорог и нестабилен в цене; ванилин — основная молекула ванильного вкуса, недорогой и стабильный, но вкус проще. В производстве часто используют третий вариант — готовый ванильный ароматизатор: композицию на основе ванилина, дополненную сливочными, карамельными или древесными нотами, которая держит вкус стабильным и легко дозируется. Ниже — разница трёх вариантов, что такое этилванилин, что подходит какому продукту и как сравнить их на своей рецептуре.',
        blocks: [
          { h2: 'Что такое ванильный экстракт' },
          {
            p: 'Ванильный экстракт получают из ферментированных стручков ванильной орхидеи с помощью спиртового раствора. Кроме ванилина, в нём сотни других ароматических компонентов — поэтому вкус сложный, «тёплый», с древесными и сливочными оттенками. Минусы: натуральное ванильное сырьё дорогое, урожай и цена заметно меняются по годам, а вкус зависит от происхождения и партии стручков.',
          },
          { h2: 'Что такое ванилин' },
          {
            p: 'Ванилин — основная молекула ванильного аромата. Его можно получать как из стручков ванили, так и синтезом из другого сырья; большая часть ванилина в пищевой промышленности — синтетическая. Синтетический ванилин недорог, стабилен и удобен в дозировании, но сам по себе даёт «плоский», однослойный ванильный вкус без глубины экстракта. В избытке он оставляет горьковатую или «аптечную» ноту.',
          },
          { h2: 'Что такое этилванилин' },
          {
            p: 'Этилванилин — синтетическая молекула, близкая к ванилину, но не встречающаяся в природе. Его аромат в несколько раз сильнее и немного слаще, поэтому его используют в гораздо меньшей дозировке. Относительную силу и требования к маркировке сверяйте по документам поставщика.',
          },
          { h2: 'Готовый ванильный ароматизатор — третий вариант' },
          {
            p: 'Ванильный ароматизатор — готовая композиция на основе ванилина с добавлением сливочных, карамельных, древесных или пряных нот. Он даёт более полный вкус, чем чистый ванилин, и более стабильные цену и вкус, чем экстракт. Жидкий ароматизатор легко дозировать и равномерно распределить в массе, а профиль подбирается под конкретный продукт: для выпечки один, для мороженого другой.',
          },
          { h2: 'Сравнение трёх вариантов' },
          {
            ul: [
              'Глубина вкуса: экстракт — самый сложный; ванильный ароматизатор — средний, богатый в зависимости от профиля; ванилин — самый простой.',
              'Цена и её стабильность: ванилин и ароматизатор — стабильны; экстракт — дорог и зависит от урожая.',
              'Однородность от партии к партии: ароматизатор и ванилин — высокая; экстракт — зависит от сырья.',
              'Дозирование: жидкий ароматизатор — просто; кристаллический ванилин нужно растворять или равномерно распределять в сухой смеси; экстракт требует большей дозировки.',
              'Маркировка: «натуральный ванильный экстракт», «натуральный ароматизатор» и «ароматизатор» означают разные классы — указывайте в соответствии с составом.',
            ],
          },
          { h2: 'Выбор под продукт' },
          {
            ul: [
              'Массовая выпечка, бисквит, вафли, печенье — экономически удобны ванильный ароматизатор или ванилин; в печи лучше работают профили со сливочной или кремовой нотой.',
              'Мороженое и молочные десерты — ванильный ароматизатор сливочного или «мороженого» профиля; на холоде вкус ощущается слабее, оценивайте при температуре употребления.',
              'Кремы, заварной крем и начинки — ваниль с «кремовым» профилем; без нагрева сохраняются и тонкие ноты.',
              'Кондитерские изделия, ириски и карамель — карамельные ванильные профили, например ванильная ириска.',
              'Премиальные десерты — экстракт или сочетание ароматизатора с экстрактом дают более глубокий вкус.',
              'Напитки и молочные коктейли — легко растворимый жидкий ванильный ароматизатор.',
            ],
          },
          { h2: 'Ванильные ароматизаторы в каталоге' },
          {
            ul: [
              'Ваниль и ваниль премиум-класса — классический универсальный ванильный образ для выпечки, молочных продуктов, мороженого и кондитерских изделий.',
              'Бурбонская и французская ваниль — классические ванильные стили, известные по названию; для десертов, мороженого и молочных продуктов.',
              'Ванильно-сливочный, ванильный крем, ванильный масляный крем, ванильный заварной крем — со сливочно-молочными нотами; для кремов, начинок и мороженого.',
              'Ванильное мороженое — готовый образ мороженого.',
              'Сливочно-ванильный — со сливочной нотой для выпечки и молочных продуктов.',
              'Ванильная ириска — карамельная трактовка для кондитерских изделий и молочных десертов.',
              'Пряная ваниль и ваниль-мята — необычные сочетания для выпечки и напитков.',
            ],
          },
          {
            p: 'Каталог на сайте специализируется на готовых ароматизаторах: чистого кристаллического ванилина в нём нет, а для ванильного вкуса есть перечисленные профили. Форма, фасовка и диапазон дозировки каждой позиции — в её карточке.',
          },
          { h2: 'Сравните на своей рецептуре' },
          {
            ul: [
              'Приготовьте на одной рецептуре контрольный образец и 2–3 варианта (например, текущий ванилин и два ванильных ароматизатора).',
              'Проверьте каждый в нижней и средней точке диапазона из карточки.',
              'Выпеките или заморозьте в одинаковых условиях и оценивайте готовый продукт.',
              'Пронумеруйте образцы и проведите слепую дегустацию: отдельно отметьте глубину вкуса, ощущение сладости и послевкусие.',
              'По результату выберите баланс между вкусом и затратами.',
            ],
          },
          { h2: 'Часто задаваемые вопросы' },
          {
            faq: [
              {
                q: 'Ванилин и ванильный ароматизатор — это одно и то же?',
                a: 'Нет. Ванилин — одна молекула, а ванильный ароматизатор — готовая композиция на основе ванилина с добавлением сливочных, карамельных или древесных нот. Поэтому ароматизатор даёт более полный вкус и подбирается под конкретный продукт.',
              },
              {
                q: 'Что лучше для выпечки — ванилин или ванильный ароматизатор?',
                a: 'Используют оба. Ванилин дешевле, но вкус у него простой; у ванильного ароматизатора вкус полнее и есть профили, стабильные в печи. Правильнее всего сравнить текущий ванилин с двумя ванильными ароматизаторами на одной рецептуре.',
              },
              {
                q: 'Чем этилванилин отличается от ванилина?',
                a: 'Этилванилин — синтетическая молекула, его аромат в несколько раз сильнее и слаще, чем у ванилина, поэтому нужна меньшая дозировка. В природе он не встречается; требования к маркировке сверяйте по документам поставщика.',
              },
              {
                q: 'Где купить ванильный ароматизатор оптом в Ташкенте?',
                a: 'GFF Uzbekistan — официальный дистрибьютор Gulf Flavours & Fragrances в Узбекистане, в каталоге несколько ванильных профилей. Цена рассчитывается по запросу; сначала можно сравнить профили на своей рецептуре с помощью бесплатного набора образцов. Халяль и другие документы подтверждаются по запросу на конкретную позицию.',
              },
            ],
          },
        ],
        links: [
          { path: '/category/flavours/sweet', label: 'Сладкие ароматизаторы: ваниль, карамель, шоколад' },
          { path: '/industries/bakery', label: 'Ароматизаторы для выпечки' },
          { path: '/industries/confectionery', label: 'Ароматизаторы для кондитерских изделий' },
          { path: '/blog/pishiriq-uchun-aromatizator-qanday-tanlanadi', label: 'Ароматизатор для выпечки: как выбрать' },
          { path: '/blog/aromatizator-turlari-tabiiy-va-sun-iy', label: 'Виды пищевых ароматизаторов' },
          { path: '/samples', label: 'Бесплатный набор образцов' },
          { path: '/quote', label: 'Запросить цену' },
        ],
      },
    },
  },
  /* ------------------------------------------------------------------ 3 */
  {
    slug: 'aromatizator-turlari-tabiiy-va-sun-iy',
    published: '2026-11-18',
    updated: '2026-12-29',
    text: {
      uz: {
        title: 'Aromatizator turlari: tabiiy, tabiiyga o‘xshash va sun’iy',
        description:
          'Aromatizator turlari: tabiiy, tabiiyga o‘xshash va sun’iy; reaksion va tutun aromatizatorlari; suyuq, emulsiya va kukun — qaysi mahsulotga qaysi biri.',
        intro:
          'Oziq-ovqat aromatizatorlari to‘rt belgi bo‘yicha ajratiladi: kelib chiqishi (tabiiy, tabiiyga o‘xshash, sun’iy), olinish texnologiyasi (ekstrakt, kompozitsiya, reaksion va tutun aromatizatori), shakli (suvda yoki moyda eruvchan suyuqlik, emulsiya, pasta, kukun) va qo‘llanish sohasi. Ishlab chiqaruvchi uchun ulardan ikkitasi hal qiluvchi: shakl mahsulot texnologiyasiga mos kelishi kerak, kelib chiqish toifasi esa yorliqda qanday yozilishini belgilaydi. Quyida har bir tur nimani anglatadi, qaysi mahsulotga qaysi biri mos, yetkazib beruvchidan qaysi hujjatlarni so‘rash va namunalarni qanday solishtirish kerak.',
        blocks: [
          { h2: 'Kelib chiqishi bo‘yicha: tabiiy, tabiiyga o‘xshash, sun’iy' },
          {
            ul: [
              'Tabiiy aromatizator — o‘simlik, hayvon yoki mikroorganizm xomashyosidan fizik (ekstraksiya, distillyatsiya), fermentativ yoki mikrobiologik usulda olinadi. Misol: vanil qo‘zoqlaridan olingan ekstrakt, sitrus po‘stlog‘i moyi.',
              'Tabiiyga o‘xshash (tabiatga identik) — kimyoviy sintez bilan olinadi, lekin molekulasi tabiatda uchraydigan modda bilan bir xil. Misol: sintetik vanilin — xuddi shu molekula vanil qo‘zog‘ida ham bor.',
              'Sun’iy — tabiatda hozircha topilmagan molekulalardan iborat. Misol: etilvanilin; u vanilinga o‘xshash, lekin kuchliroq hid beradi.',
            ],
          },
          {
            p: 'Bu tasnif hamma joyda bir xil emas. Masalan, Yevropa Ittifoqining 1334/2008 reglamentida "tabiiyga o‘xshash" toifasi alohida ajratilmaydi — faqat "tabiiy" va qolgan aromatizator moddalari. MDH mamlakatlarida esa yorliqlarda "идентичный натуральному" iborasi hamon uchraydi. Shuning uchun yorliq matnini mahsulot sotiladigan mamlakatning amaldagi me’yorlari va yetkazib beruvchining spetsifikatsiyasi bo‘yicha yozing.',
          },
          {
            p: '"Tabiiy" degani avtomatik ravishda kuchliroq yoki barqarorroq degani emas. Tabiiy aromatizatorlar odatda qimmatroq, ta’mi xomashyo hosiliga qarab partiyadan partiyaga biroz farq qilishi mumkin va issiqlikka sezgirroq bo‘ladi. Sintez yo‘li bilan olingan moddalar tarkibi barqaror va arzonroq. Tanlov yorliq talabi, mahsulot pozitsiyasi va narx byudjetiga bog‘liq.',
          },
          { h2: 'Olinish texnologiyasi bo‘yicha' },
          {
            ul: [
              'Ekstrakt va aroma preparatlari — tabiiy xomashyodan to‘g‘ridan-to‘g‘ri olinadi (vanil ekstrakti, kofe yoki choy ekstrakti). Ta’mi "to‘liq", lekin kuchi va narxi xomashyoga bog‘liq.',
              'Kompozitsion aromatizator — bir necha o‘nlab aroma moddalari erituvchi yoki tashuvchida aralashtirilgan tayyor profil: "qulupnay", "pechene", "qaymoqli karamel". Bozordagi oziq-ovqat aromatizatorlarining katta qismi shu turga kiradi.',
              'Reaksion (termik ishlov) aromatizator — aminokislota va shakarlarni qizdirish (Mayyar reaksiyasi) natijasida hosil bo‘ladi: go‘sht, tovuq, qovurilgan, non va karamel notalari. Bulyon, lapsha, sneklar va souslarda ishlatiladi.',
              'Tutun aromatizatori — yog‘och tutunidan olinadi va dudlangan ta’m beradi: kolbasa, pishloq, chips, souslar.',
            ],
          },
          { h2: 'Shakli bo‘yicha: suyuq, emulsiya, pasta, kukun' },
          {
            ul: [
              'Suvda eruvchan suyuq aromatizator — ichimlik, sirop, sut mahsulotlari va kremlar uchun; suvli fazada tez taqsimlanadi.',
              'Moyda eruvchan suyuq aromatizator — shokolad, glazur, yog‘li to‘ldirmalar, karamel va qovurilgan sneklar uchun. Shokoladga suvli aromatizator qo‘shilsa, massa quyuqlashib qoladi.',
              'Emulsiya — xira (bulutli) ichimliklar va xamir uchun; moyda eriydigan aroma moddalarini suvli muhitda bir tekis ushlab turadi.',
              'Pasta — qovushqoq massalar (xamir, to‘ldirma) uchun; massada bir tekis taqsimlanadi va oqib ketmaydi.',
              'Kukun (purkab quritilgan yoki kapsulalangan) — quruq aralashmalar, premikslar, protein kukunlari, chips ziravorlari uchun. Kapsula uchuvchan komponentlarni saqlashda va issiqlikda yo‘qotishni kamaytiradi.',
            ],
          },
          {
            p: 'Katalogimizdagi oziq-ovqat aromatizatorlarining deyarli hammasi suyuq shaklda; emulsiya va kukun pozitsiyalari ham bor. Har bir pozitsiyaning shakli, qadoq variantlari va tavsiya etilgan dozirovka oralig‘i uning kartochkasida ko‘rsatilgan. Boshqa shakl kerak bo‘lsa, buni narx so‘rovida yozing.',
          },
          { h2: 'Qaysi mahsulotga qaysi tur' },
          {
            ul: [
              'Ichimliklar va siroplar — suvda eruvchan suyuq aromatizator; xira ichimlik uchun emulsiya.',
              'Pishiriq — pech haroratiga chidaydigan profillar; xamirning yog‘li fazasiga yoki tuxum-shakar massasiga qo‘shiladi.',
              'Shokolad, glazur va yog‘li to‘ldirmalar — faqat moyda eruvchan, suvsiz shakl.',
              'Sut mahsulotlari va muzqaymoq — suyuq, sut-qaymoq, mevali va desert profillari.',
              'Quruq aralashmalar, protein va BAA — kukun shakli.',
              'Bulyon, lapsha, souslar va sneklar — reaksion, tutun va ziravor aromatizatorlari, ko‘pincha kukun ko‘rinishida.',
            ],
          },
          { h2: 'Yetkazib beruvchidan nimani so‘rash kerak' },
          {
            ul: [
              'Spetsifikatsiya: aromatizatorning kelib chiqish toifasi, shakli, erituvchi yoki tashuvchi.',
              'Tavsiya etilgan dozirovka oralig‘i va qo‘llanish sohasi (masalan, issiqlik bilan ishlov berish uchun mosligi).',
              'Yaroqlilik muddati va saqlash sharoiti.',
              'Allergenlar haqida ma’lumot va kerak bo‘lsa halol sertifikati — bu hujjatlar mahsulotingiz yorlig‘i va sotuv kanali uchun kerak.',
            ],
          },
          { h2: 'Tanlash tartibi' },
          {
            ul: [
              'Mahsulot texnologiyasini yozing: suvli yoki yog‘li faza, issiqlik bilan ishlov, quruq yoki suyuq massa.',
              'Shu asosda shaklni tanlang, keyin yorliq talabiga qarab kelib chiqish toifasini aniqlang.',
              'Bir yo‘nalishdan 2–3 ta pozitsiyani tanlab, kartochkadagi dozirovka oralig‘ida nazorat namunasi bilan yonma-yon sinang.',
              'Natijani tayyor, sovigan (yoki saqlangan) mahsulotda baholang va tanlangan dozani texnologik kartaga yozing.',
            ],
          },
          { h2: 'Ko‘p beriladigan savollar' },
          {
            faq: [
              {
                q: 'Tabiiy va tabiiyga o‘xshash aromatizator farqi nimada?',
                a: 'Tabiiy aromatizator tabiiy xomashyodan fizik, fermentativ yoki mikrobiologik usulda olinadi. Tabiiyga o‘xshash aromatizator sintez bilan olinadi, lekin uning molekulalari tabiatda uchraydigan moddalar bilan bir xil. Ta’mda farq har doim ham sezilmaydi; farq ko‘proq narx, barqarorlik va yorliqdagi yozuvda bo‘ladi.',
              },
              {
                q: 'Sun’iy aromatizator zararlimi?',
                a: 'Oziq-ovqatda ishlatishga ruxsat etilgan aroma moddalari me’yoriy hujjatlarda belgilanadi va tavsiya etilgan dozada qo‘llanadi. Xavfsizlik moddaning kelib chiqishiga emas, aynan qaysi modda ekaniga va dozasiga bog‘liq. Mahsulotingiz sotiladigan mamlakat talablarini tekshiring va yetkazib beruvchidan hujjat so‘rang.',
              },
              {
                q: 'Qaysi biri yaxshiroq: suyuq yoki kukun aromatizator?',
                a: 'Bu mahsulot texnologiyasiga bog‘liq. Suyuq aromatizator ichimlik, krem va xamirga oson qo‘shiladi; kukun quruq aralashmalar, protein va ziravorlar uchun qulay. Shokolad va yog‘li massalar uchun moyda eruvchan, suvsiz shakl kerak.',
              },
              {
                q: 'Toshkentda oziq-ovqat aromatizatorini qayerdan ulgurji olish mumkin?',
                a: 'GFF Uzbekistan — Gulf Flavours & Fragrances kompaniyasining O‘zbekistondagi rasmiy distribyutori. Narx so‘rov bo‘yicha — pozitsiya, qadoq va hajmga qarab hisoblanadi. Avval bepul namuna qutisi bilan bir nechta pozitsiyani o‘z retseptingizda solishtirish mumkin.',
              },
            ],
          },
        ],
        links: [
          { path: '/category/flavours', label: 'Oziq-ovqat aromatizatorlari katalogi' },
          { path: '/industries', label: 'Qo‘llanish sohalari' },
          { path: '/blog/aromatizator-dozirovkasi-qanday-hisoblanadi', label: 'Aromatizator dozirovkasi qanday hisoblanadi' },
          { path: '/blog/vanilin-va-vanil-ekstrakti-farqi', label: 'Vanilin, vanil ekstrakti va vanil aromatizatori' },
          { path: '/blog/halol-aromatizator-tanlash', label: 'Halol aromatizator: tanlash va hujjatlar' },
          { path: '/blog/tam-va-hid-aromatizator-va-atir-farqi', label: 'Aromatizator va otdushka farqi' },
          { path: '/samples', label: 'Bepul namuna qutisi' },
          { path: '/quote', label: 'Narx so‘rash' },
        ],
      },
      ru: {
        title: 'Виды пищевых ароматизаторов: натуральные и синтетические',
        description:
          'Виды ароматизаторов: натуральные, идентичные натуральным и искусственные; реакционные и коптильные; жидкие, эмульсии, порошки — что для какого продукта.',
        intro:
          'Пищевые ароматизаторы делят по четырём признакам: происхождению (натуральные, идентичные натуральным, искусственные), технологии получения (экстракты, композиции, реакционные и коптильные ароматизаторы), форме (водо- или жирорастворимая жидкость, эмульсия, паста, порошок) и области применения. Для производителя решающих два: форма должна подходить к технологии продукта, а категория происхождения определяет, как ароматизатор указывается на этикетке. Ниже — что означает каждый вид, что подходит для какого продукта, какие документы запросить у поставщика и как сравнивать образцы.',
        blocks: [
          { h2: 'По происхождению: натуральные, идентичные натуральным, искусственные' },
          {
            ul: [
              'Натуральный ароматизатор — получают из растительного, животного или микробного сырья физическими (экстракция, дистилляция), ферментативными или микробиологическими методами. Пример: экстракт из стручков ванили, масло цитрусовой цедры.',
              'Идентичный натуральному — получен химическим синтезом, но его молекулы совпадают с веществами, которые есть в природе. Пример: синтетический ванилин — та же молекула содержится в стручке ванили.',
              'Искусственный — состоит из молекул, не обнаруженных в природе. Пример: этилванилин; он похож на ванилин, но даёт более сильный запах.',
            ],
          },
          {
            p: 'Эта классификация не везде одинакова. Например, в регламенте Евросоюза 1334/2008 категория «идентичные натуральным» отдельно не выделяется — есть «натуральные» и остальные ароматизирующие вещества. В странах СНГ формулировка «идентичный натуральному» по-прежнему встречается на этикетках. Поэтому текст маркировки составляйте по действующим нормам страны продажи и спецификации поставщика.',
          },
          {
            p: '«Натуральный» не значит автоматически более сильный или стабильный. Натуральные ароматизаторы обычно дороже, их вкус может немного меняться от партии к партии в зависимости от урожая сырья, и они чувствительнее к нагреву. Вещества, полученные синтезом, стабильны по составу и дешевле. Выбор зависит от требований к этикетке, позиционирования продукта и бюджета.',
          },
          { h2: 'По технологии получения' },
          {
            ul: [
              'Экстракты и ароматические препараты — получают непосредственно из натурального сырья (экстракт ванили, кофе или чая). Вкус «полный», но сила и цена зависят от сырья.',
              'Композиционный ароматизатор — готовый профиль из десятков ароматических веществ в растворителе или на носителе: «клубника», «печенье», «сливочная карамель». К этому виду относится большая часть пищевых ароматизаторов на рынке.',
              'Реакционный (технологический) ароматизатор — образуется при нагревании аминокислот и сахаров (реакция Майяра): ноты мяса, курицы, жареного, хлеба и карамели. Применяется в бульонах, лапше, снеках и соусах.',
              'Коптильный ароматизатор — получают из древесного дыма, он даёт вкус копчения: колбасы, сыры, чипсы, соусы.',
            ],
          },
          { h2: 'По форме: жидкие, эмульсии, пасты, порошки' },
          {
            ul: [
              'Водорастворимый жидкий ароматизатор — для напитков, сиропов, молочных продуктов и кремов; быстро распределяется в водной фазе.',
              'Жирорастворимый жидкий ароматизатор — для шоколада, глазури, жировых начинок, карамели и жареных снеков. Если добавить в шоколад водный ароматизатор, масса загустеет.',
              'Эмульсия — для мутных (облачных) напитков и теста; удерживает жирорастворимые ароматические вещества равномерно распределёнными в водной среде.',
              'Паста — для вязких масс (тесто, начинки); равномерно распределяется в массе и не растекается.',
              'Порошок (распылительной сушки или инкапсулированный) — для сухих смесей, премиксов, протеина, приправ для чипсов. Капсула защищает летучие компоненты и снижает потери при нагреве.',
            ],
          },
          {
            p: 'Почти все пищевые ароматизаторы в нашем каталоге — жидкие; есть также позиции в форме эмульсии и порошка. Форма, варианты фасовки и рекомендуемый диапазон дозировки каждой позиции указаны в её карточке. Если нужна другая форма, укажите это в запросе цены.',
          },
          { h2: 'Что подходит для какого продукта' },
          {
            ul: [
              'Напитки и сиропы — водорастворимый жидкий ароматизатор; для мутных напитков — эмульсия.',
              'Выпечка — профили, выдерживающие температуру печи; вносят в жировую фазу теста или яично-сахарную массу.',
              'Шоколад, глазурь и жировые начинки — только жирорастворимая безводная форма.',
              'Молочные продукты и мороженое — жидкие сливочно-молочные, фруктовые и десертные профили.',
              'Сухие смеси, протеин и БАД — порошковая форма.',
              'Бульоны, лапша, соусы и снеки — реакционные, коптильные и пряные ароматизаторы, часто в виде порошка.',
            ],
          },
          { h2: 'Что запросить у поставщика' },
          {
            ul: [
              'Спецификацию: категория происхождения, форма, растворитель или носитель.',
              'Рекомендуемый диапазон дозировки и область применения (например, пригодность для термообработки).',
              'Срок годности и условия хранения.',
              'Информацию об аллергенах и при необходимости сертификат халяль — эти документы нужны для этикетки вашего продукта и каналов продаж.',
            ],
          },
          { h2: 'Порядок выбора' },
          {
            ul: [
              'Опишите технологию продукта: водная или жировая фаза, термообработка, сухая или жидкая масса.',
              'На этой основе выберите форму, затем по требованиям к этикетке — категорию происхождения.',
              'Возьмите 2–3 позиции одного направления и сравните их в диапазоне дозировки из карточки рядом с контрольным образцом.',
              'Оценивайте готовый остывший (или выдержанный) продукт и запишите выбранную дозировку в технологическую карту.',
            ],
          },
          { h2: 'Часто задаваемые вопросы' },
          {
            faq: [
              {
                q: 'Чем натуральный ароматизатор отличается от идентичного натуральному?',
                a: 'Натуральный ароматизатор получают из природного сырья физическими, ферментативными или микробиологическими методами. Идентичный натуральному получают синтезом, но его молекулы совпадают с веществами, которые есть в природе. По вкусу разница заметна не всегда; отличаются в основном цена, стабильность и формулировка на этикетке.',
              },
              {
                q: 'Вреден ли искусственный ароматизатор?',
                a: 'Ароматические вещества, разрешённые для пищевых продуктов, определяются нормативными документами и применяются в рекомендуемой дозировке. Безопасность зависит не от происхождения, а от конкретного вещества и его количества. Проверьте требования страны, где продаётся ваш продукт, и запросите документы у поставщика.',
              },
              {
                q: 'Что лучше: жидкий или порошковый ароматизатор?',
                a: 'Зависит от технологии продукта. Жидкий ароматизатор легко вносить в напитки, кремы и тесто; порошок удобен для сухих смесей, протеина и приправ. Для шоколада и жировых масс нужна жирорастворимая безводная форма.',
              },
              {
                q: 'Где купить пищевые ароматизаторы оптом в Ташкенте?',
                a: 'GFF Uzbekistan — официальный дистрибьютор Gulf Flavours & Fragrances в Узбекистане. Цена рассчитывается по запросу — по позиции, фасовке и объёму. Сначала можно сравнить несколько позиций на своей рецептуре с помощью бесплатного набора образцов.',
              },
            ],
          },
        ],
        links: [
          { path: '/category/flavours', label: 'Каталог пищевых ароматизаторов' },
          { path: '/industries', label: 'Отрасли применения' },
          { path: '/blog/aromatizator-dozirovkasi-qanday-hisoblanadi', label: 'Как рассчитать дозировку ароматизатора' },
          { path: '/blog/vanilin-va-vanil-ekstrakti-farqi', label: 'Ванилин, ванильный экстракт и ванильный ароматизатор' },
          { path: '/blog/halol-aromatizator-tanlash', label: 'Халяльный ароматизатор: что проверить' },
          { path: '/blog/tam-va-hid-aromatizator-va-atir-farqi', label: 'Ароматизатор и отдушка: в чём разница' },
          { path: '/samples', label: 'Бесплатный набор образцов' },
          { path: '/quote', label: 'Запросить цену' },
        ],
      },
    },
  },

  /* ------------------------------------------------------------------ 4 */
  {
    slug: 'tam-va-hid-aromatizator-va-atir-farqi',
    published: '2026-11-18',
    updated: '2026-12-30',
    text: {
      uz: {
        title: 'Aromatizator va otdushka farqi: ta’m va hid',
        description:
          'Oziq-ovqat aromatizatori va otdushka farqi: qayerda qo‘llanadi, nega almashtirib bo‘lmaydi va yetkazib beruvchidan qaysi hujjatlarni so‘rash kerak.',
        intro:
          'Qisqa javob: oziq-ovqat aromatizatori ovqat va ichimlikka ta’m va hid beradi va oziq-ovqatda ruxsat etilgan moddalardan tayyorlanadi; otdushka (atir kompozitsiyasi) esa sovun, shampun, krem, yuvish vositalari, shamlar va xona hidlari kabi iste’mol qilinmaydigan mahsulotlarga hid beradi. Nomi bir xil bo‘lsa ham ("qulupnay", "limon") ular turli mahsulotlar va bir-birining o‘rnini bosmaydi: otdushkani ovqatga qo‘shib bo‘lmaydi, oziq-ovqat aromatizatori esa sovun yoki kukunda kutilgan natijani bermaydi. Quyida farqlar, chegaraviy holatlar va yetkazib beruvchidan so‘raladigan hujjatlar.',
        blocks: [
          { h2: 'Asosiy farqlar' },
          {
            ul: [
              'Vazifasi: aromatizator — ovqat ta’mi va hidi; otdushka — buyum, tana yoki xona hidi.',
              'Iste’mol: aromatizator iste’mol qilinadigan mahsulotga qo‘shiladi; otdushka iste’mol qilish uchun mo‘ljallanmagan.',
              'Me’yorlar: aromatizator tarkibi oziq-ovqat qonunchiligi bilan cheklanadi (masalan, Yevropa Ittifoqida 1334/2008 reglamenti, YeOII mamlakatlarida TR TS 029/2012); otdushka uchun mahsulot turiga qarab xavfsiz konsentratsiyani IFRA standartlari belgilaydi.',
              'Shakl: aromatizator suvda yoki moyda eruvchan suyuqlik, emulsiya yoki kukun bo‘ladi; otdushka odatda moyli (moyda eruvchan) suyuqlik.',
              'Doza: katalog kartochkalarida oziq-ovqat aromatizatorlari uchun 0,05–0,3%, otdushkalar uchun 0,3–3% oraliq ko‘rsatilgan; aniq doza retseptda sinab tanlanadi.',
            ],
          },
          { h2: 'Oziq-ovqat aromatizatori qayerda ishlatiladi' },
          {
            p: 'Pishiriq va qandolat, sut mahsulotlari va muzqaymoq, ichimlik va siroplar, souslar, sneklar, go‘sht mahsulotlari, sport ozuqasi va BAA. Tanlashda mahsulot texnologiyasi hal qiladi: issiqlik ishlovi bormi, aromatizator suvli yoki yog‘li fazaga qo‘shiladimi, massa quruqmi yoki suyuq. Shuning uchun bir xil "vanil" profili pishiriq uchun boshqa, krem yoki ichimlik uchun boshqa bo‘lishi mumkin.',
          },
          { h2: 'Otdushka qayerda ishlatiladi' },
          {
            p: 'Shaxsiy parvarish (suyuq va qattiq sovun, shampun, dush geli, krem), maishiy kimyo (idish yuvish vositasi, pol va yuzalarni tozalash vositalari, havo xushboylagichi, diffuzor, sham) va mato parvarishi (kir yuvish kukuni, gel, yumshatgich). Otdushka ishqoriy yoki kislotali muhitda, sirt faol moddalar orasida, yuqori haroratda (sham) hidini saqlashi kerak — bu talablar oziq-ovqat aromatizatoriga qo‘yilmaydi.',
          },
          { h2: 'Nega ularni almashtirib bo‘lmaydi' },
          {
            ul: [
              'Otdushka → ovqat: tarkibida oziq-ovqatda ruxsat etilmagan moddalar bo‘lishi mumkin va u oziq-ovqat xavfsizligi bo‘yicha baholanmagan. Bu xavf va qonunbuzarlik.',
              'Aromatizator → sovun yoki kukun: ovqat uchun yaratilgan kompozitsiya ishqoriy muhitda va sirt faol moddalar orasida o‘zgarishi, tez uchib ketishi yoki rangni o‘zgartirishi mumkin; IFRA bo‘yicha bahosi ham yo‘q.',
              'Hid bir xil eshitilsa ham, xomashyo, erituvchi va hujjatlar to‘plami boshqa — ishlab chiqarishda tekshiruvdan o‘tishda aynan shu hujjatlar so‘raladi.',
            ],
          },
          { h2: 'Nomi bir xil — mahsulot boshqa' },
          {
            p: 'Katalogda bir xil nomli juftliklar bor: "Qulupnay" oziq-ovqat aromatizatori va uy uchun "Qulupnay" otdushkasi, "Shaftoli" aromatizatori va parvarish vositalari uchun "Shaftoli" otdushkasi, "Limon" aromatizatori va maishiy kimyo uchun "Limon" otdushkasi. Buyurtmada nom bilan birga SKU va kategoriyani yozing — shunda adashish bo‘lmaydi.',
          },
          { h2: 'Chegaraviy holatlar' },
          {
            ul: [
              'Tish pastasi, og‘iz chayish vositasi, lab balzami — mahsulot og‘izga tegadi: og‘iz bo‘shlig‘i parvarishi uchun ruxsat etilgan aromatizator kerak; yetkazib beruvchidan buni yozma tasdiqlashni so‘rang.',
              'Kosmetikadagi "sut", "asal", "vanil" hidlari — bu otdushka, oziq-ovqat aromatizatori emas.',
              'Kafe yoki do‘kon zalini hidlantirish — diffuzor uchun otdushka; ovqat hidini beruvchi aromatizator bunga mo‘ljallanmagan.',
              'Ba’zi aroma moddalari (masalan, vanilin, limonen) ikkala sohada ham uchraydi, lekin tozalik va hujjatlarga talab har xil: oziq-ovqat uchun alohida, kosmetika uchun alohida sifat darajasi olinadi.',
            ],
          },
          { h2: 'Yetkazib beruvchidan qaysi hujjatlarni so‘rash kerak' },
          {
            ul: [
              'Aromatizator uchun: "oziq-ovqat aromatizatori" deb yozilgan spetsifikatsiya, shakl va erituvchi, tavsiya etilgan doza, saqlash muddati, allergenlar haqida ma’lumot, kerak bo‘lsa halol sertifikati.',
              'Otdushka uchun: xavfsizlik ma’lumotlari varaqasi (SDS), mahsulot turlari bo‘yicha ruxsat etilgan maksimal konsentratsiya ko‘rsatilgan IFRA sertifikati, yorliq uchun allergenlar ro‘yxati, sham uchun — chaqnash harorati.',
              'Ikkala holatda ham: aynan qaysi mahsulotga mo‘ljallangani yozma ko‘rinishda.',
            ],
          },
          { h2: 'Ko‘p so‘raladigan savollar' },
          {
            faq: [
              {
                q: 'Otdushkani ovqat yoki ichimlikka qo‘shish mumkinmi?',
                a: 'Yo‘q. Otdushka iste’mol qilish uchun mo‘ljallanmagan va oziq-ovqat xavfsizligi bo‘yicha baholanmagan. Ovqat va ichimlik uchun faqat oziq-ovqat aromatizatorini ishlating.',
              },
              {
                q: 'Oziq-ovqat aromatizatorini sovun yoki shamga qo‘shsa bo‘ladimi?',
                a: 'Tavsiya etilmaydi. U ishqoriy muhit, sirt faol moddalar va yuqori harorat uchun yaratilmagan: hid tez yo‘qoladi yoki o‘zgaradi, IFRA bo‘yicha xavfsizlik bahosi ham bo‘lmaydi. Sovun, sham va maishiy kimyo uchun otdushka oling.',
              },
              {
                q: 'Tish pastasi va lab balzami uchun nima kerak?',
                a: 'Og‘izga tegadigan mahsulotlar uchun og‘iz bo‘shlig‘i parvarishida ruxsat etilgan aromatizator kerak. Oddiy kosmetik otdushka bunga mos emas — yetkazib beruvchidan qo‘llanish sohasini yozma tasdiqlashni so‘rang.',
              },
              {
                q: 'Aromatizator va otdushkani qanday bepul sinab ko‘rish mumkin?',
                a: 'Bepul namuna qutisiga 8 tagacha pozitsiya (25, 50 yoki 100 g) qo‘shish mumkin, namunalar 3 ish kuni ichida bepul yetkaziladi. Buyurtmada har bir pozitsiyaning SKU raqami va kategoriyasini tekshiring.',
              },
            ],
          },
        ],
        links: [
          { path: '/category/flavours', label: 'Oziq-ovqat aromatizatorlari' },
          { path: '/category/fragrances', label: 'Otdushka va atir kompozitsiyalari' },
          { path: '/category/fragrances/personal-care', label: 'Shaxsiy parvarish uchun otdushkalar' },
          { path: '/category/fragrances/home-care', label: 'Maishiy kimyo uchun otdushkalar' },
          { path: '/blog/aromatizator-turlari-tabiiy-va-sun-iy', label: 'Aromatizator turlari: tabiiy va sun’iy' },
          { path: '/blog/sovun-uchun-atir-kompozitsiyasi', label: 'Sovun uchun otdushka' },
          { path: '/blog/havo-xushboylagich-va-diffuzor-uchun-otdushka', label: 'Havo xushboylagichi va diffuzor uchun otdushka' },
          { path: '/samples', label: 'Bepul namuna qutisi' },
        ],
      },
      ru: {
        title: 'Ароматизатор и отдушка: в чём разница',
        description:
          'Чем пищевой ароматизатор отличается от отдушки (парфюмерной композиции): где применяют, почему нельзя заменять, какие документы запросить у поставщика.',
        intro:
          'Коротко: пищевой ароматизатор придаёт вкус и аромат еде и напиткам и состоит из веществ, разрешённых для пищевых продуктов; отдушка (парфюмерная композиция) придаёт запах непищевым изделиям — мылу, шампуню, крему, моющим средствам, свечам и ароматам для дома. Даже при одинаковом названии («клубника», «лимон») это разные продукты, и они не взаимозаменяемы: отдушку нельзя добавлять в еду, а пищевой ароматизатор в мыле или порошке не даст нужного результата. Ниже — различия, пограничные случаи и документы, которые стоит запросить у поставщика.',
        blocks: [
          { h2: 'Главные различия' },
          {
            ul: [
              'Назначение: ароматизатор — вкус и аромат пищи; отдушка — запах изделия, тела или помещения.',
              'Употребление: ароматизатор входит в съедобный продукт; отдушка не предназначена для употребления в пищу.',
              'Нормативы: состав ароматизатора ограничен пищевым законодательством (например, регламент ЕС 1334/2008, в странах ЕАЭС — ТР ТС 029/2012); для отдушки безопасную концентрацию в зависимости от типа изделия задают стандарты IFRA.',
              'Форма: ароматизатор бывает водо- или жирорастворимой жидкостью, эмульсией или порошком; отдушка обычно масляная (жирорастворимая) жидкость.',
              'Дозировка: в карточках каталога для пищевых ароматизаторов указан диапазон 0,05–0,3 %, для отдушек — 0,3–3 %; точную дозировку подбирают тестом на рецептуре.',
            ],
          },
          { h2: 'Где применяют пищевой ароматизатор' },
          {
            p: 'Выпечка и кондитерские изделия, молочные продукты и мороженое, напитки и сиропы, соусы, снеки, мясные изделия, спортивное питание и БАД. При выборе решает технология продукта: есть ли термообработка, вносится ароматизатор в водную или жировую фазу, сухая масса или жидкая. Поэтому один и тот же «ванильный» профиль для выпечки и для крема или напитка может быть разным.',
          },
          { h2: 'Где применяют отдушку' },
          {
            p: 'Личная гигиена и уход (жидкое и твёрдое мыло, шампунь, гель для душа, крем), бытовая химия (средства для посуды, пола и поверхностей, освежители воздуха, диффузоры, свечи) и уход за тканями (стиральный порошок, гель, кондиционер для белья). Отдушка должна сохранять запах в щелочной или кислой среде, среди ПАВ, при высокой температуре (свеча) — к пищевому ароматизатору таких требований не предъявляют.',
          },
          { h2: 'Почему их нельзя заменять друг другом' },
          {
            ul: [
              'Отдушка → еда: в ней могут быть вещества, не разрешённые в пищевых продуктах, и она не оценивалась на пищевую безопасность. Это риск и нарушение требований.',
              'Ароматизатор → мыло или порошок: композиция, созданная для пищи, в щелочной среде и среди ПАВ может разрушаться, быстро выветриваться или менять цвет; оценки по IFRA у неё нет.',
              'Даже если запах похож, сырьё, растворитель и комплект документов разные — именно эти документы спрашивают при проверке производства.',
            ],
          },
          { h2: 'Одно название — разные продукты' },
          {
            p: 'В каталоге есть пары с одинаковым названием: пищевой ароматизатор «Клубника» и отдушка «Клубника» для дома, ароматизатор «Персик» и отдушка «Персик» для средств ухода, ароматизатор «Лимон» и отдушка «Лимон» для бытовой химии. В заявке указывайте вместе с названием артикул (SKU) и категорию — так ошибки не будет.',
          },
          { h2: 'Пограничные случаи' },
          {
            ul: [
              'Зубная паста, ополаскиватель, бальзам для губ — продукт контактирует с полостью рта: нужен ароматизатор, допущенный для средств ухода за полостью рта; попросите поставщика подтвердить это письменно.',
              '«Молочные», «медовые», «ванильные» запахи в косметике — это отдушки, а не пищевые ароматизаторы.',
              'Ароматизация зала кафе или магазина — отдушка для диффузора; пищевой ароматизатор для этого не предназначен.',
              'Некоторые ароматические вещества (например, ванилин, лимонен) встречаются в обеих сферах, но требования к чистоте и документам разные: для пищи и для косметики берут разные квалификации.',
            ],
          },
          { h2: 'Какие документы запросить у поставщика' },
          {
            ul: [
              'Для ароматизатора: спецификацию с указанием «пищевой ароматизатор», форму и растворитель, рекомендуемую дозировку, срок годности, информацию об аллергенах, при необходимости — сертификат халяль.',
              'Для отдушки: паспорт безопасности (SDS), сертификат IFRA с максимально допустимой концентрацией по типам изделий, перечень аллергенов для этикетки, для свечей — температуру вспышки.',
              'В обоих случаях: письменное указание, для какого продукта предназначена позиция.',
            ],
          },
          { h2: 'Часто задаваемые вопросы' },
          {
            faq: [
              {
                q: 'Можно ли добавить отдушку в еду или напиток?',
                a: 'Нет. Отдушка не предназначена для употребления в пищу и не оценивалась на пищевую безопасность. Для еды и напитков используйте только пищевой ароматизатор.',
              },
              {
                q: 'Можно ли использовать пищевой ароматизатор в мыле или свечах?',
                a: 'Не рекомендуется. Он не рассчитан на щелочную среду, ПАВ и высокую температуру: запах быстро уходит или меняется, а оценки безопасности по IFRA нет. Для мыла, свечей и бытовой химии берите отдушку.',
              },
              {
                q: 'Что нужно для зубной пасты и бальзама для губ?',
                a: 'Для продуктов, контактирующих с полостью рта, нужен ароматизатор, допущенный для средств ухода за полостью рта. Обычная косметическая отдушка не подходит — попросите поставщика письменно подтвердить область применения.',
              },
              {
                q: 'Как бесплатно протестировать ароматизатор и отдушку?',
                a: 'В бесплатный набор образцов можно добавить до 8 позиций (25, 50 или 100 г), доставка — за 3 рабочих дня, бесплатно. В заявке проверьте артикул (SKU) и категорию каждой позиции.',
              },
            ],
          },
        ],
        links: [
          { path: '/category/flavours', label: 'Пищевые ароматизаторы' },
          { path: '/category/fragrances', label: 'Отдушки и парфюмерные композиции' },
          { path: '/category/fragrances/personal-care', label: 'Отдушки для средств ухода' },
          { path: '/category/fragrances/home-care', label: 'Отдушки для бытовой химии' },
          { path: '/blog/aromatizator-turlari-tabiiy-va-sun-iy', label: 'Виды пищевых ароматизаторов' },
          { path: '/blog/sovun-uchun-atir-kompozitsiyasi', label: 'Отдушка для мыла' },
          { path: '/blog/havo-xushboylagich-va-diffuzor-uchun-otdushka', label: 'Отдушка для освежителя воздуха и диффузора' },
          { path: '/samples', label: 'Бесплатный набор образцов' },
        ],
      },
    },
  },

  /* 2026-noyabr — alohida fayl (blog-articles-2026-11.ts) */
  ...ARTICLES_2026_11,
  ...ARTICLES_2026_11_B,
  ...ARTICLES_2026_11_C,
  ...ARTICLES_2026_11_D,
  ...ARTICLES_2026_11_E,
  ...ARTICLES_2026_11_F,
  ...ARTICLES_2026_11_G,
  ...ARTICLES_2026_11_H,
  ...ARTICLES_2026_11_I,
  ...ARTICLES_2026_11_J,
  ...ARTICLES_2026_11_K,
  ...ARTICLES_2026_11_L,
  ...ARTICLES_2026_11_M,
  ...ARTICLES_2026_11_N,
  ...ARTICLES_2026_12,
  ...ARTICLES_2026_12_B,
  ...ARTICLES_2026_12_C,
  ...ARTICLES_2026_12_D,
  ...ARTICLES_2026_12_E,
  ...ARTICLES_2026_12_F,
  ...ARTICLES_2026_12_G,
  ...ARTICLES_2026_12_H,
  ...ARTICLES_2026_12_I,
  ...ARTICLES_2026_12_J,
  ...ARTICLES_2026_12_K,
  ...ARTICLES_2026_12_L,
  ...ARTICLES_2026_12_M,
  ...ARTICLES_2026_12_N,
  ...ARTICLES_2026_12_O,
  ...ARTICLES_2026_12_P,
];

/**
 * Sayt faqat aromatlarga ixtisoslashgan (2026-12-01, `taxonomy.ts → RETIRED_CATEGORIES`).
 * Mavzusi oziq-ovqat qo'shimchalari, efir moylari yoki xom-ashyo bo'lgan maqolalar
 * noto'g'ri murojaat (letsitin, pektin…) olib kelardi — chop etilmaydi, URL 404.
 */
const RETIRED_ARTICLES = new Set([
  'efir-moylari-ishlab-chiqarish-uchun',
  'quruq-sut-yogli-va-yogsiz-farqi',
  'oziq-ovqat-boyoqlari-tanlash',
  'quyuqlashtiruvchilar-pektin-agar-ksantan',
  'shakar-ornini-bosuvchilar-tanlash',
  'kislotalik-regulyatorlari-limon-kislotasi',
]);

const ARTICLES: BlogArticle[] = ALL_ARTICLES.filter((a) => !RETIRED_ARTICLES.has(a.slug));

export function blogArticles(locale: string): BlogArticle[] {
  return hasBlog(locale) ? ARTICLES : [];
}

export function getArticle(slug: string, locale: string): BlogArticle | undefined {
  return hasBlog(locale) ? ARTICLES.find((a) => a.slug === slug) : undefined;
}

export function allBlogSlugs(): string[] {
  return ARTICLES.map((a) => a.slug);
}

/**
 * Berilgan sahifaga (soha / kategoriya / guruh) havola beradigan maqolalar —
 * teskari ichki havola: maqola → sahifa bor, endi sahifa → maqola ham.
 * `prefix` — `/category/flavours` uchun `/category/flavours/<guruh>` ga
 * havola beruvchilar ham olinadi. Avval aniq mos, keyin yangilari.
 * `path` ro'yxat bo'lsa (mahsulot → guruh → kategoriya) — ro'yxatda oldinroq
 * turgan, ya'ni aniqroq yo'lga havola beruvchi maqola yuqoriroq turadi.
 * Maqolaning mahsulot ro'yxati (`blog-products.ts`) ham havola hisoblanadi.
 */
export function articlesLinkingTo(
  path: string | readonly string[],
  locale: string,
  { prefix = false, limit = 3 }: { prefix?: boolean; limit?: number } = {},
): BlogArticle[] {
  if (!hasBlog(locale)) return [];
  const targets = typeof path === 'string' ? [path] : path;
  const score = (a: BlogArticle): number => {
    const paths = [...a.text[locale].links.map((l) => l.path), ...articleProductPaths(a.slug)];
    const i = targets.findIndex((p) => paths.includes(p));
    if (i >= 0) return (targets.length - i) * 2;
    if (prefix && targets.some((p) => paths.some((x) => x.startsWith(`${p}/`)))) return 1;
    return 0;
  };
  return ARTICLES.map((a) => ({ a, s: score(a) }))
    .filter((x) => x.s > 0)
    .sort((x, y) => y.s - x.s || y.a.published.localeCompare(x.a.published))
    .slice(0, limit)
    .map((x) => x.a);
}

/** Maqoladagi barcha FAQ savol-javoblari (FAQPage JSON-LD uchun) */
export function blogFaq(text: BlogText): BlogFaqItem[] {
  return text.blocks.flatMap((b) => ('faq' in b ? b.faq : []));
}

export function blogText(article: BlogArticle, locale: Locale): BlogText {
  return article.text[hasBlog(locale) ? locale : 'uz'];
}
