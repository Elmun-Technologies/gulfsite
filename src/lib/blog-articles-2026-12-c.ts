/**
 * BLOG — 2026-dekabr, 3-to‘plam: alkogolli ichimlik profilidagi aromatizatorlar
 * (rom, konyak, amaretto, Irish Cream, limonchello …) qandolat, muzqaymoq,
 * pishiriq va alkogolsiz ichimliklar uchun hamda ziravor va ko‘kat
 * aromatizatorlari (dolchin, kardamon, zanjabil, za’faron, zira, kishnich …).
 * Faqat umumiy soha bilimi va katalogdagi haqiqiy pozitsiyalar. Aniq dozirovka —
 * faqat “mahsulot kartochkasidagi oraliq” sifatida; asos (erituvchi), halol va
 * boshqa hujjatlar — aniq pozitsiya bo‘yicha so‘rov orqali (to‘qilgan da’vo yo‘q).
 * Sog‘liq bo‘yicha va’dalar YOZILMAYDI.
 */

import type { BlogArticle } from './blog';

export const ARTICLES_2026_12_C: BlogArticle[] = [
  /* ------------------------------------------------------------------ 1 */
  {
    slug: 'rom-konyak-amaretto-aromatizatorlari',
    published: '2026-12-07',
    text: {
      uz: {
        title: 'Rom, konyak va amaretto aromatizatori tanlash',
        description:
          'Rom, konyak, amaretto, Irish Cream va limonchello aromatizatorlari: qandolat, muzqaymoq, pishiriq va alkogolsiz ichimlikda qo‘llash, asos va dozani sinash.',
        intro:
          'Rom, konyak yoki amaretto aromatizatori mahsulotga ichimlikning o‘zini emas, balki uning hidi va ta’m obrazini beradi: rom — shakarqamish, quritilgan meva va ziravor notasi, konyak — eman va quritilgan meva iliqligi, amaretto — achchiq bodom shirinligi. To‘g‘ri tanlash uchun avval profilni, keyin mahsulot turini (konfet, tort shimdirmasi, muzqaymoq, keks, alkogolsiz ichimlik) va aromatizatorning asosini (erituvchisini) aniqlang, so‘ng kartochkadagi dozirovka oralig‘ida kichik partiyada sinang. Quyida — texnolog va xaridchi uchun amaliy yo‘riqnoma.',
        blocks: [
          { h2: 'Ichimlik profilidagi aromatizator nima beradi' },
          {
            p: 'Qandolatchilikda rom, konyak va liker notalari an’anaviy: rom-baba, trufellar, shokoladli konfetlar, Yangi yil keksi, tiramisu uslubidagi desertlar. Ishlab chiqarishda haqiqiy ichimlikni qo‘shish ko‘p savol tug‘diradi: partiyadan partiyaga ta’m farqi, issiqlikda uchib ketish, etiketka va iste’molchi talablari. Aromatizator esa ichimlik obrazini barqaror, oldindan ma’lum dozada beradi va texnologga ta’mni boshqarish imkonini qoldiradi.',
          },
          {
            p: 'Muhim nuqta: aromatizator ichimlik emas. U mahsulotga hid va ta’m notasini beradi, lekin “ichimlikning o‘zi” bo‘lmaydi. Uning tarkibidagi asos (erituvchi) har bir pozitsiyada turlicha bo‘lishi mumkin, shuning uchun bu savolni xariddan oldin spetsifikatsiya orqali aniqlang — ayniqsa iste’molchilaringiz uchun mahsulot tarkibi muhim bo‘lsa.',
          },
          { h2: 'Profillar: rom, konyak, viski, liker va vino' },
          {
            ul: [
              'Rom va oq rom — qoramtir rom shakarqamish, melassa, quritilgan meva va yengil ziravor notasini beradi; oq rom tozaroq va yengilroq. Rom-izyum muzqaymog‘i, shimdirma siroplar, shokoladli konfetlar va keks uchun klassik tanlov.',
              'Konyak-brendi va shirin konyak — eman, quritilgan meva va iliq shirinlik. Shokolad, olcha, olxo‘ri va yong‘oq bilan yaxshi uyg‘unlashadi; trufel va konfet to‘ldirgichlarida ko‘p ishlatiladi.',
              'Viski (shu jumladan malt va qoramtir variantlar) — tutunli-yog‘ochli, quruqroq profil. Karamel, qahva va qora shokolad bilan desert va ichimliklarda qo‘llanadi.',
              'Amaretto — achchiq bodom va marzipan notasi. Pishiriq, qahvali desertlar va muzqaymoq uchun; bodom va yong‘oq aromatizatorlariga yaqin, lekin “liker” iliqligi bor.',
              'Irish Cream — qaymoq, viski va kakao uyg‘unligi. Muzqaymoq, sutli ichimliklar va qahvali desertlarda yaxshi ishlaydi.',
              'Limonchello — limon po‘stlog‘i shirinligi va “liker” notasi. Muzqaymoq, sorbet, krem va glazur uchun; oddiy limon aromatizatoridan shirinroq va yumshoqroq.',
              'Shampan, prosekko, vino va glintveyn — ko‘pikli ichimlik, uzum va ziravorli notalar. Alkogolsiz bayram ichimliklari, jele, desertlar va soslarda qo‘llanadi.',
              'Blue Curacao, jin, tekila, qora pivo — alkogolsiz kokteyllar (mokteyllar), HoReCa siroplari va sneklar uchun maxsus profillar.',
            ],
          },
          { h2: 'Qaysi mahsulotda qaysi profil yaxshi ishlaydi' },
          {
            ul: [
              'Konfet, trufel va shokolad to‘ldirgichlari — konyak, rom, amaretto, Irish Cream. Yog‘li massada nota uzoq saqlanadi, shuning uchun dozani oraliqning pastki qismidan boshlang.',
              'Tort va bisquit shimdirmasi (sirop) — rom va konyak. Aromatizatorni sirop qaynatilib, biroz sovigandan keyin qo‘shing.',
              'Muzqaymoq va muzlatilgan desertlar — rom-izyum, Irish Cream, amaretto, limonchello. Sovuqda ta’m sustroq seziladi; baholashni muzlatilgan tayyor namunada o‘tkazing.',
              'Pishiriq (keks, rulet, pechenye) — rom, konyak, amaretto. Xamirdagi nota pechda qisman kuchsizlanadi; to‘ldirgich yoki glazurda u yaxshiroq saqlanadi.',
              'Alkogolsiz ichimliklar va siroplar — glintveyn, shampan, Blue Curacao, mojito uslubidagi kombinatsiyalar. Tiniq ichimlikda eruvchanlik va loyqalanishni alohida tekshiring.',
              'Soslar va marinadlar — qizil va oq vino, qora pivo profillari; go‘sht va sneklar uchun qiziqarli, lekin oz miqdorda.',
            ],
          },
          { h2: 'Asos, etiketka va hujjatlar' },
          {
            p: 'Ichimlik profilidagi aromatizator tanlashda texnologdan tashqari xaridchi va sifat bo‘limi ham qatnashgani ma’qul. Quyidagilarni oldindan aniqlab oling:',
          },
          {
            ul: [
              'Aromatizatorning asosi (erituvchisi) — u ta’mga, eruvchanlikka va tarkibni ko‘rsatishga ta’sir qiladi. Aniq pozitsiyaning spetsifikatsiyasini so‘rang.',
              'Halol talabi — agar mahsulotingiz halol bozorga mo‘ljallangan bo‘lsa, buni so‘rovda yozing va aniq pozitsiya bo‘yicha hujjatlarni oldindan talab qiling; nom “rom” yoki “konyak” bo‘lgani uchun xulosa chiqarmang.',
              'Etiketkadagi nom — “rom ta’mli”, “konyak ta’mli” kabi yozuvlar va tarkibdagi ko‘rsatish amaldagi talablarga mos bo‘lishi kerak; buni o‘z sifat bo‘limingiz bilan kelishing.',
              'Hujjatlar — CoA, TDS, MSDS kabi kerakli hujjatlar ro‘yxatini so‘rovda aniq yozing.',
            ],
          },
          { h2: 'Kombinatsiyalar: nima bilan uyg‘unlashadi' },
          {
            p: 'Ichimlik profili ko‘pincha yakka emas, boshqa ta’m bilan juftlikda ishlaydi. Klassik juftliklar: rom + izyum, rom + shokolad, konyak + olcha, konyak + qora shokolad, amaretto + qahva, amaretto + bodom, Irish Cream + qahva, limonchello + vanil, glintveyn + dolchin va apelsin. Qoida oddiy: bitta mahsulotda ikki yo‘nalishdan ortiq birlashtirmang, aks holda “liker” notasi boshqa ta’mlar ichida yo‘qoladi. Juftlikdagi ikkinchi aromatizatorni (shokolad, yong‘oq, meva) ham kartochkadagi oraliq bo‘yicha alohida sozlang.',
          },
          { h2: 'Dozirovkani qanday sinash kerak' },
          {
            p: 'Har bir pozitsiya kartochkasida tavsiya etilgan dozirovka oralig‘i ko‘rsatilgan. Uni boshlang‘ich nuqta sifatida oling va o‘z retseptingizda tekshiring:',
          },
          {
            ul: [
              'Bir xil asosdan 3 ta namuna tayyorlang: oraliqning pastki chegarasi, o‘rtasi va yuqori chegarasi.',
              'Har bir namunani iste’mol holatida baholang: muzqaymoqni muzlatib, keksni sovitib, siropni shimdirilgan bisquitda, ichimlikni kerakli haroratda.',
              'Namunalarni raqamlab, bir necha kishi bilan “ko‘r” usulda tatib ko‘ring.',
              'Tanlangan variantni saqlash muddatining boshida va o‘rtasida qayta baholang: shokolad va yog‘li massada nota vaqt o‘tishi bilan o‘zgarishi mumkin.',
            ],
          },
          { h2: 'Ko‘p uchraydigan xatolar' },
          {
            ul: [
              'Ortiqcha doza — rom va konyak achchiq, “spirtli” yoki dorivor tus oladi. Kuchliroq ta’m kerak bo‘lsa, avval shirinlik va yog‘ muvozanatini tekshiring.',
              'Aromatizatorni qaynab turgan siropga qo‘shish — uchuvchan notalar bug‘lanadi. Sirop biroz sovigach qo‘shing.',
              'Asosni tekshirmaslik — tiniq ichimlikda loyqalanish yoki tarkibni etiketkada noto‘g‘ri ko‘rsatish xavfi.',
              'Muzqaymoq aralashmasini iliq holatda baholash — iliqda kuchli, muzlagach sust tuyuladi.',
              'Bir mahsulotda rom, konyak va amarettoni birga ishlatish — natijada birortasi ham aniq sezilmaydi.',
              'Saqlash sharoitini e’tiborsiz qoldirish — ochiq turgan qadoqda nota kuchsizlanadi; ishlatgandan keyin zich yoping, salqin va qorong‘i joyda saqlang.',
            ],
          },
          { h2: 'Buyurtma va namuna' },
          {
            p: 'Narx e’lon qilinmaydi — u hajm va qadoqqa qarab har bir so‘rov bo‘yicha hisoblanadi. Mavjud qadoqlar va yaroqlilik muddati mahsulot kartochkasida ko‘rsatilgan. So‘rovda mahsulot turi, texnologiya (issiq yoki sovuq qo‘shish), kerakli profil, halol yoki boshqa talablar va taxminiy hajmni yozsangiz, mos pozitsiyalarni tezroq taklif qilish mumkin. Tanlashdan oldin 2–3 ta profilni bepul namuna qutisida solishtirib ko‘ring.',
          },
          { h2: 'Savol-javob' },
          {
            faq: [
              {
                q: 'Rom yoki konyak aromatizatori mahsulotga spirt qo‘shadimi?',
                a: 'Aromatizator ichimlikning o‘zi emas — u faqat hid va ta’m obrazini beradi. Uning asosi (erituvchisi) pozitsiyaga qarab farq qiladi, shuning uchun aniq tarkibni mahsulot spetsifikatsiyasidan so‘rang.',
              },
              {
                q: 'Bunday aromatizatorni halol mahsulotda ishlatsa bo‘ladimi?',
                a: 'Bu aniq pozitsiyaning tarkibi va hujjatlariga bog‘liq. So‘rovda halol talabini yozing va kerakli hujjatlarni oldindan so‘rang; nomga qarab xulosa chiqarmang.',
              },
              {
                q: 'Tort shimdirmasi uchun qaysi aromatizator mos?',
                a: 'Ko‘pincha rom yoki konyak. Aromatizatorni sirop qaynatilib, biroz sovigandan keyin qo‘shing va natijani shimdirilgan bisquitda baholang.',
              },
              {
                q: 'Qancha qo‘shish kerak?',
                a: 'Boshlang‘ich nuqta — mahsulot kartochkasidagi dozirovka oralig‘i. Pastki, o‘rta va yuqori nuqtalarda uchta namuna tayyorlab, tayyor mahsulot holatida solishtiring.',
              },
            ],
          },
        ],
        links: [
          { path: '/category/flavours/alcohol', label: 'Ichimlik profilidagi aromatizatorlar' },
          { path: '/industries/confectionery', label: 'Qandolat ishlab chiqarish uchun' },
          { path: '/industries/icecream', label: 'Muzqaymoq ishlab chiqarish uchun' },
          { path: '/samples', label: 'Bepul namuna qutisi' },
          { path: '/quote', label: 'Narx va hujjatlarni so‘rash' },
        ],
      },
      ru: {
        title: 'Ароматизатор ром, коньяк, амаретто: как выбрать',
        description:
          'Ароматизаторы ром, коньяк, амаретто, Irish Cream и лимончелло для кондитерки, мороженого, выпечки и безалкогольных напитков: основа, дозировка, ошибки.',
        intro:
          'Ароматизатор ром, коньяк или амаретто передаёт продукту не сам напиток, а его аромат и вкусовой образ: ром — тростниковый сахар, сухофрукты и пряность, коньяк — дуб и тёплые сухофрукты, амаретто — сладость горького миндаля. Чтобы выбрать правильно, сначала определите профиль, затем тип продукта (конфеты, пропитка для торта, мороженое, кекс, безалкогольный напиток) и основу (растворитель) ароматизатора, а потом проверьте позицию в диапазоне дозировки из карточки каталога на небольшой партии. Ниже — практическое руководство для технолога и закупщика.',
        blocks: [
          { h2: 'Что даёт ароматизатор со вкусом напитка' },
          {
            p: 'Ноты рома, коньяка и ликёра — классика кондитерского дела: ромовая баба, трюфели, шоколадные конфеты, новогодний кекс, десерты в стиле тирамису. Добавлять в производство сам напиток неудобно: вкус меняется от партии к партии, при нагреве он улетучивается, возникают вопросы маркировки и требований покупателей. Ароматизатор даёт стабильный образ напитка в заранее известной дозировке и оставляет технологу контроль над вкусом.',
          },
          {
            p: 'Важно: ароматизатор — не напиток. Он передаёт аромат и вкус, но «самим напитком» не является. Основа (растворитель) в составе у разных позиций может отличаться, поэтому выясните этот вопрос по спецификации до закупки — особенно если состав продукта важен для ваших покупателей.',
          },
          { h2: 'Профили: ром, коньяк, виски, ликёры и вино' },
          {
            ul: [
              'Ром и белый ром — тёмный ром даёт ноты тростникового сахара, мелассы, сухофруктов и лёгкой пряности; белый ром чище и легче. Классика для мороженого ром-изюм, пропиточных сиропов, шоколадных конфет и кексов.',
              'Коньяк-бренди и сладкий коньяк — дуб, сухофрукты и тёплая сладость. Хорошо сочетается с шоколадом, вишней, черносливом и орехами; часто используется в трюфелях и начинках.',
              'Виски (в том числе солодовый и тёмный) — дымно-древесный, более сухой профиль. Подходит к карамели, кофе и тёмному шоколаду в десертах и напитках.',
              'Амаретто — горький миндаль и марципан. Для выпечки, кофейных десертов и мороженого; близок к ореховым ароматизаторам, но с «ликёрной» теплотой.',
              'Irish Cream — сливки, виски и какао. Хорошо работает в мороженом, молочных напитках и кофейных десертах.',
              'Лимончелло — сладость лимонной цедры и «ликёрная» нота. Для мороженого, сорбета, крема и глазури; мягче и слаще обычного лимонного ароматизатора.',
              'Шампанское, просекко, вино и глинтвейн — игристые, виноградные и пряные ноты. Для безалкогольных праздничных напитков, желе, десертов и соусов.',
              'Блю Кюрасао, джин, текила, тёмное пиво — специальные профили для безалкогольных коктейлей (моктейлей), сиропов HoReCa и снеков.',
            ],
          },
          { h2: 'Какой профиль для какого продукта' },
          {
            ul: [
              'Конфеты, трюфели и шоколадные начинки — коньяк, ром, амаретто, Irish Cream. В жирной массе нота держится долго, поэтому начинайте с нижней части диапазона.',
              'Пропитка для торта и бисквита (сироп) — ром и коньяк. Вносите ароматизатор после того, как сироп сварен и немного остыл.',
              'Мороженое и замороженные десерты — ром-изюм, Irish Cream, амаретто, лимончелло. На холоде вкус ощущается слабее; оценивайте готовый замороженный образец.',
              'Выпечка (кекс, рулет, печенье) — ром, коньяк, амаретто. В тесте нота частично ослабевает в печи; в начинке или глазури она сохраняется лучше.',
              'Безалкогольные напитки и сиропы — глинтвейн, шампанское, Блю Кюрасао, комбинации в стиле мохито. В прозрачном напитке отдельно проверьте растворимость и отсутствие помутнения.',
              'Соусы и маринады — профили красного и белого вина, тёмного пива; интересны для мяса и снеков, но в небольшом количестве.',
            ],
          },
          { h2: 'Основа, маркировка и документы' },
          {
            p: 'При выборе ароматизатора со вкусом напитка к технологу стоит подключить закупщика и отдел качества. Заранее выясните:',
          },
          {
            ul: [
              'Основу (растворитель) ароматизатора — она влияет на вкус, растворимость и на то, как указывать состав. Запросите спецификацию конкретной позиции.',
              'Требование халяль — если продукт идёт на халяльный рынок, укажите это в запросе и заранее запросите документы по конкретной позиции; не делайте выводов только по названию «ром» или «коньяк».',
              'Название на этикетке — формулировки вроде «со вкусом рома» или «со вкусом коньяка» и указание в составе должны соответствовать действующим требованиям; согласуйте это со своим отделом качества.',
              'Документы — чётко перечислите в запросе нужные документы (CoA, TDS, MSDS и т. п.).',
            ],
          },
          { h2: 'Сочетания: с чем работает лучше' },
          {
            p: 'Профиль напитка редко работает в одиночку — обычно в паре с другим вкусом. Классические пары: ром + изюм, ром + шоколад, коньяк + вишня, коньяк + тёмный шоколад, амаретто + кофе, амаретто + миндаль, Irish Cream + кофе, лимончелло + ваниль, глинтвейн + корица и апельсин. Правило простое: не объединяйте в одном продукте больше двух направлений, иначе «ликёрная» нота потеряется среди других вкусов. Второй ароматизатор пары (шоколад, орех, фрукт) тоже настраивайте отдельно в диапазоне из карточки.',
          },
          { h2: 'Как подобрать дозировку' },
          {
            p: 'В карточке каждой позиции указан рекомендуемый диапазон дозировки. Используйте его как отправную точку и проверьте в своей рецептуре:',
          },
          {
            ul: [
              'Приготовьте 3 образца на одной основе: нижняя граница диапазона, середина и верхняя граница.',
              'Оценивайте каждый образец в состоянии употребления: мороженое — замороженным, кекс — остывшим, сироп — в пропитанном бисквите, напиток — при нужной температуре.',
              'Пронумеруйте образцы и проведите «слепую» дегустацию с несколькими людьми.',
              'Повторно оцените выбранный вариант в начале и в середине срока годности: в шоколадной и жирной массе нота со временем может меняться.',
            ],
          },
          { h2: 'Частые ошибки' },
          {
            ul: [
              'Передозировка — ром и коньяк становятся горькими, «спиртовыми» или аптечными. Если нужен более яркий вкус, сначала проверьте баланс сладости и жира.',
              'Внесение в кипящий сироп — летучие ноты испаряются. Добавляйте, когда сироп немного остынет.',
              'Не проверена основа — риск помутнения прозрачного напитка или неверного указания состава на этикетке.',
              'Оценка смеси для мороженого в тёплом виде — тёплая кажется яркой, после заморозки вкус слабеет.',
              'Ром, коньяк и амаретто в одном продукте — в итоге не читается ни один.',
              'Небрежное хранение — в открытой упаковке нота ослабевает; плотно закрывайте после использования, храните в прохладном тёмном месте.',
            ],
          },
          { h2: 'Заказ и образцы' },
          {
            p: 'Цены не публикуются — они рассчитываются по каждому запросу в зависимости от объёма и фасовки. Доступные фасовки и срок годности указаны в карточке товара. Если в запросе указать тип продукта, технологию (горячее или холодное внесение), нужный профиль, требования халяль или иные, а также ориентировочный объём, подходящие позиции можно предложить быстрее. Перед выбором сравните 2–3 профиля в бесплатном наборе образцов.',
          },
          { h2: 'Вопросы и ответы' },
          {
            faq: [
              {
                q: 'Добавляет ли ароматизатор ром или коньяк алкоголь в продукт?',
                a: 'Ароматизатор — не напиток: он передаёт только аромат и вкусовой образ. Его основа (растворитель) зависит от позиции, поэтому точный состав уточняйте по спецификации продукта.',
              },
              {
                q: 'Можно ли использовать такой ароматизатор в халяльном продукте?',
                a: 'Это зависит от состава и документов конкретной позиции. Укажите требование халяль в запросе и заранее запросите нужные документы; не делайте выводов по названию.',
              },
              {
                q: 'Какой ароматизатор подходит для пропитки торта?',
                a: 'Чаще всего ром или коньяк. Вносите ароматизатор в сварившийся и немного остывший сироп и оценивайте результат в пропитанном бисквите.',
              },
              {
                q: 'Сколько добавлять?',
                a: 'Отправная точка — диапазон дозировки из карточки товара. Приготовьте три образца в нижней, средней и верхней точках и сравните их в готовом продукте.',
              },
            ],
          },
        ],
        links: [
          { path: '/category/flavours/alcohol', label: 'Ароматизаторы со вкусом напитков' },
          { path: '/industries/confectionery', label: 'Для кондитерского производства' },
          { path: '/industries/icecream', label: 'Для производства мороженого' },
          { path: '/samples', label: 'Бесплатный набор образцов' },
          { path: '/quote', label: 'Запросить цену и документы' },
        ],
      },
    },
  },

  /* ------------------------------------------------------------------ 2 */
  {
    slug: 'ziravor-aromatizatorlari-dolchin-kardamon-zanjabil',
    published: '2026-12-07',
    text: {
      uz: {
        title: 'Ziravor aromatizatori: dolchin, kardamon, zanjabil',
        description:
          'Dolchin, kardamon, zanjabil, za’faron, zira, kishnich va boshqa ziravor aromatizatorlari: pishiriq, ichimlik, go‘sht va soslarda qo‘llash, dozani sinash.',
        intro:
          'Ziravor aromatizatori mahsulotga dolchin, kardamon, zanjabil, za’faron, zira yoki kishnich hidini maydalangan ziravorsiz beradi: mahsulotda zarrachalar va rang dog‘lari bo‘lmaydi, ta’m esa partiyadan partiyaga barqaror qoladi. Tanlash tartibi: avval yo‘nalishni (shirin ziravorlar yoki sho‘r taomlar uchun ko‘katlar), keyin mahsulot va texnologiyani aniqlang, so‘ng kartochkadagi dozirovka oralig‘ida kichik partiyada sinang. Kerak bo‘lsa, aromatizator ko‘rinadigan ziravor bilan birga ishlatiladi.',
        blocks: [
          { h2: 'Nega maydalangan ziravor emas, aromatizator' },
          {
            p: 'Maydalangan ziravor ta’mdan tashqari mahsulotga zarracha, rang va tuzilma beradi. Bu ba’zan kerak (masalan, dolchinli bulochkada ko‘rinadigan dolchin), ba’zan esa xalaqit beradi: tiniq ichimlikda cho‘kma, oq kremda qora nuqtalar, bir xil bo‘lishi kerak bo‘lgan sous rangida dog‘lar. Bundan tashqari, ziravorning kuchi hosil, saqlash va maydalash darajasiga qarab o‘zgaradi.',
          },
          {
            ul: [
              'Bir xillik — aromatizator massada bir tekis taqsimlanadi, mahsulot ko‘rinishini o‘zgartirmaydi.',
              'Barqarorlik — oldindan ma’lum dozada bir xil profil; retseptni masshtablash osonroq.',
              'Qulaylik — suyuq shakl ichimlik, sirop, krem va marinadga oson qo‘shiladi.',
              'Kombinatsiya — ko‘rinish uchun oz miqdorda ziravor, hid va ta’m kuchi uchun aromatizator: ko‘p ishlab chiqaruvchilar shu yo‘ldan boradi.',
            ],
          },
          { h2: 'Shirin ziravorlar: pishiriq, ichimlik va desertlar' },
          {
            ul: [
              'Dolchin — iliq, shirin, biroz achchiq nota. Bulochka, pechenye, olma to‘ldirgichi, sutli ichimliklar, qahva va choy ichimliklari uchun.',
              'Kardamon — yangi, limonsimon-ziravorli nota. Kardamonli choy va qahva, sutli desertlar, pishiriq; O‘zbekiston va Yaqin Sharq ta’mlarida tanish yo‘nalish.',
              'Zanjabil — iliq-o‘tkir, sitrusga yaqin nota. Pryaniklar, ichimliklar va limonadlar, konfetlar, ba’zan soslar uchun.',
              'Muskat yong‘og‘i — chuqur, iliq nota; pishiriq, sut soslari va go‘sht mahsulotlarida oz miqdorda.',
              'Anis va yulduzli anis (badyan) — shirin, “qandolat” notasi; pishiriq, ichimlik va konfetlarda.',
              'Za’faron — o‘ziga xos, biroz asalsimon nota; pishiriq, sut desertlari va HoReCa taomlarida. Za’faron rangini aromatizatordan kutmang — rang kerak bo‘lsa, buni alohida hal qiling.',
              'Ziravorli vanil — vanil va iliq ziravorlar uyg‘unligi; qishki pishiriq va sutli ichimliklar uchun tayyor “desert” obrazi.',
            ],
          },
          {
            p: 'Shirin ziravor ko‘pincha asosiy ta’mni “ochib beruvchi” yordamchi bo‘lib ishlaydi. Klassik juftliklar: dolchin + olma, dolchin + karamel, kardamon + qahva, kardamon + sut, zanjabil + limon, zanjabil + asal notasi, za’faron + sutli desert, anis + bodom. Bunday juftlikda ziravor dozasini asosiy ta’mdan keyin sozlang: avval olma yoki qahva profilini tayyorlang, so‘ng ziravorni pastki chegaradan qo‘shib boring.',
          },
          { h2: 'Ko‘katlar va sho‘r ziravorlar: go‘sht, sos va snek' },
          {
            ul: [
              'Zira va koriandr (urug‘) — go‘sht mahsulotlari, soslar va sneklar uchun; zira mahalliy oshxonaga xos tanish nota.',
              'Kishnich (ko‘k) va kopir (ukrop) — yangi ko‘kat notasi; soslar, dressinglar, konservalar, smetana va yogurt asosidagi sneklar uchun.',
              'Reyhon, oregano, rozmarin, Provans o‘tlari — O‘rta yer dengizi uslubidagi soslar, pitsa, non mahsulotlari va sneklar uchun.',
              'Qora murch, yashil chili, ziravorlar aralashmasi — go‘sht, sos, snek va konservalar uchun. E’tibor bering: aromatizator asosan hid va ta’m obrazini beradi; kerakli o‘tkirlik (achchiqlik) darajasini spetsifikatsiyadan aniqlang va zarur bo‘lsa ziravorning o‘zi bilan to‘ldiring.',
              'Tarxun, limon o‘ti, melissa, archa mevasi, na’matak — ichimliklar, siroplar va soslar uchun maxsus profillar.',
            ],
          },
          {
            p: 'Sho‘r mahsulotlarda ziravor aromatizatori ko‘pincha tuz, glutamat yoki go‘sht aromatizatori bilan birga ishlaydi. Shuning uchun uni alohida emas, tayyor retseptning boshqa komponentlari bilan birga baholang: tuz miqdori o‘zgarsa, ko‘kat va ziravor notasi ham boshqacha seziladi.',
          },
          { h2: 'Shakl va qo‘shish bosqichi' },
          {
            p: 'Katalogdagi ziravor aromatizatorlarining aksariyati suyuq shaklda. Qo‘shish bosqichi natijaga katta ta’sir qiladi:',
          },
          {
            ul: [
              'Pishiriq — xamirga qo‘shilgan nota pechda qisman kuchsizlanadi; to‘ldirgich, krem yoki glazurda ziravor yaxshiroq seziladi.',
              'Ichimlik va siroplar — aromatizatorni issiqlik bilan ishlov berishdan keyin, iloji boricha kechroq bosqichda qo‘shing; tiniq ichimlikda eruvchanlikni tekshiring.',
              'Go‘sht va soslar — aromatizatorni boshqa ziravorlar bilan bir bosqichda, massa bir tekis aralashadigan paytda qo‘shing; termik ishlovdan keyingi ta’mni baholang.',
              'Quruq aralashmalar (premiks, ziravorli sepma) — suyuq aromatizatorni tashuvchi (masalan, tuz yoki shakar) bilan oldindan bir tekis aralashtirish kerak bo‘lishi mumkin; bu usulni texnologingiz bilan sinab ko‘ring.',
            ],
          },
          { h2: 'Dozirovkani qanday sinash kerak' },
          {
            p: 'Ziravorlar kuchli notalar: ozgina ortiqcha miqdor ham mahsulotni “dorivor” yoki achchiq qilib qo‘yadi. Shuning uchun har bir pozitsiya kartochkasidagi dozirovka oralig‘ining pastki qismidan boshlang:',
          },
          {
            ul: [
              'Bir xil asosdan 3 ta namuna tayyorlang: oraliqning pastki chegarasi, o‘rtasi va yuqori chegarasi.',
              'Ziravor va asosiy ta’m muvozanatini baholang: dolchin olmani “bosib” ketmasligi, zira go‘sht ta’mini to‘sib qo‘ymasligi kerak.',
              'Namunani iste’mol holatida baholang: pishiriqni sovitib, ichimlikni kerakli haroratda, sosni tayyor taom bilan.',
              'Agar aromatizatorni maydalangan ziravor bilan birga ishlatsangiz, ziravor miqdorini o‘zgarmas qoldirib, faqat aromatizator dozasini o‘zgartiring.',
              'Tanlangan variantni saqlash muddati davomida qayta tatib ko‘ring.',
            ],
          },
          { h2: 'Ko‘p uchraydigan xatolar' },
          {
            ul: [
              'Ortiqcha doza — ayniqsa dolchin, anis va rozmarinda: mahsulot achchiq yoki “dorivor” bo‘lib qoladi.',
              'Juda ko‘p ziravorni birlashtirish — dolchin, kardamon, zanjabil, muskat va anisni birdaniga qo‘shsangiz, aniq profil o‘rniga “umumiy ziravor” chiqadi. Asosiy ziravorni tanlang, qolganlari yordamchi bo‘lsin.',
              'Aromatizatordan rang yoki o‘tkirlik kutish — za’faron rangi va chili achchiqligi alohida masala; buni spetsifikatsiyadan aniqlang.',
              'Qaynab turgan ichimlikka qo‘shish — uchuvchan notalar bug‘lanadi.',
              'Ochiq qoldirilgan qadoq — ziravor notalari havo va issiqlikda kuchsizlanadi; zich yopib, salqin va qorong‘i joyda saqlang.',
            ],
          },
          { h2: 'Buyurtma va namuna' },
          {
            p: 'Narx e’lon qilinmaydi — u hajm va qadoqqa qarab har bir so‘rov bo‘yicha hisoblanadi. Mavjud qadoqlar va yaroqlilik muddati mahsulot kartochkasida ko‘rsatilgan. So‘rovda mahsulot turi, texnologiya, kerakli ziravor yoki kombinatsiya, ziravorning o‘zi bilan birga ishlatilishi, halol va boshqa talablar hamda taxminiy hajmni yozing. Bir nechta ziravorni bepul namuna qutisida yonma-yon solishtirish eng tez yo‘l.',
          },
          { h2: 'Savol-javob' },
          {
            faq: [
              {
                q: 'Ziravor aromatizatori maydalangan ziravorni to‘liq almashtira oladimi?',
                a: 'Hid va ta’m jihatidan — ko‘p hollarda ha, lekin u zarracha, rang va tuzilma bermaydi. Ko‘rinadigan ziravor kerak bo‘lsa, oz miqdordagi ziravor bilan aromatizatorni birga ishlating.',
              },
              {
                q: 'Chili yoki qora murch aromatizatori mahsulotni achchiq qiladimi?',
                a: 'Aromatizator asosan hid va ta’m obrazini beradi. Kerakli o‘tkirlik darajasini aniq pozitsiya spetsifikatsiyasidan so‘rang va zarur bo‘lsa ziravorning o‘zi bilan to‘ldiring.',
              },
              {
                q: 'Kardamonli choy yoki qahva ichimligi uchun qaysi shakl qulay?',
                a: 'Suyuq aromatizator ichimlik va siroplarga oson qo‘shiladi. Uni issiqlik bilan ishlov berishdan keyin qo‘shing va eruvchanlikni tiniq namunada tekshiring.',
              },
              {
                q: 'Qancha qo‘shish kerak?',
                a: 'Boshlang‘ich nuqta — mahsulot kartochkasidagi dozirovka oralig‘i. Ziravorlar kuchli bo‘lgani uchun pastki chegaradan boshlab, uchta namunani tayyor mahsulot holatida solishtiring.',
              },
            ],
          },
        ],
        links: [
          { path: '/category/flavours/herb-spice', label: 'Ziravor va ko‘kat aromatizatorlari' },
          { path: '/industries/bakery', label: 'Nonvoyxona va pishiriq uchun' },
          { path: '/industries/sauces', label: 'Soslar va ziravorlar ishlab chiqarish uchun' },
          { path: '/samples', label: 'Bepul namuna qutisi' },
          { path: '/quote', label: 'Narx va hujjatlarni so‘rash' },
        ],
      },
      ru: {
        title: 'Пряные ароматизаторы: корица, кардамон, имбирь',
        description:
          'Ароматизаторы корица, кардамон, имбирь, шафран, тмин, кинза и других пряностей: применение в выпечке, напитках, мясе и соусах, подбор дозировки.',
        intro:
          'Пряный ароматизатор передаёт продукту аромат корицы, кардамона, имбиря, шафрана, тмина или кинзы без молотой пряности: в продукте нет частиц и цветных вкраплений, а вкус остаётся стабильным от партии к партии. Порядок выбора: сначала направление (сладкие пряности или травы для солёных продуктов), затем продукт и технология, после — проверка позиции в диапазоне дозировки из карточки каталога на небольшой партии. При необходимости ароматизатор используют вместе с видимой пряностью.',
        blocks: [
          { h2: 'Почему ароматизатор, а не молотая пряность' },
          {
            p: 'Молотая пряность кроме вкуса даёт продукту частицы, цвет и текстуру. Иногда это нужно (видимая корица в булочке), а иногда мешает: осадок в прозрачном напитке, тёмные точки в белом креме, пятна в соусе, который должен быть однородным. К тому же сила пряности меняется в зависимости от урожая, хранения и степени помола.',
          },
          {
            ul: [
              'Однородность — ароматизатор равномерно распределяется в массе и не меняет внешний вид продукта.',
              'Стабильность — один и тот же профиль в заранее известной дозировке; рецептуру проще масштабировать.',
              'Удобство — жидкую форму легко вносить в напитки, сиропы, кремы и маринады.',
              'Комбинация — немного пряности для вида и ароматизатор для силы аромата: так работают многие производители.',
            ],
          },
          { h2: 'Сладкие пряности: выпечка, напитки и десерты' },
          {
            ul: [
              'Корица — тёплая, сладкая, слегка жгучая нота. Для булочек, печенья, яблочной начинки, молочных напитков, кофейных и чайных напитков.',
              'Кардамон — свежая, лимонно-пряная нота. Чай и кофе с кардамоном, молочные десерты, выпечка; знакомое направление во вкусах Узбекистана и Ближнего Востока.',
              'Имбирь — тёпло-острая нота, близкая к цитрусу. Пряники, напитки и лимонады, конфеты, иногда соусы.',
              'Мускатный орех — глубокая тёплая нота; в небольшом количестве для выпечки, молочных соусов и мясных продуктов.',
              'Анис и бадьян — сладкая «кондитерская» нота; для выпечки, напитков и конфет.',
              'Шафран — характерная, слегка медовая нота; для выпечки, молочных десертов и блюд HoReCa. Не ждите от ароматизатора шафранового цвета — если нужен цвет, решайте этот вопрос отдельно.',
              'Пряная ваниль — ваниль и тёплые пряности; готовый «десертный» образ для зимней выпечки и молочных напитков.',
            ],
          },
          {
            p: 'Сладкая пряность часто работает как помощник, который «раскрывает» основной вкус. Классические пары: корица + яблоко, корица + карамель, кардамон + кофе, кардамон + молоко, имбирь + лимон, имбирь + медовая нота, шафран + молочный десерт, анис + миндаль. В такой паре настраивайте дозировку пряности после основного вкуса: сначала доведите профиль яблока или кофе, затем добавляйте пряность, начиная с нижней границы.',
          },
          { h2: 'Травы и солёные пряности: мясо, соусы, снеки' },
          {
            ul: [
              'Тмин (зира) и кориандр (семена) — для мясных продуктов, соусов и снеков; зира — привычная нота местной кухни.',
              'Кинза и укроп — свежая травяная нота; для соусов, дрессингов, консервов и снеков на основе сметаны и йогурта.',
              'Базилик, орегано, розмарин, прованские травы — для соусов в средиземноморском стиле, пиццы, хлебобулочных изделий и снеков.',
              'Чёрный перец, зелёный перец чили, смесь специй — для мяса, соусов, снеков и консервов. Обратите внимание: ароматизатор в основном передаёт аромат и вкусовой образ; нужную остроту (жгучесть) уточните по спецификации и при необходимости дополните самой пряностью.',
              'Тархун, лемонграсс, мелисса, можжевельник, шиповник — специальные профили для напитков, сиропов и соусов.',
            ],
          },
          {
            p: 'В солёных продуктах пряный ароматизатор обычно работает вместе с солью, глутаматом или мясным ароматизатором. Поэтому оценивайте его не отдельно, а в готовой рецептуре со всеми компонентами: при изменении количества соли травяная и пряная нота тоже воспринимается иначе.',
          },
          { h2: 'Форма и этап внесения' },
          {
            p: 'Большинство пряных ароматизаторов в каталоге — жидкие. Этап внесения сильно влияет на результат:',
          },
          {
            ul: [
              'Выпечка — нота в тесте частично ослабевает в печи; в начинке, креме или глазури пряность ощущается лучше.',
              'Напитки и сиропы — вносите ароматизатор после термообработки, на как можно более позднем этапе; в прозрачном напитке проверьте растворимость.',
              'Мясо и соусы — вносите ароматизатор вместе с остальными специями, когда масса равномерно перемешивается; оценивайте вкус после термообработки.',
              'Сухие смеси (премиксы, пряные посыпки) — жидкий ароматизатор может потребоваться предварительно равномерно смешать с носителем (например, солью или сахаром); отработайте этот способ с технологом.',
            ],
          },
          { h2: 'Как подобрать дозировку' },
          {
            p: 'Пряности — сильные ноты: даже небольшой избыток делает продукт «аптечным» или горьким. Поэтому начинайте с нижней части диапазона дозировки, указанного в карточке каждой позиции:',
          },
          {
            ul: [
              'Приготовьте 3 образца на одной основе: нижняя граница диапазона, середина и верхняя граница.',
              'Оцените баланс пряности и основного вкуса: корица не должна «забивать» яблоко, тмин — перекрывать вкус мяса.',
              'Оценивайте образец в состоянии употребления: выпечку — остывшей, напиток — при нужной температуре, соус — с готовым блюдом.',
              'Если ароматизатор работает вместе с молотой пряностью, оставьте количество пряности неизменным и меняйте только дозировку ароматизатора.',
              'Повторно продегустируйте выбранный вариант в течение срока годности.',
            ],
          },
          { h2: 'Частые ошибки' },
          {
            ul: [
              'Передозировка — особенно с корицей, анисом и розмарином: продукт становится горьким или «аптечным».',
              'Слишком много пряностей сразу — корица, кардамон, имбирь, мускат и анис вместе дают «просто специи» вместо понятного профиля. Выберите главную пряность, остальные — вспомогательные.',
              'Ожидание цвета или остроты от ароматизатора — цвет шафрана и жгучесть чили — отдельные задачи; уточняйте по спецификации.',
              'Внесение в кипящий напиток — летучие ноты испаряются.',
              'Открытая упаковка — пряные ноты ослабевают от воздуха и тепла; плотно закрывайте, храните в прохладном тёмном месте.',
            ],
          },
          { h2: 'Заказ и образцы' },
          {
            p: 'Цены не публикуются — они рассчитываются по каждому запросу в зависимости от объёма и фасовки. Доступные фасовки и срок годности указаны в карточке товара. В запросе укажите тип продукта, технологию, нужную пряность или комбинацию, используете ли вы её вместе с самой пряностью, требования халяль или иные и ориентировочный объём. Самый быстрый путь — сравнить несколько пряностей рядом в бесплатном наборе образцов.',
          },
          { h2: 'Вопросы и ответы' },
          {
            faq: [
              {
                q: 'Может ли пряный ароматизатор полностью заменить молотую пряность?',
                a: 'По аромату и вкусу — во многих случаях да, но он не даёт частиц, цвета и текстуры. Если нужна видимая пряность, используйте ароматизатор вместе с небольшим количеством пряности.',
              },
              {
                q: 'Делает ли ароматизатор чили или чёрного перца продукт острым?',
                a: 'Ароматизатор в основном передаёт аромат и вкусовой образ. Нужную степень остроты уточните по спецификации конкретной позиции и при необходимости дополните самой пряностью.',
              },
              {
                q: 'Какая форма удобна для чая или кофейного напитка с кардамоном?',
                a: 'Жидкий ароматизатор легко вносится в напитки и сиропы. Добавляйте его после термообработки и проверяйте растворимость на прозрачном образце.',
              },
              {
                q: 'Сколько добавлять?',
                a: 'Отправная точка — диапазон дозировки из карточки товара. Пряности сильные, поэтому начните с нижней границы и сравните три образца в готовом продукте.',
              },
            ],
          },
        ],
        links: [
          { path: '/category/flavours/herb-spice', label: 'Пряные и травяные ароматизаторы' },
          { path: '/industries/bakery', label: 'Для хлебопекарного производства' },
          { path: '/industries/sauces', label: 'Для производства соусов и приправ' },
          { path: '/samples', label: 'Бесплатный набор образцов' },
          { path: '/quote', label: 'Запросить цену и документы' },
        ],
      },
    },
  },
];
