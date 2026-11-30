/**
 * BLOG — 2026-noyabr, 13-to‘plam: yalpiz va mentol aromatizatorlari hamda tropik
 * aromatizatorlar (mango, kokos, ananas, marakuyya …).
 * Qoidalar `blog.ts` sarlavhasida: faqat UZ/RU, to‘qilgan raqam/da’vo yo‘q,
 * tibbiy/sog‘liq va’dasi yo‘q, aniq dozirovka — faqat “kartochkadagi oraliq”
 * (aromatizator 0,05–0,3 %, efir moyi 0,01–0,2 %).
 * Ma’lumot katalogdan: “Yalpiz va salqin” (17 aromatizator), yalpiz/evkalipt efir
 * moylari, “Tropik” (20 aromatizator). Tamaki qo‘llanishi ataylab yozilmaydi.
 */

import type { BlogArticle } from './blog';

export const ARTICLES_2026_11_M: BlogArticle[] = [
  /* ------------------------------------------------------------------ 1 */
  {
    slug: 'yalpiz-va-mentol-aromatizatorlari',
    published: '2026-11-30',
    text: {
      uz: {
        title: 'Yalpiz va mentol aromatizatorlari: tanlash',
        description:
          'Qalampir yalpiz, bargli yalpiz, mentol va evkalipt: qandolat, saqich, ichimlik va sut mahsulotlari uchun qaysi biri mos va qanday sinaladi.',
        intro:
          'Yalpiz aromatizatorini tanlashda ikki narsani ajrating: ta’m (yalpizning qaysi turi — o‘tkir qalampir yalpiz yoki yumshoq, shirinroq bargli yalpiz) va salqinlik hissi (mentol qanchalik kuchli “sovutadi”). Keyin mahsulotni hisobga oling: qattiq konfet yuqori haroratda tayyorlanadi, ichimlik kislotali bo‘ladi, sut mahsuloti esa yog‘ va oqsil tufayli aromatni “yutadi”. Shunga qarab ikki-uchta nomzod tanlanadi va past dozadan boshlab sinaladi.',
        blocks: [
          { h2: 'Yalpiz turlari: farqi nimada' },
          {
            ul: [
              'Qalampir yalpiz (Peppermint) — kuchli, toza va o‘tkir, aniq salqinlik bilan. Konfet, draje, shokolad to‘ldirgichi va ichimliklar uchun klassik tanlov.',
              'Bargli yalpiz (Spearmint) — yumshoqroq, shirinroq va “yashilroq”, salqinligi kamroq. Saqich, shirin konfetlar va yumshoq ichimliklar uchun.',
              'Mentol — asosan salqinlik hissi uchun; boshqa yalpiz notalarini kuchaytiradi. Pastilka va “muzdek” effektli qandolat uchun.',
              'Evkalipt — yangi, “dorivor” ohangli nota; pastilka va salqinlik beruvchi konfetlarda yalpiz bilan birga ishlatiladi.',
              'Shirin yalpiz, bog‘ yalpizi va “Pepperita” — yalpizning turli ohanglari: tanlov mahsulotning umumiy ta’m profiliga qarab qilinadi.',
            ],
          },
          { h2: 'Yalpiz kombinatsiyalari' },
          {
            p: 'Yalpiz ko‘pincha yakka emas, juftlikda ishlaydi. Katalogda tayyor kombinatsiyalar ham bor: sitrus va yalpiz, muzdek limon va yalpiz (mojito uslubidagi limonadlar uchun), vanil va yalpiz (muzqaymoq va shirinliklar uchun), tarvuz va yalpiz (konfetlar uchun), yalpizli saqich ta’mi. Shokolad va yalpiz — eng mashhur juftliklardan biri: yalpizli shokolad, to‘ldirgich va muzqaymoq uchun shokolad aromatizatori bilan birga sinab ko‘ring.',
          },
          { h2: 'Qayerda ishlatiladi' },
          {
            ul: [
              'Qandolat: qattiq konfet, pastilka, draje, saqich, shokolad to‘ldirgichi.',
              'Ichimliklar: limonad, muzli choy, salqinlik beruvchi gazli ichimliklar, kokteyl siroplari.',
              'Sut mahsulotlari va muzqaymoq: yalpizli muzqaymoq, sut kokteyli; yalpizli ayron va qatiq kabi mahalliy mahsulotlar uchun bog‘ yalpizi ohangini sinab ko‘ring.',
              'Farmatsevtika yo‘nalishidagi pastilka va konfetlar — bu yerda ta’m va salqinlik balansi ayniqsa muhim.',
            ],
          },
          { h2: 'Aromatizator yoki efir moyi?' },
          {
            p: 'Katalogda qalampir yalpiz, bargli yalpiz va evkalipt efir moylari ham bor. Efir moyi tabiiy va juda konsentrlangan: kartochkadagi oraliq 0,01–0,2 %, aromatizatorniki esa 0,05–0,3 %. Efir moyi “tabiiy” yorliq uchun qulay, lekin partiyadan partiyaga ohangi biroz farq qilishi mumkin; aromatizator esa barqaror profil va kerakli ohangni (masalan, shirinroq yoki salqinroq) beradi.',
          },
          { h2: 'Qanday sinash kerak' },
          {
            ul: [
              'Kartochkadagi oraliqning pastki chegarasidan boshlang: yalpiz kuchli, ortiqcha miqdor tezda “tish pastasi” ta’mini beradi.',
              'Qattiq konfetda aromatizatorni massa biroz sovugandan keyin, quyishdan oldin qo‘shing — yuqori haroratda aromatning bir qismi uchib ketadi.',
              'Salqinlikni bir necha daqiqa davomida baholang: u darhol emas, asta-sekin ochiladi va uzoq saqlanadi.',
              'Sut mahsulotlarida yog‘lilik darajasi har xil bo‘lgan ikki retseptda sinab ko‘ring: yog‘ ko‘p bo‘lsa, odatda ko‘proq aromatizator kerak bo‘ladi.',
            ],
          },
          {
            faq: [
              {
                q: 'Qalampir yalpiz va bargli yalpizning farqi nima?',
                a: 'Qalampir yalpiz kuchliroq va aniq salqinlik beradi; bargli yalpiz yumshoqroq, shirinroq va salqinligi kamroq. Konfet va shokolad uchun ko‘pincha qalampir yalpiz, saqich va yumshoq mahsulotlar uchun bargli yalpiz tanlanadi.',
              },
              {
                q: 'Mentolsiz salqinlik bo‘ladimi?',
                a: 'Salqinlik hissi turli komponentlardan bo‘lishi mumkin. Qaysi aromatizatorda qanday komponent borligi va uning xususiyatlari texnik hujjatda ko‘rsatiladi — so‘rov orqali oling.',
              },
              {
                q: 'Qancha qo‘shish kerak?',
                a: 'Aromatizator kartochkasida 0,05–0,3 %, efir moyida 0,01–0,2 % oraliq ko‘rsatilgan. Pastki chegaradan boshlab o‘z retseptingizda bir nechta darajani solishtiring.',
              },
              {
                q: 'Namuna olsa bo‘ladimi?',
                a: 'Ha. Bepul namuna qutisiga 8 tagacha pozitsiya qo‘shing: bir nechta yalpiz turini yonma-yon solishtirish qulay.',
              },
            ],
          },
        ],
        links: [
          { path: '/category/flavours/mint-cool', label: 'Yalpiz va salqin aromatizatorlar katalogi' },
          { path: '/industries/confectionery', label: 'Qandolat mahsulotlari uchun aromatizatorlar' },
          { path: '/industries/beverages', label: 'Ichimliklar uchun aromatizatorlar' },
          { path: '/samples', label: 'Bepul namuna qutisi' },
          { path: '/quote', label: 'Narx va texnik ma’lumot so‘rash' },
        ],
      },
      ru: {
        title: 'Мятные ароматизаторы и ментол: как выбрать',
        description:
          'Перечная и курчавая мята, ментол, эвкалипт: что подходит для кондитерки, жевательной резинки, напитков и молочной продукции и как проверить.',
        intro:
          'Выбирая мятный ароматизатор, разделите две вещи: вкус (какая мята — резкая перечная или мягкая, более сладкая курчавая) и ощущение холода (насколько сильно «холодит» ментол). Затем учтите продукт: леденец готовят при высокой температуре, напиток кислый, а молочный продукт за счёт жира и белка «гасит» аромат. По этим признакам выбирают два-три кандидата и проверяют, начиная с низкой дозировки.',
        blocks: [
          { h2: 'Виды мяты: в чём разница' },
          {
            ul: [
              'Перечная мята (Peppermint) — сильная, чистая и резкая, с выраженным холодком. Классический выбор для леденцов, драже, шоколадных начинок и напитков.',
              'Курчавая мята (Spearmint) — мягче, слаще и «зеленее», холодит меньше. Для жевательной резинки, сладких конфет и мягких напитков.',
              'Ментол — в первую очередь для ощущения холода; усиливает другие мятные ноты. Для пастилок и кондитерки с эффектом «ледяной свежести».',
              'Эвкалипт — свежая нота с «аптечным» оттенком; используется в пастилках и освежающих конфетах вместе с мятой.',
              'Сладкая мята, садовая мята и «Pepperita» — разные оттенки мяты: выбор зависит от общего вкусового профиля продукта.',
            ],
          },
          { h2: 'Мятные сочетания' },
          {
            p: 'Мята часто работает не одна, а в паре. В каталоге есть и готовые сочетания: цитрус с мятой, ледяной лимон с мятой (для лимонадов в стиле мохито), ваниль с мятой (для мороженого и десертов), арбуз с мятой (для конфет), вкус мятной жевательной резинки. Шоколад и мята — одна из самых популярных пар: для мятного шоколада, начинок и мороженого проверяйте мятный ароматизатор вместе с шоколадным.',
          },
          { h2: 'Где применяется' },
          {
            ul: [
              'Кондитерка: леденцы, пастилки, драже, жевательная резинка, шоколадные начинки.',
              'Напитки: лимонады, холодный чай, освежающие газированные напитки, сиропы для коктейлей.',
              'Молочная продукция и мороженое: мятное мороженое, молочные коктейли; для местных продуктов вроде айрана и катыка с мятой попробуйте оттенок садовой мяты.',
              'Пастилки и конфеты фармацевтического направления — здесь особенно важен баланс вкуса и холодка.',
            ],
          },
          { h2: 'Ароматизатор или эфирное масло?' },
          {
            p: 'В каталоге есть также эфирные масла перечной мяты, курчавой мяты и эвкалипта. Эфирное масло натуральное и очень концентрированное: диапазон в карточке 0,01–0,2 %, у ароматизатора — 0,05–0,3 %. Эфирное масло удобно для «натуральной» маркировки, но его оттенок может немного отличаться от партии к партии; ароматизатор даёт стабильный профиль и нужный оттенок (например, слаще или холоднее).',
          },
          { h2: 'Как проверить' },
          {
            ul: [
              'Начинайте с нижней границы диапазона из карточки: мята сильная, избыток быстро даёт вкус «зубной пасты».',
              'В леденцы вносите ароматизатор, когда масса немного остынет, перед отливкой — при высокой температуре часть аромата улетучивается.',
              'Холодок оценивайте в течение нескольких минут: он раскрывается не сразу и держится долго.',
              'В молочной продукции проверьте две рецептуры с разной жирностью: при большем жире ароматизатора обычно нужно больше.',
            ],
          },
          {
            faq: [
              {
                q: 'Чем перечная мята отличается от курчавой?',
                a: 'Перечная мята сильнее и даёт выраженный холодок; курчавая мягче, слаще и холодит меньше. Для конфет и шоколада чаще выбирают перечную мяту, для жевательной резинки и мягких продуктов — курчавую.',
              },
              {
                q: 'Бывает ли холодок без ментола?',
                a: 'Ощущение холода могут давать разные компоненты. Какие компоненты есть в конкретном ароматизаторе и каковы их свойства, указано в технической документации — запросите её.',
              },
              {
                q: 'Сколько добавлять?',
                a: 'В карточке ароматизатора указан диапазон 0,05–0,3 %, эфирного масла — 0,01–0,2 %. Начните с нижней границы и сравните несколько уровней в своей рецептуре.',
              },
              {
                q: 'Можно получить образец?',
                a: 'Да. Добавьте до 8 позиций в бесплатный набор образцов: удобно сравнить несколько видов мяты рядом.',
              },
            ],
          },
        ],
        links: [
          { path: '/category/flavours/mint-cool', label: 'Каталог мятных и освежающих ароматизаторов' },
          { path: '/industries/confectionery', label: 'Ароматизаторы для кондитерских изделий' },
          { path: '/industries/beverages', label: 'Ароматизаторы для напитков' },
          { path: '/samples', label: 'Бесплатный набор образцов' },
          { path: '/quote', label: 'Запросить цену и документацию' },
        ],
      },
    },
  },

  /* ------------------------------------------------------------------ 2 */
  {
    slug: 'tropik-aromatizatorlar-mango-kokos',
    published: '2026-11-30',
    text: {
      uz: {
        title: 'Tropik aromatizatorlar: mango va kokos',
        description:
          'Mango, kokos, ananas, marakuyya, lichi va gvayava aromatizatorlari: ichimlik, sut mahsulotlari, muzqaymoq va qandolat uchun qanday tanlash va sinash.',
        intro:
          'Tropik aromatizator tanlashda avval mevaning aniq “qiyofasini” belgilang: pishgan va shirin mango kerakmi yoki nordon, yashil mango; yangi kokos suvi ohangimi yoki qaymoqli kokos. Keyin mahsulot sharoitini hisobga oling — ichimlikdagi kislota, sut mahsulotidagi yog‘, pishiriqdagi harorat aromatning ochilishiga ta’sir qiladi. Bir nechta yaqin variantni o‘z retseptingizda yonma-yon sinash eng tez yo‘l.',
        blocks: [
          { h2: 'Mango: bir nechta ohang' },
          {
            ul: [
              'Mango — muvozanatli, universal mango ta’mi; ichimlik, sut mahsulotlari, muzqaymoq va qandolat uchun.',
              'Pishgan mango — shirinroq va “to‘liqroq”; nektar, yogurt va muzqaymoqda yaxshi ochiladi.',
              'Mango Alphonso — boy, qaymoqsimon mango ohangi; premium sut mahsulotlari va ichimliklar uchun.',
              'Yashil mango — nordon, yashil nota; sous, chatni va sneklarda ham ishlatiladi.',
              'Mango va marakuyya — tayyor juftlik: marakuyyaning nordonligi mangoni yorqinroq qiladi.',
            ],
          },
          { h2: 'Kokos va boshqa tropik mevalar' },
          {
            p: 'Kokos aromatizatori pishiriq, qandolat, sut mahsulotlari va muzqaymoqda ishlatiladi; qaymoqli kokos esa sut ichimliklari va muzqaymoq uchun yumshoqroq, sutsimon ohang beradi. Katalogda ananas va shirin ananas (konserva va ichimliklar uchun), papayya, jekfrut, gvayava, karambola, pitayya (ajdar mevasi), lichi, marakuyya, “Tropik mevalar” va “Tutti-frutti” aralashmalari, pina-kolada va kokos-olcha (Cococherry) ham bor.',
          },
          { h2: 'Qayerda ishlatiladi' },
          {
            ul: [
              'Ichimliklar: sharbatli ichimliklar, limonadlar, muzli choy, energetik ichimliklar.',
              'Sut mahsulotlari: mevali yogurt, sut kokteyli, ichimlik yogurtlari.',
              'Muzqaymoq va sorbet: mango, kokos, marakuyya — eng ko‘p so‘raladigan tropik ta’mlar qatorida.',
              'Qandolat va pishiriq: marmelad, konfet, kokosli pechene, to‘ldirgichlar.',
            ],
          },
          { h2: 'Rang va kislotalilik bilan muvozanat' },
          {
            p: 'Tropik mahsulotni iste’molchi avval rangiga qarab baholaydi: mango sariq-to‘q sariq, marakuyya sariq, pitayya pushti bo‘lishi kutiladi. Shuning uchun aromatizator bo‘yoq bilan birga tanlanadi (masalan, beta-karotin — mango uchun). Kislotalilik ham muhim: limon kislotasi mango, ananas va marakuyyaning “sharbatliligini” oshiradi, lekin ortiqcha kislota kokos va qaymoqli notalarni bo‘g‘adi.',
          },
          { h2: 'Qanday sinash kerak' },
          {
            ul: [
              'Kartochkadagi 0,05–0,3 % oraliqdan foydalaning: ichimlikda odatda pastki, yog‘li sut mahsulotlarida yuqoriroq darajalar sinaladi.',
              'Pishiriqda (masalan, kokosli pechene) issiqlikka chidamlilikni pishirilgan namunada tekshiring — xamirda emas.',
              'Ichimlikni tayyorlangan kuni va bir necha kun saqlangandan keyin solishtiring: tropik notalar vaqt o‘tib o‘zgarishi mumkin.',
              'Ikkita yaqin variantni (masalan, “Mango” va “Pishgan mango”) bir xil asosda, ko‘r usulda baholang.',
            ],
          },
          {
            faq: [
              {
                q: 'Qaysi mango aromatizatorini tanlash kerak?',
                a: 'Universal mahsulot uchun “Mango”, shirinroq va to‘liqroq ta’m uchun “Pishgan mango” yoki “Mango Alphonso”, nordon va sho‘r mahsulotlar uchun “Yashil mango”. Ikki-uchtasini namuna sifatida olib, o‘z retseptingizda solishtiring.',
              },
              {
                q: 'Kokos aromatizatori pishiriqqa chidaydimi?',
                a: 'Issiqlikka chidamlilik aromatizatorga va retseptga bog‘liq. Pishirilgan namunada tekshiring va kerak bo‘lsa miqdorni oshiring; texnik ma’lumotni so‘rov orqali oling.',
              },
              {
                q: 'Tropik ichimlikka qanday rang mos?',
                a: 'Mango va marakuyya uchun ko‘pincha sariq-to‘q sariq tuslar (masalan, beta-karotin) tanlanadi. Bo‘yoqni aromatizator bilan birga, yakuniy retseptda sinab ko‘ring.',
              },
              {
                q: 'Namunalarni qanday olaman?',
                a: 'Bepul namuna qutisiga 8 tagacha pozitsiya qo‘shing — bir nechta tropik ta’mni birdaniga sinab ko‘rish qulay.',
              },
            ],
          },
        ],
        links: [
          { path: '/category/flavours/tropical', label: 'Tropik aromatizatorlar katalogi' },
          { path: '/industries/beverages', label: 'Ichimliklar uchun aromatizatorlar' },
          { path: '/industries/icecream', label: 'Muzqaymoq uchun aromatizatorlar' },
          { path: '/samples', label: 'Bepul namuna qutisi' },
          { path: '/quote', label: 'Narx va texnik ma’lumot so‘rash' },
        ],
      },
      ru: {
        title: 'Тропические ароматизаторы: манго, кокос',
        description:
          'Ароматизаторы манго, кокос, ананас, маракуйя, личи и гуава: как выбрать и проверить для напитков, молочной продукции, мороженого и кондитерки.',
        intro:
          'Выбирая тропический ароматизатор, сначала определите точный «образ» фрукта: нужен спелый сладкий манго или кислый зелёный; свежая нота кокосовой воды или сливочный кокос. Затем учтите условия продукта — кислота в напитке, жир в молочном продукте, температура при выпечке влияют на раскрытие аромата. Самый быстрый путь — проверить несколько близких вариантов рядом в своей рецептуре.',
        blocks: [
          { h2: 'Манго: несколько оттенков' },
          {
            ul: [
              'Манго — сбалансированный, универсальный вкус манго; для напитков, молочной продукции, мороженого и кондитерки.',
              'Спелый манго — слаще и «полнее»; хорошо раскрывается в нектарах, йогуртах и мороженом.',
              'Манго Альфонсо — насыщенный, сливочный оттенок манго; для премиальной молочной продукции и напитков.',
              'Зелёный манго — кислая, зелёная нота; используется также в соусах, чатни и снеках.',
              'Манго с маракуйей — готовая пара: кислинка маракуйи делает манго ярче.',
            ],
          },
          { h2: 'Кокос и другие тропические фрукты' },
          {
            p: 'Ароматизатор кокоса применяют в выпечке, кондитерке, молочной продукции и мороженом; сливочный кокос даёт более мягкий, молочный оттенок для молочных напитков и мороженого. В каталоге также есть ананас и сладкий ананас (для консервов и напитков), папайя, джекфрут, гуава, карамбола, питахайя (драконий фрукт), личи, маракуйя, смеси «Тропические фрукты» и «Тутти-фрутти», пина колада и кокос-вишня (Cococherry).',
          },
          { h2: 'Где применяется' },
          {
            ul: [
              'Напитки: сокосодержащие напитки, лимонады, холодный чай, энергетики.',
              'Молочная продукция: фруктовые йогурты, молочные коктейли, питьевые йогурты.',
              'Мороженое и сорбеты: манго, кокос, маракуйя — среди самых востребованных тропических вкусов.',
              'Кондитерка и выпечка: мармелад, конфеты, кокосовое печенье, начинки.',
            ],
          },
          { h2: 'Баланс с цветом и кислотностью' },
          {
            p: 'Тропический продукт покупатель сначала оценивает по цвету: от манго ждут жёлто-оранжевого, от маракуйи — жёлтого, от питахайи — розового. Поэтому ароматизатор выбирают вместе с красителем (например, бета-каротин для манго). Важна и кислотность: лимонная кислота усиливает «сочность» манго, ананаса и маракуйи, но избыток кислоты глушит кокосовые и сливочные ноты.',
          },
          { h2: 'Как проверить' },
          {
            ul: [
              'Используйте диапазон из карточки 0,05–0,3 %: в напитках обычно проверяют нижние уровни, в жирной молочной продукции — более высокие.',
              'В выпечке (например, кокосовом печенье) термостабильность проверяйте на испечённом образце, а не в тесте.',
              'Напиток сравните в день приготовления и через несколько дней хранения: тропические ноты со временем могут меняться.',
              'Два близких варианта (например, «Манго» и «Спелый манго») оценивайте на одной основе вслепую.',
            ],
          },
          {
            faq: [
              {
                q: 'Какой ароматизатор манго выбрать?',
                a: 'Для универсального продукта — «Манго», для более сладкого и полного вкуса — «Спелый манго» или «Манго Альфонсо», для кислых и солёных продуктов — «Зелёный манго». Возьмите два-три варианта в образцы и сравните в своей рецептуре.',
              },
              {
                q: 'Выдерживает ли кокосовый ароматизатор выпечку?',
                a: 'Термостабильность зависит от ароматизатора и рецептуры. Проверьте на испечённом образце и при необходимости увеличьте дозировку; техническую информацию запросите у нас.',
              },
              {
                q: 'Какой цвет подходит тропическому напитку?',
                a: 'Для манго и маракуйи чаще выбирают жёлто-оранжевые оттенки (например, бета-каротин). Проверяйте краситель вместе с ароматизатором в финальной рецептуре.',
              },
              {
                q: 'Как получить образцы?',
                a: 'Добавьте до 8 позиций в бесплатный набор образцов — удобно проверить сразу несколько тропических вкусов.',
              },
            ],
          },
        ],
        links: [
          { path: '/category/flavours/tropical', label: 'Каталог тропических ароматизаторов' },
          { path: '/industries/beverages', label: 'Ароматизаторы для напитков' },
          { path: '/industries/icecream', label: 'Ароматизаторы для мороженого' },
          { path: '/samples', label: 'Бесплатный набор образцов' },
          { path: '/quote', label: 'Запросить цену и документацию' },
        ],
      },
    },
  },
];
