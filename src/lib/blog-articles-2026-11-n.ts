/**
 * BLOG — 2026-noyabr, 14-to‘plam: aromatizator va ingredientlarni ulgurji buyurtma
 * qilish tartibi (namuna → texnik ma’lumot va narx → shartnoma → muntazam yetkazish).
 * Faqat saytda allaqachon e’lon qilingan faktlar: namuna qutisi 8 tagacha pozitsiya,
 * 25/50/100 g, O‘zbekiston bo‘ylab bepul, 3 ish kuni; narx so‘rov bo‘yicha;
 * hujjatlar (CoA, TDS, MSDS …) — aniq pozitsiya bo‘yicha. Minimal buyurtma hajmi
 * (MOQ) mijoz tasdiqlamagani uchun YOZILMAYDI. Telefon raqamlari matnga
 * kiritilmaydi — admin’dan o‘zgaradi, havola `/contact` ga.
 */

import type { BlogArticle } from './blog';

export const ARTICLES_2026_11_N: BlogArticle[] = [
  {
    slug: 'aromatizator-ulgurji-buyurtma-qilish',
    published: '2026-11-30',
    text: {
      uz: {
        title: 'Aromatizatorlarni ulgurji buyurtma qilish',
        description:
          'Aromatizator va ingredientlarni ulgurji olish tartibi: bepul namuna, texnik hujjatlar, narx so‘rovi, shartnoma va O‘zbekiston bo‘ylab yetkazib berish.',
        intro:
          'GFF Uzbekistan — Gulf Flavours & Fragrances (Dubay) mahsulotlarining O‘zbekistondagi rasmiy distribyutori. Ishlab chiqaruvchilar bilan ishlash tartibi oddiy: avval bepul namunalarni o‘z retseptingizda sinaysiz, keyin tanlangan pozitsiyalar bo‘yicha narx va hujjatlarni olasiz, kelishilgach muntazam yetkazib berish yo‘lga qo‘yiladi. Narxlar saytda e’lon qilinmaydi: ular hajm, qadoq va pozitsiyaga qarab har bir so‘rov uchun hisoblanadi.',
        blocks: [
          { h2: '1-qadam: mahsulot tanlash' },
          {
            p: 'Katalogda aromatizatorlar, atir kompozitsiyalari, efir moylari, aroma kimyosi va oziq-ovqat ingredientlari bor. Kerakli pozitsiyalarni toifa, guruh yoki soha bo‘yicha toping: masalan, “Ichimliklar”, “Qandolat”, “Sut mahsulotlari”. Har bir mahsulot kartochkasida shakl, qadoq, qo‘llanish sohalari va aromatizatorlar uchun tavsiya etilgan doza oralig‘i ko‘rsatilgan. Qaysi pozitsiya mos kelishini bilmasangiz, mahsulotingizni tasvirlab so‘rov qoldiring — variantlarni taklif qilamiz.',
          },
          { h2: '2-qadam: bepul namuna qutisi' },
          {
            ul: [
              'Qutiga katalogdan 8 tagacha pozitsiya qo‘shiladi; har biri uchun 25, 50 yoki 100 g hajm tanlanadi.',
              'Namunalar texnik ma’lumot bilan yig‘iladi va O‘zbekiston bo‘ylab bepul, 3 ish kuni ichida yetkaziladi.',
              'Namuna olish hech qanday majburiyat yuklamaydi: sinab ko‘rasiz, ma’qul bo‘lsa — keyingi qadamga o‘tasiz.',
            ],
          },
          { h2: '3-qadam: sinov' },
          {
            p: 'Namunani yakuniy retseptda, haqiqiy texnologiya va qadoqda sinang. Aromatizator uchun kartochkadagi doza oralig‘ining pastki chegarasidan boshlab bir nechta darajani solishtiring, mahsulotni bir necha kun saqlab qayta baholang. Sinov natijasi bo‘yicha savollar bo‘lsa, yozing — dozani va muqobil variantlarni birga ko‘rib chiqamiz.',
          },
          { h2: '4-qadam: narx, hujjatlar va shartnoma' },
          {
            ul: [
              'Narx so‘rovida pozitsiyalar, taxminiy oylik hajm va kerakli qadoqni ko‘rsating — shunda hisob aniqroq bo‘ladi.',
              'Texnik va sifat hujjatlari (masalan, tahlil sertifikati — CoA, texnik ma’lumot — TDS, xavfsizlik varaqasi — MSDS) aniq pozitsiya bo‘yicha so‘rov orqali beriladi. Halol yoki boshqa sertifikat kerak bo‘lsa, so‘rovda alohida yozing.',
              'Kelishilgach — hisob-faktura, shartnoma va muntazam yetkazib berish jadvali.',
            ],
          },
          { h2: 'So‘rovni qanday tez va aniq yuborish mumkin' },
          {
            ul: [
              'Mahsulotingizni qisqa tasvirlang: nima ishlab chiqarasiz, texnologiya (pishirish, pasterizatsiya, muzlatish), kerakli ta’m yoki hid.',
              'Taxminiy hajmni yozing: bir martalik partiya yoki oylik ehtiyoj.',
              'Kompaniya nomi va aloqa uchun telefon yoki Telegram qoldiring.',
              'Saytdagi forma, telefon va Telegram — aloqa sahifasida. Ish vaqtida tez javob beramiz.',
            ],
          },
          {
            faq: [
              {
                q: 'Narxlar nega saytda yo‘q?',
                a: 'Bu B2B savdo: narx pozitsiya, qadoq va hajmga bog‘liq, shuning uchun har bir so‘rov bo‘yicha hisoblanadi. Narx so‘rovini qoldiring — javob beramiz.',
              },
              {
                q: 'Namuna pullikmi?',
                a: 'Yo‘q. Namuna qutisi (8 tagacha pozitsiya) va O‘zbekiston bo‘ylab yetkazish bepul va majburiyatsiz.',
              },
              {
                q: 'Toshkentdan tashqariga yetkazasizlarmi?',
                a: 'Ha, namunalar O‘zbekiston bo‘ylab yetkaziladi. Doimiy buyurtmalar uchun yetkazib berish shartlari shartnomada kelishiladi.',
              },
              {
                q: 'Qaysi mahsulot kerakligini bilmasam-chi?',
                a: 'Mahsulotingiz va kerakli ta’mni tasvirlab so‘rov qoldiring. Katalogdan mos pozitsiyalarni tanlab, namuna sifatida taklif qilamiz.',
              },
            ],
          },
        ],
        links: [
          { path: '/catalog', label: 'Katalog: 600 dan ortiq pozitsiya' },
          { path: '/samples', label: 'Bepul namuna qutisi' },
          { path: '/quote', label: 'Narx va texnik ma’lumot so‘rash' },
          { path: '/industries', label: 'Sohalar bo‘yicha tanlash' },
          { path: '/contact', label: 'Aloqa: telefon, Telegram, manzil' },
        ],
      },
      ru: {
        title: 'Ароматизаторы оптом: как заказать',
        description:
          'Как купить ароматизаторы и ингредиенты оптом в Узбекистане: бесплатные образцы, техническая документация, запрос цены, договор и доставка.',
        intro:
          'GFF Uzbekistan — официальный дистрибьютор продукции Gulf Flavours & Fragrances (Дубай) в Узбекистане. Порядок работы с производителями простой: сначала вы проверяете бесплатные образцы в своей рецептуре, затем получаете цену и документы по выбранным позициям, после согласования налаживаются регулярные поставки. Цены на сайте не публикуются: они рассчитываются под каждый запрос в зависимости от объёма, упаковки и позиции.',
        blocks: [
          { h2: 'Шаг 1: выбор продукции' },
          {
            p: 'В каталоге есть ароматизаторы, парфюмерные композиции (отдушки), эфирные масла, ароматические вещества и пищевые ингредиенты. Нужные позиции ищите по категории, группе или отрасли: например, «Напитки», «Кондитерские изделия», «Молочная продукция». В карточке каждого продукта указаны форма, упаковка, области применения, а у ароматизаторов — рекомендуемый диапазон дозировки. Если не знаете, что подойдёт, опишите продукт в запросе — предложим варианты.',
          },
          { h2: 'Шаг 2: бесплатный набор образцов' },
          {
            ul: [
              'В набор добавляется до 8 позиций из каталога; для каждой выбирается объём 25, 50 или 100 г.',
              'Образцы собираются с технической информацией и бесплатно доставляются по Узбекистану за 3 рабочих дня.',
              'Образцы ни к чему не обязывают: проверяете, и если подходит — переходите к следующему шагу.',
            ],
          },
          { h2: 'Шаг 3: проверка' },
          {
            p: 'Проверяйте образец в финальной рецептуре, на реальной технологии и в упаковке. Для ароматизатора начните с нижней границы диапазона дозировки из карточки и сравните несколько уровней, оцените продукт повторно после нескольких дней хранения. Если по результатам есть вопросы, напишите — вместе подберём дозировку и альтернативы.',
          },
          { h2: 'Шаг 4: цена, документы и договор' },
          {
            ul: [
              'В запросе цены укажите позиции, ориентировочный месячный объём и нужную упаковку — так расчёт будет точнее.',
              'Технические и качественные документы (например, сертификат анализа — CoA, техническое описание — TDS, паспорт безопасности — MSDS) предоставляются по запросу для конкретной позиции. Если нужен халяль или другой сертификат, укажите это в запросе отдельно.',
              'После согласования — счёт, договор и график регулярных поставок.',
            ],
          },
          { h2: 'Как отправить запрос быстро и точно' },
          {
            ul: [
              'Кратко опишите продукт: что производите, технологию (выпечка, пастеризация, заморозка), нужный вкус или запах.',
              'Укажите ориентировочный объём: разовая партия или месячная потребность.',
              'Оставьте название компании и телефон или Telegram для связи.',
              'Форма, телефон и Telegram — на странице контактов. В рабочее время отвечаем быстро.',
            ],
          },
          {
            faq: [
              {
                q: 'Почему на сайте нет цен?',
                a: 'Это B2B-продажи: цена зависит от позиции, упаковки и объёма, поэтому рассчитывается под каждый запрос. Оставьте запрос цены — мы ответим.',
              },
              {
                q: 'Образцы платные?',
                a: 'Нет. Набор образцов (до 8 позиций) и доставка по Узбекистану бесплатны и ни к чему не обязывают.',
              },
              {
                q: 'Доставляете за пределы Ташкента?',
                a: 'Да, образцы доставляются по всему Узбекистану. Условия доставки для регулярных заказов согласуются в договоре.',
              },
              {
                q: 'Что делать, если не знаю, какой продукт нужен?',
                a: 'Опишите свой продукт и нужный вкус в запросе. Мы подберём подходящие позиции из каталога и предложим их в качестве образцов.',
              },
            ],
          },
        ],
        links: [
          { path: '/catalog', label: 'Каталог: более 600 позиций' },
          { path: '/samples', label: 'Бесплатный набор образцов' },
          { path: '/quote', label: 'Запросить цену и документацию' },
          { path: '/industries', label: 'Подбор по отраслям' },
          { path: '/contact', label: 'Контакты: телефон, Telegram, адрес' },
        ],
      },
    },
  },
];
