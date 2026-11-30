/**
 * BLOG — 2026-noyabr, 12-to‘plam: quyuqlashtiruvchi va jele hosil qiluvchilar
 * (pektin, agar, jelatin, karragenan, ksantan, guar, KMTs, alginat, kraxmallar)
 * va shakar o‘rnini bosuvchilar (glyukoza, fruktoza, maltodekstrin, siroplar,
 * poliollar, intensiv shirinlashtiruvchilar).
 * Qoidalar `blog.ts` sarlavhasida: faqat UZ/RU, to‘qilgan raqam/da’vo yo‘q,
 * tibbiy/sog‘liq va’dasi yo‘q. Oziq-ovqat qo‘shimchalari kartochkasida doza
 * ko‘rsatilmaydi (#54) — matnda miqdor “texnik hujjat va bozor me’yori bo‘yicha”.
 * Ma’lumot katalogdan: “Quyuqlashtiruvchilar” (15), “Stabilizatorlar” (2),
 * “Shirinlashtiruvchilar” (12), komoditi: shakar, siroplar, vanilin, etil maltol.
 * Shirinlik nisbatlari — sohada umumqabul qilingan taxminiy qiymatlar.
 */

import type { BlogArticle } from './blog';

export const ARTICLES_2026_11_L: BlogArticle[] = [
  /* ------------------------------------------------------------------ 1 */
  {
    slug: 'quyuqlashtiruvchilar-pektin-agar-ksantan',
    published: '2026-11-30',
    text: {
      uz: {
        title: 'Quyuqlashtiruvchilar: pektin, agar, ksantan',
        description:
          'Quyuqlashtiruvchi va jele hosil qiluvchilar: pektin, agar, jelatin, karragenan, ksantan, guar, kraxmal — qayerda nima ishlaydi, qanday sinaladi.',
        intro:
          'Quyuqlashtiruvchi tanlashda avval natijani aniqlang: mahsulot shunchaki quyuqroq bo‘lishi kerakmi yoki jele bo‘lib qotishi kerakmi, qotgan jele qayta eriydimi, mahsulot pishiriladimi, muzlatiladimi yoki uzoq saqlanadimi. Keyin retseptning muhitiga qarang — kislotalilik, shakar miqdori, kalsiy va sut oqsili bor-yo‘qligi. Shu ikki savolga javob berilgach, nomzodlar soni ikki-uchtaga tushadi va ular yakuniy retseptda sinab ko‘riladi.',
        blocks: [
          { h2: 'Quyuqlashtiruvchi va jele hosil qiluvchi: farqi nimada' },
          {
            p: 'Quyuqlashtiruvchi suyuqlikning qovushqoqligini oshiradi, lekin uni qattiq holatga keltirmaydi: sous, ichimlik, krem va to‘ldirgich shunday ishlaydi. Jele hosil qiluvchi esa qotib, shaklini saqlaydigan massa beradi — marmelad, jele, zefir, sut deserti. Ba’zi moddalar ikkala vazifani ham bajaradi: masalan, karragenan sut ichimligida stabilizator, sut desertida esa jele hosil qiluvchi sifatida ishlatiladi.',
          },
          { h2: 'Pektin: murabbo, marmelad va glazurlar uchun' },
          {
            ul: [
              'Yuqori metoksilli pektin (HM, sitrus) — ko‘p shakar va kislotali muhitda jele hosil qiladi. Murabbo, jem, mevali to‘ldirgich va marmelad uchun klassik tanlov; kislotali sut ichimliklarida oqsilni stabillash uchun ham ishlatiladi.',
              'Pektin NH — kalsiy ishtirokida qotadi va termoreversiv: qizdirilganda eriydi, sovuganda yana jele bo‘ladi. Shuning uchun konditer glazurlari (nappaj), pishiriqqa chidamli to‘ldirgichlar va kam shakarli retseptlar uchun qulay.',
              'Pektinni boshqa quruq komponentlar bilan — ko‘pincha shakar bilan — oldindan aralashtirib qo‘shing, aks holda u bo‘lak-bo‘lak bo‘lib qoladi.',
            ],
          },
          { h2: 'Agar va jelatin: zefir, pastila, marmelad' },
          {
            p: 'Agar dengiz suv o‘tlaridan olinadi va mustahkam, aniq kesiladigan jele beradi. U yuqori haroratda eriydi va ancha past haroratda qotadi, shuning uchun tayyor mahsulot issiqda ham shaklini yaxshi saqlaydi. Zefir, pastila, marmelad va qandolat qatlamlari uchun keng tarqalgan.',
          },
          {
            p: 'Jelatin elastik, “og‘izda eriydigan” tekstura beradi; uning kuchi “bloom” birligida ko‘rsatiladi. Katalogda mol jelatini (200 bloom) va baliq jelatini bor. Halol yoki boshqa talablar bo‘lsa, jelatin manbasi va hujjatlarini oldindan so‘rang — bu buyurtmachi uchun ko‘pincha hal qiluvchi savol.',
          },
          { h2: 'Karragenan, alginat va fosfatlar: go‘sht va sut mahsulotlari' },
          {
            ul: [
              'Karragenan kappa — kaliy bilan mustahkam, mo‘rt jele hosil qiladi. Go‘sht mahsulotlarida (namakob, vetchina, kolbasa) suvni ushlab turish va sut desertlarida qotirish uchun ishlatiladi.',
              'Karragenan yota — kalsiy bilan yumshoq, elastik jele beradi; sut desertlari va kremlar uchun.',
              'Natriy alginat — kalsiy bilan jele hosil qiladi; pishiriqqa chidamli kremlar, sut mahsulotlari va souslarda qo‘llanadi.',
              'Natriy tripolifosfat va geksametafosfat — quyuqlashtiruvchi emas, balki stabilizator: go‘shtda namlikni saqlash, sut va ichimliklarda oqsil barqarorligi uchun.',
            ],
          },
          { h2: 'Ksantan, guar va KMTs: sous, muzqaymoq, ichimlik' },
          {
            ul: [
              'Ksantan saqichi sovuq suvda eriydi va kislota, tuz, issiqlikka chidamli. Sous, mayonez, dressing va ichimliklarda qovushqoqlik beradi, aralashmada zarrachalarni muallaq ushlab turadi; glyutensiz pishiriqlarda ham ishlatiladi.',
              'Guar saqichi ham sovuqda qovushqoqlik beradi. Muzqaymoqda muz kristallarini nazorat qilish, sut mahsulotlari va souslarda tekstura uchun tanlanadi. Ksantan bilan birga ishlatilganda ko‘pincha kuchliroq samara beradi.',
              'KMTs (karboksimetilselluloza) — muzqaymoq, sous va pishiriqlarda namlikni saqlash va teksturani barqarorlashtirish uchun.',
            ],
          },
          { h2: 'Kraxmallar va bug‘doy glyuteni' },
          {
            p: 'Oddiy makkajo‘xori va kartoshka kraxmali arzon va qulay, lekin kislota, uzoq qaynatish va muzlatib-eritishga kam chidamli: vaqt o‘tib sous suyulishi yoki suv ajralishi mumkin. Modifikatsiyalangan kraxmal E1442 aynan shu vaziyatlar uchun — kislotali sous, yogurt, konserva va muzlatiladigan mahsulotlar. Bug‘doy glyuteni esa quyuqlashtiruvchi emas, oqsil: non xamirini mustahkamlash va go‘sht mahsulotlarida bog‘lash uchun ishlatiladi.',
          },
          { h2: 'Qanday sinash kerak' },
          {
            ul: [
              'Kukunni shakar yoki boshqa quruq komponent bilan aralashtirib, faol aralashtirish ostida qo‘shing — bo‘laklar bo‘lmaydi.',
              'Bir xil retseptda ikki-uch nomzodni solishtiring: qovushqoqlik, kesilish, og‘izdagi tuyg‘u.',
              'Namunani haqiqiy saqlash sharoitida tekshiring: bir necha kun va hafta o‘tgach suv ajraldimi, tekstura o‘zgardimi; muzlatiladigan mahsulotni muzlatib-eritib ko‘ring.',
              'Miqdor quyuqlashtiruvchining texnik hujjati va mahsulot sotiladigan bozorda ruxsat etilgan me’yor bo‘yicha belgilanadi.',
            ],
          },
          {
            faq: [
              {
                q: 'Murabbo uchun qaysi pektin kerak?',
                a: 'Ko‘p shakarli klassik murabbo va jem uchun odatda yuqori metoksilli (HM) pektin tanlanadi. Kam shakarli retsept yoki qayta eriydigan glazur kerak bo‘lsa, pektin NH ko‘rib chiqiladi. Ikkalasini ham o‘z retseptingizda sinab ko‘ring.',
              },
              {
                q: 'Agar va jelatinning farqi nima?',
                a: 'Agar o‘simlik manbali, mustahkam va issiqqa chidamliroq jele beradi. Jelatin hayvon (yoki baliq) manbali, elastik va og‘izda eriydigan tekstura beradi. Tanlov mahsulot teksturasi va manbaga oid talablarga bog‘liq.',
              },
              {
                q: 'Sous saqlash davomida nega suyulib qoladi?',
                a: 'Ko‘pincha sabab — oddiy kraxmalning kislota yoki muzlatib-eritishga chidamsizligi. Modifikatsiyalangan kraxmal (E1442) yoki ksantan bilan sinab ko‘ring va namunani haqiqiy saqlash sharoitida tekshiring.',
              },
              {
                q: 'Namuna va texnik hujjat olsa bo‘ladimi?',
                a: 'Ha. Bepul namuna qutisiga 8 tagacha pozitsiya qo‘shish mumkin, texnik ma’lumot va narxni so‘rov orqali olasiz.',
              },
            ],
          },
        ],
        links: [
          { path: '/category/food-ingredients/thickener', label: 'Quyuqlashtiruvchilar katalogi' },
          { path: '/industries/confectionery', label: 'Qandolat mahsulotlari uchun ingredientlar' },
          { path: '/industries/sauces', label: 'Sous va mayonez uchun ingredientlar' },
          { path: '/samples', label: 'Bepul namuna qutisi' },
          { path: '/quote', label: 'Narx va texnik ma’lumot so‘rash' },
        ],
      },
      ru: {
        title: 'Загустители: пектин, агар, ксантан, крахмал',
        description:
          'Загустители и гелеобразователи для производства: пектин, агар, желатин, каррагинан, ксантан, гуар, крахмал — где что работает и как проверить.',
        intro:
          'Выбирая загуститель, сначала определите результат: продукт должен просто стать гуще или застыть в гель, плавится ли гель повторно, будет ли продукт выпекаться, замораживаться или долго храниться. Затем посмотрите на среду рецептуры — кислотность, количество сахара, наличие кальция и молочного белка. После ответа на эти вопросы остаётся два-три кандидата, которые проверяют в финальной рецептуре.',
        blocks: [
          { h2: 'Загуститель и гелеобразователь: в чём разница' },
          {
            p: 'Загуститель повышает вязкость жидкости, но не делает её твёрдой: так работают соусы, напитки, кремы и начинки. Гелеобразователь даёт массу, которая застывает и держит форму, — мармелад, желе, зефир, молочный десерт. Некоторые вещества выполняют обе задачи: например, каррагинан в молочном напитке работает как стабилизатор, а в молочном десерте — как гелеобразователь.',
          },
          { h2: 'Пектин: джемы, мармелад и глазури' },
          {
            ul: [
              'Высокоэтерифицированный пектин (HM, цитрусовый) образует гель при большом количестве сахара и в кислой среде. Классический выбор для джемов, конфитюров, фруктовых начинок и мармелада; также стабилизирует белок в кисломолочных напитках.',
              'Пектин NH застывает в присутствии кальция и термообратим: при нагреве плавится, при охлаждении снова становится гелем. Поэтому удобен для кондитерских глазурей (наппаж), термостабильных начинок и рецептур с пониженным сахаром.',
              'Пектин заранее смешивайте с другими сухими компонентами — чаще всего с сахаром, иначе он комкуется.',
            ],
          },
          { h2: 'Агар и желатин: зефир, пастила, мармелад' },
          {
            p: 'Агар получают из морских водорослей, он даёт прочный, чётко режущийся гель. Агар плавится при высокой температуре, а застывает при значительно более низкой, поэтому готовый продукт хорошо держит форму в тепле. Широко используется в зефире, пастиле, мармеладе и кондитерских прослойках.',
          },
          {
            p: 'Желатин даёт эластичную, «тающую во рту» текстуру; его прочность указывается в единицах bloom. В каталоге есть говяжий желатин (200 bloom) и рыбный желатин. Если важны халяль или другие требования, заранее запросите происхождение желатина и документы — для покупателя это часто решающий вопрос.',
          },
          { h2: 'Каррагинан, альгинат и фосфаты: мясо и молочная продукция' },
          {
            ul: [
              'Каррагинан каппа с калием образует прочный, ломкий гель. Используется в мясной продукции (рассол, ветчина, колбасы) для удержания влаги и в молочных десертах для застывания.',
              'Каррагинан йота с кальцием даёт мягкий, эластичный гель — для молочных десертов и кремов.',
              'Альгинат натрия образует гель с кальцием; применяется в термостабильных кремах, молочной продукции и соусах.',
              'Триполифосфат и гексаметафосфат натрия — не загустители, а стабилизаторы: удерживают влагу в мясе и стабилизируют белок в молоке и напитках.',
            ],
          },
          { h2: 'Ксантан, гуар и КМЦ: соусы, мороженое, напитки' },
          {
            ul: [
              'Ксантановая камедь растворяется в холодной воде и устойчива к кислоте, соли и нагреву. Даёт вязкость соусам, майонезу, дрессингам и напиткам, удерживает частицы во взвеси; применяется и в безглютеновой выпечке.',
              'Гуаровая камедь тоже даёт вязкость без нагрева. Её выбирают для контроля кристаллов льда в мороженом, текстуры молочной продукции и соусов. В паре с ксантаном часто работает сильнее.',
              'КМЦ (карбоксиметилцеллюлоза) — для удержания влаги и стабилизации текстуры в мороженом, соусах и выпечке.',
            ],
          },
          { h2: 'Крахмалы и пшеничная клейковина' },
          {
            p: 'Обычный кукурузный и картофельный крахмал недороги и удобны, но плохо переносят кислоту, долгую варку и заморозку-разморозку: со временем соус может разжижиться или отделить воду. Модифицированный крахмал E1442 нужен именно для таких задач — кислые соусы, йогурты, консервы и замораживаемые продукты. Пшеничная клейковина — не загуститель, а белок: укрепляет хлебное тесто и связывает мясную продукцию.',
          },
          { h2: 'Как проверить' },
          {
            ul: [
              'Порошок смешайте с сахаром или другим сухим компонентом и вносите при активном перемешивании — так не будет комков.',
              'Сравните два-три кандидата в одной рецептуре: вязкость, срез, ощущение во рту.',
              'Проверьте образец в реальных условиях хранения: не отделилась ли вода через несколько дней и недель, не изменилась ли текстура; замораживаемый продукт заморозьте и разморозьте.',
              'Дозировка определяется по технической документации загустителя и нормам, допустимым на рынке сбыта продукции.',
            ],
          },
          {
            faq: [
              {
                q: 'Какой пектин нужен для джема?',
                a: 'Для классического джема и конфитюра с большим количеством сахара обычно выбирают высокоэтерифицированный пектин (HM). Если нужна рецептура с пониженным сахаром или повторно плавящаяся глазурь, рассматривают пектин NH. Проверьте оба варианта в своей рецептуре.',
              },
              {
                q: 'Чем агар отличается от желатина?',
                a: 'Агар растительного происхождения, даёт прочный и более термостойкий гель. Желатин животного (или рыбного) происхождения, даёт эластичную, тающую во рту текстуру. Выбор зависит от текстуры продукта и требований к происхождению сырья.',
              },
              {
                q: 'Почему соус разжижается при хранении?',
                a: 'Чаще всего причина — неустойчивость обычного крахмала к кислоте или заморозке-разморозке. Попробуйте модифицированный крахмал (E1442) или ксантан и проверьте образец в реальных условиях хранения.',
              },
              {
                q: 'Можно получить образец и техническую документацию?',
                a: 'Да. В бесплатный набор образцов можно добавить до 8 позиций, техническую информацию и цену вы получите по запросу.',
              },
            ],
          },
        ],
        links: [
          { path: '/category/food-ingredients/thickener', label: 'Каталог загустителей' },
          { path: '/industries/confectionery', label: 'Ингредиенты для кондитерских изделий' },
          { path: '/industries/sauces', label: 'Ингредиенты для соусов и майонеза' },
          { path: '/samples', label: 'Бесплатный набор образцов' },
          { path: '/quote', label: 'Запросить цену и документацию' },
        ],
      },
    },
  },

  /* ------------------------------------------------------------------ 2 */
  {
    slug: 'shakar-ornini-bosuvchilar-tanlash',
    published: '2026-11-30',
    text: {
      uz: {
        title: 'Shakar o‘rnini bosuvchilar: qanday tanlash',
        description:
          'Shirinlashtiruvchilar: glyukoza, siroplar, sorbit, eritritol, ksilit, sukraloza, asesulfam K, steviya — shakarni almashtirishda nimaga qarash kerak.',
        intro:
          'Shakarni kamaytirish yoki almashtirish faqat shirinlik masalasi emas. Shakar mahsulotga hajm, tekstura, rang (pishiriqdagi qizarish), muzqaymoqda yumshoqlik va saqlash muddati beradi. Shuning uchun odatda ikki turdagi modda birga ishlatiladi: hajm beruvchi (glyukoza, siroplar, poliollar, maltodekstrin) va intensiv shirinlashtiruvchi (sukraloza, asesulfam K, steviya, aspartam). Pastda — qaysi biri nima uchun kerakligi va qanday sinalishi.',
        blocks: [
          { h2: 'Hajm beruvchi shirinlashtiruvchilar' },
          {
            ul: [
              'Glyukoza (dekstroza) — shakardan kamroq shirin; pishiriqda qizarishni kuchaytiradi, xamirturushga oziq bo‘ladi, ichimlik va go‘sht mahsulotlarida ham ishlatiladi.',
              'Fruktoza — shakardan shirinroq, mevali ta’mni yaxshi ochadi; ichimlik, sut mahsulotlari va pishiriqlarda qo‘llanadi.',
              'Glyukoza siropi va invert sirop — qandolatda shakar kristallanishini to‘xtatadi, pishiriqni uzoqroq yumshoq va nam saqlaydi, muzqaymoqda teksturaga ta’sir qiladi.',
              'Maltodekstrin — deyarli shirin emas, lekin hajm va “tana” beradi; quruq ichimlik aralashmalari, sport ozuqasi va aromatizatorlar uchun tashuvchi sifatida ishlatiladi.',
            ],
          },
          { h2: 'Poliollar: sorbit, eritritol, ksilit' },
          {
            p: 'Poliollar shakarga o‘xshab hajm beradi, lekin kimyoviy tabiati boshqacha. Sorbit namlikni ushlab turadi va qandolat hamda pishiriqda yumshoqlik saqlash uchun ishlatiladi. Eritritol shakardan kamroq shirin va og‘izda salqinlik hissini beradi; ksilitning shirinligi shakarga yaqin va u ham salqinlik beradi — saqich va konfetlarda keng tarqalgan. Poliollarning ko‘p miqdorini iste’mol qilish ba’zi odamlarda ichak noqulayligini keltirib chiqarishi mumkin, shuning uchun ko‘plab bozorlarda yorliqqa tegishli ogohlantirish yozish talab qilinadi — sotiladigan bozor qoidalarini tekshiring.',
          },
          { h2: 'Intensiv shirinlashtiruvchilar' },
          {
            ul: [
              'Sukraloza — shakardan bir necha yuz marta shirin, issiqlik va kislotaga chidamli; ichimlik, sut mahsulotlari, qandolat va pishiriq uchun.',
              'Asesulfam K — tez seziladigan shirinlik, issiqlikka chidamli; ko‘pincha sukraloza yoki aspartam bilan birga ishlatiladi — aralashma ta’mi shakarga yaqinroq bo‘ladi.',
              'Aspartam — toza shirinlik beradi, lekin uzoq issiqlik ishlovida parchalanadi, shuning uchun asosan ichimlik va sovuq mahsulotlarda. Ko‘plab bozorlarda yorliqda fenilalanin manbai ekani yozilishi talab qilinadi.',
              'Steviya ekstrakti (rebaudiozid A) — o‘simlik manbali; yuqori miqdorda achchiq yoki “qiyshiq” ta’m sezilishi mumkin, shuning uchun boshqa shirinlashtiruvchi va aromatizator bilan muvozanatlanadi.',
            ],
          },
          { h2: 'Shakarni almashtirganda nimalar o‘zgaradi' },
          {
            ul: [
              'Tekstura va hajm: intensiv shirinlashtiruvchi grammlab ishlatiladi, yo‘qolgan hajmni poliol, maltodekstrin yoki tolalar bilan qoplash kerak.',
              'Rang: shakarsiz pishiriq kamroq qizaradi — pishirish rejimini yoki retseptni moslashtiring.',
              'Muzqaymoq: shakar muzlash nuqtasini pasaytiradi; uni olib tashlasangiz, muzqaymoq qattiqroq bo‘ladi.',
              'Ta’m profili: intensiv shirinlashtiruvchilarning ta’mi kechroq seziladi yoki uzoqroq qoladi. Vanilin, etil vanilin va etil maltol shirinlik hissini kuchaytiradi va bu farqni yumshatadi — aromatizator bilan birga sinab ko‘ring.',
              'Yorliq: “shakarsiz”, “shakar qo‘shilmagan” kabi yozuvlar bozor qoidalari bilan tartibga solinadi — retsept tasdiqlanishidan oldin tekshiring.',
            ],
          },
          { h2: 'Qanday sinash kerak' },
          {
            p: 'Avval asl retseptning shirinligini “nishon” qilib oling. Keyin hajm beruvchi va intensiv shirinlashtiruvchining ikki-uchta kombinatsiyasini tayyorlang va ularni bir xil haroratda, ko‘r usulda (namuna nomini ko‘rsatmasdan) solishtiring. Shirinlikdan tashqari og‘izdagi tuyg‘u, keyingi ta’m, tekstura va saqlash davomidagi o‘zgarishni baholang. Miqdorlar har bir shirinlashtiruvchining texnik hujjati va bozorda ruxsat etilgan me’yor bo‘yicha belgilanadi.',
          },
          {
            faq: [
              {
                q: 'Ichimlik uchun qaysi shirinlashtiruvchi yaxshi?',
                a: 'Ichimliklarda ko‘pincha sukraloza, asesulfam K yoki ularning aralashmasi ishlatiladi; o‘simlik manbali variant kerak bo‘lsa — steviya. Ta’mni yaxshilash uchun oz miqdordagi shakar yoki fruktoza bilan birga sinash ham mumkin.',
              },
              {
                q: 'Pishiriqda aspartam ishlatsa bo‘ladimi?',
                a: 'Aspartam uzoq qizdirilganda parchalanadi, shuning uchun pishiriq uchun odatda sukraloza yoki asesulfam K tanlanadi. Hajmni esa poliol yoki maltodekstrin bilan qoplash kerak.',
              },
              {
                q: 'Steviyadagi achchiq ta’mni qanday kamaytirish mumkin?',
                a: 'Steviya miqdorini pasaytirib, boshqa shirinlashtiruvchi bilan aralashtiring va shirinlikni kuchaytiruvchi aromatik komponentlarni (vanilin, etil maltol) qo‘shib ko‘ring. Natijani yakuniy retseptda baholang.',
              },
              {
                q: 'Namunalar va narxni qanday olaman?',
                a: 'Bepul namuna qutisiga 8 tagacha pozitsiya qo‘shing yoki narx so‘rovini qoldiring — texnik ma’lumotni ham yuboramiz.',
              },
            ],
          },
        ],
        links: [
          { path: '/category/food-ingredients/sweetener', label: 'Shirinlashtiruvchilar katalogi' },
          { path: '/industries/beverages', label: 'Ichimliklar uchun ingredientlar' },
          { path: '/industries/confectionery', label: 'Qandolat mahsulotlari uchun ingredientlar' },
          { path: '/samples', label: 'Bepul namuna qutisi' },
          { path: '/quote', label: 'Narx va texnik ma’lumot so‘rash' },
        ],
      },
      ru: {
        title: 'Подсластители для производства: выбор',
        description:
          'Подсластители для производства: глюкоза, фруктоза, сиропы, сорбит, эритритол, ксилит, сукралоза, ацесульфам K, стевия — что учесть при замене сахара.',
        intro:
          'Снижение или замена сахара — это не только вопрос сладости. Сахар даёт продукту объём, текстуру, цвет (зарумянивание выпечки), мягкость мороженого и влияет на срок хранения. Поэтому обычно используют два типа веществ вместе: объёмные (глюкоза, сиропы, полиолы, мальтодекстрин) и интенсивные подсластители (сукралоза, ацесульфам K, стевия, аспартам). Ниже — для чего нужен каждый и как их проверять.',
        blocks: [
          { h2: 'Объёмные подсластители' },
          {
            ul: [
              'Глюкоза (декстроза) — менее сладкая, чем сахар; усиливает зарумянивание выпечки, служит питанием для дрожжей, используется также в напитках и мясной продукции.',
              'Фруктоза — слаще сахара, хорошо раскрывает фруктовый вкус; применяется в напитках, молочной продукции и выпечке.',
              'Глюкозный и инвертный сироп — останавливают кристаллизацию сахара в кондитерке, дольше сохраняют выпечку мягкой и влажной, влияют на текстуру мороженого.',
              'Мальтодекстрин — почти не сладкий, но даёт объём и «тело»; используется в сухих смесях для напитков, спортивном питании и как носитель для ароматизаторов.',
            ],
          },
          { h2: 'Полиолы: сорбит, эритритол, ксилит' },
          {
            p: 'Полиолы дают объём, как сахар, но имеют другую химическую природу. Сорбит удерживает влагу и сохраняет мягкость кондитерских изделий и выпечки. Эритритол менее сладкий, чем сахар, и даёт ощущение прохлады во рту; ксилит по сладости близок к сахару и тоже холодит — широко используется в жевательной резинке и конфетах. Большое количество полиолов у некоторых людей может вызывать дискомфорт в кишечнике, поэтому на многих рынках требуется соответствующее предупреждение на этикетке — проверьте правила рынка сбыта.',
          },
          { h2: 'Интенсивные подсластители' },
          {
            ul: [
              'Сукралоза — в несколько сотен раз слаще сахара, устойчива к нагреву и кислоте; для напитков, молочной продукции, кондитерки и выпечки.',
              'Ацесульфам K — быстро ощущаемая сладость, термостабилен; часто используется вместе с сукралозой или аспартамом — вкус смеси ближе к сахару.',
              'Аспартам — чистая сладость, но разрушается при длительном нагреве, поэтому применяется в основном в напитках и холодных продуктах. На многих рынках на этикетке требуется указывать, что он является источником фенилаланина.',
              'Экстракт стевии (ребаудиозид A) — растительного происхождения; в больших дозах может ощущаться горечь или посторонний привкус, поэтому его балансируют другим подсластителем и ароматизатором.',
            ],
          },
          { h2: 'Что меняется при замене сахара' },
          {
            ul: [
              'Текстура и объём: интенсивный подсластитель вносится граммами, потерянный объём нужно восполнить полиолом, мальтодекстрином или пищевыми волокнами.',
              'Цвет: выпечка без сахара меньше румянится — скорректируйте режим выпекания или рецептуру.',
              'Мороженое: сахар понижает точку замерзания; без него мороженое получается твёрже.',
              'Вкусовой профиль: сладость интенсивных подсластителей ощущается позже или дольше. Ванилин, этилванилин и этилмальтол усиливают восприятие сладости и сглаживают эту разницу — проверяйте вместе с ароматизатором.',
              'Маркировка: надписи «без сахара», «без добавленного сахара» регулируются правилами рынка — проверьте до утверждения рецептуры.',
            ],
          },
          { h2: 'Как проверить' },
          {
            p: 'Сначала примите сладость исходной рецептуры за «цель». Затем приготовьте два-три сочетания объёмного и интенсивного подсластителя и сравните их при одинаковой температуре вслепую (без названий образцов). Кроме сладости, оцените ощущение во рту, послевкусие, текстуру и изменения при хранении. Дозировки определяются по технической документации каждого подсластителя и нормам, допустимым на рынке.',
          },
          {
            faq: [
              {
                q: 'Какой подсластитель лучше для напитков?',
                a: 'В напитках чаще используют сукралозу, ацесульфам K или их смесь; если нужен вариант растительного происхождения — стевию. Для лучшего вкуса можно проверить сочетание с небольшим количеством сахара или фруктозы.',
              },
              {
                q: 'Можно ли использовать аспартам в выпечке?',
                a: 'Аспартам разрушается при длительном нагреве, поэтому для выпечки обычно выбирают сукралозу или ацесульфам K. Объём нужно восполнить полиолом или мальтодекстрином.',
              },
              {
                q: 'Как уменьшить горечь стевии?',
                a: 'Снизьте дозу стевии, сочетайте её с другим подсластителем и попробуйте ароматические компоненты, усиливающие сладость (ванилин, этилмальтол). Оценивайте результат в финальной рецептуре.',
              },
              {
                q: 'Как получить образцы и цену?',
                a: 'Добавьте до 8 позиций в бесплатный набор образцов или оставьте запрос цены — техническую информацию тоже отправим.',
              },
            ],
          },
        ],
        links: [
          { path: '/category/food-ingredients/sweetener', label: 'Каталог подсластителей' },
          { path: '/industries/beverages', label: 'Ингредиенты для напитков' },
          { path: '/industries/confectionery', label: 'Ингредиенты для кондитерских изделий' },
          { path: '/samples', label: 'Бесплатный набор образцов' },
          { path: '/quote', label: 'Запросить цену и документацию' },
        ],
      },
    },
  },
];
