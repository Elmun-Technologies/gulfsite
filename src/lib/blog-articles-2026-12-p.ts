/**
 * BLOG — 2026-dekabr, 16-to‘plam: bog‘ mevalari.
 *  1) olma, nok va behi aromatizatorlari (“ароматизатор яблока / груши / айвы”,
 *     “груша Дюшес”; umumiy “mevali va rezavor” maqolasidan farqli niyat: bitta
 *     meva oilasi, profillar — yashil, qizil, kompot, pirog, Dyushes — va sharbat,
 *     limonad, qandolat, pishiriqdagi qo‘llash);
 *  2) shaftoli, o‘rik va olxo‘ri aromatizatorlari (“ароматизатор персика /
 *     абрикоса / сливы”; laktonli “qaymoqli” nota, Melba, quruq olxo‘ri — yogurt,
 *     nektar, muzli choy, muzqaymoq, konserva va pishiriqda).
 * Faqat umumiy soha bilimi va katalogdagi faol (flavours) pozitsiyalar.
 * Aniq dozirovka — faqat “mahsulot kartochkasidagi oraliq”; halol/sertifikat —
 * aniq pozitsiya bo‘yicha so‘rov orqali. Sog‘liq bo‘yicha va’dalar yo‘q.
 */

import type { BlogArticle } from './blog';

export const ARTICLES_2026_12_P: BlogArticle[] = [
  /* ------------------------------------------------------------------ 1 */
  {
    slug: 'olma-nok-va-behi-aromatizatorlari',
    published: '2026-12-30',
    text: {
      uz: {
        title: 'Olma, nok va behi aromatizatori: qanday tanlash',
        description:
          'Olma, nok va behi aromatizatori: yashil va qizil olma, kompot, Dyushes profillari, sharbat, limonad, qandolat va pishiriqda qo‘llash, dozani sinash.',
        intro:
          'Olma, nok va behi aromatizatorini tanlashda avval mahsulotda qaysi meva obrazi kerakligini aniqlang: yangi uzilgan nordon yashil olma, shirin pishgan qizil olma, issiqlik ko‘rgan kompot yoki pirog, sersuv nok, limonaddan tanish “Dyushes” yoki xushbo‘y, biroz burishtiruvchi behi. Keyin mahsulot qanday ishlov ko‘rishini (sovuq aralashtirish, pasterizatsiya, pishirish) va kislotalikni hisobga oling, so‘ng 2–3 ta profilni katalog kartochkasidagi dozirovka oralig‘ida, o‘z asosingizda nazorat namunasi bilan yonma-yon solishtiring. Quyida profillar farqi, qaysi mahsulotga qaysi biri mos, issiqlik va kislotaning ta’siri, kombinatsiyalar, sinov tartibi va ko‘p uchraydigan xatolar.',
        blocks: [
          { h2: 'Nega bog‘ mevalari alohida yondashuv talab qiladi' },
          {
            p: 'Olma va nok — iste’molchi uchun eng tanish, “kundalik” mevalar. Shu sababli ularning ta’mini hamma yaxshi biladi va sun’iy, “saqichga o‘xshash” yoki erituvchini eslatuvchi notani darhol sezadi. Qulupnay yoki tropik mevadan farqli, bu yerda ta’m yorqinligidan ko‘ra tabiiylik va tanishlik muhimroq: yaxshi olma aromatizatori “olma sharbati ichayotgandek” taassurot berishi kerak, konfetni emas.',
          },
          {
            p: 'Aromatizator bu mahsulotlarda odatda uch vazifani bajaradi. Birinchisi — meva xom ashyosi yo‘q yoki oz bo‘lgan mahsulotga (gazli ichimlik, karamel, glazur, marmelad) meva obrazini berish. Ikkinchisi — konsentrat va pyure bilan ishlaganda yo‘qolgan hidni tiklash: sharbatni quyultirish va pasterizatsiya qilishda eng uchuvchan, “yangi” notalar ko‘proq chiqib ketadi. Uchinchisi — partiyadan partiyaga ta’mni bir xil ushlab turish, chunki meva navi, mavsumi va saqlash muddati ta’mni sezilarli o‘zgartiradi. Muhimi: aromatizator meva tarkibiy qismining — tola, shakar, kislota, rangning — o‘rnini bosmaydi, u faqat ta’m va hid beradi.',
          },
          { h2: 'Katalogdagi olma, nok va behi profillari' },
          {
            ul: [
              'Olma — muvozanatli, universal olma obrazi; ichimlik, qandolat, sut mahsulotlari va pishiriq uchun boshlanish nuqtasi.',
              'Yashil olma — nordonroq, yangi, “yashil” va tiniq profil; limonad, gazli suv, marmelad, saqich uslubidagi qandolat va sorbet uchun.',
              'Qizil olma — shirinroq, to‘liqroq, pishgan meva notasi; sharbatli ichimlik, yogurt va konfet uchun yumshoqroq talqin.',
              'Olma kompoti — issiqlik ko‘rgan, pishirilgan olma obrazi; kompot, nektar, meva to‘ldirmasi va konservalangan mahsulotlar uchun.',
              'Olma pirogi (pishiriq guruhida) — pishirilgan olma va ziravorli, xamirli fon; pirog, keks, to‘ldirma va HoReCa desertlari uchun tayyor obraz.',
              'Nok — sersuv, shirin, biroz gulli nok notasi; ichimlik, qandolat va sut mahsulotlari uchun.',
              'Nok Dyushes — limonad va konfetdan tanish, shirin va yorqin “Дюшес” obrazi; gazli ichimlik, karamel va marmelad uchun.',
              'Behi — xushbo‘y, nordon-shirin, biroz burishtiruvchi va gulli profil; ichimlik, murabbo uslubidagi to‘ldirma, marmelad va konserva uchun.',
            ],
          },
          {
            p: 'Tanlovni profil nomidan emas, mahsulot tavsifidan boshlang. Bir jumla bilan yozing: “yangi uzilgan yashil olma, nordon, tiniq” yoki “uy kompoti, shirin, biroz dolchinli”. Bu tavsif texnolog, xaridchi va marketolog uchun yagona mezon bo‘ladi va namunalarni solishtirishni tezlashtiradi.',
          },
          { h2: 'Qaysi mahsulotda qaysi profil' },
          {
            ul: [
              'Sharbat, nektar va sharbatli ichimliklar — olma, qizil olma, olma kompoti. Konsentratdan tiklangan sharbatda aromatizator yo‘qolgan yangi notani qaytaradi; tabiiy sharbat tarkibi va yorliq talablarini alohida tekshiring.',
              'Gazli ichimlik va limonad — yashil olma, nok Dyushes, nok. Kislotali va karbonatlangan muhitda notalar tez ochiladi, shuning uchun ortiqcha miqdor darhol seziladi.',
              'Kompot va konserva — olma kompoti, behi, olma. Issiq quyish va sterilizatsiya yangi notalarni susaytiradi, pishirilgan-meva profillari barqarorroq.',
              'Marmelad, jele, karamel va konfet — yashil olma, nok Dyushes, behi. Issiq massaga qo‘shish harorati va bosqichini hisobga oling.',
              'Pishiriq va to‘ldirmalar — olma pirogi, olma kompoti, olma. Pechda pishadigan xamirda yangi nota ko‘proq yo‘qoladi; imkoni bo‘lsa aromatizatorni to‘ldirmaga qo‘shing.',
              'Yogurt va sutli desertlar — qizil olma, nok, olma. Sut asosining yumshoq nordonligi meva notasini tabiiyroq qiladi.',
            ],
          },
          { h2: 'Issiqlik, kislota, rang va saqlash' },
          {
            p: 'Olma va nok ta’mi bir nechta nota guruhidan iborat: yashil-bargli va tiniq, shirin-sersuv (efirli) hamda pishirilgan-murabboli. Ishlov va saqlash ularga har xil ta’sir qiladi, shuning uchun bir xil aromatizator sovuq limonadda va pishiriqda boshqacha natija beradi. Amaliy qoidalar:',
          },
          {
            ul: [
              'Issiqlik: yashil va yangi notalar pasterizatsiya va pishirishda birinchi bo‘lib susayadi. Issiq ishlov beriladigan mahsulotda aromatizatorni texnologik jihatdan imkon qadar kechroq qo‘shing yoki kompot va pirog profillarini tanlang.',
              'Kislota: olmaga tabiiy ravishda olma kislotasi xos, shuning uchun yumshoq nordonlik olma ta’mini tanishroq qiladi. Nok va Dyushes esa kamroq kislotada yaxshiroq ochiladi — ortiqcha kislota ularni “dorixonaga xos” qilib qo‘yishi mumkin.',
              'Rang: yashil olma och yashil yoki rangsiz, qizil olma va kompot esa sarg‘ish-qahrabo tus bilan bog‘lanadi. Rang va ta’m mos kelmasa, iste’molchi ta’mni sustroq yoki noto‘g‘ri deb biladi.',
              'Qorayish va oksidlanish: meva pyuresi va sharbat qorayganda “eski olma” taassuroti paydo bo‘ladi; aromatizator buni yashirmaydi, uni texnologiya bilan hal qilish kerak.',
              'Yorug‘lik va vaqt: shaffof qadoqdagi ichimliklarda nota va rang vaqt o‘tishi bilan susayishi mumkin. Namunalarni haqiqiy qadoqda bir necha hafta saqlab, qayta baholang.',
            ],
          },
          { h2: 'Kombinatsiyalar' },
          {
            ul: [
              'Olma + dolchin — pishiriq, to‘ldirma va qishki ichimliklar uchun klassik juftlik.',
              'Olma + karamel — konfet, glazur va desertlar uchun “karamellangan olma” obrazi.',
              'Yashil olma + yalpiz yoki laym — yozgi limonad va gazli suv uchun salqin talqin.',
              'Nok + vanil — sutli desert, muzqaymoq va krem uchun yumshoq kombinatsiya.',
              'Behi + choy — muzli choy va choy ichimliklari uchun sharqona obraz.',
              'Olma + qora smorodina yoki olcha — kompot va nektarda mevali-rezavor miks.',
            ],
          },
          {
            p: 'Asosiy nota bitta bo‘lsin, ikkinchisi uni to‘ldirsin. Uch va undan ortiq mevani teng miqdorda aralashtirsangiz, olma ham, nok ham tanilmaydigan “umumiy mevali” ta’m chiqadi.',
          },
          { h2: 'Sinov va dozirovka tartibi' },
          {
            p: 'Har bir mahsulot kartochkasida tavsiya etilgan dozirovka oralig‘i ko‘rsatilgan. Yakuniy miqdor shakar, kislotalik, meva ulushi va texnologiyaga bog‘liq, shuning uchun uni faqat o‘z retseptingizda aniqlash mumkin:',
          },
          {
            ul: [
              'Aromatizatorsiz nazorat namunasini tayyorlang — farqni faqat u bilan solishtirib ko‘rasiz.',
              '2–3 ta profilni tanlang va har birini kartochkadagi oraliqning past, o‘rta va yuqori nuqtasida, bir xil asosda sinang.',
              'Baholashni tayyor mahsulotda o‘tkazing: ichimlikni pasterizatsiya va sovutishdan keyin, pishiriqni sovigandan keyin, marmeladni qotgandan keyin.',
              'Namunalarni “ko‘r” usulda, raqamlar bilan belgilab, kamida 3–5 kishi bilan baholang; birinchi taassurot va ta’m qoldig‘ini alohida yozing.',
              'Tanlangan miqdorni texnologik kartaga yozing va konsentrat, meva yetkazuvchisi yoki qadoq almashganda qayta sinang.',
            ],
          },
          { h2: 'Eng ko‘p uchraydigan xatolar' },
          {
            ul: [
              'Ortiqcha miqdor — yashil olma notasi erituvchi yoki “kimyoviy” tusga kiradi, nok esa saqichga o‘xshab qoladi.',
              'Sovuq ichimlik uchun tanlangan yashil olmani o‘zgartirmasdan pishiriqqa qo‘yish — pechdan keyin nota deyarli sezilmaydi.',
              'Nok va “Dyushes” obrazini bir narsa deb hisoblash — biri tabiiy nok, ikkinchisi limonad va konfetdan tanish shirin talqin; auditoriya farqni sezadi.',
              'Kislotani hisobga olmaslik — kislotasiz olma “bo‘sh”, ortiqcha kislotali nok esa noxush chiqadi.',
              'Konsentrat sifatidagi muammoni aromatizator bilan yopishga urinish — eski yoki oksidlangan xom ashyo ta’mini aromatizator to‘liq yashirmaydi.',
              'Yorliqda “tabiiy olma” deb yozish, tarkibda bunga asos bo‘lmasa — nom va tarkib amaldagi me’yorlarga mos bo‘lishi kerak.',
            ],
          },
          { h2: 'Ko‘p beriladigan savollar' },
          {
            faq: [
              {
                q: 'Yashil va qizil olma aromatizatori nimasi bilan farq qiladi?',
                a: 'Yashil olma — nordonroq, tiniq va “yashil” notali, limonad, gazli suv va marmeladga mos. Qizil olma — shirinroq va to‘liqroq, pishgan meva taassurotini beradi, sharbatli ichimlik, yogurt va konfetda yumshoqroq natija beradi.',
              },
              {
                q: 'Olma sharbatiga aromatizator qo‘shish kerakmi?',
                a: 'Konsentratdan tiklangan sharbat va nektarlarda quyultirish va pasterizatsiya paytida yangi notalar susayadi, aromatizator ularni tiklashga yordam beradi. Yorliqda mahsulot nomi va tarkib amaldagi me’yorlarga mos bo‘lishi kerak — buni loyihalash bosqichida tekshiring.',
              },
              {
                q: 'Olma va nok aromatizatori dozirovkasi qancha?',
                a: 'Mahsulot kartochkasidagi tavsiya etilgan oraliqdan boshlang va past, o‘rta va yuqori nuqtani nazorat namunasi bilan solishtiring. Yakuniy miqdor shakar, kislota va ishlov rejimiga bog‘liq, uni tayyor mahsulotda aniqlang.',
              },
              {
                q: 'Bir nechta profilni sinab ko‘rish mumkinmi?',
                a: 'Ha. Olma, yashil olma, nok, Dyushes va behi profillarini bepul namuna qutisiga qo‘shib, o‘z retseptingizda solishtiring. Halol sertifikati va boshqa hujjatlar aniq pozitsiya bo‘yicha so‘rov orqali tasdiqlanadi.',
              },
            ],
          },
        ],
        links: [
          { path: '/category/flavours/fruit', label: 'Mevali aromatizatorlar: olma, nok, behi va boshqalar' },
          { path: '/industries/beverages', label: 'Ichimliklar uchun aromatizatorlar' },
          { path: '/industries/bakery', label: 'Nonvoyxona va pishiriq uchun aromatizatorlar' },
          { path: '/samples', label: 'Bepul namuna qutisi' },
          { path: '/quote', label: 'Narx so‘rash' },
        ],
      },
      ru: {
        title: 'Ароматизатор яблока, груши и айвы: как выбрать',
        description:
          'Ароматизатор яблока, груши и айвы: зелёное и красное яблоко, компот, Дюшес, применение в соках, лимонадах, кондитерке и выпечке, подбор дозировки.',
        intro:
          'Выбор ароматизатора яблока, груши или айвы начинается с образа фрукта, который нужен в продукте: свежее кислое зелёное яблоко, сладкое спелое красное, яблоко после нагрева (компот или пирог), сочная груша, знакомый по лимонаду «Дюшес» или ароматная, слегка вяжущая айва. Затем учтите обработку (холодное смешивание, пастеризация, выпечка) и кислотность, и сравните 2–3 профиля в диапазоне дозировки из карточки товара — на своей основе и рядом с контрольным образцом. Ниже — чем отличаются профили, что подходит для какого продукта, как влияют нагрев и кислота, удачные сочетания, порядок испытаний и частые ошибки.',
        blocks: [
          { h2: 'Почему садовые фрукты требуют особого подхода' },
          {
            p: 'Яблоко и груша — самые привычные, «повседневные» фрукты. Их вкус все хорошо знают, поэтому искусственную, «жвачную» или напоминающую растворитель ноту потребитель замечает сразу. В отличие от клубники или тропических фруктов, здесь важнее естественность и узнаваемость, чем яркость: хороший яблочный ароматизатор должен давать ощущение глотка яблочного сока, а не леденца.',
          },
          {
            p: 'В таких продуктах ароматизатор решает обычно три задачи. Первая — дать фруктовый образ продукту, где сырья нет или его мало (газированные напитки, карамель, глазурь, мармелад). Вторая — вернуть аромат, потерянный при работе с концентратами и пюре: при концентрировании сока и пастеризации уходят прежде всего самые летучие, «свежие» ноты. Третья — удерживать вкус одинаковым от партии к партии, ведь сорт, сезон и срок хранения сырья заметно меняют вкус. Важно: ароматизатор не заменяет фруктовую составляющую — клетчатку, сахар, кислоту, цвет, — он отвечает только за вкус и аромат.',
          },
          { h2: 'Профили яблока, груши и айвы в каталоге' },
          {
            ul: [
              'Яблоко — сбалансированный, универсальный яблочный образ; отправная точка для напитков, кондитерских изделий, молочной продукции и выпечки.',
              'Зелёное яблоко — более кислый, свежий, «зелёный» и чистый профиль; для лимонадов, газированной воды, мармелада, кондитерки в стиле жевательной резинки и сорбета.',
              'Красное яблоко — более сладкая, полная нота спелого фрукта; мягкая трактовка для сокосодержащих напитков, йогуртов и конфет.',
              'Яблочный компот — образ приготовленного, прогретого яблока; для компотов, нектаров, фруктовых начинок и консервированной продукции.',
              'Яблочный пирог (в группе выпечки) — печёное яблоко с пряным, сдобным фоном; готовый образ для пирогов, кексов, начинок и десертов HoReCa.',
              'Груша — сочная, сладкая, слегка цветочная грушевая нота; для напитков, кондитерских изделий и молочной продукции.',
              'Груша Дюшес — сладкий и яркий образ, знакомый по лимонаду и конфетам; для газированных напитков, карамели и мармелада.',
              'Айва — ароматный, кисло-сладкий, слегка вяжущий и цветочный профиль; для напитков, начинок в стиле варенья, мармелада и консервации.',
            ],
          },
          {
            p: 'Начинайте выбор не с названия профиля, а с описания продукта. Сформулируйте одной фразой: «свежесорванное зелёное яблоко, кислое, чистое» или «домашний компот, сладкий, с лёгкой корицей». Это описание станет общим критерием для технолога, закупщика и маркетолога и ускорит сравнение образцов.',
          },
          { h2: 'Какой профиль для какого продукта' },
          {
            ul: [
              'Соки, нектары и сокосодержащие напитки — яблоко, красное яблоко, яблочный компот. В восстановленном соке ароматизатор возвращает утраченную свежую ноту; требования к составу и маркировке сока проверяйте отдельно.',
              'Газированные напитки и лимонады — зелёное яблоко, груша Дюшес, груша. В кислой газированной среде ноты раскрываются быстро, поэтому передозировка заметна сразу.',
              'Компоты и консервация — яблочный компот, айва, яблоко. Горячий розлив и стерилизация ослабляют свежие ноты, профили «приготовленного фрукта» стабильнее.',
              'Мармелад, желе, карамель и конфеты — зелёное яблоко, груша Дюшес, айва. Учитывайте температуру и этап внесения в горячую массу.',
              'Выпечка и начинки — яблочный пирог, яблочный компот, яблоко. В тесте, которое печётся, свежая нота теряется сильнее; по возможности вносите ароматизатор в начинку.',
              'Йогурты и молочные десерты — красное яблоко, груша, яблоко. Мягкая кислотность молочной основы делает фруктовую ноту естественнее.',
            ],
          },
          { h2: 'Нагрев, кислота, цвет и хранение' },
          {
            p: 'Вкус яблока и груши складывается из нескольких групп нот: зелёно-листовых и чистых, сладко-сочных (эфирных) и печёно-вареньевых. Обработка и хранение действуют на них по-разному, поэтому один и тот же ароматизатор даёт разный результат в холодном лимонаде и в выпечке. Практические правила:',
          },
          {
            ul: [
              'Нагрев: зелёные и свежие ноты первыми ослабевают при пастеризации и выпечке. В продуктах с термообработкой вносите ароматизатор как можно позже по технологии или выбирайте профили компота и пирога.',
              'Кислота: яблоку свойственна яблочная кислота, поэтому мягкая кислинка делает его вкус узнаваемее. Груша и Дюшес лучше раскрываются при меньшей кислотности — избыток кислоты может сделать их «аптечными».',
              'Цвет: зелёное яблоко ассоциируется со светло-зелёным или бесцветным продуктом, красное яблоко и компот — с золотисто-янтарным. Если цвет и вкус не совпадают, потребитель воспринимает вкус слабее или «не тем».',
              'Потемнение и окисление: при потемнении пюре и сока появляется впечатление «старого яблока»; ароматизатор его не скрывает — это решается технологией.',
              'Свет и время: в прозрачной упаковке нота и цвет напитка со временем могут ослабевать. Храните образцы несколько недель в реальной упаковке и оценивайте повторно.',
            ],
          },
          { h2: 'Сочетания' },
          {
            ul: [
              'Яблоко + корица — классика для выпечки, начинок и зимних напитков.',
              'Яблоко + карамель — образ «карамелизированного яблока» для конфет, глазури и десертов.',
              'Зелёное яблоко + мята или лайм — освежающая трактовка для летних лимонадов и газированной воды.',
              'Груша + ваниль — мягкое сочетание для молочных десертов, мороженого и кремов.',
              'Айва + чай — восточный образ для холодного чая и чайных напитков.',
              'Яблоко + чёрная смородина или вишня — фруктово-ягодный микс в компотах и нектарах.',
            ],
          },
          {
            p: 'Пусть ведущая нота будет одна, а вторая её дополняет. Если смешать три фрукта и более в равных долях, получится безликий «общефруктовый» вкус, в котором не узнать ни яблоко, ни грушу.',
          },
          { h2: 'Порядок испытаний и подбор дозировки' },
          {
            p: 'В карточке каждого товара указан рекомендуемый диапазон дозировки. Итоговое количество зависит от сахара, кислотности, доли фруктового сырья и технологии, поэтому определить его можно только в своей рецептуре:',
          },
          {
            ul: [
              'Приготовьте контрольный образец без ароматизатора — разницу видно только в сравнении с ним.',
              'Выберите 2–3 профиля и испытайте каждый в нижней, средней и верхней точке диапазона из карточки на одной и той же основе.',
              'Оценивайте готовый продукт: напиток — после пастеризации и охлаждения, выпечку — после остывания, мармелад — после застывания.',
              'Проводите слепую оценку образцов под номерами минимум с 3–5 дегустаторами; первое впечатление и послевкусие записывайте отдельно.',
              'Зафиксируйте выбранную дозировку в технологической карте и повторяйте испытание при смене концентрата, поставщика фруктов или упаковки.',
            ],
          },
          { h2: 'Частые ошибки' },
          {
            ul: [
              'Передозировка — зелёное яблоко уходит в растворитель и «химию», груша становится похожей на жвачку.',
              'Перенос зелёного яблока из холодного напитка в выпечку без изменений — после печи нота почти не чувствуется.',
              'Считать грушу и «Дюшес» одним и тем же — первое натуральная груша, второе сладкая трактовка, знакомая по лимонаду и конфетам; аудитория разницу заметит.',
              'Игнорировать кислотность — яблоко без кислоты получается «пустым», а перекисленная груша — неприятной.',
              'Пытаться закрыть ароматизатором проблемы концентрата — вкус старого или окисленного сырья ароматизатор полностью не скроет.',
              'Писать на этикетке «натуральное яблоко» без оснований в составе — название и состав должны соответствовать действующим нормам.',
            ],
          },
          { h2: 'Часто задаваемые вопросы' },
          {
            faq: [
              {
                q: 'Чем отличаются ароматизаторы зелёного и красного яблока?',
                a: 'Зелёное яблоко — более кислое, чистое, с «зелёной» нотой; подходит для лимонадов, газированной воды и мармелада. Красное яблоко — слаще и полнее, даёт впечатление спелого фрукта и мягче работает в сокосодержащих напитках, йогуртах и конфетах.',
              },
              {
                q: 'Нужно ли добавлять ароматизатор в яблочный сок?',
                a: 'В восстановленных соках и нектарах свежие ноты ослабевают при концентрировании и пастеризации, и ароматизатор помогает их вернуть. Название продукта и состав на этикетке должны соответствовать действующим нормам — проверьте это на этапе разработки.',
              },
              {
                q: 'Какая дозировка у ароматизатора яблока и груши?',
                a: 'Начните с рекомендуемого диапазона из карточки товара и сравните нижнюю, среднюю и верхнюю точку с контрольным образцом. Итоговое количество зависит от сахара, кислоты и режима обработки — определяйте его на готовом продукте.',
              },
              {
                q: 'Можно ли попробовать несколько профилей?',
                a: 'Да. Добавьте яблоко, зелёное яблоко, грушу, Дюшес и айву в бесплатную коробку образцов и сравните их в своей рецептуре. Сертификат Халяль и другие документы подтверждаются по запросу для конкретной позиции.',
              },
            ],
          },
        ],
        links: [
          { path: '/category/flavours/fruit', label: 'Фруктовые ароматизаторы: яблоко, груша, айва и другие' },
          { path: '/industries/beverages', label: 'Ароматизаторы для напитков' },
          { path: '/industries/bakery', label: 'Ароматизаторы для хлебобулочных изделий и выпечки' },
          { path: '/samples', label: 'Бесплатная коробка образцов' },
          { path: '/quote', label: 'Запросить цену' },
        ],
      },
    },
  },

  /* ------------------------------------------------------------------ 2 */
  {
    slug: 'shaftoli-orik-va-olxori-aromatizatorlari',
    published: '2026-12-30',
    text: {
      uz: {
        title: 'Shaftoli, o‘rik va olxo‘ri aromatizatori: tanlash',
        description:
          'Shaftoli, o‘rik va olxo‘ri aromatizatori: oq shaftoli, Melba, quruq olxo‘ri profillari, yogurt, nektar, muzli choy, muzqaymoq va konservada qo‘llash.',
        intro:
          'Shaftoli, o‘rik va olxo‘ri aromatizatorini tanlashda avval kerakli obrazni aniqlang: sersuv, qaymoqli shaftoli, nozik oq shaftoli, malinali desert “Melba”, shirin-murabboli o‘rik, nordon-shirin olxo‘ri, yangi yashil olxo‘ri yoki quruq olxo‘rining (чернослив) qorong‘i, shirin notasi. Keyin asosni hisobga oling — sut yog‘i shaftoli va o‘rik notasini kuchaytiradi va yumshatadi, kislota esa olxo‘rini ochadi — va 2–3 ta profilni katalog kartochkasidagi dozirovka oralig‘ida, nazorat namunasi bilan yonma-yon sinang. Quyida profillar farqi, mahsulot bo‘yicha tanlov, issiqlik va yog‘ning ta’siri, kombinatsiyalar, sinov tartibi va xatolar.',
        blocks: [
          { h2: 'Danakli mevalar ta’mining o‘ziga xosligi' },
          {
            p: 'Shaftoli, o‘rik va olxo‘ri — danakli mevalar, va O‘zbekistonda iste’molchi ularning yangi, quritilgan va murabbo ko‘rinishidagi ta’mini yaxshi biladi. Shu sababli bu ta’mlarda “tanishlik” muhim: o‘rik aromatizatori bog‘dagi yoki uy murabbosidagi o‘rikni eslatishi kerak, abstrakt “sariq meva”ni emas.',
          },
          {
            p: 'Bu mevalarning ta’mida ikki asosiy qatlam bor. Birinchisi — sersuv, efirli meva notasi: yangi, shirin, biroz gulli. Ikkinchisi — yumshoq, “qaymoqli” yoki “shaftoli po‘stiga” o‘xshash nota, u mevaga to‘liqlik va baxmal taassurotini beradi. Ikkinchi qatlam yog‘ bilan yaxshi do‘st: sut, qaymoq va muzqaymoqda shaftoli va o‘rik notasi yumshoq va to‘liq ochiladi. Olxo‘ri esa ko‘proq nordonlik va po‘st notasiga tayanadi, quruq olxo‘ri esa quritish va pishirishdan keladigan qorong‘i, biroz tutunsimon shirinlikka ega.',
          },
          { h2: 'Katalogdagi shaftoli, o‘rik va olxo‘ri profillari' },
          {
            ul: [
              'Shaftoli — universal, sersuv va shirin shaftoli obrazi; sut mahsulotlari, ichimlik, muzqaymoq va qandolat uchun.',
              'Oq shaftoli — yengilroq, nozik va biroz gulli talqin; och rangli ichimliklar, sutli mahsulotlar va konserva uchun.',
              'Shaftoli Melba — shaftoli va malina notasi birgalikda, klassik desert obrazi; muzqaymoq, yogurt va qandolat uchun.',
              'Shaftoli yogurti (sutli guruhda) — shaftoli va fermentlangan sut notasi; yogurt, sutli ichimlik va muzqaymoq uchun tayyor obraz.',
              'Shaftoli-o‘rik — ikki mevaning muvozanatli aralashmasi; nektar, sutli ichimlik va qandolat uchun.',
              'O‘rik — shirin, biroz murabboli va to‘liq o‘rik notasi; sut mahsulotlari, qandolat, konserva va ichimlik uchun.',
              'Olxo‘ri — nordon-shirin, po‘st notali profil; qandolat, ichimlik va konserva uchun.',
              'Yashil olxo‘ri — nordon, yangi va tiniq talqin; limonad, gazli ichimlik va marmelad uchun.',
              'Quruq olxo‘ri — qorong‘i, quritilgan meva notasi; pishiriq, shokoladli qandolat va sutli desertlar uchun.',
            ],
          },
          {
            p: 'Tanlovni mahsulot tavsifidan boshlang: “pishgan shaftoli, qaymoqli, kam nordon” yoki “yashil olxo‘ri, nordon, bahorgi”. Bitta jumlali tavsif namunalarni solishtirishda yagona mezon bo‘ladi.',
          },
          { h2: 'Qaysi mahsulotda qaysi profil' },
          {
            ul: [
              'Yogurt, sutli ichimlik va tvorog desertlari — shaftoli, shaftoli yogurti, o‘rik, shaftoli-o‘rik. Sut yog‘i laktonli notani to‘liq ochadi; meva qatlami bo‘lsa, aromatizatorni meva tayyorlanmasiga yoki oq massaga qo‘shish variantlarini alohida sinang.',
              'Muzqaymoq — shaftoli Melba, shaftoli, o‘rik. Sovuqda ta’m sustroq seziladi, baholashni iste’mol haroratida o‘tkazing.',
              'Nektar va sharbatli ichimliklar — o‘rik, shaftoli, shaftoli-o‘rik, oq shaftoli. Pyure va konsentratdagi yo‘qolgan yangi notani tiklash uchun.',
              'Muzli choy — shaftoli va oq shaftoli qora va yashil choy bilan klassik juftlik; choy damlamasi notani “yutmasligi” uchun choy asosi bilan birga sinang.',
              'Gazli ichimlik va limonad — yashil olxo‘ri, oq shaftoli, shaftoli. Kislotali muhitda nota tez va yorqin ochiladi.',
              'Konserva, kompot va meva to‘ldirmalari — o‘rik, oq shaftoli, olxo‘ri. Sterilizatsiya yangi notalarni susaytiradi, murabboli profillar barqarorroq.',
              'Pishiriq va shokoladli qandolat — quruq olxo‘ri, o‘rik. Quruq olxo‘rining qorong‘i notasi shokolad va pishgan xamir bilan yaxshi uyg‘unlashadi.',
            ],
          },
          { h2: 'Issiqlik, yog‘, kislota va rang' },
          {
            p: 'Bir xil shaftoli aromatizatori sovuq yogurtda, issiq quyilgan nektarda va pishiriqda boshqacha natija beradi. Amaliy qoidalar:',
          },
          {
            ul: [
              'Issiqlik: yangi, sersuv notalar pasterizatsiya va pishirishda birinchi bo‘lib susayadi, qaymoqli va murabboli notalar barqarorroq qoladi. Issiq ishlovda aromatizatorni imkon qadar kechroq qo‘shing.',
              'Yog‘: sut yog‘i shaftoli va o‘rik notasini yumshatadi va to‘liqroq qiladi, lekin bir qismini “ushlab qoladi”. Yog‘li va yog‘siz versiyalarda miqdor turlicha bo‘lishi mumkin — har birini alohida sinang.',
              'Kislota: olxo‘ri va yashil olxo‘riga nordonlik tabiiy, kislotasiz ular “bo‘sh” tuyuladi. Shaftoli esa yumshoq nordonlikni yaxshi ko‘radi; ortiqcha kislota uni tiniq, lekin quruq qilib qo‘yadi.',
              'Rang: shaftoli va o‘rik sarg‘ish-to‘q sariq, olxo‘ri binafsha-qizg‘ish, oq shaftoli och tus bilan bog‘lanadi. Rang va ta’m mos kelmasa, ta’m sustroq qabul qilinadi.',
              'Saqlash: shaffof qadoqda yorug‘lik rang va notani susaytirishi mumkin; namunalarni haqiqiy qadoqda bir necha hafta saqlab, qayta baholang.',
            ],
          },
          { h2: 'Kombinatsiyalar' },
          {
            ul: [
              'Shaftoli + choy — muzli choyning eng tanish obrazi.',
              'Shaftoli + malina — Melba uslubidagi desert, muzqaymoq va yogurt.',
              'Shaftoli + vanil yoki qaymoq — sutli desert va muzqaymoq uchun yumshoq talqin.',
              'O‘rik + bodom — pishiriq, to‘ldirma va qandolat uchun; bodom notasi o‘rik danagini eslatadi.',
              'O‘rik + mango yoki marakuyya — nektar va sutli ichimlik uchun tropik talqin.',
              'Quruq olxo‘ri + shokolad — konfet, glazur va pishiriq uchun desert obrazi.',
              'Yashil olxo‘ri + laym yoki yalpiz — bahorgi limonad va gazli suv.',
            ],
          },
          {
            p: 'Asosiy meva bitta bo‘lsin: ikkinchi nota uni to‘ldirishi kerak, raqobatlashmasligi kerak. Aks holda iste’molchi qaysi mevani ichayotganini tushunmaydi.',
          },
          { h2: 'Sinov va dozirovka tartibi' },
          {
            p: 'Har bir mahsulot kartochkasida tavsiya etilgan dozirovka oralig‘i ko‘rsatilgan. Yakuniy miqdor yog‘, shakar, kislotalik, meva ulushi va texnologiyaga bog‘liq:',
          },
          {
            ul: [
              'Aromatizatorsiz nazorat namunasini tayyorlang.',
              '2–3 ta profilni kartochkadagi oraliqning past, o‘rta va yuqori nuqtasida, bir xil asosda sinang.',
              'Baholashni tayyor mahsulotda o‘tkazing: yogurtni fermentatsiya va sovutishdan keyin, muzqaymoqni muzlatilgan holda, nektarni pasterizatsiyadan keyin.',
              'Namunalarni “ko‘r” usulda, raqamlar bilan, kamida 3–5 kishi bilan baholang; ta’m qoldig‘ini alohida yozing.',
              'Tanlangan miqdorni texnologik kartaga yozing va sut xom ashyosi, pyure yoki qadoq almashganda qayta sinang.',
            ],
          },
          { h2: 'Eng ko‘p uchraydigan xatolar' },
          {
            ul: [
              'Ortiqcha miqdor — shaftoli “kosmetik”, mumsimon yoki sovunga o‘xshash tusga kiradi; ko‘pincha kamroq miqdor tabiiyroq.',
              'Yog‘siz mahsulotda yog‘li versiyadagi miqdorni o‘zgartirmasdan qoldirish — ta’m keskinroq va boshqacha chiqadi.',
              'O‘rik va shaftolini bir-birining o‘rnida ishlatish — o‘rik shirinroq va murabboliroq, shaftoli sersuvroq va qaymoqliroq; iste’molchi farqni sezadi.',
              'Olxo‘rini kislotasiz asosda baholash — profil noto‘g‘ri tuyuladi.',
              'Muzli choyda aromatizatorni suvda sinab, choyda sinamaslik — choy damlamasi notani sezilarli o‘zgartiradi.',
              'Yorliqda “tabiiy shaftoli” deb yozish, tarkibda bunga asos bo‘lmasa — nom va tarkib amaldagi me’yorlarga mos bo‘lishi kerak.',
            ],
          },
          { h2: 'Ko‘p beriladigan savollar' },
          {
            faq: [
              {
                q: 'Shaftoli va oq shaftoli aromatizatori nimasi bilan farq qiladi?',
                a: 'Shaftoli profili — sersuv, shirin va qaymoqli, tanish sariq shaftoli obrazi. Oq shaftoli yengilroq, nozikroq va biroz gulli, och rangli ichimlik va sutli mahsulotlarda yumshoqroq natija beradi.',
              },
              {
                q: 'Yogurt uchun qaysi profil mos?',
                a: 'Ko‘pincha shaftoli, shaftoli yogurti, o‘rik yoki shaftoli-o‘rik bilan boshlashadi. Sut yog‘i bu notalarni yumshoq ochadi; yog‘li va yog‘siz versiyani alohida, kartochkadagi oraliqda sinang.',
              },
              {
                q: 'Quruq olxo‘ri aromatizatori qayerda ishlatiladi?',
                a: 'Asosan pishiriq, shokoladli qandolat va sutli desertlarda: qorong‘i, quritilgan meva notasi shokolad va pishgan xamir bilan yaxshi uyg‘unlashadi. Issiq ishlovdan keyin natijani sovigan tayyor mahsulotda baholang.',
              },
              {
                q: 'Hujjatlar va namunalarni qanday olish mumkin?',
                a: 'Kerakli profillarni bepul namuna qutisiga qo‘shing va o‘z retseptingizda solishtiring. Halol sertifikati va boshqa hujjatlar aniq pozitsiya bo‘yicha so‘rov orqali tasdiqlanadi.',
              },
            ],
          },
        ],
        links: [
          { path: '/category/flavours/fruit', label: 'Mevali aromatizatorlar: shaftoli, o‘rik, olxo‘ri va boshqalar' },
          { path: '/industries/dairy', label: 'Sut mahsulotlari uchun aromatizatorlar' },
          { path: '/industries/canned', label: 'Konserva va marinadlar uchun aromatizatorlar' },
          { path: '/samples', label: 'Bepul namuna qutisi' },
          { path: '/quote', label: 'Narx so‘rash' },
        ],
      },
      ru: {
        title: 'Ароматизатор персика, абрикоса и сливы: выбор',
        description:
          'Ароматизатор персика, абрикоса и сливы: белый персик, Мельба, чернослив, применение в йогуртах, нектарах, холодном чае, мороженом и консервации.',
        intro:
          'Выбор ароматизатора персика, абрикоса или сливы начинается с нужного образа: сочный сливочный персик, нежный белый персик, десертная «Мельба» с малиной, сладкий вареньевый абрикос, кисло-сладкая слива, свежая зелёная слива или тёмная сладость чернослива. Затем учтите основу — молочный жир усиливает и смягчает ноту персика и абрикоса, а кислота раскрывает сливу — и испытайте 2–3 профиля в диапазоне дозировки из карточки товара рядом с контрольным образцом. Ниже — чем отличаются профили, выбор по продуктам, влияние нагрева и жира, сочетания, порядок испытаний и ошибки.',
        blocks: [
          { h2: 'Особенности вкуса косточковых фруктов' },
          {
            p: 'Персик, абрикос и слива — косточковые фрукты, и в Узбекистане потребитель хорошо знает их вкус в свежем, сушёном и вареньевом виде. Поэтому здесь особенно важна узнаваемость: ароматизатор абрикоса должен напоминать абрикос из сада или домашнего варенья, а не абстрактный «жёлтый фрукт».',
          },
          {
            p: 'Во вкусе этих фруктов два основных слоя. Первый — сочная, эфирная фруктовая нота: свежая, сладкая, слегка цветочная. Второй — мягкая, «сливочная» нота, похожая на кожицу персика: она придаёт фрукту полноту и бархатистость. Второй слой хорошо дружит с жиром: в молоке, сливках и мороженом персик и абрикос раскрываются мягко и полно. Слива больше опирается на кислинку и ноту кожицы, а у чернослива — тёмная, слегка дымная сладость, которая появляется при сушке и уваривании.',
          },
          { h2: 'Профили персика, абрикоса и сливы в каталоге' },
          {
            ul: [
              'Персик — универсальный сочный и сладкий образ персика; для молочной продукции, напитков, мороженого и кондитерских изделий.',
              'Белый персик — более лёгкая, нежная и слегка цветочная трактовка; для светлых напитков, молочных продуктов и консервации.',
              'Персик Мельба — персик вместе с малиной, классический десертный образ; для мороженого, йогуртов и кондитерки.',
              'Персиковый йогурт (в молочной группе) — персик и нота кисломолочного продукта; готовый образ для йогуртов, молочных напитков и мороженого.',
              'Персик-абрикос — сбалансированная смесь двух фруктов; для нектаров, молочных напитков и кондитерских изделий.',
              'Абрикос — сладкая, слегка вареньевая и полная нота; для молочной продукции, кондитерки, консервации и напитков.',
              'Слива — кисло-сладкий профиль с нотой кожицы; для кондитерских изделий, напитков и консервации.',
              'Зелёная слива — кислая, свежая и чистая трактовка; для лимонадов, газированных напитков и мармелада.',
              'Чернослив — тёмная нота сушёного фрукта; для выпечки, шоколадной кондитерки и молочных десертов.',
            ],
          },
          {
            p: 'Начинайте с описания продукта: «спелый персик, сливочный, мало кислоты» или «зелёная слива, кислая, весенняя». Описание в одну фразу станет единым критерием при сравнении образцов.',
          },
          { h2: 'Какой профиль для какого продукта' },
          {
            ul: [
              'Йогурты, молочные напитки и творожные десерты — персик, персиковый йогурт, абрикос, персик-абрикос. Молочный жир полностью раскрывает лактонную ноту; если есть фруктовый слой, отдельно проверьте внесение ароматизатора во фруктовый наполнитель и в белую массу.',
              'Мороженое — персик Мельба, персик, абрикос. На холоде вкус ощущается слабее, оценивайте при температуре употребления.',
              'Нектары и сокосодержащие напитки — абрикос, персик, персик-абрикос, белый персик. Чтобы вернуть свежую ноту, утраченную в пюре и концентрате.',
              'Холодный чай — персик и белый персик с чёрным и зелёным чаем — классическая пара; испытывайте вместе с чайной основой, чтобы настой не «съел» ноту.',
              'Газированные напитки и лимонады — зелёная слива, белый персик, персик. В кислой среде нота раскрывается быстро и ярко.',
              'Консервация, компоты и фруктовые начинки — абрикос, белый персик, слива. Стерилизация ослабляет свежие ноты, вареньевые профили стабильнее.',
              'Выпечка и шоколадная кондитерка — чернослив, абрикос. Тёмная нота чернослива хорошо сочетается с шоколадом и пропечённым тестом.',
            ],
          },
          { h2: 'Нагрев, жир, кислота и цвет' },
          {
            p: 'Один и тот же ароматизатор персика даёт разный результат в холодном йогурте, нектаре горячего розлива и выпечке. Практические правила:',
          },
          {
            ul: [
              'Нагрев: свежие, сочные ноты первыми ослабевают при пастеризации и выпечке, сливочные и вареньевые устойчивее. При термообработке вносите ароматизатор как можно позже.',
              'Жир: молочный жир смягчает и делает полнее ноту персика и абрикоса, но часть её «удерживает». В жирной и обезжиренной версиях дозировка может отличаться — испытывайте каждую отдельно.',
              'Кислота: сливе и зелёной сливе кислинка свойственна, без кислоты они кажутся «пустыми». Персик любит мягкую кислотность; избыток делает его чистым, но сухим.',
              'Цвет: персик и абрикос ассоциируются с жёлто-оранжевым, слива — с фиолетово-красноватым, белый персик — со светлым оттенком. Если цвет и вкус не совпадают, вкус воспринимается слабее.',
              'Хранение: в прозрачной упаковке свет может ослаблять цвет и ноту; храните образцы несколько недель в реальной упаковке и оценивайте повторно.',
            ],
          },
          { h2: 'Сочетания' },
          {
            ul: [
              'Персик + чай — самый узнаваемый образ холодного чая.',
              'Персик + малина — десерт, мороженое и йогурт в стиле Мельбы.',
              'Персик + ваниль или сливки — мягкая трактовка для молочных десертов и мороженого.',
              'Абрикос + миндаль — для выпечки, начинок и кондитерки; миндальная нота напоминает абрикосовую косточку.',
              'Абрикос + манго или маракуйя — тропическая трактовка для нектаров и молочных напитков.',
              'Чернослив + шоколад — десертный образ для конфет, глазури и выпечки.',
              'Зелёная слива + лайм или мята — весенний лимонад и газированная вода.',
            ],
          },
          {
            p: 'Ведущий фрукт должен быть один: вторая нота дополняет, а не спорит. Иначе потребитель не поймёт, какой фрукт он пьёт.',
          },
          { h2: 'Порядок испытаний и подбор дозировки' },
          {
            p: 'В карточке каждого товара указан рекомендуемый диапазон дозировки. Итоговое количество зависит от жира, сахара, кислотности, доли фруктового сырья и технологии:',
          },
          {
            ul: [
              'Приготовьте контрольный образец без ароматизатора.',
              'Испытайте 2–3 профиля в нижней, средней и верхней точке диапазона из карточки на одной и той же основе.',
              'Оценивайте готовый продукт: йогурт — после ферментации и охлаждения, мороженое — в замороженном виде, нектар — после пастеризации.',
              'Проводите слепую оценку образцов под номерами минимум с 3–5 дегустаторами; послевкусие записывайте отдельно.',
              'Зафиксируйте дозировку в технологической карте и повторяйте испытание при смене молочного сырья, пюре или упаковки.',
            ],
          },
          { h2: 'Частые ошибки' },
          {
            ul: [
              'Передозировка — персик становится «косметическим», восковым или мыльным; часто меньшее количество звучит естественнее.',
              'Оставлять в обезжиренном продукте дозировку из жирной версии — вкус получается резче и иначе.',
              'Использовать абрикос и персик как взаимозаменяемые — абрикос слаще и вареньевее, персик сочнее и сливочнее; потребитель заметит разницу.',
              'Оценивать сливу на основе без кислоты — профиль кажется неправильным.',
              'Проверять ароматизатор для холодного чая в воде, а не в чае — чайный настой заметно меняет ноту.',
              'Писать на этикетке «натуральный персик» без оснований в составе — название и состав должны соответствовать действующим нормам.',
            ],
          },
          { h2: 'Часто задаваемые вопросы' },
          {
            faq: [
              {
                q: 'Чем отличаются ароматизаторы персика и белого персика?',
                a: 'Персик — сочный, сладкий и сливочный образ привычного жёлтого персика. Белый персик легче, нежнее и слегка цветочный, он мягче работает в светлых напитках и молочных продуктах.',
              },
              {
                q: 'Какой профиль подходит для йогурта?',
                a: 'Чаще всего начинают с персика, персикового йогурта, абрикоса или персика-абрикоса. Молочный жир мягко раскрывает эти ноты; жирную и обезжиренную версии испытывайте отдельно в диапазоне из карточки.',
              },
              {
                q: 'Где используют ароматизатор чернослива?',
                a: 'В основном в выпечке, шоколадной кондитерке и молочных десертах: тёмная нота сушёного фрукта хорошо сочетается с шоколадом и пропечённым тестом. После термообработки оценивайте результат на остывшем готовом продукте.',
              },
              {
                q: 'Как получить документы и образцы?',
                a: 'Добавьте нужные профили в бесплатную коробку образцов и сравните их в своей рецептуре. Сертификат Халяль и другие документы подтверждаются по запросу для конкретной позиции.',
              },
            ],
          },
        ],
        links: [
          { path: '/category/flavours/fruit', label: 'Фруктовые ароматизаторы: персик, абрикос, слива и другие' },
          { path: '/industries/dairy', label: 'Ароматизаторы для молочной продукции' },
          { path: '/industries/canned', label: 'Ароматизаторы для консервации и маринадов' },
          { path: '/samples', label: 'Бесплатная коробка образцов' },
          { path: '/quote', label: 'Запросить цену' },
        ],
      },
    },
  },
];
