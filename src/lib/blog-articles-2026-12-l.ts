/**
 * BLOG — 2026-dekabr, 12-to‘plam: uzum, anor va tut aromatizatorlari
 * (“ароматизатор винограда / граната”; umumiy “mevali va rezavor” maqolasidan
 * farqli niyat: aniq mevalar, ichimlik, kompot, qandolat va anor souslari) hamda
 * pechene, tort va solod aromatizatorlari (“ароматизатор печенья / солода”;
 * “pishiriq uchun aromatizator tanlash” maqolasidan farqli niyat: pishiriq
 * ta’mining o‘zi — muzqaymoq, sut deserti, ichimlik va sneklarda ham).
 * Faqat umumiy soha bilimi va katalogdagi faol (flavours) pozitsiyalar.
 * Aniq dozirovka — faqat “mahsulot kartochkasidagi oraliq”; halol/sertifikat —
 * aniq pozitsiya bo‘yicha so‘rov orqali (katalogdagi `features` shablon — §4.16,
 * matnda da’vo sifatida ishlatilmaydi). Sog‘liq bo‘yicha va’dalar yo‘q.
 */

import type { BlogArticle } from './blog';

export const ARTICLES_2026_12_L: BlogArticle[] = [
  /* ------------------------------------------------------------------ 1 */
  {
    slug: 'uzum-anor-va-tut-aromatizatorlari',
    published: '2026-12-25',
    text: {
      uz: {
        title: 'Uzum, anor va tut aromatizatori: qanday tanlash',
        description:
          'Uzum (oq, qizil, qora, Konkord), anor va tut aromatizatori: profillar farqi, ichimlik, kompot, qandolat va souslarda qo‘llash, dozani sinash, xatolar.',
        intro:
          'Uzum, anor va tut aromatizatori ichimlik, kompot, marmelad, sut deserti va souslarga shu mevalarning tanish ta’mini beradi. To‘g‘ri tanlash tartibi: avval iste’molchi qaysi talqinni kutishini aniqlang (yangi uzilgan oq uzum, to‘q qora uzum, “konfetli” Konkord, shirin-nordon anor yoki asalga moyil tut), keyin 2–3 ta profilni o‘z asosingizda — haqiqiy kislotalik, shakar va rang bilan — yonma-yon solishtiring va mahsulot kartochkasidagi dozirovka oralig‘ida tayyor mahsulotni baholang. Quyida profillar farqi, qo‘llash sohalari, kislota va rang bilan muvozanat, sinov tartibi va ko‘p uchraydigan xatolar.',
        blocks: [
          { h2: 'Nega bu mevalarda talab yuqori' },
          {
            p: 'Uzum, anor va tut O‘zbekistonda har bir oilaga tanish: ularni yangi holda yeyishadi, sharbat, kompot, murabbo va sous qilishadi. Bu ishlab chiqaruvchi uchun ham imkoniyat, ham qiyinchilik. Imkoniyat — iste’molchi bu ta’mlarni yaxshi ko‘radi va tanlaydi. Qiyinchilik — u haqiqiy meva qanday bo‘lishini aniq biladi, shuning uchun “sun’iy” yoki “dorixonaga o‘xshash” nota darhol seziladi.',
          },
          {
            p: 'Aromatizator bu yerda ikki vazifani bajaradi. Birinchisi — sharbat yoki konsentrat yo‘q yoki oz bo‘lgan mahsulotga (gazli ichimlik, karamel, jele) meva obrazini berish. Ikkinchisi — sharbat bor mahsulotda pasterizatsiya va saqlash paytida susaygan notani tiklash hamda partiyadan partiyaga ta’mni bir xil ushlab turish. Aromatizator sharbatning tarkibiy o‘rnini bosmaydi — u faqat ta’m va hid beradi.',
          },
          { h2: 'Katalogdagi profillar' },
          {
            ul: [
              'Uzum — umumiy, “o‘rtacha” uzum obrazi; ichimlik, qandolat va sut mahsulotlari uchun universal boshlanish nuqtasi.',
              'Oq uzum — yengil, toza va biroz “yashil” nota; och rangli limonad, gazli suv, jele va sorbet uchun.',
              'Qizil uzum — shirinroq, rezavorga moyil profil; kompot, nektar uslubidagi ichimlik va marmelad uchun.',
              'Qora uzum — to‘q, to‘liq va biroz “po‘stloqli” nota; to‘q rangli ichimlik, konfet va rezavor mikslari uchun.',
              'Konkord uzumi — amerikacha uzum navi obrazi: yorqin, shirin, konfetga xos; ko‘pchilik uni “uzumli konfet” yoki “uzumli soda” ta’mi sifatida taniydi.',
              'Anor — shirin-nordon, yorqin va biroz burishtiruvchi nota; ichimlik, sous, marmelad va karamel uchun.',
              'Tut — shirin, yumshoq, asal va qora rezavor tomonga moyil profil; sut desertlari, ichimlik va qandolat uchun.',
            ],
          },
          {
            p: 'Tanlovni meva nomidan emas, tasvirdan boshlang. Mahsulotingiz qanday tuyulishi kerakligini so‘z bilan yozing: “yangi uzilgan oq uzum, nordonroq, sharob notasisiz” yoki “pishgan qora tut, murabbo kabi”. Bu tavsif namunalarni solishtirishda mezon bo‘ladi va jamoadagi texnolog, marketolog va xaridchi bir xil narsani nazarda tutishiga yordam beradi.',
          },
          { h2: 'Qaysi mahsulotda qaysi profil' },
          {
            ul: [
              'Gazli ichimlik va limonad — oq uzum, Konkord va anor eng ko‘p ishlatiladi; kislotali va karbonatlangan muhitda mevali nota tez va yorqin ochiladi.',
              'Sharbatli ichimlik, nektar uslubidagi mahsulot va kompot — qizil va qora uzum, anor; pasterizatsiyadan keyin susaygan notani tiklash uchun.',
              'Marmelad, jele, karamel va konfet — Konkord, qora uzum va anor; issiq massaga qo‘shiladigan bosqichni hisobga oling.',
              'Yogurt, sutli ichimlik va tvorog desertlari — tut, qizil uzum; sut asosi o‘tkir nordon notalarni yumshatadi.',
              'Muzqaymoq va sorbet — to‘liq, pishgan talqinlar; sovuqda ta’m sustroq seziladi, baholashni iste’mol haroratida o‘tkazing.',
              'Souslar va zapravkalar — anor; go‘sht va salat uchun shirin-nordon souslarda meva notasini qo‘llab-quvvatlaydi, lekin sousning nordonligi asosiy ingredientlardan keladi.',
            ],
          },
          { h2: 'Kislota, shakar va rang bilan muvozanat' },
          {
            p: 'Mevali ta’m faqat aromatizatordan iborat emas: tabiiy mevada xushbo‘y moddalar shakar va kislota bilan birga keladi. Kislota bo‘lmasa, eng yaxshi uzum yoki anor aromatizatori ham “bo‘sh” yoki parfyumga o‘xshash tuyuladi. Amaliy qoidalar:',
          },
          {
            ul: [
              'Uzum profillari uchun vino kislotasi yoki limon kislotasi bilan yumshoq nordonlik tabiiyroq natija beradi; nordonlikni oshirsangiz, aromatizator miqdorini qayta baholang.',
              'Anor nordonlikni yaxshi ko‘taradi: shirin-nordon muvozanat topilmasa, anor notasi siropga o‘xshab qoladi.',
              'Tut — eng shirin profil; kislota juda ko‘p bo‘lsa, uning asalga moyil notasi yo‘qoladi.',
              'Rang ta’mni qanday qabul qilinishiga bevosita ta’sir qiladi: to‘q binafsha rang qora uzum va tut bilan, qizil rang anor bilan, och sariq-yashil rang oq uzum bilan bog‘lanadi. Rang va ta’m mos kelmasa, iste’molchi ta’mni “noto‘g‘ri” deb biladi.',
            ],
          },
          {
            p: 'Ko‘pincha mevali ta’m “sust” bo‘lishiga aromatizator emas, aynan kislota va shirinlik muvozanati sabab bo‘ladi. Shuning uchun miqdorni oshirishdan oldin shu ikkisini sozlab ko‘ring.',
          },
          { h2: 'Juftliklar: kombinatsiyalar' },
          {
            ul: [
              'Uzum + olma — yumshoq, “oilaviy” kompot va sharbatli ichimlik obrazi.',
              'Anor + olcha yoki malina — to‘qroq, rezavorli shirin-nordon profil.',
              'Anor + yalpiz — yozgi limonad va sovuq choy uchun salqin kombinatsiya.',
              'Tut + qulupnay yoki qora qarag‘at — yogurt va muzqaymoq uchun rezavor miks.',
              'Oq uzum + laym — yengil gazli ichimlik uchun yangi va nordon talqin.',
            ],
          },
          {
            p: 'Asosiy nota bitta bo‘lsin, ikkinchisi uni to‘ldirsin. Uchta va undan ortiq mevani teng miqdorda aralashtirsangiz, hech biri tanilmaydigan “umumiy mevali” ta’m chiqadi.',
          },
          { h2: 'Sinov va dozirovka tartibi' },
          {
            p: 'Har bir mahsulot kartochkasida tavsiya etilgan dozirovka oralig‘i ko‘rsatilgan. Yakuniy miqdor kislotalik, shakar, sharbat ulushi va texnologiyaga bog‘liq, shuning uchun uni faqat o‘z retseptingizda aniqlash mumkin:',
          },
          {
            ul: [
              'Aromatizatorsiz nazorat namunasini tayyorlang — farqni faqat u bilan solishtirib ko‘rasiz.',
              'Kartochkadagi oraliqdan past, o‘rta va yuqori nuqtani tanlab, bir xil asosda sinang.',
              'Ichimlikni yakuniy kislotalik va karbonatlanish bilan, kompotni pasterizatsiyadan keyin baholang.',
              'Namunalarni bir necha kun saqlab, yorug‘lik va haroratning ta’sirini qayta tekshiring.',
              'Tanlangan miqdorni texnologik kartaga yozing va xom ashyo yoki sharbat yetkazib beruvchisi almashganda qayta sinang.',
            ],
          },
          { h2: 'Eng ko‘p uchraydigan xatolar' },
          {
            ul: [
              'Mahalliy uzum ta’mini kutayotgan auditoriyaga Konkord profilini berish — u yorqin, lekin “boshqa” uzum sifatida qabul qilinadi.',
              'Ortiqcha miqdor — uzum va tut notasi siropli, dorixonaga o‘xshash tusga kiradi.',
              'Kislotasiz retseptda anor aromatizatorini ishlatish — shirin-nordon obraz chiqmaydi.',
              'Rang va ta’mning mos kelmasligi — och rangli ichimlikda qora uzum notasi chalg‘itadi.',
              'Yorliqda “anor sharbati” yoki “tabiiy uzum” deb yozish, tarkibda bunga asos bo‘lmasa — nom va tarkib amaldagi me’yorlarga mos bo‘lishi kerak.',
              'Ochilgan qadoqni issiq va yorug‘ joyda saqlash — notalar kuchsizlanadi; yopiq, salqin joyda saqlang.',
            ],
          },
          { h2: 'Ko‘p beriladigan savollar' },
          {
            faq: [
              {
                q: 'Konkord uzumi aromatizatori oddiy uzum aromatizatoridan nimasi bilan farq qiladi?',
                a: 'Konkord — amerikacha uzum navi obrazi: yorqin, shirin va konfetga xos. Oddiy, oq, qizil va qora uzum profillari mahalliy iste’molchiga tanish yangi uzum ta’miga yaqinroq. Konkord ko‘proq konfet, jele va gazli ichimlikda ishlatiladi.',
              },
              {
                q: 'Anor aromatizatori sousga qo‘shiladimi?',
                a: 'Ha, anor profili shirin-nordon souslar va zapravkalarda meva notasini qo‘llab-quvvatlash uchun ishlatiladi. Sousning nordonligi va tuzilmasi asosiy ingredientlardan keladi, aromatizator faqat ta’m va hid beradi. Natijani o‘z retseptingizda sinab ko‘ring.',
              },
              {
                q: 'Uzum va anor aromatizatori dozirovkasi qancha?',
                a: 'Mahsulot kartochkasidagi tavsiya etilgan oraliqdan boshlang va past, o‘rta va yuqori nuqtani solishtiring. Yakuniy miqdor kislotalik, shakar, sharbat ulushi va texnologiyaga bog‘liq.',
              },
              {
                q: 'Halol sertifikati va hujjatlarni qanday olish mumkin?',
                a: 'Halol sertifikati va boshqa hujjatlar aniq pozitsiya bo‘yicha so‘rov orqali tasdiqlanadi. Kerakli profillarni ro‘yxat qilib yuboring — har biri bo‘yicha hujjatlar holati alohida beriladi. Bir nechta profilni bepul namuna qutisida solishtirish ham mumkin.',
              },
            ],
          },
        ],
        links: [
          { path: '/category/flavours/berry', label: 'Rezavor aromatizatorlar: uzum, anor, tut va boshqalar' },
          { path: '/industries/beverages', label: 'Ichimliklar uchun aromatizatorlar' },
          { path: '/industries/confectionery', label: 'Qandolat mahsulotlari uchun aromatizatorlar' },
          { path: '/industries/sauces', label: 'Souslar va zapravkalar uchun aromatizatorlar' },
          { path: '/samples', label: 'Bepul namuna qutisi' },
          { path: '/quote', label: 'Narx so‘rash' },
        ],
      },
      ru: {
        title: 'Ароматизатор винограда, граната и шелковицы',
        description:
          'Ароматизатор винограда (белый, красный, чёрный, Конкорд), граната и шелковицы: отличия профилей, напитки, компоты, кондитерка и соусы, тест дозировки.',
        intro:
          'Ароматизатор винограда, граната и шелковицы придаёт напиткам, компотам, мармеладу, молочным десертам и соусам знакомый вкус этих плодов. Порядок выбора: сначала определите, какую интерпретацию ждёт потребитель (свежий белый виноград, насыщенный чёрный, «конфетный» Конкорд, кисло-сладкий гранат или медовая шелковица), затем сравните 2–3 профиля на своей основе — с реальной кислотностью, сахаром и цветом — и оцените готовый продукт в пределах диапазона дозировки из карточки товара. Ниже — отличия профилей, области применения, баланс с кислотой и цветом, порядок тестирования и частые ошибки.',
        blocks: [
          { h2: 'Почему на эти вкусы высокий спрос' },
          {
            p: 'Виноград, гранат и шелковица знакомы каждой семье в Узбекистане: их едят свежими, делают из них соки, компоты, варенье и соусы. Для производителя это и возможность, и сложность. Возможность — потребитель любит эти вкусы и выбирает их. Сложность — он точно знает, каким должен быть настоящий плод, поэтому «химическая» или «аптечная» нота сразу заметна.',
          },
          {
            p: 'Ароматизатор решает здесь две задачи. Первая — дать образ плода продукту, где сока или концентрата нет или его мало (газированный напиток, карамель, желе). Вторая — восстановить ноту, ослабевшую при пастеризации и хранении, в продукте с соком и удерживать вкус одинаковым от партии к партии. Ароматизатор не заменяет сок как ингредиент — он отвечает только за вкус и аромат.',
          },
          { h2: 'Профили в каталоге' },
          {
            ul: [
              'Виноград — общий, «усреднённый» образ; универсальная отправная точка для напитков, кондитерских и молочных продуктов.',
              'Белый виноград — лёгкая, чистая, слегка «зелёная» нота; для светлых лимонадов, газированной воды, желе и сорбетов.',
              'Красный виноград — более сладкий профиль с ягодным оттенком; для компотов, напитков в стиле нектара и мармелада.',
              'Чёрный виноград — насыщенная, полная, немного «кожурная» нота; для тёмных напитков, конфет и ягодных миксов.',
              'Виноград Конкорд — образ американского сорта: яркий, сладкий, конфетный; многие узнают его как вкус «виноградной конфеты» или «виноградной газировки».',
              'Гранат — кисло-сладкая, яркая, слегка терпкая нота; для напитков, соусов, мармелада и карамели.',
              'Шелковица — сладкий, мягкий профиль с оттенком мёда и тёмных ягод; для молочных десертов, напитков и кондитерских изделий.',
            ],
          },
          {
            p: 'Начинайте выбор не с названия плода, а с описания. Запишите словами, каким должен ощущаться продукт: «свежий белый виноград, кисловатый, без винной ноты» или «спелая тёмная шелковица, как варенье». Это описание станет критерием при сравнении образцов и поможет технологу, маркетологу и закупщику говорить об одном и том же.',
          },
          { h2: 'Какой профиль для какого продукта' },
          {
            ul: [
              'Газированные напитки и лимонады — чаще всего белый виноград, Конкорд и гранат; в кислой и газированной среде фруктовая нота раскрывается быстро и ярко.',
              'Сокосодержащие напитки, продукты в стиле нектара и компоты — красный и чёрный виноград, гранат; чтобы восстановить ноту после пастеризации.',
              'Мармелад, желе, карамель и конфеты — Конкорд, чёрный виноград и гранат; учитывайте этап внесения в горячую массу.',
              'Йогурты, молочные напитки и творожные десерты — шелковица, красный виноград; молочная основа смягчает резкие кислые ноты.',
              'Мороженое и сорбеты — полные, спелые интерпретации; на холоде вкус ощущается слабее, оценивайте при температуре употребления.',
              'Соусы и заправки — гранат; поддерживает фруктовую ноту в кисло-сладких соусах к мясу и салатам, но кислотность соуса даёт основное сырьё.',
            ],
          },
          { h2: 'Баланс с кислотой, сахаром и цветом' },
          {
            p: 'Фруктовый вкус — это не только ароматизатор: в натуральном плоде ароматические вещества идут вместе с сахаром и кислотой. Без кислоты даже лучший ароматизатор винограда или граната кажется «пустым» или парфюмерным. Практические правила:',
          },
          {
            ul: [
              'Для виноградных профилей мягкая кислотность на винной или лимонной кислоте даёт более натуральный результат; при повышении кислотности переоцените дозировку ароматизатора.',
              'Гранат хорошо держит кислотность: если кисло-сладкий баланс не найден, гранатовая нота становится похожей на сироп.',
              'Шелковица — самый сладкий профиль; при избытке кислоты её медовая нота пропадает.',
              'Цвет напрямую влияет на восприятие вкуса: тёмно-фиолетовый ассоциируется с чёрным виноградом и шелковицей, красный — с гранатом, светлый жёлто-зелёный — с белым виноградом. Если цвет и вкус не совпадают, потребитель считает вкус «неправильным».',
            ],
          },
          {
            p: 'Чаще всего «слабый» фруктовый вкус объясняется не ароматизатором, а именно балансом кислоты и сладости. Поэтому прежде чем увеличивать дозировку, настройте эти два параметра.',
          },
          { h2: 'Сочетания' },
          {
            ul: [
              'Виноград + яблоко — мягкий, «семейный» образ компота и сокосодержащего напитка.',
              'Гранат + вишня или малина — более насыщенный ягодный кисло-сладкий профиль.',
              'Гранат + мята — освежающее сочетание для летних лимонадов и холодного чая.',
              'Шелковица + клубника или чёрная смородина — ягодный микс для йогуртов и мороженого.',
              'Белый виноград + лайм — свежая кисловатая интерпретация для лёгкой газировки.',
            ],
          },
          {
            p: 'Основная нота должна быть одна, вторая — дополнять её. Если смешать три и больше плода в равных долях, получится «общий фруктовый» вкус, в котором ни один не узнаётся.',
          },
          { h2: 'Порядок тестирования и дозировка' },
          {
            p: 'В карточке каждого товара указан рекомендуемый диапазон дозировки. Итоговое количество зависит от кислотности, сахара, доли сока и технологии, поэтому определить его можно только на своей рецептуре:',
          },
          {
            ul: [
              'Приготовьте контрольный образец без ароматизатора — разницу видно только в сравнении с ним.',
              'Выберите нижнюю, среднюю и верхнюю точки диапазона из карточки и протестируйте на одной основе.',
              'Напиток оценивайте с финальной кислотностью и газацией, компот — после пастеризации.',
              'Подержите образцы несколько дней и повторно проверьте влияние света и температуры.',
              'Запишите выбранную дозировку в технологическую карту и перепроверяйте при смене сырья или поставщика сока.',
            ],
          },
          { h2: 'Частые ошибки' },
          {
            ul: [
              'Давать профиль Конкорд аудитории, которая ждёт вкус местного винограда, — он яркий, но воспринимается как «другой» виноград.',
              'Передозировка — виноградная и шелковичная нота становится сиропной, «аптечной».',
              'Гранатовый ароматизатор в рецептуре без кислоты — кисло-сладкий образ не складывается.',
              'Несовпадение цвета и вкуса — нота чёрного винограда в светлом напитке сбивает с толку.',
              'Надписи «гранатовый сок» или «натуральный виноград» на этикетке без оснований в составе — название и состав должны соответствовать действующим нормам.',
              'Хранение открытой упаковки в тёплом и светлом месте — ноты ослабевают; храните закрытым в прохладном месте.',
            ],
          },
          { h2: 'Частые вопросы' },
          {
            faq: [
              {
                q: 'Чем ароматизатор винограда Конкорд отличается от обычного виноградного?',
                a: 'Конкорд — образ американского сорта: яркий, сладкий и конфетный. Обычный, белый, красный и чёрный виноград ближе к знакомому местному потребителю вкусу свежего винограда. Конкорд чаще используют в конфетах, желе и газированных напитках.',
              },
              {
                q: 'Можно ли добавлять ароматизатор граната в соус?',
                a: 'Да, гранатовый профиль используют в кисло-сладких соусах и заправках, чтобы поддержать фруктовую ноту. Кислотность и структура соуса идут от основного сырья, ароматизатор отвечает только за вкус и аромат. Результат проверяйте на своей рецептуре.',
              },
              {
                q: 'Какая дозировка ароматизатора винограда и граната?',
                a: 'Начните с рекомендуемого диапазона из карточки товара и сравните нижнюю, среднюю и верхнюю точки. Итоговое количество зависит от кислотности, сахара, доли сока и технологии.',
              },
              {
                q: 'Как получить сертификат халяль и документы?',
                a: 'Сертификат халяль и другие документы подтверждаются по запросу на конкретную позицию. Пришлите список нужных профилей — статус документов дадим по каждому отдельно. Несколько профилей можно сравнить в бесплатной коробке образцов.',
              },
            ],
          },
        ],
        links: [
          { path: '/category/flavours/berry', label: 'Ягодные ароматизаторы: виноград, гранат, шелковица и другие' },
          { path: '/industries/beverages', label: 'Ароматизаторы для напитков' },
          { path: '/industries/confectionery', label: 'Ароматизаторы для кондитерских изделий' },
          { path: '/industries/sauces', label: 'Ароматизаторы для соусов и заправок' },
          { path: '/samples', label: 'Бесплатная коробка образцов' },
          { path: '/quote', label: 'Запросить цену' },
        ],
      },
    },
  },

  /* ------------------------------------------------------------------ 2 */
  {
    slug: 'pechene-tort-va-solod-aromatizatorlari',
    published: '2026-12-25',
    text: {
      uz: {
        title: 'Pechene, tort va solod aromatizatori tanlash',
        description:
          'Pechene, tort, maffin, red velvet, non va solod aromatizatori: profillar farqi, pishiriq, muzqaymoq, sut deserti va sneklarda qo‘llash, dozani sinash.',
        intro:
          'Pechene, tort, non va solod aromatizatori ikki maqsadda ishlatiladi: pishiriqning pechda susaygan ta’mini kuchaytirish va “yangi pishgan pishiriq” obrazini pishirilmaydigan mahsulotlarga — muzqaymoq, yogurt, sutli kokteyl, krem, ichimlik va sneklarga — ko‘chirish. To‘g‘ri tanlash tartibi: mahsulotda qaysi pishiriq tanilishi kerakligini aniqlang (sariyog‘li choy pechenesi, karamelli-ziravorli pechene, tort, non qobig‘i yoki solod), 2–3 ta profilni o‘z asosingizda solishtiring va mahsulot kartochkasidagi dozirovka oralig‘ida tayyor mahsulotni baholang. Quyida profillar, qo‘llash sohalari, juftliklar, sinov tartibi va xatolar.',
        blocks: [
          { h2: '“Pishiriq ta’mi” nima va qayerda kerak' },
          {
            p: 'Yangi pishgan pechene yoki non hidini hamma taniydi: sariyog‘, shakar, un va pishirish jarayonida paydo bo‘ladigan karamelli-qobiqli notalar. Bu notalar pechda hosil bo‘ladi, lekin saqlash paytida tez kuchsizlanadi. Pishiriq aromatizatorlari shu obrazni qayta yaratadi.',
          },
          {
            p: 'Birinchi qo‘llash — pishiriqning o‘zi. Sanoat pechenesi, keks yoki tort uzoq saqlanadi va qadoqda “uycha” hidini yo‘qotadi; sariyog‘ yoki tuxum ulushi kamaytirilgan retseptda esa ta’m soddalashadi. Aromatizator bu bo‘shliqni to‘ldiradi. Ikkinchi qo‘llash — pishirilmaydigan mahsulotlar: “pechene ta’mli” muzqaymoq, “tort” ta’mli yogurt, solodli ichimlik yoki non ta’mli suxari. Bu yerda pishiriq notasi asosiy ta’mga aylanadi. Muhimi: aromatizator ta’m va hid beradi, retseptdagi yog‘, tuxum yoki shakarning texnologik vazifasini bajarmaydi.',
          },
          { h2: 'Katalogdagi profillar' },
          {
            ul: [
              'Pechene va premium pechene — sariyog‘li, shirin, biroz qobiqli nota; pechene obrazining umumiy asosi.',
              'Mari va Peti-ber pechenesi — yengil, sariyog‘li-vanilli klassik “choy pechenesi” talqini; sut mahsulotlari va desertlar uchun yumshoq tanlov.',
              'Lotus pechenesi — karamellashgan, ziravorli pechene profili; muzqaymoq, sut deserti va ichimliklarda mashhur yo‘nalish.',
              'Tort va maffin — shirin, sariyog‘li-vanilli biskvit va keks obrazi; kremlar, to‘ldirmalar va sut desertlari uchun.',
              'Red Velvet — yengil kakao va vanilli, qaymoqli tort obrazi; muzqaymoq va sut mahsulotlari uchun.',
              'Non — yangi pishgan non qobig‘i notasi; non mahsulotlari, suxari, krekerlar va ayrim souslar uchun.',
              'Solod — shirin, donli, biroz karamelli nota; non, solodli ichimliklar va sneklar uchun.',
              'Olmali, limonli va dolchinli pirog — meva yoki ziravor bilan birlashgan tayyor pishiriq obrazlari.',
            ],
          },
          {
            p: 'Profil tanlashda mahsulotning “hikoyasi”dan boshlang: iste’molchi qadoqni ochganda nimani eslashi kerak — buvisining pechenesini, qahva bilan beriladigan karamelli pecheneni, bayram tortini yoki tandirdan chiqqan nonni? Shu javob profilni belgilaydi.',
          },
          { h2: 'Pishiriqda: ta’mni kuchaytirish' },
          {
            ul: [
              'Issiqlik bilan ishlov berishga mo‘ljallangan pozitsiyani tanlang va texnik ma’lumotlarni so‘rang: pechda uchuvchan notalar kamayadi.',
              'Aromatizatorni yog‘ fazasiga yoki xamir qorishining boshida qo‘shing — massada bir tekis taqsimlansin.',
              'Pechene va krekerda namlik kam, ta’m yuzada tez ochiladi; keks va biskvitda esa ichki struktura notani uzoqroq ushlaydi.',
              'Ta’mni pechdan chiqqan zahoti emas, sovugandan keyin va qadoqda bir necha kun turgandan keyin baholang.',
              'Sariyog‘ ulushini kamaytirgan bo‘lsangiz, pechene profilini qaymoq yoki sariyog‘ notasi bilan to‘ldirish mumkin — lekin avval kichik partiyada sinang.',
            ],
          },
          { h2: 'Pishirilmaydigan mahsulotlarda' },
          {
            ul: [
              'Muzqaymoq — pechene, Lotus va Red Velvet profillari; aromatizator ta’mni beradi, haqiqiy pechene bo‘laklari esa tuzilma va vizual obraz qo‘shadi. Baholashni iste’mol haroratida o‘tkazing.',
              'Yogurt, sut desertlari va sutli kokteyllar — Mari, tort va pechene; sut asosi pishiriq notasini yumshatadi va tabiiyroq qiladi.',
              'Krem, to‘ldirma va shokolad pastasi — yog‘li asosda moyda yaxshi aralashadigan shakl muhim; suv asosidagi aromatizator notekis taqsimlanishi mumkin.',
              'Ichimliklar — solod kvas uslubidagi va donli ichimliklarda, Lotus va pechene esa qahvali va sutli ichimliklarda.',
              'Sneklar, suxari va krekerlar — non va solod; non notasi sariyog‘ yoki sarimsoq bilan yaxshi birlashadi.',
            ],
          },
          {
            p: 'Pishirilmaydigan mahsulotda pishiriq notasi “yolg‘iz” qoladi: uni pechda hosil bo‘lgan qobiq va sariyog‘ ta’mi qo‘llab-quvvatlamaydi. Shuning uchun bu yerda profil tanlash ayniqsa muhim — yumshoq, sutli talqinlar (Mari, tort) odatda tabiiyroq tuyuladi, to‘q, karamelli talqinlar (Lotus, solod) esa yorqin, lekin miqdorga sezgir. Ikkala yo‘nalishni ham bir xil asosda yonma-yon sinab ko‘ring.',
          },
          { h2: 'Juftliklar: kombinatsiyalar' },
          {
            ul: [
              'Pechene + vanil — klassik shirin pishiriq obrazi.',
              'Lotus + qahva yoki karamel — qahvaxona uslubidagi ichimlik va desertlar uchun.',
              'Red Velvet + qaymoqli pishloq — tort kremi obrazi muzqaymoq va desertlarda.',
              'Tort + quyultirilgan sut — to‘ldirma va qatlamli desertlar uchun.',
              'Solod + shokolad yoki kakao — solodli shokolad ichimligi va donli nonushta obrazi.',
              'Non + sariyog‘ yoki sarimsoq — suxari va krekerlar uchun.',
            ],
          },
          {
            p: 'Asosiy nota — pishiriq, yordamchi nota uni to‘ldiradi. Bir mahsulotda ikki yo‘nalishdan ortig‘ini aralashtirmang.',
          },
          { h2: 'Sinov va dozirovka tartibi' },
          {
            p: 'Har bir mahsulot kartochkasida tavsiya etilgan dozirovka oralig‘i ko‘rsatilgan. Yakuniy miqdor yog‘, shakar, namlik va texnologiyaga bog‘liq, shuning uchun uni faqat o‘z retseptingizda aniqlash mumkin:',
          },
          {
            ul: [
              'Aromatizatorsiz nazorat namunasini tayyorlang — farqni faqat u bilan solishtirib ko‘rasiz.',
              'Kartochkadagi oraliqdan past, o‘rta va yuqori nuqtani tanlab, bir xil asosda sinang.',
              'Pishiriqni sovugandan keyin, muzqaymoqni iste’mol haroratida, ichimlikni yakuniy retseptda baholang.',
              'Qadoqlangan namunalarni bir necha kun yoki hafta saqlab, ta’mni qayta tekshiring.',
              'Tanlangan miqdorni texnologik kartaga yozing va un, yog‘ yoki boshqa xom ashyo almashganda qayta sinang.',
            ],
          },
          { h2: 'Eng ko‘p uchraydigan xatolar' },
          {
            ul: [
              'Ortiqcha miqdor — pishiriq notasi kuygan, achchiq yoki “kimyoviy” tusga kiradi.',
              'Pishiriqqa issiqlikka mo‘ljallanmagan pozitsiyani tanlash — pechdan keyin deyarli sezilmaydi.',
              'Pechene, karamel, vanil va shokoladni bir mahsulotda birdaniga ishlatish — hech biri tanilmaydi.',
              'Aromatizatorni sariyog‘ yoki tuxumning texnologik o‘rnini bosuvchi deb hisoblash.',
              'Muzqaymoqda ta’mni xona haroratida baholash — sovuqda u ancha sustroq bo‘ladi.',
              'Yorliqda brend nomlari yoki tarkibga mos kelmaydigan da’volar — nom va tarkib amaldagi me’yorlarga mos bo‘lishi kerak.',
            ],
          },
          { h2: 'Ko‘p beriladigan savollar' },
          {
            faq: [
              {
                q: 'Pechene aromatizatori muzqaymoqda ishlatiladimi?',
                a: 'Ha, pechene, Lotus va Red Velvet profillari muzqaymoq va sut desertlarida keng ishlatiladi. Aromatizator ta’mni beradi, haqiqiy pechene bo‘laklari esa tuzilma qo‘shadi. Ta’mni iste’mol haroratida baholang.',
              },
              {
                q: 'Solod aromatizatori nimaga kerak?',
                a: 'Solod profili shirin, donli va biroz karamelli nota beradi. U non va pishiriqda, kvas uslubidagi va donli ichimliklarda hamda sneklarda ishlatiladi. Yakuniy natijani o‘z retseptingizda tekshiring.',
              },
              {
                q: 'Pechene va tort aromatizatori dozirovkasi qancha?',
                a: 'Mahsulot kartochkasidagi tavsiya etilgan oraliqdan boshlang va past, o‘rta va yuqori nuqtani solishtiring. Yakuniy miqdor yog‘, shakar, namlik va texnologiyaga bog‘liq.',
              },
              {
                q: 'Namuna va narxni qanday olish mumkin?',
                a: 'Bepul namuna qutisiga bir nechta pishiriq profilini qo‘shib, o‘z retseptingizda solishtirishingiz mumkin. Narx, halol sertifikati va boshqa hujjatlar aniq pozitsiya bo‘yicha so‘rov orqali beriladi.',
              },
            ],
          },
        ],
        links: [
          { path: '/category/flavours/bakery', label: 'Pishiriq aromatizatorlari: pechene, tort, non, solod' },
          { path: '/industries/bakery', label: 'Nonvoyxona va pishiriq uchun aromatizatorlar' },
          { path: '/industries/icecream', label: 'Muzqaymoq uchun aromatizatorlar' },
          { path: '/industries/snacks', label: 'Snek va quruq nonushta uchun aromatizatorlar' },
          { path: '/samples', label: 'Bepul namuna qutisi' },
          { path: '/quote', label: 'Narx so‘rash' },
        ],
      },
      ru: {
        title: 'Ароматизатор печенья, торта и солода: выбор',
        description:
          'Ароматизатор печенья, торта, маффина, red velvet, хлеба и солода: отличия профилей, выпечка, мороженое, молочные десерты и снеки, тест дозировки.',
        intro:
          'Ароматизаторы печенья, торта, хлеба и солода используют с двумя целями: усилить вкус выпечки, ослабевший в печи и при хранении, и перенести образ «свежей выпечки» в продукты, которые не выпекаются, — мороженое, йогурт, молочный коктейль, крем, напитки и снеки. Порядок выбора: определите, какая выпечка должна узнаваться (песочное печенье на сливочном масле, карамельно-пряное печенье, торт, корочка хлеба или солод), сравните 2–3 профиля на своей основе и оцените готовый продукт в пределах диапазона дозировки из карточки товара. Ниже — профили, области применения, сочетания, порядок тестирования и ошибки.',
        blocks: [
          { h2: 'Что такое «вкус выпечки» и где он нужен' },
          {
            p: 'Запах свежего печенья или хлеба узнаёт каждый: сливочное масло, сахар, мука и карамельно-корочные ноты, которые появляются при выпекании. Эти ноты рождаются в печи, но при хранении быстро ослабевают. Ароматизаторы выпечки воссоздают этот образ.',
          },
          {
            p: 'Первое применение — сама выпечка. Промышленное печенье, кекс или торт хранятся долго и в упаковке теряют «домашний» аромат, а в рецептуре со сниженной долей масла или яиц вкус упрощается. Ароматизатор восполняет этот пробел. Второе применение — продукты без выпечки: мороженое «со вкусом печенья», йогурт со вкусом «торта», солодовый напиток или сухарики со вкусом хлеба. Здесь нота выпечки становится главным вкусом. Важно: ароматизатор даёт вкус и аромат, но не выполняет технологическую функцию масла, яиц или сахара.',
          },
          { h2: 'Профили в каталоге' },
          {
            ul: [
              'Печенье и печенье премиум — сливочная, сладкая, слегка корочная нота; общая основа образа печенья.',
              'Печенье Мари и Пети бёр — лёгкая сливочно-ванильная интерпретация классического «чайного печенья»; мягкий выбор для молочных продуктов и десертов.',
              'Печенье Лотус — карамелизованный пряный профиль печенья; популярное направление в мороженом, молочных десертах и напитках.',
              'Торт и маффин — сладкий сливочно-ванильный образ бисквита и кекса; для кремов, начинок и молочных десертов.',
              'Red Velvet — лёгкий какао-ванильный образ торта со сливочной нотой; для мороженого и молочных продуктов.',
              'Хлеб — нота корочки свежего хлеба; для хлебобулочных изделий, сухариков, крекеров и некоторых соусов.',
              'Солод — сладкая, зерновая, слегка карамельная нота; для хлеба, солодовых напитков и снеков.',
              'Яблочный, лимонный пирог и пирог с корицей — готовые образы выпечки в сочетании с фруктом или пряностью.',
            ],
          },
          {
            p: 'Выбирая профиль, начинайте с «истории» продукта: что должен вспомнить потребитель, открыв упаковку, — бабушкино печенье, карамельное печенье к кофе, праздничный торт или хлеб из тандыра? Ответ на этот вопрос и задаёт профиль.',
          },
          { h2: 'В выпечке: усиление вкуса' },
          {
            ul: [
              'Выбирайте позиции, рассчитанные на термообработку, и запрашивайте технические данные: в печи летучие ноты теряются.',
              'Вносите ароматизатор в жировую фазу или в начале замеса — чтобы он равномерно распределился по массе.',
              'В печенье и крекерах влажность низкая, вкус быстро раскрывается на поверхности; в кексе и бисквите внутренняя структура дольше удерживает ноту.',
              'Оценивайте вкус не сразу после печи, а после остывания и нескольких дней в упаковке.',
              'Если вы снизили долю сливочного масла, профиль печенья можно дополнить сливочной нотой — но сначала проверьте на небольшой партии.',
            ],
          },
          { h2: 'В продуктах без выпечки' },
          {
            ul: [
              'Мороженое — профили печенья, Лотус и Red Velvet; ароматизатор даёт вкус, а настоящие кусочки печенья — текстуру и визуальный образ. Оценивайте при температуре употребления.',
              'Йогурты, молочные десерты и молочные коктейли — Мари, торт и печенье; молочная основа смягчает ноту выпечки и делает её натуральнее.',
              'Кремы, начинки и шоколадные пасты — в жировой основе важна форма, хорошо смешивающаяся с маслом; водный ароматизатор может распределиться неравномерно.',
              'Напитки — солод в квасоподобных и зерновых напитках, Лотус и печенье — в кофейных и молочных напитках.',
              'Снеки, сухарики и крекеры — хлеб и солод; хлебная нота хорошо сочетается со сливочным маслом или чесноком.',
            ],
          },
          {
            p: 'В продукте без выпечки нота выпечки остаётся «одна»: её не поддерживают корочка и сливочный вкус, появившиеся в печи. Поэтому выбор профиля здесь особенно важен — мягкие молочные интерпретации (Мари, торт) обычно кажутся натуральнее, а насыщенные карамельные (Лотус, солод) ярче, но чувствительнее к дозировке. Протестируйте оба направления рядом на одной основе.',
          },
          { h2: 'Сочетания' },
          {
            ul: [
              'Печенье + ваниль — классический образ сладкой выпечки.',
              'Лотус + кофе или карамель — для напитков и десертов в стиле кофейни.',
              'Red Velvet + сливочный сыр — образ тортового крема в мороженом и десертах.',
              'Торт + сгущёнка — для начинок и слоёных десертов.',
              'Солод + шоколад или какао — образ солодового шоколадного напитка и зерновых завтраков.',
              'Хлеб + сливочное масло или чеснок — для сухариков и крекеров.',
            ],
          },
          {
            p: 'Основная нота — выпечка, вспомогательная её дополняет. Не смешивайте в одном продукте больше двух направлений.',
          },
          { h2: 'Порядок тестирования и дозировка' },
          {
            p: 'В карточке каждого товара указан рекомендуемый диапазон дозировки. Итоговое количество зависит от жира, сахара, влажности и технологии, поэтому определить его можно только на своей рецептуре:',
          },
          {
            ul: [
              'Приготовьте контрольный образец без ароматизатора — разницу видно только в сравнении с ним.',
              'Выберите нижнюю, среднюю и верхнюю точки диапазона из карточки и протестируйте на одной основе.',
              'Выпечку оценивайте после остывания, мороженое — при температуре употребления, напиток — в финальной рецептуре.',
              'Подержите упакованные образцы несколько дней или недель и повторно проверьте вкус.',
              'Запишите выбранную дозировку в технологическую карту и перепроверяйте при смене муки, жира или другого сырья.',
            ],
          },
          { h2: 'Частые ошибки' },
          {
            ul: [
              'Передозировка — нота выпечки становится пригорелой, горькой или «химической».',
              'Позиция, не рассчитанная на нагрев, в выпечке — после печи почти не ощущается.',
              'Печенье, карамель, ваниль и шоколад в одном продукте одновременно — ни один вкус не узнаётся.',
              'Ожидать, что ароматизатор заменит сливочное масло или яйца технологически.',
              'Оценка мороженого при комнатной температуре — на холоде вкус заметно слабее.',
              'Брендовые названия или заявления на этикетке, не подтверждённые составом, — название и состав должны соответствовать действующим нормам.',
            ],
          },
          { h2: 'Частые вопросы' },
          {
            faq: [
              {
                q: 'Можно ли использовать ароматизатор печенья в мороженом?',
                a: 'Да, профили печенья, Лотус и Red Velvet широко применяют в мороженом и молочных десертах. Ароматизатор даёт вкус, а настоящие кусочки печенья — текстуру. Оценивайте вкус при температуре употребления.',
              },
              {
                q: 'Для чего нужен ароматизатор солода?',
                a: 'Солодовый профиль даёт сладкую, зерновую, слегка карамельную ноту. Его используют в хлебе и выпечке, квасоподобных и зерновых напитках, а также в снеках. Итоговый результат проверяйте на своей рецептуре.',
              },
              {
                q: 'Какая дозировка ароматизатора печенья и торта?',
                a: 'Начните с рекомендуемого диапазона из карточки товара и сравните нижнюю, среднюю и верхнюю точки. Итоговое количество зависит от жира, сахара, влажности и технологии.',
              },
              {
                q: 'Как получить образцы и цену?',
                a: 'Добавьте несколько профилей выпечки в бесплатную коробку образцов и сравните на своей рецептуре. Цена, сертификат халяль и другие документы предоставляются по запросу на конкретную позицию.',
              },
            ],
          },
        ],
        links: [
          { path: '/category/flavours/bakery', label: 'Ароматизаторы для выпечки: печенье, торт, хлеб, солод' },
          { path: '/industries/bakery', label: 'Ароматизаторы для хлебобулочных изделий и выпечки' },
          { path: '/industries/icecream', label: 'Ароматизаторы для мороженого' },
          { path: '/industries/snacks', label: 'Ароматизаторы для снеков и сухих завтраков' },
          { path: '/samples', label: 'Бесплатная коробка образцов' },
          { path: '/quote', label: 'Запросить цену' },
        ],
      },
    },
  },
];
