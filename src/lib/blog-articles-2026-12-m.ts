/**
 * BLOG — 2026-dekabr, 13-to‘plam: sirop va topping uchun aromatizator
 * (“ароматизатор для сиропа / топпинга”; kofe siropi, kokteyl siropi, muzqaymoq
 * toppingi — “ichimliklar uchun” va “karamel” maqolalaridan farqli niyat: shakarli
 * konsentrat texnologiyasi) hamda aromatizator namunasini organoleptik baholash
 * (“как тестировать ароматизатор”, “дегустация образцов”; “dozirovka” maqolasidan
 * farqli niyat: miqdorni hisoblash emas, namunalarni solishtirish usuli).
 * Faqat umumiy soha bilimi va katalogdagi faol (flavours) pozitsiyalar.
 * Aniq dozirovka — faqat “mahsulot kartochkasidagi oraliq”; halol/sertifikat —
 * aniq pozitsiya bo‘yicha so‘rov orqali. Sog‘liq bo‘yicha va’dalar yo‘q.
 */

import type { BlogArticle } from './blog';

export const ARTICLES_2026_12_M: BlogArticle[] = [
  /* ------------------------------------------------------------------ 1 */
  {
    slug: 'sirop-va-topping-uchun-aromatizator',
    published: '2026-12-26',
    text: {
      uz: {
        title: 'Sirop va topping uchun aromatizator: qanday tanlash',
        description:
          'Kofe siropi, kokteyl siropi va muzqaymoq toppingi uchun aromatizator: ta’m yo‘nalishlari, shakar va kislotalik bilan ishlash, qo‘shish bosqichi, sinov.',
        intro:
          'Sirop va topping uchun aromatizator shakarli konsentratga aniq ta’m beradi: kofe siropiga vanil, karamel yoki findiq, kokteyl siropiga rezavor va sitrus, muzqaymoq toppingiga shokolad yoki qulupnay. To‘g‘ri tanlash tartibi: avval sirop qayerda ishlatilishini aniqlang (issiq kofe, sovuq ichimlik yoki desert ustiga quyish), keyin 2–3 ta profilni o‘z shakar asosingizda solishtiring va tayyor siropni u qo‘shiladigan mahsulot ichida — kofe, sut yoki muzqaymoq bilan — mahsulot kartochkasidagi dozirovka oralig‘ida baholang. Quyida mahsulot turlari, mashhur yo‘nalishlar, texnologiya, sinov tartibi va ko‘p uchraydigan xatolar.',
        blocks: [
          { h2: 'Sirop va toppingda aromatizatorning vazifasi' },
          {
            p: 'Sirop — bu shakar, suv va ta’m beruvchi komponentlarning quyuq konsentrati. U o‘zi iste’mol qilinmaydi: uni kofe, choy, limonad, kokteyl yoki desertga oz miqdorda qo‘shishadi. Demak, siropdagi ta’m bir necha marta suyultirilgandan keyin ham aniq sezilishi kerak. Topping esa aksincha, odatda suyultirilmaydi va muzqaymoq, blin, vafli yoki chizkeyk ustiga to‘g‘ridan-to‘g‘ri quyiladi — u yerda ta’m yumshoq va “desertga xos” bo‘lishi muhim.',
          },
          {
            p: 'Ikkala holatda ham aromatizator ikki ishni bajaradi. Birinchisi — mahsulotga nom beradigan obrazni yaratish: “Sho‘r karamel”, “Findiq”, “Irish cream”. Ikkinchisi — partiyadan partiyaga ta’mni bir xil ushlab turish: meva pyuresi yoki sharbat mavsumga qarab o‘zgaradi, aromatizator esa barqaror asos beradi. Aromatizator shakar, meva yoki sutning tarkibiy o‘rnini bosmaydi — u faqat ta’m va hid beradi.',
          },
          { h2: 'Qaysi mahsulotlar uchun' },
          {
            ul: [
              'Kofe siropi — qahvaxona va HoReCa uchun: latte, kapuchino, raf va sovuq kofe ichimliklariga qo‘shiladi. Ta’m sut va kofe achchiqligi fonida ham sezilishi kerak.',
              'Kokteyl va limonad siropi — gazli suv, choy yoki alkogolsiz kokteyl uchun asos. Bu yerda kislotalik va yangilik (sitrus, rezavor, yalpiz) muhim.',
              'Muzqaymoq va desert toppingi — quyuqroq, ko‘pincha shokolad, karamel, rezavor yoki yong‘oq yo‘nalishida; sovuqda ta’m susayishini hisobga olish kerak.',
              'Blin va vafli uchun quyma sirop — asal, zarang, karamel kabi “issiq” shirin profillar.',
              'Ishlab chiqarish uchun yarim tayyor sirop — sut kokteyli, muzli choy yoki tayyor ichimlik retseptiga kiradigan ichki komponent.',
            ],
          },
          { h2: 'Mashhur ta’m yo‘nalishlari va katalogdagi profillar' },
          {
            p: 'Kofe siropida “klassik uchlik” — vanil, karamel va findiq — ko‘p yillardan beri asosiy assortimentni tashkil qiladi. Ularning atrofida mavsumiy va “desert” ta’mlari quriladi. Katalogda quyidagi yo‘nalishlar bor:',
          },
          {
            ul: [
              'Vanil: oddiy vanil, fransuzcha vanil, burbon vanil, vanil-kremli — kofe va sut ichimliklari uchun universal asos.',
              'Karamel guruhi: karamel, sho‘r karamel, sutli karamel, iris va butterscotch — kofe siropi va muzqaymoq toppingi uchun.',
              'Yong‘oqlar: findiq, bodom, pista, yong‘oq, butter pecan — latte va desert siroplarida.',
              'Shokolad va kakao: sutli, qora, oq shokolad, shokolad-findiq — topping va mokka uchun.',
              'Kofe va choy: kapuchino, latte, Irish coffee, matcha — kofe ta’mini kuchaytirish yoki kofesiz ichimlikka kofe obrazini berish uchun.',
              'Rezavor va meva: qulupnay, malina, olcha, grenadin, shaftoli — kokteyl siropi va muzqaymoq toppingi uchun.',
              'Sitrus va yalpiz: limon, laym, mojito, yalpiz — limonad va muzli ichimliklar uchun.',
            ],
          },
          {
            p: 'Bitta siropda ikki yo‘nalishdan ortiq aralashtirmang: “vanil + karamel” yoki “shokolad + findiq” tushunarli, uch-to‘rt notali aralashma esa kofe ichida loyqa, nomsiz ta’m beradi.',
          },
          { h2: 'Texnologiya: shakar, kislotalik va issiqlik' },
          {
            p: 'Siropning asosiy xususiyati — yuqori shakar konsentratsiyasi. Shakar ta’mni “yumshatadi” va ba’zi notalarni yopib qo‘yadi, shuning uchun suvda yaxshi tuyulgan aromatizator siropda boshqacha ochilishi mumkin. Sinovni doim haqiqiy retsept bo‘yicha qaynatilgan asosda o‘tkazing, oddiy suvda emas.',
          },
          {
            ul: [
              'Qo‘shish bosqichi: sirop qaynatilib, issiq quyiladigan bo‘lsa, aromatizatorni qaynatish tugagach va harorat biroz pasaygach qo‘shing — uchuvchan notalar kamroq yo‘qoladi.',
              'Kislotalik: meva va limonad siroplarida kislota ta’mni “ochadi”. Kofe va sut uchun mo‘ljallangan siropda esa ortiqcha kislota sutni ivitishi mumkin — retseptni sut bilan albatta sinang.',
              'Eruvchanlik: siropga suvda yaxshi taqsimlanadigan suyuq aromatizator kerak. Moyli shakl shaffof siropda dog‘ yoki yuzada parda qoldirishi mumkin.',
              'Rang: aromatizator rang bermaydi. Karamel yoki rezavor siropida rang alohida tanlanadi va ta’m bilan mos bo‘lishi kerak.',
              'Pasterizatsiya va issiq quyish: issiqlik ishlovidan keyin ta’mni qayta baholang — u kuchsizlanishi yoki ohangi o‘zgarishi mumkin.',
            ],
          },
          { h2: 'Kofe, sut va muz bilan barqarorlik' },
          {
            p: 'Sirop o‘z “sinovini” iste’molchi stakanida o‘tadi. Kofe siropi issiq espresso va bug‘langan sut bilan aralashadi: bu yerda yengil notalar (masalan, nozik mevali) yo‘qolib, kuchli “desert” notalari (karamel, vanil, findiq) yaxshiroq saqlanadi. Sovuq ichimlik va muz bilan esa teskari holat: ta’m sovuqda kamroq seziladi, shuning uchun muzli ichimlik siropiga biroz yorqinroq profil kerak bo‘ladi.',
          },
          {
            p: 'Muzqaymoq toppingi uchun ta’mni ikki haroratda baholang: xona haroratida va muzqaymoq ustida. Sovuq yuzada topping ta’mi sezilarli darajada susayadi. Agar bitta topping ham issiq blin, ham muzqaymoq uchun sotilsa, ikki holatda ham qabul qilinadigan muvozanatni toping.',
          },
          { h2: 'Sinov tartibi: qadam-baqadam' },
          {
            ul: [
              'Asosiy siropni (shakar, suv, kislota, rang) aromatizatorsiz tayyorlang — bu nazorat namunasi.',
              'Mahsulot kartochkasidagi tavsiya etilgan oraliqdan past, o‘rta va yuqori nuqtani tanlab, uchta partiya tayyorlang.',
              'Har bir siropni u ishlatiladigan mahsulotda baholang: belgilangan miqdorni kofe, sut, gazli suv yoki muzqaymoqqa qo‘shing.',
              'Hid va ta’mni alohida yozib boring: ochilish, ichish paytidagi intensivlik va ketidan qoladigan ta’m.',
              'Namunalarni bir necha hafta yopiq va ochiq holda saqlab, ta’m va hidni qayta tekshiring — ochilgan butilkada ta’m tezroq o‘zgaradi.',
              'Tanlangan miqdorni texnologik kartaga yozing va xom ashyo, shakar yoki kofe navi almashganda qayta sinang.',
            ],
          },
          { h2: 'Eng ko‘p uchraydigan xatolar' },
          {
            ul: [
              'Aromatizatorni faqat suvda sinash — shakarli siropda u boshqacha ochiladi.',
              'Siropni o‘zini tatib ko‘rish, kofe yoki sutga qo‘shib emas — iste’molchi uni hech qachon toza holda ichmaydi.',
              'Qaynab turgan siropga aromatizator qo‘shish — uchuvchan notalar bug‘ bilan chiqib ketadi.',
              'Ortiqcha miqdor — vanil va karamel siropda “kimyoviy”, achchiq tusga kiradi; ko‘proq qo‘shish har doim yaxshi natija bermaydi.',
              'Kofe siropiga kislotali meva siropi retseptini ko‘chirish — sutli ichimlikda ivish va nordon ta’m paydo bo‘ladi.',
              'Yorliqda “tabiiy vanil” yoki “haqiqiy findiq” deb yozish, tarkibda bunga asos bo‘lmasa — nom va tarkib amaldagi me’yorlarga mos bo‘lishi kerak.',
            ],
          },
          { h2: 'Ko‘p beriladigan savollar' },
          {
            faq: [
              {
                q: 'Kofe siropi uchun qaysi aromatizatorlar eng ko‘p ishlatiladi?',
                a: 'Asosiy assortiment odatda vanil, karamel (shu jumladan sho‘r karamel) va findiqdan iborat. Ularga shokolad, Irish cream, bodom, pista va mavsumiy desert ta’mlari qo‘shiladi. Tanlovni kofe va sut bilan aralashtirilgan holda baholang.',
              },
              {
                q: 'Aromatizatorni siropga qachon qo‘shish kerak?',
                a: 'Shakar eritilib, sirop qaynatilgandan keyin — harorat biroz pasayganda. Shunda uchuvchan komponentlar kamroq yo‘qoladi. Pasterizatsiya yoki issiq quyish bo‘lsa, tayyor siropni ishlovdan keyin qayta baholang.',
              },
              {
                q: 'Sirop uchun aromatizator dozirovkasi qancha?',
                a: 'Har bir mahsulot kartochkasida tavsiya etilgan oraliq ko‘rsatilgan. Uning past, o‘rta va yuqori nuqtasini sinab, siropni u qo‘shiladigan ichimlik yoki desert ichida solishtiring. Yakuniy miqdor shakar konsentratsiyasi, kislotalik va siropning suyultirilish darajasiga bog‘liq.',
              },
              {
                q: 'Bir nechta sirop ta’mini qanday solishtirib ko‘rish mumkin?',
                a: 'Bepul namuna qutisida 8 tagacha pozitsiyani olishingiz mumkin. Halol sertifikati va boshqa hujjatlar aniq pozitsiya bo‘yicha so‘rov orqali tasdiqlanadi.',
              },
            ],
          },
        ],
        links: [
          { path: '/industries/horeca', label: 'HoReCa va qahvaxonalar uchun aromatizatorlar' },
          { path: '/category/flavours/sweet', label: 'Shirin aromatizatorlar: vanil, karamel, iris' },
          { path: '/category/flavours/nut', label: 'Yong‘oq aromatizatorlari: findiq, bodom, pista' },
          { path: '/samples', label: 'Bepul namuna qutisi' },
          { path: '/quote', label: 'Narx so‘rash' },
        ],
      },
      ru: {
        title: 'Ароматизатор для сиропов и топпингов: как выбрать',
        description:
          'Ароматизатор для кофейного сиропа, коктейльного сиропа и топпинга для мороженого: вкусы, работа с сахаром и кислотностью, этап внесения, проба.',
        intro:
          'Ароматизатор для сиропа и топпинга даёт сахарному концентрату узнаваемый вкус: ваниль, карамель или фундук — в кофейном сиропе, ягоды и цитрус — в коктейльном, шоколад или клубника — в топпинге для мороженого. Правильный порядок выбора: сначала определите, где будет использоваться сироп (горячий кофе, холодный напиток или полив десерта), затем сравните 2–3 профиля на своей сахарной основе и оцените готовый сироп внутри того продукта, куда его добавляют, — с кофе, молоком или мороженым, в пределах диапазона дозировки из карточки товара. Ниже — виды продуктов, популярные направления, технология, порядок пробы и частые ошибки.',
        blocks: [
          { h2: 'Задача ароматизатора в сиропе и топпинге' },
          {
            p: 'Сироп — густой концентрат из сахара, воды и вкусовых компонентов. Его не едят сам по себе: небольшое количество добавляют в кофе, чай, лимонад, коктейль или десерт. Значит, вкус в сиропе должен оставаться ясным даже после многократного разбавления. Топпинг, наоборот, обычно не разбавляют и наносят прямо на мороженое, блины, вафли или чизкейк — здесь важен мягкий, «десертный» вкус.',
          },
          {
            p: 'В обоих случаях ароматизатор решает две задачи. Первая — создать образ, который даёт продукту название: «Солёная карамель», «Фундук», «Irish cream». Вторая — удерживать вкус одинаковым от партии к партии: фруктовое пюре или сок меняются от сезона к сезону, а ароматизатор даёт стабильную основу. Ароматизатор не заменяет сахар, фрукты или молоко по составу — он отвечает только за вкус и запах.',
          },
          { h2: 'Для каких продуктов' },
          {
            ul: [
              'Кофейный сироп — для кофеен и HoReCa: добавляется в латте, капучино, раф и холодные кофейные напитки. Вкус должен читаться на фоне молока и горечи кофе.',
              'Коктейльный и лимонадный сироп — основа для газированной воды, чая или безалкогольного коктейля. Здесь важны кислотность и свежесть (цитрус, ягоды, мята).',
              'Топпинг для мороженого и десертов — более густой, чаще шоколадный, карамельный, ягодный или ореховый; нужно учитывать, что на холоде вкус ослабевает.',
              'Сироп для блинов и вафель — «тёплые» сладкие профили: мёд, клён, карамель.',
              'Полуфабрикатный сироп для производства — внутренний компонент рецептуры молочного коктейля, холодного чая или готового напитка.',
            ],
          },
          { h2: 'Популярные вкусы и профили в каталоге' },
          {
            p: 'В кофейных сиропах «классическая тройка» — ваниль, карамель и фундук — много лет составляет основу ассортимента. Вокруг неё строятся сезонные и «десертные» вкусы. В каталоге есть такие направления:',
          },
          {
            ul: [
              'Ваниль: классическая, французская, бурбонская, ванильно-сливочная — универсальная основа для кофе и молочных напитков.',
              'Карамельная группа: карамель, солёная карамель, молочная карамель, ирис и баттерскотч — для кофейного сиропа и топпинга.',
              'Орехи: фундук, миндаль, фисташка, грецкий орех, butter pecan — в сиропах для латте и десертов.',
              'Шоколад и какао: молочный, тёмный, белый шоколад, шоколад-фундук — для топпинга и мокко.',
              'Кофе и чай: капучино, латте, Irish coffee, матча — чтобы усилить кофейный вкус или придать кофейный образ напитку без кофе.',
              'Ягоды и фрукты: клубника, малина, вишня, гренадин, персик — для коктейльного сиропа и топпинга.',
              'Цитрус и мята: лимон, лайм, мохито, мята — для лимонадов и холодных напитков.',
            ],
          },
          {
            p: 'Не смешивайте в одном сиропе больше двух направлений: «ваниль + карамель» или «шоколад + фундук» понятны, а смесь из трёх-четырёх нот в кофе даёт мутный, безымянный вкус.',
          },
          { h2: 'Технология: сахар, кислотность и нагрев' },
          {
            p: 'Главная особенность сиропа — высокая концентрация сахара. Сахар «смягчает» вкус и перекрывает часть нот, поэтому ароматизатор, который хорошо звучал в воде, в сиропе может раскрыться иначе. Проводите пробу всегда на основе, сваренной по реальной рецептуре, а не в обычной воде.',
          },
          {
            ul: [
              'Этап внесения: если сироп варят и разливают горячим, вносите ароматизатор после окончания варки, когда температура немного снизится, — летучие ноты теряются меньше.',
              'Кислотность: во фруктовых и лимонадных сиропах кислота «раскрывает» вкус. В сиропе для кофе и молока избыток кислоты может вызвать сворачивание молока — обязательно проверьте рецептуру с молоком.',
              'Растворимость: для сиропа нужен жидкий ароматизатор, хорошо распределяющийся в воде. Масляная форма в прозрачном сиропе может дать пятна или плёнку на поверхности.',
              'Цвет: ароматизатор не окрашивает. В карамельном или ягодном сиропе цвет подбирается отдельно и должен соответствовать вкусу.',
              'Пастеризация и горячий розлив: после тепловой обработки оцените вкус повторно — он может ослабнуть или сменить оттенок.',
            ],
          },
          { h2: 'Стабильность с кофе, молоком и льдом' },
          {
            p: 'Настоящую проверку сироп проходит в стакане покупателя. Кофейный сироп смешивается с горячим эспрессо и вспененным молоком: здесь лёгкие ноты (например, нежные фруктовые) теряются, а насыщенные «десертные» — карамель, ваниль, фундук — сохраняются лучше. С холодным напитком и льдом ситуация обратная: на холоде вкус ощущается слабее, поэтому сиропу для холодных напитков нужен чуть более яркий профиль.',
          },
          {
            p: 'Топпинг для мороженого оценивайте при двух температурах: комнатной и на мороженом. На холодной поверхности вкус топпинга заметно ослабевает. Если один топпинг продаётся и для горячих блинов, и для мороженого, найдите баланс, приемлемый в обоих случаях.',
          },
          { h2: 'Порядок пробы: пошагово' },
          {
            ul: [
              'Приготовьте базовый сироп (сахар, вода, кислота, краситель) без ароматизатора — это контрольный образец.',
              'Выберите нижнюю, среднюю и верхнюю точку из рекомендованного диапазона в карточке товара и приготовьте три партии.',
              'Оценивайте каждый сироп в том продукте, где он будет использоваться: добавьте заданное количество в кофе, молоко, газированную воду или на мороженое.',
              'Записывайте запах и вкус отдельно: раскрытие, интенсивность во время питья и послевкусие.',
              'Храните образцы несколько недель в закрытом и открытом виде и проверьте вкус и запах повторно — в открытой бутылке вкус меняется быстрее.',
              'Зафиксируйте выбранную дозировку в технологической карте и повторяйте пробу при смене сырья, сахара или сорта кофе.',
            ],
          },
          { h2: 'Частые ошибки' },
          {
            ul: [
              'Пробовать ароматизатор только в воде — в сахарном сиропе он раскрывается иначе.',
              'Оценивать сам сироп, а не кофе или молоко с ним, — покупатель никогда не пьёт его в чистом виде.',
              'Вносить ароматизатор в кипящий сироп — летучие ноты уходят с паром.',
              'Передозировка — ваниль и карамель в сиропе становятся «химическими» и горьковатыми; больше не значит лучше.',
              'Переносить рецептуру кислого фруктового сиропа на кофейный — в молочном напитке появляются сворачивание и кислый вкус.',
              'Писать на этикетке «натуральная ваниль» или «настоящий фундук» без оснований в составе — название и состав должны соответствовать действующим нормам.',
            ],
          },
          { h2: 'Частые вопросы' },
          {
            faq: [
              {
                q: 'Какие ароматизаторы чаще всего используют для кофейного сиропа?',
                a: 'Основу ассортимента обычно составляют ваниль, карамель (в том числе солёная) и фундук. К ним добавляют шоколад, Irish cream, миндаль, фисташку и сезонные десертные вкусы. Оценивайте выбор в смеси с кофе и молоком.',
              },
              {
                q: 'Когда вносить ароматизатор в сироп?',
                a: 'После растворения сахара и варки сиропа — когда температура немного снизится. Так летучие компоненты теряются меньше. Если есть пастеризация или горячий розлив, оцените готовый сироп повторно после обработки.',
              },
              {
                q: 'Какая дозировка ароматизатора для сиропа?',
                a: 'В карточке каждого товара указан рекомендованный диапазон. Попробуйте его нижнюю, среднюю и верхнюю точку и сравните сироп внутри напитка или десерта, куда его добавляют. Итоговое количество зависит от концентрации сахара, кислотности и степени разбавления сиропа.',
              },
              {
                q: 'Как сравнить несколько вкусов для сиропа?',
                a: 'В бесплатный набор образцов можно включить до 8 позиций. Сертификат халяль и другие документы подтверждаются по запросу для конкретной позиции.',
              },
            ],
          },
        ],
        links: [
          { path: '/industries/horeca', label: 'Ароматизаторы для HoReCa и кофеен' },
          { path: '/category/flavours/sweet', label: 'Сладкие ароматизаторы: ваниль, карамель, ирис' },
          { path: '/category/flavours/nut', label: 'Ореховые ароматизаторы: фундук, миндаль, фисташка' },
          { path: '/samples', label: 'Бесплатный набор образцов' },
          { path: '/quote', label: 'Запросить цену' },
        ],
      },
    },
  },

  /* ------------------------------------------------------------------ 2 */
  {
    slug: 'aromatizator-namunasini-organoleptik-baholash',
    published: '2026-12-26',
    text: {
      uz: {
        title: 'Aromatizator namunasini sinash: organoleptik baholash',
        description:
          'Aromatizator namunalarini qanday solishtirish: nazorat namunasi, kodlash, ko‘r-ko‘rona tatib ko‘rish, uchburchak testi, ball shkalasi va natijani yozish.',
        intro:
          'Aromatizator namunasini to‘g‘ri sinash uchun uni o‘z mahsulotingiz retseptida, aromatizatorsiz nazorat namunasi bilan yonma-yon va ko‘r-ko‘rona (kodlangan holda) baholash kerak. Bir nechta odam hid va ta’mni oldindan kelishilgan mezonlar bo‘yicha alohida baholaydi, natijalar yoziladi, eng yaxshi variant esa saqlash muddati davomida qayta tekshiriladi. Quyida tayyorgarlik, namunalarni tayyorlash, baholovchilar, asosiy usullar (farq testi, ball shkalasi, tavsiflovchi profil), natijani hujjatlash va ko‘p uchraydigan xatolar.',
        blocks: [
          { h2: 'Nega “tatib ko‘rdim, yoqdi” yetarli emas' },
          {
            p: 'Ko‘p korxonalarda aromatizator shunday tanlanadi: texnolog yoki rahbar flakonni hidlaydi, bir-ikki namunani tatib ko‘radi va qaror qabul qiladi. Bu tez, lekin xavfli. Birinchidan, aromatizatorning o‘zi va tayyor mahsulotdagi ta’m — ikki xil narsa: shakar, yog‘, kislota, oqsil va issiqlik ishlovi ta’mni sezilarli o‘zgartiradi. Ikkinchidan, bir odamning didi auditoriyaning didi emas. Uchinchidan, ketma-ket ko‘p namuna tatilganda sezgi charchaydi va oxirgi namunalar xolis baholanmaydi.',
          },
          {
            p: 'Organoleptik baholash — hid, ta’m, ko‘rinish va tuzilmani sezgi a’zolari yordamida tizimli baholash. U laboratoriya uskunasini talab qilmaydi, lekin tartib talab qiladi: aniq maqsad, bir xil sharoit, kodlangan namunalar va yozib borilgan natijalar. Shu tartib bo‘lsa, kichik sex ham namunalarni ishonchli solishtira oladi.',
          },
          { h2: 'Tayyorgarlik: maqsad, etalon va mezonlar' },
          {
            p: 'Sinovni boshlashdan oldin bitta savolga javob bering: nimani aniqlamoqchisiz? Vazifa qanday bo‘lsa, usul ham shunday tanlanadi.',
          },
          {
            ul: [
              'Yangi mahsulot uchun profil tanlash — 3–5 ta turli namunadan eng mosini topish.',
              'Joriy aromatizatorni almashtirish — yangi namuna eskisidan farq qiladimi yoki iste’molchi farqni sezmaydimi.',
              'Raqobatchi mahsulotiga yaqinlashish — qaysi namuna tanlangan etalonga eng yaqin.',
              'Dozirovkani aniqlashtirish — bir aromatizatorning bir necha miqdoridan qaysi biri muvozanatli.',
            ],
          },
          {
            p: 'Etalonni oldindan belgilang: bu joriy mahsulotingiz, aromatizatorsiz nazorat namunasi yoki bozordagi taqqoslash mahsuloti bo‘lishi mumkin. Mezonlarni ham oldindan yozing — masalan, hid intensivligi, ta’m intensivligi, tabiiy mevaga yaqinlik, shirinlik hissi, begona notalar, ketidan qoladigan ta’m. Mezonlar sinovdan keyin o‘ylab topilmasligi kerak.',
          },
          { h2: 'Namunalarni tayyorlash' },
          {
            ul: [
              'Bitta asos: barcha namunalar bir xil retsept, bir xil xom ashyo partiyasi va bir xil texnologiya bilan tayyorlanadi. Farq faqat aromatizatorda bo‘lishi kerak.',
              'Haqiqiy mahsulot: pishiriqni pishiring, ichimlikni karbonatlang, muzqaymoqni muzlating — aromatizatorni suvda yoki xom massada baholamang.',
              'Dozirovka: har bir aromatizatorni mahsulot kartochkasidagi tavsiya etilgan oraliq ichida qo‘shing; turli namunalarni solishtirganda taxminan teng intensivlikka keltiring, aks holda eng kuchli namuna “yutadi”.',
              'Bir xil harorat va miqdor: har bir baholovchiga bir xil hajmda, bir xil haroratda, bir xil idishda bering.',
              'Kodlash: namunalarga tasodifiy uch xonali raqam bering (masalan, 418, 753), nom yoki yetkazib beruvchini yozmang.',
              'Tartib: namunalar tartibini har bir baholovchi uchun almashtiring — birinchi va oxirgi namuna boshqacha qabul qilinadi.',
            ],
          },
          { h2: 'Kim baholaydi va qanday sharoitda' },
          {
            p: 'Bitta odamning fikri tasodifiy bo‘ladi. Kichik korxonada ham 5–8 kishilik guruh yig‘ish mumkin: texnologlar, sifat nazorati, savdo bo‘limi va mahsulotni muntazam iste’mol qiladigan xodimlar. Muhimi — ular mahsulotni tanishi va mezonlarni bir xil tushunishi.',
          },
          {
            ul: [
              'Sinovdan oldin taxminan yarim soat chekmaslik, kofe ichmaslik va o‘tkir taom yemaslik so‘raladi.',
              'Xona yorug‘, toza va begona hidlarsiz bo‘lsin — sex yoki oshxona yonida emas.',
              'Namunalar orasida og‘izni suv bilan chayish, kerak bo‘lsa oddiy non yoki tuzsiz kreker yeyish.',
              'Bir seansda namunalar soni cheklangan bo‘lsin: ko‘p namuna bo‘lsa, ularni bir necha seansga bo‘ling.',
              'Baholovchilar bir-biri bilan gaplashmasdan, alohida varaqda baho qo‘yadi — guruh fikri bir kishiga ergashib ketmasligi uchun.',
            ],
          },
          { h2: 'Asosiy usullar: farq testi, ball va profil' },
          {
            p: 'Farq testi — “farq bormi?” degan savolga javob beradi. Eng ko‘p tarqalgani — uchburchak testi (ISO 4120 standartida tasvirlangan): baholovchiga uchta kodlangan namuna beriladi, ulardan ikkitasi bir xil, bittasi boshqa; u farqlisini topishi kerak. Bu usul aromatizatorni almashtirishda qulay: agar ko‘pchilik farqlisini topa olmasa, almashtirish iste’molchi uchun sezilmas bo‘lishi ehtimoli yuqori.',
          },
          {
            p: 'Ball shkalasi — “qanchalik?” degan savolga javob beradi. Har bir mezon, masalan, 1 dan 9 gacha ballar bilan baholanadi: hid intensivligi, mevaga yaqinlik, shirinlik, begona notalar. Shu bilan bir necha namunani bir xil o‘lchovda solishtirish mumkin.',
          },
          {
            p: 'Tavsiflovchi profil — “qanday?” degan savolga javob beradi. Baholovchilar ta’mni so‘zlar bilan tasvirlaydi: “yangi uzilgan qulupnay”, “murabboga o‘xshash”, “konfetli”, “achchiqroq ketidan ta’m”. Bu yetkazib beruvchiga aniq so‘rov yuborish uchun foydali: “shirinroq” emas, “murabbo notasini kamaytirib, yangi meva notasini kuchaytirish”.',
          },
          {
            p: 'Afzallik testi (“qaysi biri ko‘proq yoqdi?”) eng oxirgi bosqichda va iloji bo‘lsa, maqsadli auditoriyaga yaqin odamlar bilan o‘tkaziladi — texnologlar didi iste’molchi didi bilan har doim mos kelmaydi.',
          },
          { h2: 'Hid, ta’m va vaqt bo‘yicha baholash' },
          {
            ul: [
              'Hid: qadoq ochilganda, mahsulot kesilganda yoki stakanga quyilganda — iste’molchi birinchi bo‘lib shuni sezadi.',
              'Ta’m: birinchi luqmadagi ochilish, chaynash yoki ichish paytidagi intensivlik.',
              'Ketidan qoladigan ta’m: yutgandan keyingi 20–30 soniya — achchiqlik, metall yoki “kimyoviy” notalar ko‘pincha shu yerda chiqadi.',
              'Saqlash davomida: tanlangan namunalarni haqiqiy qadoqda saqlab, yaroqlilik muddatining boshida, o‘rtasida va oxiriga yaqin qayta baholang. Ba’zi notalar vaqt o‘tishi bilan susayadi yoki o‘zgaradi.',
            ],
          },
          { h2: 'Natijalarni hujjatlash va qaror qabul qilish' },
          {
            p: 'Har bir sinov uchun qisqa bayonnoma tuzing: sana, mahsulot va retsept, aromatizator kodi va dozirovkasi, baholovchilar soni, usul, ballar va izohlar. Natija bitta umumiy “yoqdi/yoqmadi” emas, balki har bir mezon bo‘yicha bo‘lsin — shunda keyingi partiyada nima o‘zgarganini solishtirish oson.',
          },
          {
            p: 'Tanlangan aromatizator va miqdorni texnologik kartaga yozing, uning etalon namunasini saqlab qo‘ying. Har yangi aromatizator partiyasi kelganda yoki xom ashyo almashganda qisqa farq testini takrorlang. Agar natija aniq bo‘lmasa, yetkazib beruvchiga tavsiflovchi profil bilan murojaat qiling — texnolog ikkinchi davra namunalarini aniqroq tanlay oladi.',
          },
          { h2: 'Ko‘p uchraydigan xatolar' },
          {
            ul: [
              'Aromatizatorni flakondan hidlab tanlash — tayyor mahsulotda u butunlay boshqacha bo‘lishi mumkin.',
              'Namunalarni nomi bilan berish — baholovchi brend yoki narxga qarab baho qo‘yadi.',
              'Turli intensivlikdagi namunalarni solishtirish — eng kuchli namuna “eng yaxshi” bo‘lib ko‘rinadi.',
              'Bir seansda juda ko‘p namuna — oxirgilari charchagan sezgi bilan baholanadi.',
              'Faqat birinchi kunda baholash — saqlash davomidagi o‘zgarish e’tibordan chetda qoladi.',
              'Natijani yozmaslik — bir oydan keyin nega aynan shu variant tanlanganini hech kim eslay olmaydi.',
            ],
          },
          { h2: 'Ko‘p beriladigan savollar' },
          {
            faq: [
              {
                q: 'Aromatizator namunasini sinash uchun nechta odam kerak?',
                a: 'Qat’iy raqam yo‘q, lekin bitta odamning fikri tasodifiy bo‘ladi. Kichik korxonada 5–8 kishilik guruh — texnologlar, sifat nazorati va mahsulotni yaxshi biladigan xodimlar — amaliy boshlanish nuqtasi. Muhim qaror uchun ko‘proq baholovchi jalb qilish ma’qul.',
              },
              {
                q: 'Uchburchak testi nima?',
                a: 'Bu farq testi: baholovchiga uchta kodlangan namuna beriladi, ikkitasi bir xil, bittasi boshqa. U farqlisini topishi kerak. Usul ISO 4120 standartida tasvirlangan va aromatizatorni almashtirishda farq sezilishini tekshirish uchun qulay.',
              },
              {
                q: 'Aromatizatorni suvda sinash mumkinmi?',
                a: 'Suvda faqat birinchi tanishuv uchun hidlash mumkin. Qaror esa haqiqiy retseptdagi tayyor mahsulotda qabul qilinadi: shakar, yog‘, kislota va issiqlik ishlovi ta’mni sezilarli o‘zgartiradi.',
              },
              {
                q: 'Sinov uchun namunalarni qayerdan olish mumkin?',
                a: 'Bepul namuna qutisida 8 tagacha pozitsiyani tanlab, ularni o‘z retseptingizda solishtirishingiz mumkin. Dozirovka uchun har bir mahsulot kartochkasidagi tavsiya etilgan oraliqdan boshlang.',
              },
            ],
          },
        ],
        links: [
          { path: '/samples', label: 'Bepul namuna qutisi' },
          { path: '/category/flavours', label: 'Oziq-ovqat aromatizatorlari katalogi' },
          { path: '/industries', label: 'Sohalar bo‘yicha yechimlar' },
          { path: '/quote', label: 'Narx so‘rash' },
        ],
      },
      ru: {
        title: 'Как тестировать образцы ароматизатора: дегустация',
        description:
          'Как сравнивать образцы ароматизаторов: контрольный образец, кодирование, слепая дегустация, треугольный тест, балльная шкала и протокол результатов.',
        intro:
          'Чтобы правильно протестировать образец ароматизатора, его оценивают в рецептуре вашего продукта, рядом с контрольным образцом без ароматизатора и вслепую (под кодами). Несколько человек отдельно оценивают запах и вкус по заранее согласованным критериям, результаты записываются, а лучший вариант повторно проверяется в течение срока хранения. Ниже — подготовка, приготовление образцов, дегустаторы, основные методы (тест на различие, балльная шкала, описательный профиль), протокол и частые ошибки.',
        blocks: [
          { h2: 'Почему «попробовал — понравилось» недостаточно' },
          {
            p: 'На многих предприятиях ароматизатор выбирают так: технолог или руководитель нюхает флакон, пробует один-два образца и принимает решение. Это быстро, но рискованно. Во-первых, сам ароматизатор и вкус в готовом продукте — разные вещи: сахар, жир, кислота, белок и термообработка заметно меняют вкус. Во-вторых, вкус одного человека — не вкус аудитории. В-третьих, когда подряд пробуют много образцов, восприятие устаёт и последние образцы оцениваются необъективно.',
          },
          {
            p: 'Органолептическая оценка — систематическая оценка запаха, вкуса, внешнего вида и текстуры с помощью органов чувств. Она не требует лабораторного оборудования, но требует порядка: ясной цели, одинаковых условий, кодированных образцов и записанных результатов. При таком порядке даже небольшой цех может надёжно сравнивать образцы.',
          },
          { h2: 'Подготовка: цель, эталон и критерии' },
          {
            p: 'Прежде чем начинать, ответьте на один вопрос: что вы хотите выяснить? От задачи зависит метод.',
          },
          {
            ul: [
              'Выбор профиля для нового продукта — найти наиболее подходящий из 3–5 разных образцов.',
              'Замена текущего ароматизатора — отличается ли новый образец от старого или потребитель разницы не заметит.',
              'Приближение к продукту конкурента — какой образец ближе всего к выбранному эталону.',
              'Уточнение дозировки — какое из нескольких количеств одного ароматизатора даёт баланс.',
            ],
          },
          {
            p: 'Заранее определите эталон: это может быть ваш текущий продукт, контрольный образец без ароматизатора или продукт для сравнения с рынка. Критерии тоже запишите заранее — например, интенсивность запаха, интенсивность вкуса, близость к натуральному фрукту, ощущение сладости, посторонние ноты, послевкусие. Критерии не должны придумываться после дегустации.',
          },
          { h2: 'Приготовление образцов' },
          {
            ul: [
              'Одна основа: все образцы готовятся по одной рецептуре, из одной партии сырья и по одной технологии. Различие должно быть только в ароматизаторе.',
              'Реальный продукт: выпекайте выпечку, газируйте напиток, замораживайте мороженое — не оценивайте ароматизатор в воде или сырой массе.',
              'Дозировка: вносите каждый ароматизатор в пределах рекомендованного диапазона из карточки товара; при сравнении разных образцов приводите их примерно к равной интенсивности, иначе «победит» самый сильный.',
              'Одинаковые температура и порция: каждому дегустатору — одинаковый объём, одна температура, одинаковая посуда.',
              'Кодирование: присвойте образцам случайные трёхзначные номера (например, 418, 753), не указывайте название или поставщика.',
              'Порядок: меняйте порядок подачи для каждого дегустатора — первый и последний образец воспринимаются по-разному.',
            ],
          },
          { h2: 'Кто оценивает и в каких условиях' },
          {
            p: 'Мнение одного человека случайно. Даже на небольшом предприятии можно собрать группу из 5–8 человек: технологи, контроль качества, отдел продаж и сотрудники, которые регулярно употребляют продукт. Главное — чтобы они знали продукт и одинаково понимали критерии.',
          },
          {
            ul: [
              'Примерно за полчаса до дегустации просят не курить, не пить кофе и не есть острое.',
              'Помещение светлое, чистое и без посторонних запахов — не рядом с цехом или кухней.',
              'Между образцами — ополаскивание рта водой, при необходимости простой хлеб или несолёный крекер.',
              'Количество образцов за сеанс ограничено: если их много, разделите на несколько сеансов.',
              'Дегустаторы ставят оценки молча и на отдельных листах — чтобы мнение группы не подстраивалось под одного человека.',
            ],
          },
          { h2: 'Основные методы: тест на различие, баллы и профиль' },
          {
            p: 'Тест на различие отвечает на вопрос «есть ли разница?». Самый распространённый — треугольный тест (описан в стандарте ISO 4120): дегустатору дают три кодированных образца, два одинаковых и один отличающийся; нужно найти отличающийся. Метод удобен при замене ароматизатора: если большинство не может найти отличающийся образец, замена, скорее всего, будет незаметна для потребителя.',
          },
          {
            p: 'Балльная шкала отвечает на вопрос «насколько?». Каждый критерий оценивается, например, по шкале от 1 до 9: интенсивность запаха, близость к фрукту, сладость, посторонние ноты. Так несколько образцов сравниваются в одной системе координат.',
          },
          {
            p: 'Описательный профиль отвечает на вопрос «какой?». Дегустаторы описывают вкус словами: «свежесобранная клубника», «как варенье», «конфетный», «горьковатое послевкусие». Это полезно для точного запроса поставщику: не «послаще», а «убрать ноту варенья и усилить ноту свежей ягоды».',
          },
          {
            p: 'Тест на предпочтение («какой понравился больше?») проводят на последнем этапе и, по возможности, с людьми, близкими к целевой аудитории, — вкус технологов не всегда совпадает со вкусом потребителя.',
          },
          { h2: 'Оценка запаха, вкуса и во времени' },
          {
            ul: [
              'Запах: при вскрытии упаковки, разрезании продукта или наливании в стакан — это покупатель ощущает первым.',
              'Вкус: раскрытие при первом укусе, интенсивность во время жевания или питья.',
              'Послевкусие: 20–30 секунд после проглатывания — горечь, металлические или «химические» ноты часто проявляются именно здесь.',
              'В течение хранения: выбранные образцы храните в реальной упаковке и оценивайте повторно в начале, середине и ближе к концу срока годности. Некоторые ноты со временем ослабевают или меняются.',
            ],
          },
          { h2: 'Протокол результатов и принятие решения' },
          {
            p: 'Для каждой дегустации составьте краткий протокол: дата, продукт и рецептура, код и дозировка ароматизатора, число дегустаторов, метод, баллы и комментарии. Результат должен быть не одним общим «нравится/не нравится», а по каждому критерию — тогда легко сравнить, что изменилось в следующей партии.',
          },
          {
            p: 'Запишите выбранный ароматизатор и дозировку в технологическую карту и сохраните эталонный образец. При поступлении каждой новой партии ароматизатора или смене сырья повторяйте короткий тест на различие. Если результат неоднозначен, обратитесь к поставщику с описательным профилем — технолог точнее подберёт образцы для второго круга.',
          },
          { h2: 'Частые ошибки' },
          {
            ul: [
              'Выбирать ароматизатор по запаху из флакона — в готовом продукте он может звучать совсем иначе.',
              'Подавать образцы с названиями — дегустатор оценивает бренд или цену.',
              'Сравнивать образцы разной интенсивности — самый сильный кажется «лучшим».',
              'Слишком много образцов за один сеанс — последние оцениваются уставшим восприятием.',
              'Оценивать только в первый день — изменения при хранении остаются незамеченными.',
              'Не записывать результаты — через месяц никто не вспомнит, почему выбран именно этот вариант.',
            ],
          },
          { h2: 'Частые вопросы' },
          {
            faq: [
              {
                q: 'Сколько человек нужно для дегустации образцов ароматизатора?',
                a: 'Жёсткого числа нет, но мнение одного человека случайно. Для небольшого предприятия группа из 5–8 человек — технологи, контроль качества и сотрудники, хорошо знающие продукт, — практичная отправная точка. Для важного решения лучше привлечь больше дегустаторов.',
              },
              {
                q: 'Что такое треугольный тест?',
                a: 'Это тест на различие: дегустатору дают три кодированных образца, два одинаковых и один другой. Нужно найти отличающийся. Метод описан в стандарте ISO 4120 и удобен, чтобы проверить, заметна ли разница при замене ароматизатора.',
              },
              {
                q: 'Можно ли тестировать ароматизатор в воде?',
                a: 'В воде можно только понюхать для первого знакомства. Решение принимается на готовом продукте по реальной рецептуре: сахар, жир, кислота и термообработка заметно меняют вкус.',
              },
              {
                q: 'Где взять образцы для дегустации?',
                a: 'В бесплатный набор образцов можно выбрать до 8 позиций и сравнить их в своей рецептуре. Для дозировки начинайте с рекомендованного диапазона в карточке каждого товара.',
              },
            ],
          },
        ],
        links: [
          { path: '/samples', label: 'Бесплатный набор образцов' },
          { path: '/category/flavours', label: 'Каталог пищевых ароматизаторов' },
          { path: '/industries', label: 'Решения по отраслям' },
          { path: '/quote', label: 'Запросить цену' },
        ],
      },
    },
  },
];
