/**
 * BLOG — 2026-dekabr, 5-to‘plam: havo xushbo‘ylagichi, diffuzor va avtomobil
 * xushbo‘ylagichlari uchun otdushka (uy uchun atir — yuvish vositalari
 * maqolasidan farqli niyat) hamda sabzavot aromatizatorlari (pomidor, qalampir,
 * zaytun, makkajo‘xori — sous, snek va konserva uchun).
 * Faqat umumiy soha bilimi va katalogdagi haqiqiy pozitsiyalar. Aniq dozirovka —
 * faqat “mahsulot kartochkasidagi oraliq” sifatida; SDS/IFRA/halol hujjatlari —
 * aniq pozitsiya bo‘yicha so‘rov orqali (to‘qilgan da’vo yo‘q).
 * Sog‘liq bo‘yicha va’dalar YOZILMAYDI.
 */

import type { BlogArticle } from './blog';

export const ARTICLES_2026_12_E: BlogArticle[] = [
  /* ------------------------------------------------------------------ 1 */
  {
    slug: 'havo-xushboylagich-va-diffuzor-uchun-otdushka',
    published: '2026-12-09',
    text: {
      uz: {
        title: 'Havo xushbo‘ylagichi uchun otdushka',
        description:
          'Sprey, diffuzor, gel va avtomobil xushbo‘ylagichi uchun otdushka tanlash: hid yo‘nalishi, asos bilan moslik, dozani sinash, SDS va IFRA hujjatlari.',
        intro:
          'Havo xushbo‘ylagichi uchun otdushka — bu sprey, tayoqchali diffuzor, gel yoki avtomobil xushbo‘ylagichiga qo‘shiladigan tayyor atir kompozitsiyasi. To‘g‘ri tanlash tartibi: avval mahsulot formatini (sprey, diffuzor, gel, kartonli avto-xushbo‘ylagich) va asosni belgilang, keyin hid yo‘nalishini tanlang, so‘ng kompozitsiyaning asosda tiniq erishini, hidning xonada qancha ushlab turishini va saqlashdan keyingi barqarorligini mahsulot kartochkasidagi oraliqda kichik partiyada sinang. Bu maqola kir yuvish va tozalash vositalari emas, balki havo va uy aromati mahsulotlari ishlab chiqaruvchilari uchun yozilgan.',
        blocks: [
          { h2: 'Qaysi mahsulotlarda ishlatiladi' },
          {
            p: 'Uy aromati segmentida otdushka mahsulotning asosiy qiymati hisoblanadi: xaridor qadoqni ochganda yoki birinchi purkaganda qaror qabul qiladi, keyin esa hidning necha kun “yashashi”ni baholaydi. Har bir format otdushkadan boshqacha ish talab qiladi, shuning uchun bitta kompozitsiyani hamma joyga bir xil qo‘yish kamdan-kam ishlaydi.',
          },
          {
            ul: [
              'Purkagichlar (trigger-sprey) — suvli, suv-spirtli yoki spirtli asos. Hid tez ochilishi va havoda bir tekis tarqalishi kerak.',
              'Aerozollar — propellant va klapan tizimi bilan. Kompozitsiyaning asos bilan mosligi va qadoq materiallariga ta’siri alohida tekshiriladi.',
              'Tayoqchali (reed) diffuzorlar — erituvchi asosda tayoqchalar orqali sekin bug‘lanish. Bu yerda hidning uzoq va bir xil chiqishi muhim.',
              'Elektr va ultratovushli diffuzorlar uchun to‘ldirgichlar — qurilma ishlab chiqaruvchisining asosga oid talablari hisobga olinadi.',
              'Gelli xushbo‘ylagichlar — gel matritsasida asta-sekin bug‘lanish; kompozitsiya gelning qotishi va tiniqligiga xalaqit bermasligi kerak.',
              'Avtomobil xushbo‘ylagichlari — kartonli osma, ventilyatsiya klipsi, gelli idishlar. Kichik hajm, harorat o‘zgarishi va yopiq salon sharoiti.',
              'Aroma-sashe va mato uchun spreylar — quruq tashuvchi yoki matoga purkaladigan yengil asos.',
            ],
          },
          { h2: 'Hid yo‘nalishini tanlash' },
          {
            p: 'Yo‘nalish mahsulot joylashuvidan kelib chiqadi: hammom va oshxona uchun “tozalik” hissi, yashash xonasi uchun qulaylik, avtomobil uchun yengil va charchatmaydigan nota, mehmonxona va restoran uchun esa brendga mos “imzo” hid tanlanadi. Katalogning “Uy uchun” guruhidagi pozitsiyalar shunday yo‘nalishlarga bo‘linadi:',
          },
          {
            ul: [
              'Yangi va dengiz notalari — Ocean Fresh, Clean Cotton. Hammom, yotoqxona va avtomobil uchun universal tanlov.',
              'Sitrus — Lemon Fresh, Sunny Lemon, Orange Fresh, Citrus Burst. Oshxona va hammom uchun tetiklantiruvchi, “toza” assotsiatsiya beradi.',
              'Yashil va mevali — Apple Green, Strawberry Home. Yorqin, iste’molchiga tanish, gel va avto-xushbo‘ylagichlarda ko‘p uchraydi.',
              'Gulli — Bubbly Rose, Mixed Roses, Lavender Fields, Spring Garden. Yashash xonasi, yotoqxona va mato uchun spreylarga.',
              'Ignabargli va o‘tli — Pine, Eucalyptus Fresh. Mavsumiy liniyalar va “tabiat” mavzusidagi mahsulotlar uchun.',
              'Sharqona — Amber Oud Home, Bakhoor, White Musk. Ud, anbar va mushk notalari diffuzor, premium sprey va mehmonxona segmenti uchun alohida yo‘nalish sifatida ko‘rib chiqiladi.',
            ],
          },
          {
            p: 'Liniyani boshlayotgan bo‘lsangiz, bitta formatda 3–4 ta qarama-qarshi yo‘nalishni (masalan, dengiz, sitrus, gulli va sharqona) solishtiring: shunday qilib qaysi hid sizning auditoriyangizga yaqinligini tezroq ko‘rasiz va keyin ichidagi variantlarni tanlaysiz.',
          },
          { h2: 'Asos bilan moslik — asosiy texnik savol' },
          {
            p: 'Katalogdagi uy uchun otdushkalar moy (oil) shaklida yetkaziladi. Moyli kompozitsiya spirtli yoki erituvchili asosda odatda oson eriydi, suvli asosda esa solyubilizatorsiz loyqalanadi yoki qatlamlanadi. Gelda u matritsaning qotishiga, aerozolda esa propellant bilan aralashuviga ta’sir qilishi mumkin. Shuning uchun “hid yoqdimi” degan savoldan oldin “asosda o‘zini qanday tutadi” degan savolga javob bering.',
          },
          {
            ul: [
              'Tiniqlik: aralashtirgandan keyin va bir necha kun turgandan keyin eritma tiniq qoladimi, cho‘kma yoki qatlam paydo bo‘ladimi.',
              'Rang: shaffof qadoqda yorug‘likda turganda rang o‘zgaradimi — ba’zi kompozitsiya komponentlari vaqt o‘tishi bilan biroz qorayishi mumkin.',
              'Qadoq bilan moslik: plastik idish, qopqoq, klapan va tayoqchalar otdushka bilan aloqada shishmaydi, yumshamaydi va hid “so‘rib” olmaydimi.',
              'Qovushqoqlik va qotish: gel va pasta shakllarida otdushka qo‘shilgandan keyin tuzilma o‘zgarmaydimi.',
              'Purkash sifati: spreyda tomchilar bir tekis chiqadimi, sirtda dog‘ qoldirmaydimi.',
            ],
          },
          { h2: 'Dozirovka va hidni sinash tartibi' },
          {
            p: 'Har bir mahsulot kartochkasida tavsiya etilgan dozirovka oralig‘i ko‘rsatilgan — sinovni shu oraliqdan boshlang. Bitta asosda oraliqning pastki, o‘rta va yuqori nuqtasida uchta namuna tayyorlang va ularni bir xil sharoitda solishtiring. Diffuzor yoki konsentrat kabi formatlar uchun kerakli ulush spreynikidan farq qilishi mumkin: agar kartochkadagi oraliqdan tashqariga chiqish kerak bo‘lsa, avval menejer orqali pozitsiyaning shu formatga mosligini va hujjatdagi cheklovlarni aniqlang.',
          },
          {
            ul: [
              'Qog‘oz tasmada (blotter) baholash: dastlabki ochilish, bir soatdan keyin va bir kundan keyingi hid. Bu kompozitsiyaning “yuqori”, “o‘rta” va “baza” notalarini ko‘rsatadi.',
              'Xonada sinash: bir xil hajmdagi xonada purkash yoki diffuzorni qo‘yib, hidning tarqalish kuchi va qancha saqlanishini qayd eting.',
              'Uzoq muddatli sinov: diffuzor va gel uchun bir necha hafta davomida hid intensivligi va eritma darajasini kuzating.',
              'Saqlash sinovi: tayyor mahsulotni issiq, sovuq va yorug‘ joyda saqlab, hid, rang va tiniqlik o‘zgarishini tekshiring.',
              'Bir necha kishidan iborat guruhda ko‘r (nomsiz) baholash — bitta mutaxassisning didi bilan emas, xaridorga yaqin fikr bilan tanlang.',
            ],
          },
          { h2: 'Xavfsizlik, hujjatlar va saqlash' },
          {
            p: 'Uy aromati mahsuloti yopiq xonada va avtomobilda ishlatiladi, shuning uchun hujjatlar tanlovning bir qismi bo‘lishi kerak. Har bir pozitsiya uchun xavfsizlik ma’lumotlari varaqasi (SDS) va xalqaro IFRA tavsiyalariga muvofiqlik haqidagi hujjatni so‘rang — ularning mavjudligi va mazmuni aniq pozitsiya bo‘yicha beriladi. Spirtli spreylar va aerozollarning yonuvchanligi, yorliqdagi ogohlantirishlar va mamlakatdagi texnik reglament talablari tayyor mahsulot ishlab chiqaruvchisi tomonidan tekshiriladi.',
          },
          {
            ul: [
              'Sham uchun alohida sinov kerak: otdushka mumda erishi, sirtga chiqib qolmasligi va yonish sifati tekshiriladi. Kartochkada shamlar ko‘rsatilmagan bo‘lsa, menejerdan pozitsiyaning shu maqsadga mosligini so‘rang.',
              'Oziq-ovqat aromatizatorini havo xushbo‘ylagichida ishlatmang va aksincha — ular turli muhit va me’yorlar uchun yaratilgan.',
              'Otdushkani yopiq, to‘liq yoki inert gaz bilan to‘ldirilgan idishda, salqin va qorong‘i joyda saqlang; ochilgan idishni tez ishlating.',
              'Yaroqlilik muddati va saqlash sharoitlarini kartochka va hujjat bo‘yicha tekshiring.',
            ],
          },
          { h2: 'Tez-tez uchraydigan xatolar' },
          {
            ul: [
              'Faqat qog‘oz tasmadagi birinchi hidga qarab tanlash — tayyor mahsulotda va xonada hid butunlay boshqacha ochilishi mumkin.',
              'Suvli spreyga moyli otdushkani solyubilizatorsiz qo‘shish — eritma loyqalanadi yoki qatlamlanadi.',
              '“Kuchliroq bo‘lsin” deb dozani kartochkadagi oraliqdan oshirish — hid o‘tkir va bezovta qiluvchi bo‘lib qoladi, hujjatdagi cheklovlar buzilishi mumkin.',
              'Bitta asos uchun tanlangan kompozitsiyani boshqa formatga (gel, aerozol, diffuzor) sinamasdan o‘tkazish.',
              'Qadoq bilan moslikni tekshirmaslik — idish yoki klapan vaqt o‘tib shikastlanadi, hid “yo‘qoladi”.',
              'Saqlash sinovini o‘tkazmasdan partiya chiqarish — rang yoki tiniqlik bir necha haftadan keyin o‘zgarishi mumkin.',
            ],
          },
          { h2: 'Namuna olish va buyurtma' },
          {
            p: 'Eng ishonchli yo‘l — o‘z asosingizda, o‘z qadog‘ingizda sinash. Saytdagi bepul namuna qutisiga 8 tagacha pozitsiya qo‘shishingiz mumkin: masalan, bitta formatda 2 ta “yangi”, 2 ta sitrus, 2 ta gulli va 2 ta sharqona otdushkani solishtirish uchun. Narx, minimal hajm, SDS va boshqa hujjatlar har bir so‘rov bo‘yicha alohida hisoblanadi va beriladi.',
          },
          { h2: 'Ko‘p beriladigan savollar' },
          {
            faq: [
              {
                q: 'Bitta otdushkani sprey va diffuzor uchun ishlatsa bo‘ladimi?',
                a: 'Ko‘p kompozitsiyalar bir nechta formatga mos keladi, lekin har bir asos uchun alohida sinov kerak: spreyda erish va purkash sifati, diffuzorda esa hidning uzoq va bir tekis chiqishi tekshiriladi.',
              },
              {
                q: 'Otdushka qancha qo‘shiladi?',
                a: 'Mahsulot kartochkasidagi tavsiya etilgan oraliqdan boshlang va uchta nuqtada sinang. Format oraliqdan tashqari ulush talab qilsa, avval menejer orqali mosligini va hujjatdagi cheklovlarni aniqlang.',
              },
              {
                q: 'Suvli spreyda otdushka nega loyqalanadi?',
                a: 'Katalogdagi uy uchun otdushkalar moy shaklida. Moyli kompozitsiya suvda o‘z-o‘zidan erimaydi, shuning uchun suvli asosda solyubilizator kerak yoki suv-spirtli asos tanlanadi.',
              },
              {
                q: 'Qanday hujjatlar beriladi?',
                a: 'SDS, IFRA muvofiqligi va boshqa hujjatlar aniq pozitsiya bo‘yicha so‘rov orqali beriladi. Ariza qoldiring — menejer mavjud hujjatlar ro‘yxatini yuboradi.',
              },
            ],
          },
        ],
        links: [
          { path: '/category/fragrances/home-care', label: 'Uy uchun otdushkalar katalogi' },
          { path: '/category/fragrances/oriental', label: 'Sharqona kompozitsiyalar: ud, anbar, baxur' },
          { path: '/industries/home-care', label: 'Maishiy kimyo va uy aromati uchun' },
          { path: '/samples', label: 'Bepul namuna qutisi' },
          { path: '/quote', label: 'Narx va hujjatlarni so‘rash' },
        ],
      },
      ru: {
        title: 'Отдушки для аромадиффузоров и освежителей',
        description:
          'Как выбрать отдушку для освежителя воздуха, спрея, аромадиффузора, геля и автопарфюма: направление, совместимость с основой, дозировка, SDS и IFRA.',
        intro:
          'Отдушка для освежителя воздуха — это готовая парфюмерная композиция, которую вводят в спрей, аромадиффузор с палочками, гель или ароматизатор для автомобиля. Правильный порядок выбора: сначала определите формат продукта (спрей, диффузор, гель, картонный автоароматизатор) и основу, затем выберите аромат, а потом в пределах диапазона из карточки товара проверьте на небольшой партии, растворяется ли композиция прозрачно, как долго держится аромат в помещении и насколько он стабилен после хранения. Статья написана для производителей освежителей и ароматов для дома, а не стиральных и чистящих средств.',
        blocks: [
          { h2: 'Где используются отдушки для дома' },
          {
            p: 'В сегменте ароматов для дома отдушка — главная ценность продукта: покупатель решает, открыв упаковку или сделав первый пшик, а потом оценивает, сколько дней аромат «живёт». Каждый формат требует от отдушки разной работы, поэтому одна и та же композиция редко одинаково хороша везде.',
          },
          {
            ul: [
              'Спреи с триггером — водная, водно-спиртовая или спиртовая основа. Аромат должен быстро раскрываться и равномерно распределяться в воздухе.',
              'Аэрозоли — с пропеллентом и клапанной системой. Отдельно проверяют совместимость композиции с основой и влияние на материалы упаковки.',
              'Аромадиффузоры с палочками (reed) — медленное испарение из основы-растворителя через палочки. Здесь важны длительность и ровность звучания.',
              'Наполнители для электрических и ультразвуковых диффузоров — учитываются требования производителя устройства к основе.',
              'Гелевые освежители — постепенное испарение из гелевой матрицы; композиция не должна мешать застыванию и прозрачности геля.',
              'Ароматизаторы для автомобиля — картонные подвески, клипсы на дефлектор, гелевые баночки. Малый объём, перепады температуры, закрытый салон.',
              'Аромасаше и спреи для текстиля — сухой носитель или лёгкая основа для распыления на ткань.',
            ],
          },
          { h2: 'Как выбрать направление аромата' },
          {
            p: 'Направление зависит от того, где будет стоять продукт: для ванной и кухни — ощущение чистоты, для гостиной — уют, для автомобиля — лёгкий и не утомляющий аромат, для отелей и ресторанов — «фирменный» запах, который подходит бренду. Позиции группы «Для дома» в каталоге делятся на такие направления:',
          },
          {
            ul: [
              'Свежие и морские — Ocean Fresh, Clean Cotton. Универсальный выбор для ванной, спальни и автомобиля.',
              'Цитрусовые — Lemon Fresh, Sunny Lemon, Orange Fresh, Citrus Burst. Бодрящие, дают ассоциацию «чисто» — для кухни и ванной.',
              'Зелёные и фруктовые — Apple Green, Strawberry Home. Яркие и узнаваемые, часто встречаются в гелях и автоароматизаторах.',
              'Цветочные — Bubbly Rose, Mixed Roses, Lavender Fields, Spring Garden. Для гостиной, спальни и спреев для текстиля.',
              'Хвойные и травяные — Pine, Eucalyptus Fresh. Для сезонных линеек и продуктов на тему «природа».',
              'Восточные — Amber Oud Home, Bakhoor, White Musk. Ноты уда, амбры и мускуса рассматривают как отдельное направление для диффузоров, премиальных спреев и гостиничного сегмента.',
            ],
          },
          {
            p: 'Если вы запускаете линейку, сравните в одном формате 3–4 контрастных направления (например, морское, цитрусовое, цветочное и восточное): так быстрее станет понятно, что ближе вашей аудитории, и уже потом можно выбирать варианты внутри направления.',
          },
          { h2: 'Совместимость с основой — главный технический вопрос' },
          {
            p: 'Отдушки для дома в каталоге поставляются в масляной форме (oil). В спиртовой или растворительной основе масляная композиция обычно растворяется легко, а в водной без солюбилизатора мутнеет или расслаивается. В геле она может влиять на застывание матрицы, в аэрозоле — на смешивание с пропеллентом. Поэтому прежде чем спрашивать «нравится ли запах», ответьте на вопрос «как он ведёт себя в основе».',
          },
          {
            ul: [
              'Прозрачность: остаётся ли раствор прозрачным сразу после смешивания и через несколько дней, нет ли осадка или слоя.',
              'Цвет: меняется ли окраска в прозрачной упаковке на свету — некоторые компоненты композиций со временем могут немного темнеть.',
              'Совместимость с упаковкой: не набухают ли и не размягчаются ли флакон, крышка, клапан и палочки, не «впитывают» ли они аромат.',
              'Вязкость и застывание: не меняется ли структура гелей и паст после введения отдушки.',
              'Качество распыления: равномерно ли выходят капли из спрея, не остаётся ли пятен на поверхностях.',
            ],
          },
          { h2: 'Дозировка и порядок испытаний' },
          {
            p: 'В карточке каждого товара указан рекомендуемый диапазон дозировки — начинайте испытания с него. В одной основе приготовьте три образца на нижней, средней и верхней точке диапазона и сравните их в одинаковых условиях. Для диффузоров и концентратов нужная доля может отличаться от спреев: если требуется выйти за пределы диапазона из карточки, сначала уточните через менеджера пригодность позиции для этого формата и ограничения в документах.',
          },
          {
            ul: [
              'Оценка на блоттере (бумажной полоске): первое раскрытие, через час и через сутки. Так видны верхние, средние и базовые ноты композиции.',
              'Испытание в помещении: распылите спрей или поставьте диффузор в комнате одинакового объёма и зафиксируйте силу распространения и стойкость аромата.',
              'Длительное испытание: для диффузоров и гелей несколько недель наблюдайте за интенсивностью аромата и уровнем жидкости.',
              'Испытание хранением: держите готовый продукт в тепле, холоде и на свету и проверяйте изменения запаха, цвета и прозрачности.',
              'Слепая оценка небольшой группой людей — выбирайте не по вкусу одного специалиста, а по мнению, близкому к покупательскому.',
            ],
          },
          { h2: 'Безопасность, документы и хранение' },
          {
            p: 'Ароматы для дома используются в закрытых помещениях и в автомобиле, поэтому документы — часть выбора. Для каждой позиции запросите паспорт безопасности (SDS) и документ о соответствии международным рекомендациям IFRA — их наличие и содержание предоставляются по конкретной позиции. Горючесть спиртовых спреев и аэрозолей, предупреждения на этикетке и требования технических регламентов страны проверяет производитель готового продукта.',
          },
          {
            ul: [
              'Для свечей нужно отдельное испытание: как отдушка распределяется в воске, не выступает ли на поверхность и как влияет на горение. Если в карточке свечи не указаны, уточните у менеджера, подходит ли позиция для этой цели.',
              'Не используйте пищевые ароматизаторы в освежителях воздуха и наоборот — они созданы для разных сред и норм.',
              'Храните отдушку в закрытой, полностью заполненной или заполненной инертным газом таре, в прохладном и тёмном месте; вскрытую тару расходуйте быстро.',
              'Срок годности и условия хранения проверяйте по карточке и документам.',
            ],
          },
          { h2: 'Типичные ошибки' },
          {
            ul: [
              'Выбирать только по первому запаху на блоттере — в готовом продукте и в помещении аромат может раскрыться совсем иначе.',
              'Вводить масляную отдушку в водный спрей без солюбилизатора — раствор мутнеет или расслаивается.',
              'Поднимать дозировку выше диапазона из карточки «для силы» — аромат становится резким и навязчивым, могут быть нарушены ограничения из документов.',
              'Переносить композицию, подобранную для одной основы, в другой формат (гель, аэрозоль, диффузор) без испытаний.',
              'Не проверять совместимость с упаковкой — флакон или клапан со временем повреждаются, аромат «пропадает».',
              'Выпускать партию без испытания хранением — цвет или прозрачность могут измениться через несколько недель.',
            ],
          },
          { h2: 'Образцы и заказ' },
          {
            p: 'Самый надёжный путь — испытание в собственной основе и собственной упаковке. В бесплатный набор образцов на сайте можно добавить до 8 позиций: например, чтобы сравнить в одном формате 2 свежих, 2 цитрусовых, 2 цветочных и 2 восточных отдушки. Цена, минимальный объём, SDS и другие документы рассчитываются и предоставляются по каждому запросу отдельно.',
          },
          { h2: 'Частые вопросы' },
          {
            faq: [
              {
                q: 'Можно ли использовать одну отдушку для спрея и диффузора?',
                a: 'Многие композиции подходят для нескольких форматов, но для каждой основы нужно отдельное испытание: в спрее проверяют растворимость и распыление, в диффузоре — длительность и ровность звучания.',
              },
              {
                q: 'Сколько отдушки добавлять?',
                a: 'Начните с рекомендуемого диапазона из карточки товара и проверьте три точки. Если формат требует доли вне диапазона, сначала уточните у менеджера пригодность позиции и ограничения в документах.',
              },
              {
                q: 'Почему отдушка мутнеет в водном спрее?',
                a: 'Отдушки для дома в каталоге поставляются в масляной форме. Масляная композиция сама не растворяется в воде, поэтому для водной основы нужен солюбилизатор или выбирают водно-спиртовую основу.',
              },
              {
                q: 'Какие документы предоставляются?',
                a: 'SDS, соответствие IFRA и другие документы предоставляются по запросу на конкретную позицию. Оставьте заявку — менеджер пришлёт список доступных документов.',
              },
            ],
          },
        ],
        links: [
          { path: '/category/fragrances/home-care', label: 'Каталог отдушек для дома' },
          { path: '/category/fragrances/oriental', label: 'Восточные композиции: уд, амбра, бахур' },
          { path: '/industries/home-care', label: 'Для бытовой химии и ароматов для дома' },
          { path: '/samples', label: 'Бесплатный набор образцов' },
          { path: '/quote', label: 'Запросить цену и документы' },
        ],
      },
    },
  },

  /* ------------------------------------------------------------------ 2 */
  {
    slug: 'sabzavot-aromatizatorlari-pomidor-qalampir-zaytun',
    published: '2026-12-09',
    text: {
      uz: {
        title: 'Sabzavot aromatizatorlari: pomidor, zaytun',
        description:
          'Pomidor, bolgar qalampiri, jalapeno, zaytun, makkajo‘xori va boshqa sabzavot aromatizatorlari: sous, snek va konservada tanlash, shakl, dozani sinash.',
        intro:
          'Sabzavot aromatizatori sous, ketchup, chips ziravori, konserva va tayyor taomlarga pomidor, qalampir, zaytun yoki makkajo‘xorining aniq va barqaror hidini beradi — ayniqsa issiqlik ishlovi va uzoq saqlash xom ashyoning o‘z hidini kuchsizlantirgan joyda. To‘g‘ri tanlash tartibi: avval kerakli profilni belgilang (masalan, pishgan yoki yangi pomidor, shirin yoki achchiq qalampir), keyin mahsulotning asosi (suvli, yog‘li yoki quruq), kislotaligi va issiqlik rejimini hisobga oling, so‘ng mahsulot kartochkasidagi dozirovka oralig‘ida kichik partiyada sinang.',
        blocks: [
          { h2: 'Sabzavot aromatizatori nima uchun kerak' },
          {
            p: 'Sabzavot xom ashyosi mavsum, nav va saqlash sharoitiga qarab turlicha hid beradi. Pomidor pastasi, quritilgan qalampir yoki sabzavot kukuni partiyadan partiyaga farq qiladi, issiqlik ishlovi va sterilizatsiyada esa “yangi” notalar birinchi bo‘lib yo‘qoladi. Natijada tayyor mahsulot rangi to‘g‘ri bo‘lsa ham, hidi “yassi” bo‘lib qoladi. Aromatizator shu bo‘shliqni to‘ldiradi: profilni barqaror qiladi, kerakli notani (masalan, yangi uzilgan pomidor yoki qovurilgan qalampir) ta’kidlaydi va retseptni partiyalar orasida bir xil saqlashga yordam beradi.',
          },
          {
            p: 'Muhim chegara: aromatizator faqat hid va ta’mga ta’sir qiladi. U sabzavotning tolasini, rangini, quyuqligini yoki oziqaviy tarkibini almashtirmaydi. Tayyor mahsulot yorlig‘ida tarkib mamlakatdagi texnik reglament talablariga muvofiq ko‘rsatiladi — buni texnolog va sertifikatlash bo‘yicha mutaxassis bilan oldindan kelishib oling.',
          },
          { h2: 'Katalogdagi profillar' },
          {
            ul: [
              'Pomidor (Tomato) va yangi pomidor (Fresh Tomato) — birinchisi pishgan, “pasta”ga yaqin, to‘q nota; ikkinchisi yashil, yangi uzilgan pomidor hidiga yaqin. Ketchup va pitsa sousi uchun ko‘pincha birinchisi, salat souslari va yangi ta’mli sneklar uchun ikkinchisi sinab ko‘riladi.',
              'Bolgar qalampiri (Capsicum) va qizil qalampir (Red Pepper) — shirin-yashil yoki qizarib pishgan qalampir notasi. Lecho uslubidagi konservalar, souslar va go‘sht mahsulotlari uchun.',
              'Jalapeno (Jalapeno) — yashil achchiq qalampirning o‘ziga xos hidi. E’tibor bering: aromatizator hid beradi, achchiqlik darajasi esa odatda ziravor va qalampir ekstraktlari bilan alohida boshqariladi.',
              'Zaytun (Olive), yashil zaytun (Green Olive), qora zaytun (Black Olive) — sho‘r-moyli, biroz achchiqroq yoki yumshoqroq notalar. Souslar, sneklar, fokachcha va tuzli pishiriqlar uchun.',
              'Makkajo‘xori (Corn) — shirin, pishgan makkajo‘xori notasi. Makkajo‘xori chipslari, ekstruzion sneklar va souslar uchun.',
              'Sabzi (Carrot) va qovoq (Pumpkin) — yumshoq, shirinroq sabzavot notalari. Qovoq profili tuzli mahsulotlardan tashqari pishiriq, ichimlik va sut mahsulotlarida ham qo‘llaniladi.',
              'Sabzavot (Vegetable) — umumiy “sabzavot bulyoni” notasi. Sho‘rva asoslari, souslar va HoReCa uchun yarim tayyor mahsulotlarda.',
            ],
          },
          { h2: 'Qaysi mahsulotda qanday ishlaydi' },
          {
            ul: [
              'Ketchup va tomat souslari — pomidor profili asosiy, qalampir yoki zaytun qo‘shimcha nota sifatida. Kislotali muhitda hid barqarorligini saqlashdan keyin ham tekshiring.',
              'Chips va snek ziravorlari — makkajo‘xori, pomidor, jalapeno, zaytun. Suyuq aromatizator quruq ziravor aralashmasiga to‘g‘ridan-to‘g‘ri emas, avval tashuvchiga (masalan, tuz yoki maltodekstrin qismiga) bir tekis surtib qo‘shiladi.',
              'Sabzavotli konservalar — pomidor, bolgar qalampiri, sabzi. Sterilizatsiya hidni kuchsizlantiradi, shuning uchun sinov tayyor, sterilizatsiyadan o‘tgan bankada o‘tkaziladi.',
              'Mayonez va emulsion souslar — zaytun, pomidor, qalampir. Yog‘ fazasida nota uzoqroq saqlanadi, dozani oraliqning pastki qismidan boshlang.',
              'Go‘sht mahsulotlari va marinadlar — qizil qalampir, bolgar qalampiri, jalapeno. Ziravor notalari bilan birga ishlatilganda biri ikkinchisini “bosib” ketmasligini tekshiring.',
              'Pishiriq va tuzli pishiriqlar — zaytun, pomidor, qovoq. Pechda nota qisman uchib ketadi, sinov tayyor mahsulotda baholanadi.',
            ],
          },
          { h2: 'Shakl va mahsulotga kiritish' },
          {
            p: 'Katalogdagi sabzavot aromatizatorlari suyuq shaklda. Suyuq aromatizatorni suvli sous va marinadga aralashtirish oson, lekin quruq aralashmalarda u bir tekis tarqalishi uchun tashuvchi kerak. Yog‘li tizimlarda (mayonez, yog‘li sous, frityurdan keyingi sepma) aromatizatorning yog‘ fazasida yaxshi tarqalishini alohida tekshiring. Kiritish bosqichi ham muhim: imkon qadar issiqlik ishlovining oxirida yoki sovutish bosqichida qo‘shish uchuvchan notalarni ko‘proq saqlab qoladi. Sterilizatsiya qilinadigan mahsulotda esa aromatizator bankaga qadoqlashdan oldin kiritiladi, shuning uchun uning sterilizatsiyadan keyingi holati baholanadi.',
          },
          { h2: 'Issiqlik, kislota va tuz' },
          {
            ul: [
              'Issiqlik: qaynatish, qovurish va sterilizatsiya yangi notalarni birinchi bo‘lib kamaytiradi. Ishlov bilan sinang — xom aralashmadagi hid tayyor mahsulotdagidan farq qiladi.',
              'Kislota: ketchup, marinad va konservalarning kislotali muhiti ba’zi notalarni o‘zgartirishi mumkin. Bir necha hafta saqlangan namunani ham baholang.',
              'Tuz va shakar: ular hid sezilishini kuchaytiradi yoki yumshatadi. Aromatizator dozasini tuz va shakar miqdori yakunlangan retseptda tanlang.',
              'Boshqa ingredientlar: piyoz, sarimsoq va ziravorlarning kuchli hidi sabzavot notasini “yopib” qo‘yishi mumkin — kerak bo‘lsa, katalogning “Ziravor va o‘tlar” guruhidan mos notani birga sinang.',
            ],
          },
          { h2: 'Dozirovka va sinov tartibi' },
          {
            p: 'Har bir mahsulot kartochkasida tavsiya etilgan dozirovka oralig‘i ko‘rsatilgan — sinovni shu oraliqning pastki qismidan boshlang. Bir xil retseptda uchta namuna (pastki, o‘rta va yuqori nuqta) tayyorlab, ularni tayyor holatda solishtiring. Sabzavot notalari ortiqcha bo‘lsa “kimyoviy” yoki “konserva” ta’mi paydo bo‘ladi, shuning uchun eng yaxshi natija ko‘pincha kutilgandan pastroq dozada chiqadi.',
          },
          {
            ul: [
              'Nazorat namunasini (aromatizatorsiz) doim yoniga qo‘ying — farqni shu bilan baholang.',
              'Baholashni xom aralashmada emas, tayyor va kerak bo‘lsa saqlangan mahsulotda o‘tkazing.',
              'Bir necha kishidan iborat guruhda ko‘r (nomsiz) baholash qiling va natijalarni yozib boring.',
              'Tanlangan dozani bitta kichik ishlab chiqarish partiyasida tasdiqlang, keyin texnologik kartaga kiriting.',
            ],
          },
          { h2: 'Tez-tez uchraydigan xatolar' },
          {
            ul: [
              'Faqat flakondagi hidga qarab tanlash — tayyor sous yoki chipsda profil boshqacha ochiladi.',
              'Suyuq aromatizatorni quruq ziravorga tashuvchisiz qo‘shish — dog‘lar, bo‘laklar va notekis ta’m paydo bo‘ladi.',
              'Konservada sterilizatsiyadan oldingi namunani baholash — tayyor bankadagi hid kuchsizroq bo‘ladi.',
              'Achchiqlikni aromatizator bilan berishga urinish — jalapeno aromatizatori hid beradi, achchiqlik uchun alohida ingredient kerak.',
              'Bir mahsulotda juda ko‘p sabzavot notasini aralashtirish — asosiy profil yo‘qoladi.',
              'Halol va boshqa hujjatlarni ishlab chiqarishdan keyin so‘rash — ularni namuna bosqichida aniq pozitsiya bo‘yicha so‘rang.',
            ],
          },
          { h2: 'Ko‘p beriladigan savollar' },
          {
            faq: [
              {
                q: 'Pomidor aromatizatori pomidor pastasini almashtiradimi?',
                a: 'Yo‘q. Aromatizator faqat hid va ta’mni kuchaytiradi va barqaror qiladi. Rang, quyuqlik va tarkib pomidor xom ashyosi va retseptura orqali beriladi.',
              },
              {
                q: 'Chips ziravoriga suyuq aromatizatorni qanday qo‘shaman?',
                a: 'Avval uni ziravor aralashmasining kichik qismiga — masalan, tuz yoki maltodekstringa — bir tekis surtib oling, keyin qolgan aralashma bilan aralashtiring. Natijani tayyor chipsda baholang.',
              },
              {
                q: 'Qancha aromatizator qo‘shish kerak?',
                a: 'Mahsulot kartochkasidagi tavsiya etilgan oraliqning pastki qismidan boshlang va uchta nuqtada sinang. Yakuniy dozani tayyor va saqlangan mahsulotda tanlang.',
              },
              {
                q: 'Halol hujjati bormi?',
                a: 'Halol va boshqa hujjatlar aniq pozitsiya bo‘yicha so‘rov orqali beriladi. Narx va hujjatlarni so‘rash sahifasida ariza qoldiring.',
              },
            ],
          },
        ],
        links: [
          { path: '/category/flavours/vegetable', label: 'Sabzavot aromatizatorlari katalogi' },
          { path: '/industries/sauces', label: 'Sous va ketchup ishlab chiqarish uchun' },
          { path: '/industries/snacks', label: 'Chips va snek ishlab chiqarish uchun' },
          { path: '/industries/canned', label: 'Konserva ishlab chiqarish uchun' },
          { path: '/samples', label: 'Bepul namuna qutisi' },
        ],
      },
      ru: {
        title: 'Овощные ароматизаторы: томат, перец, олива',
        description:
          'Ароматизаторы томата, сладкого перца, халапеньо, оливки, кукурузы и других овощей: выбор для соусов, снеков и консервов, форма, проверка дозировки.',
        intro:
          'Овощной ароматизатор придаёт соусам, кетчупу, приправам для чипсов, консервам и готовым блюдам чёткий и стабильный аромат томата, перца, оливки или кукурузы — особенно там, где термообработка и длительное хранение ослабили собственный запах сырья. Правильный порядок выбора: сначала определите нужный профиль (например, спелый или свежий томат, сладкий или острый перец), затем учтите основу продукта (водная, жировая или сухая), кислотность и тепловой режим, а потом проверьте на небольшой партии в пределах диапазона дозировки из карточки товара.',
        blocks: [
          { h2: 'Зачем нужен овощной ароматизатор' },
          {
            p: 'Овощное сырьё пахнет по-разному в зависимости от сезона, сорта и условий хранения. Томатная паста, сушёный перец или овощной порошок отличаются от партии к партии, а при термообработке и стерилизации первыми теряются «свежие» ноты. В итоге цвет готового продукта правильный, а аромат «плоский». Ароматизатор закрывает этот пробел: стабилизирует профиль, подчёркивает нужную ноту (например, свежесорванного томата или печёного перца) и помогает держать рецептуру одинаковой между партиями.',
          },
          {
            p: 'Важная граница: ароматизатор влияет только на запах и вкус. Он не заменяет клетчатку, цвет, густоту или пищевую ценность овощей. Состав на этикетке готового продукта указывается по требованиям технических регламентов страны — согласуйте это заранее с технологом и специалистом по сертификации.',
          },
          { h2: 'Профили в каталоге' },
          {
            ul: [
              'Томат (Tomato) и свежий томат (Fresh Tomato) — первый спелый, близкий к пасте, насыщенный; второй зелёный, ближе к запаху только что сорванного томата. Для кетчупа и соуса для пиццы чаще пробуют первый, для салатных соусов и снеков со «свежим» вкусом — второй.',
              'Сладкий перец (Capsicum) и красный перец (Red Pepper) — зелёно-сладкая или спелая перечная нота. Для консервов в стиле лечо, соусов и мясных продуктов.',
              'Халапеньо (Jalapeno) — характерный запах зелёного острого перца. Обратите внимание: ароматизатор даёт запах, а уровень остроты обычно регулируют отдельно специями и экстрактами перца.',
              'Оливка (Olive), зелёная оливка (Green Olive), чёрная оливка (Black Olive) — солоновато-маслянистые ноты, более терпкие или более мягкие. Для соусов, снеков, фокаччи и солёной выпечки.',
              'Кукуруза (Corn) — сладкая нота спелой кукурузы. Для кукурузных чипсов, экструдированных снеков и соусов.',
              'Морковь (Carrot) и тыква (Pumpkin) — мягкие, более сладкие овощные ноты. Профиль тыквы применяют не только в солёных продуктах, но и в выпечке, напитках и молочных продуктах.',
              'Овощи (Vegetable) — общая нота «овощного бульона». Для основ супов, соусов и полуфабрикатов для HoReCa.',
            ],
          },
          { h2: 'Как профили работают в разных продуктах' },
          {
            ul: [
              'Кетчуп и томатные соусы — основной профиль томатный, перец или оливка как дополнительная нота. Проверяйте стабильность аромата в кислой среде и после хранения.',
              'Приправы для чипсов и снеков — кукуруза, томат, халапеньо, оливка. Жидкий ароматизатор вводят не прямо в сухую смесь, а сначала равномерно наносят на носитель (например, часть соли или мальтодекстрина).',
              'Овощные консервы — томат, сладкий перец, морковь. Стерилизация ослабляет аромат, поэтому испытание проводят в готовой, простерилизованной банке.',
              'Майонез и эмульсионные соусы — оливка, томат, перец. В жировой фазе нота держится дольше, начинайте с нижней части диапазона.',
              'Мясные продукты и маринады — красный перец, сладкий перец, халапеньо. При совместном использовании со специями проверьте, чтобы одна нота не «забивала» другую.',
              'Выпечка и солёные изделия — оливка, томат, тыква. В печи часть ноты улетучивается, оценивать нужно готовое изделие.',
            ],
          },
          { h2: 'Форма и способ введения' },
          {
            p: 'Овощные ароматизаторы в каталоге — жидкие. Жидкий ароматизатор легко вмешать в водный соус или маринад, но в сухих смесях для равномерного распределения нужен носитель. В жировых системах (майонез, жирные соусы, посыпка после фритюра) отдельно проверьте, хорошо ли ароматизатор распределяется в жировой фазе. Важен и этап введения: добавление в конце термообработки или на стадии охлаждения сохраняет больше летучих нот. В стерилизуемом продукте ароматизатор вводят до фасовки в банку, поэтому оценивают его состояние после стерилизации.',
          },
          { h2: 'Температура, кислотность и соль' },
          {
            ul: [
              'Нагрев: варка, обжарка и стерилизация первыми снижают свежие ноты. Проверяйте вместе с обработкой — аромат сырой смеси отличается от готового продукта.',
              'Кислота: кислая среда кетчупа, маринадов и консервов может менять отдельные ноты. Оценивайте и образец после нескольких недель хранения.',
              'Соль и сахар: они усиливают или смягчают восприятие аромата. Подбирайте дозировку ароматизатора в рецептуре с уже окончательным количеством соли и сахара.',
              'Другие ингредиенты: сильный запах лука, чеснока и специй может «перекрыть» овощную ноту — при необходимости тестируйте вместе подходящую ноту из группы «Травы и специи» каталога.',
            ],
          },
          { h2: 'Дозировка и порядок испытаний' },
          {
            p: 'В карточке каждого товара указан рекомендуемый диапазон дозировки — начинайте с нижней части диапазона. В одной рецептуре приготовьте три образца (нижняя, средняя и верхняя точка) и сравните их в готовом виде. При избытке овощных нот появляется «химический» или «консервный» привкус, поэтому лучший результат часто получается при дозировке ниже ожидаемой.',
          },
          {
            ul: [
              'Всегда держите рядом контрольный образец без ароматизатора и оценивайте разницу по нему.',
              'Оценивайте не сырую смесь, а готовый и при необходимости хранившийся продукт.',
              'Проводите слепую оценку небольшой группой и записывайте результаты.',
              'Подтвердите выбранную дозировку на одной небольшой производственной партии, затем внесите её в технологическую карту.',
            ],
          },
          { h2: 'Типичные ошибки' },
          {
            ul: [
              'Выбирать только по запаху из флакона — в готовом соусе или чипсах профиль раскрывается иначе.',
              'Вводить жидкий ароматизатор в сухую приправу без носителя — появляются пятна, комки и неравномерный вкус.',
              'Оценивать консервы до стерилизации — в готовой банке аромат слабее.',
              'Пытаться дать остроту ароматизатором — ароматизатор халапеньо даёт запах, для остроты нужен отдельный ингредиент.',
              'Смешивать в одном продукте слишком много овощных нот — основной профиль теряется.',
              'Запрашивать документы на халяль и прочие уже после запуска — запрашивайте их на этапе образцов по конкретной позиции.',
            ],
          },
          { h2: 'Частые вопросы' },
          {
            faq: [
              {
                q: 'Заменяет ли ароматизатор томата томатную пасту?',
                a: 'Нет. Ароматизатор только усиливает и стабилизирует запах и вкус. Цвет, густоту и состав дают томатное сырьё и рецептура.',
              },
              {
                q: 'Как ввести жидкий ароматизатор в приправу для чипсов?',
                a: 'Сначала равномерно нанесите его на небольшую часть смеси — например, на соль или мальтодекстрин, — затем смешайте с остальной приправой. Результат оценивайте на готовых чипсах.',
              },
              {
                q: 'Сколько ароматизатора добавлять?',
                a: 'Начните с нижней части рекомендуемого диапазона из карточки товара и проверьте три точки. Окончательную дозировку выбирайте на готовом и хранившемся продукте.',
              },
              {
                q: 'Есть ли документы халяль?',
                a: 'Халяль и другие документы предоставляются по запросу на конкретную позицию. Оставьте заявку на странице запроса цены и документов.',
              },
            ],
          },
        ],
        links: [
          { path: '/category/flavours/vegetable', label: 'Каталог овощных ароматизаторов' },
          { path: '/industries/sauces', label: 'Для производства соусов и кетчупа' },
          { path: '/industries/snacks', label: 'Для производства чипсов и снеков' },
          { path: '/industries/canned', label: 'Для производства консервов' },
          { path: '/samples', label: 'Бесплатный набор образцов' },
        ],
      },
    },
  },
];
