/**
 * BLOG — 2026-dekabr, 11-to‘plam: sut notalari — sut, yangi sut, pishirilgan va
 * qaynatilgan (топлёное) sut, quyultirilgan sut va qaynatilgan quyultirilgan sut
 * (“ароматизатор сгущёнки / топлёного молока”; “sut mahsulotlari uchun” soha
 * maqolasidan farqli niyat: sut notasi qandolat, pishiriq va muzqaymoqda
 * ta’m sifatida) hamda asal, holva va zarang siropi aromatizatorlari
 * (“ароматизатор мёда / халвы”; karamel va yong‘oq maqolalaridan farqli niyat).
 * Faqat umumiy soha bilimi va katalogdagi faol (flavours) pozitsiyalar.
 * Aniq dozirovka — faqat “mahsulot kartochkasidagi oraliq”; halol/sertifikat —
 * aniq pozitsiya bo‘yicha so‘rov orqali (katalogdagi `features` shablon — §4.16,
 * matnda da’vo sifatida ishlatilmaydi). Sog‘liq bo‘yicha va’dalar yo‘q.
 * Eslatma: oziq-ovqat qo‘shimchalari (konservant, emulgator) mavzulari olinmadi —
 * `food-ingredients` RETIRED_CATEGORIES da, sahifalari 404.
 */

import type { BlogArticle } from './blog';

export const ARTICLES_2026_12_K: BlogArticle[] = [
  /* ------------------------------------------------------------------ 1 */
  {
    slug: 'sut-va-quyultirilgan-sut-aromatizatorlari',
    published: '2026-12-16',
    text: {
      uz: {
        title: 'Sut va quyultirilgan sut aromatizatori tanlash',
        description:
          'Sut, pishirilgan sut, quyultirilgan va qaynatilgan quyultirilgan sut aromatizatori: profillar farqi, qandolat va muzqaymoqda qo‘llash, dozani sinash.',
        intro:
          'Sut aromatizatori mahsulotga “sutli” ta’m beradi yoki retseptdagi sut komponentining sust ta’mini kuchaytiradi. Yo‘nalishlar ikki xil: yangi sut notasi (yengil, toza, shirinroq) va issiqlik ko‘rgan sut notasi — pishirilgan sut, qaynatilgan (топлёное) sut, quyultirilgan sut va qaynatilgan quyultirilgan sut (karamel va biroz yong‘oqli). To‘g‘ri tanlash tartibi: mahsulotda iste’molchi qaysi sutni kutishini aniqlang, 2–3 ta profilni o‘z asosingizda yonma-yon solishtiring, yog‘ va shakar miqdorini hisobga oling va mahsulot kartochkasidagi dozirovka oralig‘ida tayyor mahsulotni baholang. Quyida profillar farqi, qo‘llash sohalari, sinov tartibi va xatolar.',
        blocks: [
          { h2: 'Sut aromatizatori nima uchun kerak' },
          {
            p: 'Quruq sut, qaymoq yoki quyultirilgan sut retseptga tuzilma va shirinlik beradi, lekin ularning ta’mi issiqlik, kislotalik va boshqa ingredientlar ta’sirida tez “yo‘qoladi”. Vafli to‘ldirmasi, pechene yoki glazurda sut komponenti bor bo‘lsa ham, iste’molchi uni sezmasligi mumkin. Aromatizator shu bo‘shliqni to‘ldiradi: sutli notani aniq va har partiyada bir xil qiladi.',
          },
          {
            p: 'Ikkinchi sabab — retseptni barqarorlashtirish. Sut xom ashyosining ta’mi mavsum va yetkazib beruvchiga qarab o‘zgaradi. Kichik miqdordagi sut aromatizatori bu farqni tekislaydi va mahsulot ta’mi partiyadan partiyaga “sakramaydi”. Muhimi: aromatizator sut komponentining tuzilma, yog‘ va oqsil kabi texnologik vazifasini bajarmaydi — u faqat ta’m va hid beradi.',
          },
          { h2: 'Katalogdagi sut profillari' },
          {
            ul: [
              'Sut va yangi sut — yengil, toza sut notasi; sut ichimliklari, muzqaymoq, sutli shokolad massasi va kremlar uchun.',
              'Pishirilgan sut — sutni qaynatishda paydo bo‘ladigan yumshoq, biroz “pishgan” nota; sut desertlari va qandolat uchun.',
              'Qaynatilgan (топлёное) sut — uzoq qaynatilgan sutga xos krem rangli, karamelga moyil profil; ryajenka uslubidagi mahsulotlar, pechene va muzqaymoq uchun.',
              'Quyultirilgan sut — shirin, qaymoqli “сгущёнка” notasi; vafli va konfet to‘ldirmasi, kremlar, muzqaymoq va pishiriq uchun.',
              'Qaynatilgan quyultirilgan sut — karamel va iris tomonga siljigan to‘q profil; “yong‘oqcha” pechenesi, rulet, tort qatlami va qandolat to‘ldirmalari uchun.',
            ],
          },
          {
            p: 'Yaqin yo‘nalishlar ham bor: sutli karamel, sutli iris va kulfi deserti (shirin guruhda), qaymoq va sariyog‘ (sut guruhida). Ular bilan sut notasini kengaytirish mumkin, lekin bitta mahsulotda ikkitadan ortiq yo‘nalishni aralashtirmang.',
          },
          {
            p: 'Yog‘ va shakar ta’sirini oldindan hisobga oling. Yog‘li asos — to‘ldirma, glazur, plombir — sutli notani yumshatadi va uzoqroq ushlab turadi, yog‘i kam asosda — ichimlik, yengil desert — sut notasi tezroq va keskinroq ochiladi. Shakar ko‘p bo‘lsa, quyultirilgan sut profili tabiiyroq seziladi, shakar kam bo‘lsa, u ortiqcha “shirin” hid berishi mumkin. Shuning uchun bir mahsulotda yaxshi chiqqan profil va miqdorni boshqa asosga ko‘chirishdan oldin qayta sinang.',
          },
          { h2: 'Yangi sut yoki “pishgan” sut: qanday tanlash' },
          {
            ul: [
              'Mahsulot sovuq holda iste’mol qilinsa va “toza sut” obrazi kerak bo‘lsa (sut kokteyli, plombir, sutli desert) — yangi sut yoki sut profili.',
              'Mahsulot pishirilsa yoki iste’molchi “uycha”, issiq sut ta’mini kutsa (pechene, keks, ryajenka uslubidagi desert) — pishirilgan yoki qaynatilgan sut.',
              'To‘ldirma, krem va glazurda “сгущёнка” obrazi kerak bo‘lsa — quyultirilgan sut; to‘qroq, karamelli variant kerak bo‘lsa — qaynatilgan quyultirilgan sut.',
              'Retseptda shakar kamaytirilgan bo‘lsa, shirinlik hissi pasayadi — quyultirilgan sut profili shirinlik obrazini qisman qo‘llab-quvvatlaydi, lekin shakar o‘rnini bosmaydi.',
            ],
          },
          { h2: 'Qayerda ishlatiladi: asosga qarab' },
          {
            ul: [
              'Vafli, konfet va pechene to‘ldirmalari — yog‘li asos sutli notani yaxshi ushlab turadi; quyultirilgan sut profillari eng ko‘p shu yerda ishlatiladi.',
              'Pechene, keks va biskvit — pechda uchuvchan notalar kamayadi; issiqlikka mo‘ljallangan pozitsiyani tanlang va ta’mni pishirib, sovutib baholang.',
              'Muzqaymoq — past haroratda ta’m sustroq seziladi; baholashni iste’mol haroratida o‘tkazing.',
              'Sut ichimliklari va kokteyllar — sutli notani kuchaytirish uchun; kislotali (mevali) asosda sut profili boshqacha ochilishi mumkin, sinovda tekshiring.',
              'Glazur va shokolad massasi — moyda yaxshi aralashadigan shakl muhim; suv asosidagi aromatizator yog‘li massada notekis taqsimlanishi mumkin.',
            ],
          },
          { h2: 'Juftliklar: sut notasini nima bilan birlashtirish' },
          {
            ul: [
              'Sut + vanil — klassik plombir va sutli desert obrazi.',
              'Quyultirilgan sut + karamel yoki iris — konfet va vafli to‘ldirmasi uchun.',
              'Qaynatilgan quyultirilgan sut + funduk yoki yeryong‘oq — “yong‘oqcha” va rulet uchun.',
              'Qaynatilgan sut + dolchin — qishki pishiriq va issiq ichimliklar uchun.',
            ],
          },
          {
            p: 'Asosiy nota — sut, yordamchi nota uni to‘ldiradi, bosib ketmaydi. Juftlikni avval kichik partiyada tekshiring.',
          },
          { h2: 'Sinov va dozirovka tartibi' },
          {
            p: 'Har bir mahsulot kartochkasida tavsiya etilgan dozirovka oralig‘i ko‘rsatilgan. Yakuniy miqdor yog‘, shakar, sut komponenti miqdori va texnologiyaga bog‘liq, shuning uchun uni faqat o‘z retseptingizda aniqlash mumkin:',
          },
          {
            ul: [
              'Aromatizatorsiz nazorat namunasini tayyorlang — farqni faqat u bilan solishtirib ko‘rasiz.',
              'Kartochkadagi oraliqdan past, o‘rta va yuqori nuqtani tanlab, bir xil asosda sinang.',
              'Pishiriqni sovugandan keyin, muzqaymoqni iste’mol haroratida baholang.',
              'Ta’mni bir necha kun saqlagandan keyin yana tekshiring — sutli notalar vaqt o‘tib o‘zgarishi mumkin.',
              'Tanlangan miqdorni texnologik kartaga yozing va xom ashyo almashganda qayta tekshiring.',
            ],
          },
          { h2: 'Eng ko‘p uchraydigan xatolar' },
          {
            ul: [
              'Ortiqcha miqdor — sut notasi “pishloqli” yoki yog‘li-begona tusga kiradi.',
              'Pishiriq uchun yangi sut profilini tanlash — pechdan keyin deyarli sezilmaydi.',
              'Bir mahsulotda sut, qaymoq, karamel va vanilni birdaniga ishlatish — hech biri tanilmaydi.',
              'Aromatizatorni sut komponentining texnologik o‘rnini bosuvchi deb hisoblash.',
              'Ochilgan qadoqni issiq joyda saqlash — notalar kuchsizlanadi; yopiq, salqin joyda saqlang.',
              'Yorliqda “sutli” nomi bilan iste’molchini chalg‘itish — nom va tarkib amaldagi me’yorlarga mos bo‘lsin.',
            ],
          },
          { h2: 'Ko‘p beriladigan savollar' },
          {
            faq: [
              {
                q: 'Quyultirilgan sut va qaynatilgan quyultirilgan sut aromatizatori farqi nimada?',
                a: 'Quyultirilgan sut — shirin, qaymoqli va yengil profil. Qaynatilgan quyultirilgan sut — karamel va iris tomonga siljigan, to‘qroq profil. Birinchisi krem va muzqaymoqqa, ikkinchisi to‘ldirma, rulet va “yong‘oqcha” pechenesiga ko‘proq mos keladi.',
              },
              {
                q: 'Pishiriq uchun qaysi sut aromatizatori yaxshi?',
                a: 'Odatda pishirilgan yoki qaynatilgan sut va qaynatilgan quyultirilgan sut profillari — ular issiqlik ko‘rgan sut ta’miga yaqin. Pechdan keyingi natijani baribir o‘z retseptingizda sinab ko‘ring.',
              },
              {
                q: 'Sut aromatizatori dozirovkasi qancha?',
                a: 'Mahsulot kartochkasidagi tavsiya etilgan oraliqdan boshlang va past, o‘rta va yuqori nuqtani solishtiring. Yakuniy miqdor yog‘, shakar va texnologiyaga bog‘liq.',
              },
              {
                q: 'Sut aromatizatorlarining halol sertifikati bormi?',
                a: 'Halol sertifikati va boshqa hujjatlar aniq pozitsiya bo‘yicha so‘rov orqali tasdiqlanadi. Kerakli profillarni ro‘yxat qilib yuboring — har biri bo‘yicha hujjatlar holati alohida beriladi.',
              },
              {
                q: 'Namuna olsa bo‘ladimi?',
                a: 'Ha, bepul namuna qutisiga bir nechta sut profilini qo‘shib, o‘z retseptingizda solishtirishingiz mumkin. Narx va hujjatlar so‘rov orqali beriladi.',
              },
            ],
          },
        ],
        links: [
          { path: '/category/flavours/dairy', label: 'Sut aromatizatorlari: sut, quyultirilgan sut, qaymoq' },
          { path: '/industries/confectionery', label: 'Qandolat mahsulotlari uchun aromatizatorlar' },
          { path: '/industries/icecream', label: 'Muzqaymoq uchun aromatizatorlar' },
          { path: '/industries/bakery', label: 'Nonvoyxona va pishiriq uchun aromatizatorlar' },
          { path: '/samples', label: 'Bepul namuna qutisi' },
          { path: '/quote', label: 'Narx va hujjatlarni so‘rash' },
        ],
      },
      ru: {
        title: 'Ароматизатор сгущёнки и топлёного молока',
        description:
          'Ароматизаторы молока, топлёного молока, сгущёнки и варёной сгущёнки: чем отличаются, применение в кондитерке, выпечке и мороженом, подбор дозировки.',
        intro:
          'Молочный ароматизатор придаёт продукту «молочный» вкус или усиливает слабый вкус молочного компонента в рецептуре. Направлений два: нота свежего молока (лёгкая, чистая, более сладкая) и нота молока после нагрева — варёное молоко, топлёное молоко, сгущённое молоко и варёная сгущёнка (с карамельными и слегка ореховыми оттенками). Порядок выбора такой: определите, какое молоко потребитель ожидает почувствовать в продукте, сравните 2–3 профиля на своей основе, учтите жирность и сахар и подбирайте дозировку в пределах диапазона из карточки товара, оценивая готовый продукт. Ниже — различия профилей, области применения, порядок испытаний и ошибки.',
        blocks: [
          { h2: 'Зачем нужен молочный ароматизатор' },
          {
            p: 'Сухое молоко, сливки или сгущёнка дают рецептуре структуру и сладость, но их вкус быстро «теряется» под действием нагрева, кислотности и других ингредиентов. Даже если в вафельной начинке, печенье или глазури есть молочный компонент, потребитель может его не почувствовать. Ароматизатор закрывает этот пробел: делает молочную ноту выраженной и одинаковой в каждой партии.',
          },
          {
            p: 'Вторая причина — стабилизация рецептуры. Вкус молочного сырья меняется в зависимости от сезона и поставщика. Небольшое количество молочного ароматизатора выравнивает эту разницу, и вкус продукта не «прыгает» от партии к партии. Важно: ароматизатор не выполняет технологическую роль молочного компонента — структуру, жир, белок, — он даёт только вкус и аромат.',
          },
          { h2: 'Молочные профили в каталоге' },
          {
            ul: [
              'Молоко и свежее молоко — лёгкая, чистая молочная нота; молочные напитки, мороженое, молочно-шоколадные массы, кремы.',
              'Варёное молоко — мягкая, слегка «уваренная» нота, которая появляется при кипячении; молочные десерты и кондитерские изделия.',
              'Топлёное молоко — кремовый, тяготеющий к карамели профиль долго томлёного молока; продукты в стиле ряженки, печенье, мороженое.',
              'Сгущённое молоко — сладкая сливочная нота «сгущёнки»; вафельные и конфетные начинки, кремы, мороженое, выпечка.',
              'Варёная сгущёнка — более тёмный профиль со сдвигом к карамели и ириске; «орешки», рулеты, прослойки тортов и кондитерские начинки.',
            ],
          },
          {
            p: 'Есть и близкие направления: молочная карамель, молочная ириска и десерт кульфи (в сладкой группе), сливки и сливочное масло (в молочной группе). С ними можно расширить молочную ноту, но не смешивайте в одном продукте больше двух направлений.',
          },
          {
            p: 'Заранее учитывайте влияние жира и сахара. Жирная основа — начинка, глазурь, пломбир — смягчает молочную ноту и дольше её удерживает, в нежирной основе — напитке, лёгком десерте — молочная нота раскрывается быстрее и резче. При высоком содержании сахара профиль сгущёнки воспринимается естественнее, при низком может давать излишне «сладкий» запах. Поэтому профиль и количество, удачные в одном продукте, перед переносом на другую основу проверяйте заново.',
          },
          { h2: 'Свежее или «уваренное» молоко: как выбрать' },
          {
            ul: [
              'Продукт едят холодным и нужен образ «чистого молока» (молочный коктейль, пломбир, молочный десерт) — свежее молоко или профиль «молоко».',
              'Продукт выпекается или потребитель ждёт «домашнего», тёплого молочного вкуса (печенье, кексы, десерты в стиле ряженки) — варёное или топлёное молоко.',
              'В начинке, креме и глазури нужен образ сгущёнки — сгущённое молоко; если нужен более тёмный карамельный вариант — варёная сгущёнка.',
              'В рецептуре со сниженным сахаром ощущение сладости падает — профиль сгущёнки частично поддерживает «сладкий» образ, но сахар не заменяет.',
            ],
          },
          { h2: 'Где применяют: по основе' },
          {
            ul: [
              'Вафельные, конфетные и печеньевые начинки — жировая основа хорошо удерживает молочную ноту; профили сгущёнки чаще всего применяют именно здесь.',
              'Печенье, кексы и бисквиты — в печи летучие ноты ослабевают; выбирайте позиции для термообработки и оценивайте вкус после выпечки и остывания.',
              'Мороженое — при низкой температуре вкус ощущается слабее; оценивайте при температуре употребления.',
              'Молочные напитки и коктейли — для усиления молочной ноты; в кислой (фруктовой) основе молочный профиль может раскрываться иначе, проверьте на пробе.',
              'Глазури и шоколадные массы — важна форма, хорошо смешивающаяся с жиром; ароматизатор на водной основе может распределиться неравномерно.',
            ],
          },
          { h2: 'Сочетания: с чем объединять молочную ноту' },
          {
            ul: [
              'Молоко + ваниль — классический образ пломбира и молочного десерта.',
              'Сгущёнка + карамель или ириска — для конфетных и вафельных начинок.',
              'Варёная сгущёнка + фундук или арахис — для «орешков» и рулетов.',
              'Топлёное молоко + корица — для зимней выпечки и горячих напитков.',
            ],
          },
          {
            p: 'Главная нота — молочная, вспомогательная дополняет её, а не перебивает. Сначала проверяйте сочетание на небольшой партии.',
          },
          { h2: 'Порядок испытаний и дозировка' },
          {
            p: 'В карточке каждого товара указан рекомендуемый диапазон дозировки. Итоговое количество зависит от жирности, сахара, доли молочного компонента и технологии, поэтому определить его можно только на своей рецептуре:',
          },
          {
            ul: [
              'Приготовьте контрольный образец без ароматизатора — разницу видно только в сравнении с ним.',
              'Выберите нижнюю, среднюю и верхнюю точки диапазона из карточки и проверьте их на одной основе.',
              'Выпечку оценивайте после остывания, мороженое — при температуре употребления.',
              'Перепроверьте вкус через несколько дней хранения — молочные ноты со временем могут меняться.',
              'Зафиксируйте выбранное количество в технологической карте и перепроверяйте при смене сырья.',
            ],
          },
          { h2: 'Типичные ошибки' },
          {
            ul: [
              'Передозировка — молочная нота уходит в «сырный» или жирно-посторонний оттенок.',
              'Выбирать для выпечки профиль свежего молока — после печи он почти не ощущается.',
              'Смешивать в одном продукте молоко, сливки, карамель и ваниль одновременно — ни одна нота не узнаётся.',
              'Считать ароматизатор заменой технологической роли молочного компонента.',
              'Хранить вскрытую упаковку в тепле — ноты ослабевают; храните закрытой в прохладном месте.',
              'Вводить потребителя в заблуждение названием «молочный» на этикетке — название и состав должны соответствовать действующим нормам.',
            ],
          },
          { h2: 'Частые вопросы' },
          {
            faq: [
              {
                q: 'Чем отличается ароматизатор сгущённого молока от варёной сгущёнки?',
                a: 'Сгущённое молоко — сладкий, сливочный и лёгкий профиль. Варёная сгущёнка — более тёмный профиль со сдвигом к карамели и ириске. Первый больше подходит для кремов и мороженого, второй — для начинок, рулетов и печенья «орешки».',
              },
              {
                q: 'Какой молочный ароматизатор подходит для выпечки?',
                a: 'Обычно профили варёного или топлёного молока и варёной сгущёнки — они ближе к вкусу молока после нагрева. Результат после печи всё равно проверьте на своей рецептуре.',
              },
              {
                q: 'Какая дозировка молочного ароматизатора?',
                a: 'Начинайте с рекомендуемого диапазона из карточки товара и сравните нижнюю, среднюю и верхнюю точки. Итоговое количество зависит от жирности, сахара и технологии.',
              },
              {
                q: 'Есть ли у молочных ароматизаторов сертификат халяль?',
                a: 'Сертификат халяль и другие документы подтверждаются по конкретной позиции через запрос. Пришлите список нужных профилей — статус документов дадим по каждому отдельно.',
              },
              {
                q: 'Можно ли получить образцы?',
                a: 'Да, добавьте несколько молочных профилей в бесплатный набор образцов и сравните их на своей рецептуре. Цену и документы можно запросить через форму.',
              },
            ],
          },
        ],
        links: [
          { path: '/category/flavours/dairy', label: 'Молочные ароматизаторы: молоко, сгущёнка, сливки' },
          { path: '/industries/confectionery', label: 'Ароматизаторы для кондитерских изделий' },
          { path: '/industries/icecream', label: 'Ароматизаторы для мороженого' },
          { path: '/industries/bakery', label: 'Ароматизаторы для хлеба и выпечки' },
          { path: '/samples', label: 'Бесплатный набор образцов' },
          { path: '/quote', label: 'Запросить цену и документы' },
        ],
      },
    },
  },

  /* ------------------------------------------------------------------ 2 */
  {
    slug: 'asal-holva-va-zarang-aromatizatorlari',
    published: '2026-12-16',
    text: {
      uz: {
        title: 'Asal, holva va zarang siropi aromatizatori',
        description:
          'Asal, holva va zarang siropi aromatizatori: medovik, pryanik, to‘ldirma, muzqaymoq va ichimlikda qo‘llash, juftliklar, dozani sinash va xatolar.',
        intro:
          'Asal, holva va zarang siropi aromatizatorlari mahsulotga “issiq”, shirin va taniladigan ta’m beradi: medovik tort, pryanik, holvali to‘ldirma, muzqaymoq, granola yoki ichimlik. Qisqa javob: asal profili pishiriq, sut mahsulotlari va ichimliklarda, holva profili qandolat to‘ldirmasi, vafli va muzqaymoqda, zarang siropi esa pishiriq, nonushta mahsulotlari va muzqaymoqda ko‘proq ishlatiladi. To‘g‘ri tanlash tartibi: mahsulot va texnologiyani (pishiriladimi, sovuqmi) aniqlang, 2–3 ta yaqin profilni o‘z asosingizda solishtiring va mahsulot kartochkasidagi dozirovka oralig‘ida tayyor mahsulotni baholang. Quyida har bir profilning xususiyati, qo‘llash sohalari, sinov tartibi va xatolar.',
        blocks: [
          { h2: 'Nima uchun aromatizator, tabiiy asal yoki holva yetmaydimi' },
          {
            p: 'Tabiiy asal yoki holva retseptga shirinlik, rang va tuzilma beradi, lekin ularning xushbo‘y notalari pechda va uzoq saqlashda sezilarli darajada kamayadi. Bundan tashqari, asalning ta’mi navi va yig‘ilgan joyiga qarab har partiyada farq qiladi. Aromatizator asosiy xom ashyoni to‘liq almashtirmaydi, balki uning ta’mini “ko‘tarib”, barqaror qiladi: mahsulot har safar bir xil asalli yoki holvali ta’mga ega bo‘ladi.',
          },
          {
            p: 'Ba’zi mahsulotlarda — masalan, glazur, muzqaymoq yoki ichimlikda — tabiiy asalni ko‘p miqdorda qo‘shish texnologik jihatdan noqulay: qovushqoqlik, shakar balansi va narx o‘zgaradi. Bunday hollarda aromatizator ta’m vazifasini o‘ziga oladi, shirinlik va tuzilma esa retseptning boshqa komponentlari bilan ta’minlanadi.',
          },
          { h2: 'Katalogdagi profillar va yaqin yo‘nalishlar' },
          {
            ul: [
              'Asal — gulli-shirin, biroz mumli asal notasi; pishiriq, sut mahsulotlari, ichimliklar va souslar uchun.',
              'Holva — qovurilgan urug‘ va shakarning sharqona shirinlik notasi; qandolat, pishiriq va sut desertlari uchun.',
              'Zarang siropi — karamelga yaqin, yog‘ochsimon-shirin profil; pishiriq, muzqaymoq va sut mahsulotlari uchun.',
              'Yaqin yordamchi notalar: kunjut va yeryong‘oq (yong‘oq guruhida), pistali iris, karamel, dolchin va boshqa ziravorlar.',
            ],
          },
          { h2: 'Asal aromatizatori: qayerda ishlatiladi' },
          {
            ul: [
              'Medovik va asalli tortlar, pryanik, asalli pechene — pechda uchuvchan notalar kamayadi, shuning uchun issiqlikka mo‘ljallangan pozitsiyani tanlang va ta’mni sovugandan keyin baholang.',
              'Yogurt, tvorogli desert va sut ichimliklari — asal profili sut kislotaliligi bilan yaxshi uyg‘unlashadi.',
              'Choy ichimliklari, sovuq choy va limonadlar — asal + limon yoki asal + zanjabil juftligi keng tarqalgan.',
              'Granola, donli batonchik va nonushta aralashmalari — asal notasi “tabiiy”, issiq obrazni beradi.',
              'Asal-xantal kabi souslar — shirin-achchiq muvozanatni sinovda tekshiring.',
            ],
          },
          {
            p: 'Iste’molchi qaysi asalni kutayotganini aniqlang. Yengil, gulli asal obrazi sut mahsulotlari va ichimliklarga mos, medovik va pryanikda esa ko‘pincha to‘qroq, karamelga moyil asal kutiladi — bunday hollarda asal notasini karamel yoki dolchin yordamchi notasi bilan to‘ldirish mumkin. Yordamchi nota asosiy asal ta’midan kuchli bo‘lmasligi kerak.',
          },
          { h2: 'Holva aromatizatori: sharqona shirinlik' },
          {
            p: 'Holva O‘zbekiston va MDH bozorida yaxshi taniladigan ta’m. Iste’molchi uni qovurilgan kungaboqar yoki kunjut urug‘i bilan bog‘laydi, shuning uchun aromatizator ham shu “qovurilgan urug‘ + shakar” obrazini beradi. Ko‘pchilik uchun bu bolalikdan tanish shirinlik, shuning uchun holva profili yangi mahsulot seriyasida mahalliy, tanish ta’m sifatida qulay tanlov bo‘ladi. Asosiy sohalar:',
          },
          {
            ul: [
              'Konfet, vafli va pechene to‘ldirmalari — yog‘li asos holva notasini yaxshi ushlab turadi.',
              'Muzqaymoq va sut desertlari — “holvali plombir” kabi mahalliy ta’mlar uchun.',
              'Pishiriq: rulet, keks, bulochka to‘ldirmasi.',
              'Kunjut yoki yeryong‘oq aromatizatori bilan juftlik — kerakli urug‘ yo‘nalishini (kunjutli yoki kungaboqarli holva) aniqroq qiladi.',
            ],
          },
          { h2: 'Zarang siropi va foydali juftliklar' },
          {
            p: 'Zarang siropi — mahalliy bozorda yangiroq, lekin qahvaxonalar, nonushta mahsulotlari va premium desertlar orqali tanilib borayotgan profil. U quymoq va vafli uchun siroplar, granola, muzqaymoq, kofe ichimliklari va pishiriqda ishlatiladi. Karamel va yong‘oq notalari bilan yaxshi birlashadi: zarang + yong‘oq yoki zarang + sariyog‘ juftligi nonushta seriyalari uchun qulay. Mahalliy bozor uchun yangi ta’m bo‘lgani sababli uni avval kichik seriyada sinab ko‘rish oqilona.',
          },
          {
            p: 'Uchala profil uchun keng qo‘llanadigan juftliklar:',
          },
          {
            ul: [
              'Asal + limon yoki asal + zanjabil — choy ichimliklari va limonadlar uchun.',
              'Asal + dolchin — pryanik, medovik va qishki pishiriq uchun.',
              'Asal + yong‘oq — pahlava va sharqona shirinliklar obrazi uchun.',
              'Holva + vanil — “holvali plombir” va sut desertlari uchun.',
              'Holva + kunjut yoki yeryong‘oq — urug‘ notasini aniqlashtirish uchun.',
              'Zarang + sariyog‘ yoki yong‘oq — nonushta mahsulotlari va muzqaymoq uchun.',
            ],
          },
          { h2: 'Sinov va dozirovka tartibi' },
          {
            p: 'Har bir mahsulot kartochkasida tavsiya etilgan dozirovka oralig‘i ko‘rsatilgan. Yakuniy miqdor shakar, yog‘, kislotalik va texnologiyaga bog‘liq, shuning uchun uni faqat o‘z retseptingizda aniqlash mumkin:',
          },
          {
            ul: [
              'Aromatizatorsiz nazorat namunasini tayyorlang.',
              'Kartochkadagi oraliqdan past, o‘rta va yuqori nuqtani bir xil asosda sinang.',
              'Retseptda tabiiy asal yoki holva bo‘lsa, aromatizator miqdorini ularni hisobga olib tanlang — ikkalasi birga ta’mni ortiqcha kuchaytirishi mumkin.',
              'Pishiriqni sovugandan keyin, muzqaymoqni iste’mol haroratida, ichimlikni sovutilgan holda baholang.',
              'Bir necha kun saqlab, ta’mni qayta tekshiring va tanlangan miqdorni texnologik kartaga yozing.',
            ],
          },
          { h2: 'Eng ko‘p uchraydigan xatolar' },
          {
            ul: [
              'Ortiqcha asal aromatizatori — ta’m “mumli”, dorivor yoki achchiq tusga kiradi.',
              'Pishiriqda sovuq mahsulot uchun mo‘ljallangan profilni ishlatish — pechdan keyin ta’m yo‘qoladi.',
              'Holvani bir vaqtning o‘zida shokolad, karamel va vanil bilan aralashtirish — holva tanilmay qoladi.',
              'Yorliq bilan iste’molchini chalg‘itish: “asal ta’mli” va “asal qo‘shilgan” — har xil narsa; mahsulot nomi tarkibga va amaldagi me’yorlarga mos bo‘lsin.',
              'Ochilgan qadoqni issiq va yorug‘ joyda saqlash — notalar kuchsizlanadi.',
            ],
          },
          { h2: 'Ko‘p beriladigan savollar' },
          {
            faq: [
              {
                q: 'Asal aromatizatori tabiiy asal o‘rnini bosadimi?',
                a: 'Ta’m va hid jihatidan qisman — ha, lekin asalning shirinligi, rangi va tuzilmasini bermaydi. Ko‘pincha aromatizator asal ta’mini kuchaytirish va barqarorlashtirish uchun ishlatiladi. Yorliqdagi nom tarkibga mos bo‘lishi kerak.',
              },
              {
                q: 'Holva aromatizatori qaysi mahsulotlarga mos?',
                a: 'Konfet va vafli to‘ldirmalari, muzqaymoq, sut desertlari va pishiriq to‘ldirmalariga. Kunjut yoki yeryong‘oq aromatizatori bilan juftlik kerakli holva turini aniqroq qiladi.',
              },
              {
                q: 'Dozirovkani qanday tanlash kerak?',
                a: 'Mahsulot kartochkasidagi tavsiya etilgan oraliqdan boshlang va past, o‘rta va yuqori nuqtani solishtiring. Retseptda tabiiy asal yoki holva bo‘lsa, ularni ham hisobga oling.',
              },
              {
                q: 'Bu aromatizatorlarning halol sertifikati bormi?',
                a: 'Halol sertifikati va boshqa hujjatlar aniq pozitsiya bo‘yicha so‘rov orqali tasdiqlanadi. Kerakli profillar ro‘yxatini yuboring — har biri bo‘yicha hujjatlar holati alohida beriladi.',
              },
              {
                q: 'Namuna va narxni qanday olish mumkin?',
                a: 'Bepul namuna qutisiga asal, holva va zarang siropi profillarini qo‘shib, o‘z retseptingizda solishtiring. Narx va hujjatlar so‘rov orqali beriladi.',
              },
            ],
          },
        ],
        links: [
          { path: '/category/flavours/sweet', label: 'Shirin va desert aromatizatorlari: asal, holva, karamel' },
          { path: '/category/flavours/nut', label: 'Yong‘oq aromatizatorlari: kunjut, yeryong‘oq, funduk' },
          { path: '/industries/bakery', label: 'Nonvoyxona va pishiriq uchun aromatizatorlar' },
          { path: '/industries/confectionery', label: 'Qandolat mahsulotlari uchun aromatizatorlar' },
          { path: '/samples', label: 'Bepul namuna qutisi' },
          { path: '/quote', label: 'Narx va hujjatlarni so‘rash' },
        ],
      },
      ru: {
        title: 'Ароматизатор мёда, халвы и кленового сиропа',
        description:
          'Ароматизаторы мёда, халвы и кленового сиропа: применение в медовиках, пряниках, начинках, мороженом и напитках, сочетания, дозировка и ошибки.',
        intro:
          'Ароматизаторы мёда, халвы и кленового сиропа придают продукту «тёплый», сладкий и узнаваемый вкус: медовик, пряник, халвичная начинка, мороженое, гранола или напиток. Короткий ответ: медовый профиль чаще используют в выпечке, молочных продуктах и напитках, халвичный — в кондитерских начинках, вафлях и мороженом, кленовый сироп — в выпечке, продуктах для завтрака и мороженом. Порядок выбора такой: определите продукт и технологию (выпекается или холодный), сравните 2–3 близких профиля на своей основе и подбирайте дозировку в пределах диапазона из карточки товара на готовом продукте. Ниже — особенности каждого профиля, области применения, порядок испытаний и ошибки.',
        blocks: [
          { h2: 'Зачем ароматизатор, если есть натуральный мёд или халва' },
          {
            p: 'Натуральный мёд или халва дают рецептуре сладость, цвет и структуру, но их ароматические ноты заметно ослабевают в печи и при длительном хранении. Кроме того, вкус мёда меняется от партии к партии в зависимости от сорта и места сбора. Ароматизатор не заменяет основное сырьё полностью, а «поднимает» и стабилизирует его вкус: продукт каждый раз получается с одинаковым медовым или халвичным вкусом.',
          },
          {
            p: 'В некоторых продуктах — например, в глазури, мороженом или напитке — вносить много натурального мёда технологически неудобно: меняются вязкость, баланс сахара и себестоимость. В таких случаях ароматизатор берёт на себя вкусовую задачу, а сладость и структуру обеспечивают другие компоненты рецептуры.',
          },
          { h2: 'Профили в каталоге и близкие направления' },
          {
            ul: [
              'Мёд — цветочно-сладкая нота мёда с лёгким восковым оттенком; выпечка, молочные продукты, напитки и соусы.',
              'Халва — восточная сладкая нота обжаренных семечек и сахара; кондитерские изделия, выпечка и молочные десерты.',
              'Кленовый сироп — профиль, близкий к карамели, с древесно-сладким оттенком; выпечка, мороженое и молочные продукты.',
              'Близкие вспомогательные ноты: кунжут и арахис (в ореховой группе), фисташковая ириска, карамель, корица и другие пряности.',
            ],
          },
          { h2: 'Ароматизатор мёда: где применяют' },
          {
            ul: [
              'Медовики и медовые торты, пряники, медовое печенье — в печи летучие ноты ослабевают, поэтому выбирайте позицию для термообработки и оценивайте вкус после остывания.',
              'Йогурты, творожные десерты и молочные напитки — медовый профиль хорошо сочетается с молочной кислотностью.',
              'Чайные напитки, холодный чай и лимонады — распространены сочетания мёд + лимон и мёд + имбирь.',
              'Гранола, злаковые батончики и смеси для завтрака — медовая нота создаёт «натуральный», тёплый образ.',
              'Соусы вроде медово-горчичного — баланс сладкого и острого проверьте на пробе.',
            ],
          },
          {
            p: 'Определите, какой мёд ожидает потребитель. Образ лёгкого цветочного мёда подходит молочным продуктам и напиткам, а в медовике и прянике чаще ждут более тёмный, тяготеющий к карамели мёд — в таких случаях медовую ноту можно дополнить вспомогательной нотой карамели или корицы. Вспомогательная нота не должна быть сильнее основного медового вкуса.',
          },
          { h2: 'Ароматизатор халвы: восточная сладость' },
          {
            p: 'Халва — хорошо знакомый вкус для рынка Узбекистана и СНГ. Потребитель связывает его с обжаренными семечками подсолнечника или кунжутом, поэтому ароматизатор передаёт именно образ «обжаренные семена + сахар». Основные области:',
          },
          {
            ul: [
              'Конфетные, вафельные и печеньевые начинки — жировая основа хорошо удерживает халвичную ноту.',
              'Мороженое и молочные десерты — для локальных вкусов вроде «пломбира с халвой».',
              'Выпечка: рулеты, кексы, начинки для булочек.',
              'Сочетание с ароматизатором кунжута или арахиса — делает нужное направление (кунжутная или подсолнечная халва) точнее.',
            ],
          },
          { h2: 'Кленовый сироп и удачные сочетания' },
          {
            p: 'Кленовый сироп — для местного рынка вкус более новый, но он становится узнаваемым через кофейни, продукты для завтрака и премиальные десерты. Его применяют в сиропах для блинов и вафель, граноле, мороженом, кофейных напитках и выпечке. Хорошо сочетается с карамельными и ореховыми нотами: клён + орех или клён + сливочное масло удобны для линеек продуктов для завтрака.',
          },
          {
            p: 'Распространённые сочетания для всех трёх профилей:',
          },
          {
            ul: [
              'Мёд + лимон или мёд + имбирь — для чайных напитков и лимонадов.',
              'Мёд + корица — для пряников, медовиков и зимней выпечки.',
              'Мёд + орех — для образа пахлавы и восточных сладостей.',
              'Халва + ваниль — для «пломбира с халвой» и молочных десертов.',
              'Халва + кунжут или арахис — чтобы уточнить ноту семян.',
              'Клён + сливочное масло или орех — для продуктов для завтрака и мороженого.',
            ],
          },
          { h2: 'Порядок испытаний и дозировка' },
          {
            p: 'В карточке каждого товара указан рекомендуемый диапазон дозировки. Итоговое количество зависит от сахара, жира, кислотности и технологии, поэтому определить его можно только на своей рецептуре:',
          },
          {
            ul: [
              'Приготовьте контрольный образец без ароматизатора.',
              'Проверьте нижнюю, среднюю и верхнюю точки диапазона из карточки на одной основе.',
              'Если в рецептуре есть натуральный мёд или халва, подбирайте количество ароматизатора с их учётом — вместе они могут чрезмерно усилить вкус.',
              'Выпечку оценивайте после остывания, мороженое — при температуре употребления, напиток — охлаждённым.',
              'Перепроверьте вкус через несколько дней хранения и зафиксируйте количество в технологической карте.',
            ],
          },
          { h2: 'Типичные ошибки' },
          {
            ul: [
              'Передозировка медового ароматизатора — вкус становится «восковым», аптечным или горьковатым.',
              'Использовать в выпечке профиль, рассчитанный на холодные продукты, — после печи вкус пропадает.',
              'Смешивать халву одновременно с шоколадом, карамелью и ванилью — халва перестаёт узнаваться.',
              'Вводить в заблуждение маркировкой: «со вкусом мёда» и «с мёдом» — разные вещи; название продукта должно соответствовать составу и действующим нормам.',
              'Хранить вскрытую упаковку в тёплом и светлом месте — ноты ослабевают.',
            ],
          },
          { h2: 'Частые вопросы' },
          {
            faq: [
              {
                q: 'Заменяет ли ароматизатор мёда натуральный мёд?',
                a: 'По вкусу и аромату — частично да, но сладость, цвет и структуру мёда он не даёт. Чаще ароматизатор используют, чтобы усилить и стабилизировать медовый вкус. Название на этикетке должно соответствовать составу.',
              },
              {
                q: 'Для каких продуктов подходит ароматизатор халвы?',
                a: 'Для конфетных и вафельных начинок, мороженого, молочных десертов и начинок для выпечки. Сочетание с ароматизатором кунжута или арахиса делает нужный тип халвы точнее.',
              },
              {
                q: 'Как подобрать дозировку?',
                a: 'Начинайте с рекомендуемого диапазона из карточки товара и сравните нижнюю, среднюю и верхнюю точки. Если в рецептуре есть натуральный мёд или халва, учитывайте и их.',
              },
              {
                q: 'Есть ли у этих ароматизаторов сертификат халяль?',
                a: 'Сертификат халяль и другие документы подтверждаются по конкретной позиции через запрос. Пришлите список нужных профилей — статус документов дадим по каждому отдельно.',
              },
              {
                q: 'Как получить образцы и цену?',
                a: 'Добавьте профили мёда, халвы и кленового сиропа в бесплатный набор образцов и сравните на своей рецептуре. Цену и документы можно запросить через форму.',
              },
            ],
          },
        ],
        links: [
          { path: '/category/flavours/sweet', label: 'Сладкие и десертные ароматизаторы: мёд, халва, карамель' },
          { path: '/category/flavours/nut', label: 'Ореховые ароматизаторы: кунжут, арахис, фундук' },
          { path: '/industries/bakery', label: 'Ароматизаторы для хлеба и выпечки' },
          { path: '/industries/confectionery', label: 'Ароматизаторы для кондитерских изделий' },
          { path: '/samples', label: 'Бесплатный набор образцов' },
          { path: '/quote', label: 'Запросить цену и документы' },
        ],
      },
    },
  },
];
