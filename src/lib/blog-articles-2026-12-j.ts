/**
 * BLOG — 2026-dekabr, 10-to‘plam: desert aromatizatorlari — chizkeyk, tiramisu,
 * krem-bryule, zavarnoy krem, kulfi (“ароматизатор чизкейк / тирамису /
 * крем-брюле”; vanil, karamel va qaymoq maqolalaridan farqli niyat: tayyor
 * “desert obrazi” beruvchi kompozit profillar) hamda qovun va tarvuz
 * aromatizatorlari (“ароматизатор дыни / арбуза”; umumiy mevali-rezavor
 * maqolasidan farqli niyat: bitta meva oilasi, sovuq texnologiya va mahalliy did).
 * Faqat umumiy soha bilimi va katalogdagi faol (flavours) pozitsiyalar.
 * Aniq dozirovka — faqat “mahsulot kartochkasidagi oraliq”; halol/sertifikat —
 * aniq pozitsiya bo‘yicha so‘rov orqali (katalogdagi `features` shablon — §4.16,
 * matnda da’vo sifatida ishlatilmaydi). Sog‘liq bo‘yicha va’dalar yo‘q.
 */

import type { BlogArticle } from './blog';

export const ARTICLES_2026_12_J: BlogArticle[] = [
  /* ------------------------------------------------------------------ 1 */
  {
    slug: 'desert-aromatizatorlari-chizkeyk-tiramisu-krem-bryule',
    published: '2026-12-15',
    text: {
      uz: {
        title: 'Chizkeyk, tiramisu, krem-bryule aromatizatori',
        description:
          'Chizkeyk, tiramisu, krem-bryule va zavarnoy krem aromatizatori: profillar farqi, muzqaymoq, sut va pishiriqda qo‘llash, dozani sinash va xatolar.',
        intro:
          'Desert aromatizatori — chizkeyk, tiramisu, krem-bryule, vanilli zavarnoy krem yoki kulfi — mahsulotga bitta meva yoki vanil notasini emas, iste’molchi taniydigan tayyor desert obrazini beradi. To‘g‘ri tanlash tartibi: avval asosni aniqlang (muzqaymoq, yogurt va tvorog deserti, krem-to‘ldirma yoki pishiriq), keyin 2–3 ta desert profilini o‘sha asosda yonma-yon solishtiring, yog‘, shakar va kislotalikni hisobga oling va mahsulot kartochkasidagi dozirovka oralig‘ida tayyor mahsulotni iste’mol haroratida baholang. Quyida profillar farqi, qo‘llash sohalari, sinov tartibi va eng ko‘p uchraydigan xatolar.',
        blocks: [
          { h2: 'Desert aromatizatori oddiy vanil yoki karameldan nimasi bilan farq qiladi' },
          {
            p: 'Vanil, karamel yoki qaymoq aromatizatori bitta asosiy notani beradi. Desert aromatizatori esa kompozit profil: unda bir nechta nota oldindan muvozanatlangan. Masalan, chizkeyk talqinida odatda qaymoqli pishloq, vanil va biroz “pishgan xamir” notasi birga keladi; tiramisuda — kofe, qaymoq va kakao; krem-bryuleda — vanilli tuxumli krem va kuydirilgan shakar. Natijada iste’molchi qadoqdagi nom bilan ta’mni darhol bog‘laydi.',
          },
          {
            p: 'Kompozit profilning afzalligi — tezlik va barqarorlik: texnolog uch-to‘rtta aromatizatorni o‘zi aralashtirib, har partiyada nisbatni tekshirib o‘tirmaydi. Kamchiligi — moslashuvchanlik kamroq: biror nota kuchliroq kerak bo‘lsa, uni alohida aromatizator bilan to‘ldirish kerak bo‘ladi. Ko‘p ishlab chiqaruvchilar shu yo‘lni tanlaydi: asos — desert aromatizatori, kerak bo‘lsa — bitta yordamchi nota (vanil, qaymoq yoki kofe).',
          },
          { h2: 'Katalogdagi desert profillari' },
          {
            p: 'Katalogning “Shirin va desert aromatizatorlari” guruhida quyidagi desert yo‘nalishlari bor. Nomiga qarab emas, o‘z asosingizda solishtirib tanlang — bir xil nom turli retseptda turlicha ochiladi.',
          },
          {
            ul: [
              'Chizkeyk — qaymoqli pishloq va vanil notasi; muzqaymoq, yogurt, tvorogli desert va pishiriq uchun.',
              'Ko‘k qarag‘atli, olchali va limonli chizkeyk — tayyor “meva + krem” juftligi; mevali qatlam va yangi ta’m seriyalari uchun.',
              'Tiramisu — kofe, qaymoq va kakao kombinatsiyasi; muzqaymoq, sut kokteyli, krem va tort uchun.',
              'Krem-bryule — vanilli krem va kuydirilgan shakar; muzqaymoq, sut desertlari va to‘ldirmalar uchun.',
              'Vanilli zavarnoy krem (custard) — tuxumli-sutli vanil profili; eklerlar, kremli to‘ldirma va puding uslubidagi desertlar uchun.',
              'Kulfi deserti — Janubiy Osiyo muzqaymog‘iga xos pishgan sut va ziravorli shirin profil; muzqaymoq va sut desertlari uchun.',
            ],
          },
          {
            p: 'Yaqin yo‘nalishlar ham foydali bo‘lishi mumkin: “Red Velvet” va “Olma pirogi” pishiriq profillari, karamel va iris, holva. Ular desert seriyasini kengaytirishda yordam beradi, lekin bir mahsulotda ikkitadan ortiq desert obrazini aralashtirmang — iste’molchi hech birini tanimay qoladi.',
          },
          { h2: 'Qayerda ishlatiladi: asosga qarab tanlash' },
          {
            ul: [
              'Muzqaymoq va muzlatilgan desertlar — desert profillari uchun eng tabiiy soha. Past haroratda ta’m sustroq seziladi, shuning uchun baholashni iste’mol haroratida o‘tkazing.',
              'Yogurt, tvorogli desert va glazurlangan sirkalar — sut asosining tabiiy kislotaliligi chizkeyk profiliga yaxshi mos keladi; tiramisu va krem-bryule uchun shirinlik muvozanatini tekshiring.',
              'Krem, to‘ldirma va glazur — yog‘li asos qaymoqli notalarni yaxshi ushlab turadi; vafli, rulet va konfet to‘ldirmasida kompozit profil qulay.',
              'Tort, keks va pechene — pechda uchuvchan notalar yo‘qoladi; issiqlikka mo‘ljallangan pozitsiyani tanlang va ta’mni pishirib, sovutib baholang.',
              'Sut kokteyllari va HoReCa ichimliklari — tiramisu va krem-bryule kofe ichimliklari hamda kokteyllar uchun “desert” variantini beradi.',
            ],
          },
          { h2: 'Yog‘, shakar va kislotalik: profil qanday o‘zgaradi' },
          {
            p: 'Desert aromatizatorining natijasi asos tarkibiga juda bog‘liq. Yog‘ qaymoqli va vanilli notalarni yumshatib, uzoqroq ushlab turadi; kam yog‘li asosda xuddi shu miqdor “quruqroq” va keskinroq seziladi. Shakar desert obrazini kuchaytiradi: shakar kamaytirilgan retseptda chizkeyk yoki krem-bryule bo‘sh tuyulishi mumkin, bunda aromatizatorni emas, avval shirinlik muvozanatini tekshiring. Kislotalik chizkeykka “tvorogli” yangilik beradi, lekin krem-bryule va zavarnoy krem profilini xira qiladi.',
          },
          {
            p: 'Tiramisuda yana bir nozik joy — kofe. Agar retseptda haqiqiy kofe yoki kofe ekstrakti bo‘lsa, aromatizatorning kofe qismi bilan birga ortiqcha achchiqlik paydo bo‘lishi mumkin. Bunday holatda dozani pastki chegaradan boshlang yoki kofe miqdorini qayta ko‘rib chiqing.',
          },
          { h2: 'Dozirovkani qanday sinash kerak' },
          {
            p: 'Har bir mahsulot kartochkasida tavsiya etilgan dozirovka oralig‘i ko‘rsatilgan. Yakuniy miqdor yog‘, shakar, kislotalik va texnologiyaga bog‘liq, shuning uchun uni faqat o‘z retseptingizda aniqlash mumkin. Ishonchli tartib:',
          },
          {
            ul: [
              'Aromatizatorsiz nazorat namunasini tayyorlang — farqni faqat u bilan solishtirib ko‘rasiz.',
              'Kartochkadagi oraliqning pastki, o‘rta va yuqori nuqtalarida uchta namuna qiling.',
              'Muzqaymoqni muzlatib, iste’mol haroratida; pishiriqni pishirib va to‘liq sovutib baholang.',
              'Bir necha kishi bilan nomsiz (ko‘r) baholash o‘tkazing: desert nomini aytmasdan “bu qanday desert?” deb so‘rang — profil taninadimi, shu muhim.',
              'Tanlangan variantni saqlash muddati davomida qayta tekshiring: qaymoqli notalar vaqt o‘tishi bilan o‘zgarishi mumkin.',
            ],
          },
          { h2: 'Tez-tez uchraydigan xatolar' },
          {
            ul: [
              'Konsentratni flakondan hidlab tanlash — desert profili tayyor mahsulotda butunlay boshqacha ochiladi.',
              'Bir mahsulotda chizkeyk, tiramisu va karamelni birga ishlatish — natijada “umumiy shirin” ta’m qoladi.',
              'Muzqaymoqni xona haroratidagi aralashma holatida baholash — muzlatilganda ta’m ancha sust seziladi.',
              'Shakarni kamaytirib, aromatizator miqdorini qayta sinamaslik — desert obrazi yo‘qoladi.',
              'Pishiriq uchun issiqlikka mo‘ljallanmagan pozitsiyani sinovsiz ishlatish.',
              'Rang va nomni moslashtirmaslik — iste’molchi krem-bryuleni och sariq, tiramisuni kofe rangida kutadi.',
            ],
          },
          { h2: 'Hujjatlar va saqlash' },
          {
            p: 'Tiramisu kabi profillarda ba’zan liker notasi bo‘ladi, shuning uchun alkogolsiz tarkib yoki halol hujjati kerak bo‘lsa, buni so‘rovda oldindan yozing — spetsifikatsiya va hujjatlar aniq pozitsiya bo‘yicha beriladi. Aromatizatorlarni yopiq idishda, salqin va qorong‘i joyda saqlang; yaroqlilik muddati mahsulot kartochkasi va hujjatda ko‘rsatilgan. Narx va minimal hajm har bir so‘rov bo‘yicha alohida hisoblanadi.',
          },
          {
            p: 'Eng tez yo‘l — bepul namuna qutisi: unga 8 tagacha pozitsiya qo‘shib, masalan, chizkeyk, tiramisu, krem-bryule va zavarnoy kremni bitta muzqaymoq yoki yogurt asosida solishtirishingiz mumkin.',
          },
          { h2: 'Ko‘p beriladigan savollar' },
          {
            faq: [
              {
                q: 'Chizkeyk aromatizatorini o‘zim vanil va qaymoqdan yig‘sam bo‘ladimi?',
                a: 'Bo‘ladi, lekin bu ko‘proq sinov va har partiyada nisbat nazoratini talab qiladi. Tayyor chizkeyk profili tezroq va barqarorroq natija beradi; kerak bo‘lsa, unga bitta yordamchi nota (vanil yoki qaymoq) qo‘shiladi.',
              },
              {
                q: 'Desert aromatizatori muzqaymoqda qancha qo‘shiladi?',
                a: 'Mahsulot kartochkasidagi tavsiya etilgan oraliqdan boshlang va pastki, o‘rta va yuqori nuqtalarda sinang. Baholashni muzlatilgan mahsulotda, iste’mol haroratida o‘tkazing — aralashma holatida ta’m kuchliroq seziladi.',
              },
              {
                q: 'Krem-bryule aromatizatori pishiriqqa mos keladimi?',
                a: 'Profil pishiriq, to‘ldirma va kremlar uchun ham ishlatiladi, lekin pechda uchuvchan notalar qisman yo‘qoladi. Natijani o‘z retseptingizda pishirib va sovutib tekshiring.',
              },
              {
                q: 'Tiramisu aromatizatorida alkogol bormi?',
                a: 'Tarkib aniq pozitsiyaga bog‘liq. Alkogolsiz tarkib yoki halol hujjati kerak bo‘lsa, so‘rovda yozing — spetsifikatsiya shu pozitsiya bo‘yicha beriladi.',
              },
            ],
          },
        ],
        links: [
          { path: '/category/flavours/sweet', label: 'Shirin va desert aromatizatorlari' },
          { path: '/industries/icecream', label: 'Muzqaymoq uchun aromatizatorlar' },
          { path: '/industries/confectionery', label: 'Qandolat mahsulotlari uchun aromatizatorlar' },
          { path: '/samples', label: 'Bepul namuna qutisi' },
          { path: '/quote', label: 'Narx va hujjatlarni so‘rash' },
        ],
      },
      ru: {
        title: 'Ароматизатор чизкейк, тирамису и крем-брюле',
        description:
          'Ароматизаторы чизкейк, тирамису, крем-брюле и заварной крем: чем отличаются, как применять в мороженом, молочке и выпечке, как подобрать дозировку.',
        intro:
          'Десертный ароматизатор — чизкейк, тирамису, крем-брюле, ванильный заварной крем или кульфи — даёт продукту не одну фруктовую или ванильную ноту, а узнаваемый образ готового десерта. Порядок выбора такой: сначала определите основу (мороженое, йогуртовый и творожный десерт, крем-начинка или выпечка), затем сравните 2–3 десертных профиля на этой основе, учтите жирность, сахар и кислотность и подбирайте дозировку в пределах диапазона из карточки товара, оценивая готовый продукт при температуре употребления. Ниже — чем отличаются профили, где их применяют, как проводить пробы и какие ошибки встречаются чаще всего.',
        blocks: [
          { h2: 'Чем десертный ароматизатор отличается от ванили или карамели' },
          {
            p: 'Ароматизатор ванили, карамели или сливок задаёт одну главную ноту. Десертный ароматизатор — композиционный профиль, в котором несколько нот уже сбалансированы. В трактовке чизкейка обычно сочетаются сливочный сыр, ваниль и лёгкая нота выпеченного теста; в тирамису — кофе, сливки и какао; в крем-брюле — ванильный яичный крем и жжёный сахар. Благодаря этому потребитель сразу связывает вкус с названием на упаковке.',
          },
          {
            p: 'Преимущество композиционного профиля — скорость и стабильность: технологу не нужно смешивать три-четыре ароматизатора и проверять соотношение в каждой партии. Недостаток — меньше гибкости: если нужна более выраженная нота, её добавляют отдельным ароматизатором. Многие производители идут именно так: основа — десертный ароматизатор, при необходимости — одна вспомогательная нота (ваниль, сливки или кофе).',
          },
          { h2: 'Десертные профили в каталоге' },
          {
            p: 'В группе «Сладкие и десертные ароматизаторы» каталога есть следующие десертные направления. Выбирайте не по названию, а сравнивая на своей основе: один и тот же вкус в разных рецептурах раскрывается по-разному.',
          },
          {
            ul: [
              'Чизкейк — сливочный сыр и ваниль; для мороженого, йогуртов, творожных десертов и выпечки.',
              'Черничный, вишнёвый и лимонный чизкейк — готовая пара «фрукт + крем»; для фруктовых прослоек и новых вкусовых линеек.',
              'Тирамису — сочетание кофе, сливок и какао; для мороженого, молочных коктейлей, кремов и тортов.',
              'Крем-брюле — ванильный крем и жжёный сахар; для мороженого, молочных десертов и начинок.',
              'Ванильный заварной крем — яично-молочный ванильный профиль; для эклеров, кремовых начинок и десертов в стиле пудинга.',
              'Десерт кульфи — сладкий профиль с нотой топлёного молока и пряностей, характерный для южноазиатского мороженого; для мороженого и молочных десертов.',
            ],
          },
          {
            p: 'Полезны и соседние направления: выпечные профили «Красный бархат» и «Яблочный пирог», карамель и ириска, халва. Они помогают расширить десертную линейку, но не смешивайте в одном продукте больше двух десертных образов — потребитель не узнает ни один.',
          },
          { h2: 'Где применяют: выбор по основе' },
          {
            ul: [
              'Мороженое и замороженные десерты — самая естественная область для десертных профилей. При низкой температуре вкус ощущается слабее, поэтому оценивайте продукт при температуре подачи.',
              'Йогурты, творожные десерты и глазированные сырки — природная кислотность молочной основы хорошо поддерживает чизкейк; для тирамису и крем-брюле проверьте баланс сладости.',
              'Кремы, начинки и глазури — жировая основа хорошо удерживает сливочные ноты; в начинках для вафель, рулетов и конфет композиционный профиль удобен.',
              'Торты, кексы и печенье — в печи летучие ноты теряются; выбирайте позиции для термообработки и оценивайте вкус после выпечки и остывания.',
              'Молочные коктейли и напитки HoReCa — тирамису и крем-брюле дают «десертную» версию кофейных напитков и коктейлей.',
            ],
          },
          { h2: 'Жир, сахар и кислотность: как меняется профиль' },
          {
            p: 'Результат десертного ароматизатора сильно зависит от состава основы. Жир смягчает сливочные и ванильные ноты и дольше их удерживает; в маложирной основе та же дозировка звучит «суше» и резче. Сахар усиливает десертный образ: в рецептуре со сниженным сахаром чизкейк или крем-брюле может казаться пустым — в этом случае сначала проверьте баланс сладости, а не увеличивайте ароматизатор. Кислотность придаёт чизкейку «творожную» свежесть, но приглушает профили крем-брюле и заварного крема.',
          },
          {
            p: 'В тирамису есть ещё одна тонкость — кофе. Если в рецептуре уже есть натуральный кофе или кофейный экстракт, вместе с кофейной частью ароматизатора может появиться лишняя горечь. В таком случае начинайте с нижней границы дозировки или пересмотрите количество кофе.',
          },
          { h2: 'Как подобрать дозировку' },
          {
            p: 'В карточке каждого товара указан рекомендуемый диапазон дозировки. Итоговое количество зависит от жирности, сахара, кислотности и технологии, поэтому определить его можно только на своей рецептуре. Надёжный порядок:',
          },
          {
            ul: [
              'Приготовьте контрольный образец без ароматизатора — разницу видно только в сравнении с ним.',
              'Сделайте три образца: в нижней, средней и верхней точке диапазона из карточки.',
              'Мороженое оценивайте после заморозки при температуре употребления; выпечку — после выпечки и полного остывания.',
              'Проведите слепую оценку с несколькими людьми: не называя десерт, спросите «какой это десерт?» — важно, узнаётся ли профиль.',
              'Перепроверьте выбранный вариант в течение срока годности: сливочные ноты со временем могут меняться.',
            ],
          },
          { h2: 'Типичные ошибки' },
          {
            ul: [
              'Выбор по запаху концентрата из флакона — в готовом продукте десертный профиль раскрывается совсем иначе.',
              'Чизкейк, тирамису и карамель в одном продукте — в итоге остаётся «просто сладкий» вкус.',
              'Оценка мороженого по смеси комнатной температуры — после заморозки вкус заметно слабее.',
              'Снижение сахара без повторного подбора дозировки ароматизатора — десертный образ теряется.',
              'Использование в выпечке позиции, не рассчитанной на термообработку, без пробы.',
              'Несоответствие цвета названию — потребитель ждёт светло-кремовое крем-брюле и тирамису кофейного оттенка.',
            ],
          },
          { h2: 'Документы и хранение' },
          {
            p: 'В профилях вроде тирамису иногда присутствует ликёрная нота, поэтому, если нужен состав без спирта или халяльный сертификат, укажите это в запросе заранее — спецификация и документы предоставляются по конкретной позиции. Храните ароматизаторы в закрытой таре, в прохладном и тёмном месте; срок годности указан в карточке товара и документах. Цена и минимальный объём рассчитываются по каждому запросу отдельно.',
          },
          {
            p: 'Самый быстрый путь — бесплатный бокс образцов: добавьте до 8 позиций и сравните, например, чизкейк, тирамису, крем-брюле и заварной крем на одной основе мороженого или йогурта.',
          },
          { h2: 'Частые вопросы' },
          {
            faq: [
              {
                q: 'Можно ли собрать вкус чизкейка самому из ванили и сливок?',
                a: 'Можно, но это требует больше проб и контроля соотношения в каждой партии. Готовый профиль чизкейка даёт более быстрый и стабильный результат; при необходимости к нему добавляют одну вспомогательную ноту — ваниль или сливки.',
              },
              {
                q: 'Сколько десертного ароматизатора добавлять в мороженое?',
                a: 'Начинайте с рекомендуемого диапазона из карточки товара и проверьте нижнюю, среднюю и верхнюю точки. Оценивайте замороженный продукт при температуре употребления — в смеси вкус ощущается сильнее.',
              },
              {
                q: 'Подходит ли ароматизатор крем-брюле для выпечки?',
                a: 'Профиль применяют и в выпечке, начинках и кремах, но в печи летучие ноты частично теряются. Проверьте результат на своей рецептуре после выпечки и остывания.',
              },
              {
                q: 'Есть ли спирт в ароматизаторе тирамису?',
                a: 'Состав зависит от конкретной позиции. Если нужен состав без спирта или халяльный сертификат, укажите это в запросе — спецификация предоставляется по этой позиции.',
              },
            ],
          },
        ],
        links: [
          { path: '/category/flavours/sweet', label: 'Сладкие и десертные ароматизаторы' },
          { path: '/industries/icecream', label: 'Ароматизаторы для мороженого' },
          { path: '/industries/confectionery', label: 'Ароматизаторы для кондитерских изделий' },
          { path: '/samples', label: 'Бесплатный бокс образцов' },
          { path: '/quote', label: 'Запросить цену и документы' },
        ],
      },
    },
  },
  /* ------------------------------------------------------------------ 2 */
  {
    slug: 'qovun-va-tarvuz-aromatizatorlari',
    published: '2026-12-15',
    text: {
      uz: {
        title: 'Qovun va tarvuz aromatizatori: qanday tanlash',
        description:
          'Qovun va tarvuz aromatizatori: kantalupa, asalli, mushk qovun, tarvuz; limonad, muzqaymoq va sut uchun tanlash, kislota bilan muvozanat, dozani sinash.',
        intro:
          'Qovun va tarvuz aromatizatori limonad, muzli choy, sirop, muzqaymoq, sorbet, yogurt va marmeladga yozgi, shirin-yangi meva notasini beradi. Bu notalar nozik: issiqlik, ortiqcha kislota va yorug‘lik ularni tez xiralashtiradi. To‘g‘ri tanlash tartibi: avval mahsulot turini va texnologiyani aniqlang (sovuq yoki issiq jarayon, shaffof yoki shaffof bo‘lmagan qadoq), keyin 2–3 ta qovun yoki tarvuz talqinini o‘sha asosda yonma-yon solishtiring, kislota va shirinlik muvozanatini sozlang va mahsulot kartochkasidagi dozirovka oralig‘ida tayyor mahsulotni saqlash muddati davomida sinang. Quyida profillar, qo‘llash sohalari, sinov tartibi va xatolar.',
        blocks: [
          { h2: 'Nega qovun va tarvuz alohida yondashuv talab qiladi' },
          {
            p: 'Qovun O‘zbekistonda eng sevimli yozgi mevalardan biri, shuning uchun mahalliy iste’molchi haqiqiy qovun ta’mini yaxshi biladi va “sun’iy” talqinni darhol sezadi. Bu ham imkoniyat, ham talab: qovun yoki tarvuz ta’mli mahsulot mahalliy didga yaqin, lekin profil tanlash va sinovga ko‘proq e’tibor kerak.',
          },
          {
            p: 'Texnik jihatdan qovun va tarvuz notalari yengil va “yashil”: ularda yangi meva, biroz bodring va suvli yangilik qirralari bor. Shu sababli ular olma yoki qulupnayga nisbatan issiqlik, kislota va uzoq saqlashda tezroq o‘zgaradi. Tanlov “eng kuchli hidli” pozitsiyani emas, tayyor mahsulotda barqaror qoladigan talqinni topishdan iborat.',
          },
          { h2: 'Katalogdagi qovun va tarvuz profillari' },
          {
            p: 'Katalogning “Mevali aromatizatorlar” guruhida bir nechta qovun va tarvuz talqini bor. Ular bir-biridan shirinlik, “mushk” va yangilik darajasi bilan farq qiladi — o‘z asosingizda solishtirib tanlang.',
          },
          {
            ul: [
              'Qovun — universal qovun profili; ichimlik, muzqaymoq va sut mahsulotlari uchun boshlang‘ich nuqta.',
              'Kantalupa qovun — to‘q sariq etli qovunga xos, quyuqroq va mushkli talqin.',
              'Asalli qovun (honeydew) — yashil etli qovunning yengil, asalli-yangi profili.',
              'Mushk qovun va shirin qovun — shirinroq va “pishgan” talqinlar; sut ichimliklari va desertlar uchun.',
              'Qovun Rita va Blue Melon — o‘ziga xos talqinlar; yorqin ichimlik va muzqaymoq seriyalari uchun namunada baholang.',
              'Tarvuz va shirin tarvuz — suvli, yangi tarvuz notasi; limonad, sorbet, marmelad va yozgi seriyalar uchun.',
            ],
          },
          { h2: 'Qayerda ishlatiladi' },
          {
            ul: [
              'Limonad, gazli va gazsiz ichimliklar, muzli choy, ta’mli suv va siroplar — qovun va tarvuz uchun asosiy soha.',
              'Muzqaymoq, sorbet va muzli desertlar — sovuq texnologiya nozik notalarni yaxshi saqlaydi.',
              'Yogurt, sut kokteyli va ayron uslubidagi ichimliklar — shirin qovun va asalli qovun sut asosiga yaxshi mos keladi.',
              'Marmelad, jele va chaynaladigan konfetlar — tarvuz yorqin “yozgi” obraz beradi; issiq quyish jarayonida notaning saqlanishini tekshiring.',
              'HoReCa: kokteyl asoslari, smuzi va mavsumiy menyu ichimliklari.',
            ],
          },
          {
            p: 'Amaliy maslahat: yangi qovun yoki tarvuz mahsulotini avval sovuq jarayonli bitta mahsulotda (masalan, limonad yoki muzqaymoq) sinab ko‘ring. U yerda tanlangan profil keyin issiq jarayonli mahsulotlarga (marmelad, pishiriq to‘ldirmasi) o‘tkazilganda qanchalik o‘zgarishini solishtirish osonroq bo‘ladi.',
          },
          { h2: 'Juftliklar: qovun va tarvuz nima bilan yaxshi ochiladi' },
          {
            p: 'Qovun va tarvuz yakka holda ham, juftlikda ham ishlatiladi. Juftlik mahsulotni yangi qiladi va nozik notani “ko‘tarib” turadi, lekin asosiy ta’m baribir qovun yoki tarvuz bo‘lib qolishi kerak.',
          },
          {
            ul: [
              'Qovun + yalpiz yoki laym — yangi, salqin ichimliklar uchun.',
              'Qovun + qaymoq yoki vanil — muzqaymoq va sut desertlari uchun yumshoq talqin.',
              'Tarvuz + yalpiz, laym yoki qulupnay — limonad, sorbet va marmelad uchun.',
              'Qovun + asal notasi — shirin qovun obrazini kuchaytirish uchun, ehtiyotkorlik bilan.',
            ],
          },
          { h2: 'Kislota, shirinlik, rang va yorug‘lik' },
          {
            p: 'Qovun tabiatan kam kislotali meva. Ichimlikka ko‘p kislota qo‘shilsa, qovun notasi “dorivor” yoki notabiiy tuyuladi; tarvuz biroz ko‘proq kislotani ko‘taradi. Shuning uchun aromatizator miqdorini kislota va shakar darajasi bilan birga sozlang: biri o‘zgarsa, ikkinchisini qayta sinang. Shirinlashtirgich bilan ishlaganda qovunning shirin “pishganlik” notasi zaiflashishi mumkin — bunda shirin qovun yoki asalli qovun talqinlari yordam beradi.',
          },
          {
            p: 'Iste’molchi qovun mahsulotini sariq yoki to‘q sariq, tarvuzni pushti yoki qizil rangda kutadi. Rang va nom mos kelmasa, ta’m ham sustroq qabul qilinadi. Shaffof qadoqda yorug‘lik ham rangni, ham nozik meva notalarini o‘zgartirishi mumkin — saqlash sinovini haqiqiy qadoqda o‘tkazing.',
          },
          { h2: 'Dozirovkani qanday sinash kerak' },
          {
            p: 'Har bir mahsulot kartochkasida tavsiya etilgan dozirovka oralig‘i ko‘rsatilgan. Yakuniy miqdor kislota, shakar, gaz va texnologiyaga bog‘liq, shuning uchun uni faqat o‘z retseptingizda aniqlash mumkin. Ishonchli tartib:',
          },
          {
            ul: [
              'Aromatizatorsiz nazorat namunasini tayyorlang.',
              'Kartochkadagi oraliqning pastki, o‘rta va yuqori nuqtalarida uchta namuna qiling.',
              'Ichimlikni sovutilgan holatda, muzqaymoqni iste’mol haroratida baholang.',
              'Pasterizatsiya yoki issiq quyish bo‘lsa, ta’mni ishlov berishdan keyin baholang.',
              'Nomsiz (ko‘r) baholash o‘tkazing va natijani yozib boring.',
              'Tanlangan variantni saqlash muddati davomida, haqiqiy qadoqda qayta tekshiring: qovun notasi vaqt o‘tishi bilan susayishi mumkin.',
            ],
          },
          { h2: 'Tez-tez uchraydigan xatolar' },
          {
            ul: [
              'Faqat flakondagi hidga qarab tanlash — qovun konsentrati va tayyor ichimlikdagi ta’m keskin farq qiladi.',
              'Kislotani limonad “standarti” bo‘yicha qo‘shish — qovun notasi notabiiy bo‘lib qoladi.',
              'Qovun va tarvuzni bitta mahsulotda birga ishlatish — ikkala obraz ham xiralashadi.',
              'Issiq jarayondan oldin baholab, keyin tekshirmaslik.',
              'Saqlash sinovini shaffof qadoqda o‘tkazmaslik — yorug‘lik ta’sirini bilmay qolasiz.',
              'Ichimlikni xona haroratida baholash — iste’molchi uni sovuq ichadi.',
            ],
          },
          { h2: 'Hujjatlar va saqlash' },
          {
            p: 'Halol hujjati, spetsifikatsiya va xavfsizlik ma’lumotlari aniq pozitsiya bo‘yicha so‘rov orqali beriladi — talablaringizni so‘rovda oldindan yozing. Aromatizatorlarni yopiq idishda, salqin va qorong‘i joyda saqlang; yaroqlilik muddati mahsulot kartochkasi va hujjatda ko‘rsatilgan. Narx va minimal hajm har bir so‘rov bo‘yicha alohida hisoblanadi.',
          },
          {
            p: 'Eng tez yo‘l — bepul namuna qutisi: unga 8 tagacha pozitsiya qo‘shib, masalan, qovun, asalli qovun, kantalupa va tarvuzni bitta limonad yoki muzqaymoq asosida solishtirishingiz mumkin.',
          },
          { h2: 'Ko‘p beriladigan savollar' },
          {
            faq: [
              {
                q: 'Limonad uchun qaysi qovun aromatizatori mos keladi?',
                a: 'Odatda yengil va yangi talqinlar — universal qovun yoki asalli qovun — ichimlikda yaxshi ochiladi. Aniq tanlovni o‘z asosingizda, kislota va shakar darajasi bilan birga 2–3 variantni sinab qiling.',
              },
              {
                q: 'Qovun aromatizatori nega saqlash davomida susayadi?',
                a: 'Qovun notalari yengil va nozik, ular kislota, yorug‘lik va harorat ta’sirida tezroq o‘zgaradi. Shuning uchun saqlash sinovini haqiqiy qadoqda va retseptdagi kislotalik bilan o‘tkazing.',
              },
              {
                q: 'Tarvuz aromatizatori qancha qo‘shiladi?',
                a: 'Mahsulot kartochkasidagi tavsiya etilgan oraliqdan boshlang va pastki, o‘rta va yuqori nuqtalarda sinang. Yakuniy miqdor kislota, shakar va texnologiyaga bog‘liq.',
              },
              {
                q: 'Qovun aromatizatorini muzqaymoqda ishlatsa bo‘ladimi?',
                a: 'Ha, katalogdagi bir qator qovun va tarvuz pozitsiyalari muzqaymoq uchun ham mo‘ljallangan. Sovuq texnologiya nozik notalarni yaxshi saqlaydi; baholashni iste’mol haroratida o‘tkazing.',
              },
            ],
          },
        ],
        links: [
          { path: '/category/flavours/fruit', label: 'Mevali aromatizatorlar' },
          { path: '/industries/beverages', label: 'Ichimliklar uchun aromatizatorlar' },
          { path: '/industries/icecream', label: 'Muzqaymoq uchun aromatizatorlar' },
          { path: '/samples', label: 'Bepul namuna qutisi' },
          { path: '/quote', label: 'Narx va hujjatlarni so‘rash' },
        ],
      },
      ru: {
        title: 'Ароматизатор дыни и арбуза: как выбрать',
        description:
          'Ароматизатор дыни и арбуза: канталупа, медовая, мускусная дыня, арбуз; выбор для лимонада, мороженого и молочки, баланс кислоты, подбор дозировки.',
        intro:
          'Ароматизатор дыни и арбуза придаёт лимонадам, холодному чаю, сиропам, мороженому, сорбетам, йогуртам и мармеладу летнюю сладко-свежую фруктовую ноту. Эти ноты деликатные: нагрев, избыток кислоты и свет быстро делают их тусклыми. Порядок выбора такой: сначала определите тип продукта и технологию (холодный или горячий процесс, прозрачная или непрозрачная упаковка), затем сравните 2–3 трактовки дыни или арбуза на этой основе, настройте баланс кислоты и сладости и подбирайте дозировку в пределах диапазона из карточки товара, проверяя готовый продукт в течение срока годности. Ниже — профили, области применения, порядок испытаний и ошибки.',
        blocks: [
          { h2: 'Почему дыня и арбуз требуют особого подхода' },
          {
            p: 'Дыня — один из самых любимых летних фруктов в Узбекистане, поэтому местный потребитель хорошо знает вкус настоящей дыни и сразу замечает «искусственную» трактовку. Это и возможность, и требование: продукт со вкусом дыни или арбуза близок местному вкусу, но выбору профиля и испытаниям нужно уделить больше внимания.',
          },
          {
            p: 'Технически ноты дыни и арбуза лёгкие и «зелёные»: в них есть свежий фрукт, немного огурца и сочная свежесть. Поэтому они сильнее, чем яблоко или клубника, меняются при нагреве, в кислой среде и при долгом хранении. Задача выбора — найти не самый сильный по запаху вариант, а трактовку, которая остаётся стабильной в готовом продукте.',
          },
          { h2: 'Профили дыни и арбуза в каталоге' },
          {
            p: 'В группе «Фруктовые ароматизаторы» каталога есть несколько трактовок дыни и арбуза. Они различаются сладостью, «мускусностью» и свежестью — выбирайте, сравнивая на своей основе.',
          },
          {
            ul: [
              'Дыня — универсальный дынный профиль; отправная точка для напитков, мороженого и молочной продукции.',
              'Дыня канталупа — более насыщенная, мускусная трактовка, характерная для дыни с оранжевой мякотью.',
              'Медовая дыня (honeydew) — лёгкий медово-свежий профиль дыни с зелёной мякотью.',
              'Мускусная и сладкая дыня — более сладкие, «спелые» трактовки; для молочных напитков и десертов.',
              'Дыня Рита и Blue Melon — своеобразные трактовки; оценивайте на образцах для ярких линеек напитков и мороженого.',
              'Арбуз и сладкий арбуз — сочная свежая нота арбуза; для лимонадов, сорбетов, мармелада и летних линеек.',
            ],
          },
          { h2: 'Где применяют' },
          {
            ul: [
              'Лимонады, газированные и негазированные напитки, холодный чай, ароматизированная вода и сиропы — основная область для дыни и арбуза.',
              'Мороженое, сорбеты и ледяные десерты — холодная технология хорошо сохраняет деликатные ноты.',
              'Йогурты, молочные коктейли и кисломолочные напитки — сладкая и медовая дыня хорошо сочетаются с молочной основой.',
              'Мармелад, желе и жевательные конфеты — арбуз даёт яркий «летний» образ; при горячем отливе проверьте сохранность ноты.',
              'HoReCa: основы для коктейлей, смузи и напитки сезонного меню.',
            ],
          },
          {
            p: 'Практический совет: новый продукт со вкусом дыни или арбуза сначала проверьте в одном продукте с холодной технологией (например, лимонаде или мороженом). Так проще сравнить, насколько выбранный профиль меняется при переносе в продукты с горячим процессом — мармелад или начинку для выпечки.',
          },
          { h2: 'Сочетания: с чем раскрываются дыня и арбуз' },
          {
            p: 'Дыню и арбуз используют и соло, и в паре. Пара делает продукт свежее и «поддерживает» деликатную ноту, но главным вкусом всё равно должны остаться дыня или арбуз.',
          },
          {
            ul: [
              'Дыня + мята или лайм — для свежих освежающих напитков.',
              'Дыня + сливки или ваниль — мягкая трактовка для мороженого и молочных десертов.',
              'Арбуз + мята, лайм или клубника — для лимонадов, сорбетов и мармелада.',
              'Дыня + медовая нота — для усиления образа сладкой дыни, осторожно.',
            ],
          },
          { h2: 'Кислота, сладость, цвет и свет' },
          {
            p: 'Дыня по природе малокислотный фрукт. Если в напиток добавить много кислоты, дынная нота становится «аптечной» или ненатуральной; арбуз переносит кислоту немного лучше. Поэтому настраивайте дозировку ароматизатора вместе с уровнем кислоты и сахара: изменился один параметр — перепроверьте другой. С подсластителями сладкая «спелая» нота дыни может ослабевать — здесь помогают трактовки сладкой и медовой дыни.',
          },
          {
            p: 'Потребитель ждёт от дынного продукта жёлтого или оранжевого цвета, от арбузного — розового или красного. Если цвет не соответствует названию, вкус воспринимается слабее. В прозрачной упаковке свет может менять и цвет, и деликатные фруктовые ноты — проводите тест хранения в реальной упаковке.',
          },
          { h2: 'Как подобрать дозировку' },
          {
            p: 'В карточке каждого товара указан рекомендуемый диапазон дозировки. Итоговое количество зависит от кислотности, сахара, газации и технологии, поэтому определить его можно только на своей рецептуре. Надёжный порядок:',
          },
          {
            ul: [
              'Приготовьте контрольный образец без ароматизатора.',
              'Сделайте три образца: в нижней, средней и верхней точке диапазона из карточки.',
              'Напиток оценивайте охлаждённым, мороженое — при температуре употребления.',
              'Если есть пастеризация или горячий розлив, оценивайте вкус после обработки.',
              'Проведите слепую оценку и записывайте результаты.',
              'Перепроверьте выбранный вариант в течение срока годности в реальной упаковке: нота дыни со временем может ослабевать.',
            ],
          },
          { h2: 'Типичные ошибки' },
          {
            ul: [
              'Выбор только по запаху из флакона — вкус концентрата дыни и готового напитка сильно различается.',
              'Кислота «по стандарту лимонада» — дынная нота становится ненатуральной.',
              'Дыня и арбуз в одном продукте — оба образа размываются.',
              'Оценка до горячего процесса без проверки после него.',
              'Тест хранения не в прозрачной упаковке — влияние света остаётся неизвестным.',
              'Оценка напитка при комнатной температуре — потребитель пьёт его холодным.',
            ],
          },
          { h2: 'Документы и хранение' },
          {
            p: 'Халяльный сертификат, спецификация и данные по безопасности предоставляются по запросу на конкретную позицию — укажите требования в запросе заранее. Храните ароматизаторы в закрытой таре, в прохладном и тёмном месте; срок годности указан в карточке товара и документах. Цена и минимальный объём рассчитываются по каждому запросу отдельно.',
          },
          {
            p: 'Самый быстрый путь — бесплатный бокс образцов: добавьте до 8 позиций и сравните, например, дыню, медовую дыню, канталупу и арбуз на одной основе лимонада или мороженого.',
          },
          { h2: 'Частые вопросы' },
          {
            faq: [
              {
                q: 'Какой ароматизатор дыни подходит для лимонада?',
                a: 'Обычно в напитке хорошо раскрываются лёгкие свежие трактовки — универсальная или медовая дыня. Точный выбор делайте на своей основе, сравнив 2–3 варианта вместе с уровнем кислоты и сахара.',
              },
              {
                q: 'Почему вкус дыни ослабевает при хранении?',
                a: 'Ноты дыни лёгкие и деликатные, они быстрее меняются под действием кислоты, света и температуры. Поэтому тест хранения проводите в реальной упаковке и при кислотности вашей рецептуры.',
              },
              {
                q: 'Сколько добавлять ароматизатора арбуза?',
                a: 'Начинайте с рекомендуемого диапазона из карточки товара и проверьте нижнюю, среднюю и верхнюю точки. Итоговое количество зависит от кислотности, сахара и технологии.',
              },
              {
                q: 'Можно ли использовать ароматизатор дыни в мороженом?',
                a: 'Да, ряд позиций дыни и арбуза в каталоге рассчитан в том числе на мороженое. Холодная технология хорошо сохраняет деликатные ноты; оценивайте продукт при температуре употребления.',
              },
            ],
          },
        ],
        links: [
          { path: '/category/flavours/fruit', label: 'Фруктовые ароматизаторы' },
          { path: '/industries/beverages', label: 'Ароматизаторы для напитков' },
          { path: '/industries/icecream', label: 'Ароматизаторы для мороженого' },
          { path: '/samples', label: 'Бесплатный бокс образцов' },
          { path: '/quote', label: 'Запросить цену и документы' },
        ],
      },
    },
  },
];
