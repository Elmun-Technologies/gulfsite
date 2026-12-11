/**
 * BLOG — 2026-dekabr, 7-to‘plam: klassik gazlangan ichimlik ta’mlari (kola,
 * limonad, krem-soda, kvas, tonik — “ароматизатор кола / крем-сода / квас”;
 * umumiy “ichimliklar uchun aromatizator” maqolasidan farqli niyat: aniq ta’m
 * va sirop texnologiyasi) hamda sharqona atir kompozitsiyalari (ud, ambar,
 * baxur, mushk — “восточные отдушки / парфюмерная композиция уд”; kosmetika
 * maqolasidan farqli niyat: hid oilasi va asosga qarab tanlash).
 * Faqat umumiy soha bilimi va katalogdagi faol (flavours/fragrances) pozitsiyalar.
 * Aniq dozirovka — faqat “mahsulot kartochkasidagi oraliq”; sertifikat/IFRA/SDS —
 * aniq pozitsiya bo‘yicha so‘rov orqali (katalogdagi `features` shablon — §4.16,
 * matnda da’vo sifatida ishlatilmaydi). Sog‘liq bo‘yicha va’dalar yo‘q.
 */

import type { BlogArticle } from './blog';

export const ARTICLES_2026_12_G: BlogArticle[] = [
  /* ------------------------------------------------------------------ 1 */
  {
    slug: 'kola-limonad-krem-soda-kvas-aromatizatorlari',
    published: '2026-12-11',
    text: {
      uz: {
        title: 'Kola, limonad, krem-soda va kvas aromatizatorlari',
        description:
          'Kola, limonad, krem-soda, kvas va tonik aromatizatorlari: suyuq yoki emulsiya, siropga qo‘shish tartibi, kislota va gaz balansi, dozani sinash va xatolar.',
        intro:
          'Kola, limonad, krem-soda, kvas va tonik — gazlangan ichimliklarning klassik ta’mlari bo‘lib, ularning har biri aromatizator bilan birga o‘z kislota, shakar va rang balansini talab qiladi. To‘g‘ri tanlash tartibi: avval ichimlik turini va ko‘rinishini (tiniq yoki loyqa) aniqlang, keyin shakl — suyuq aromatizator yoki emulsiya — tanlang, aromatizatorni sovugan siropga oxirgi bosqichda qo‘shing va mahsulot kartochkasidagi dozirovka oralig‘ida tayyor, sovutilgan va gazlangan ichimlikda sinang. Quyida har bir ta’mning xususiyatlari, texnologik tartib va eng ko‘p uchraydigan xatolar.',
        blocks: [
          { h2: 'Klassik ta’mlar: har biri nimasi bilan farq qiladi' },
          {
            p: 'Gazlangan ichimliklar bozorida ta’mlar ko‘p, lekin bir nechta “klassik” yo‘nalish iste’molchiga yaxshi tanish va shuning uchun yangi brend uchun eng xavfsiz start hisoblanadi. Katalogning “Ichimlik” guruhida quyidagi pozitsiyalar bor:',
          },
          {
            ul: [
              'Kola va olcha-kola — ziravorli-sitrusli, biroz karamelli murakkab profil. Kola ichimlikda odatda to‘q rang va sezilarli nordonlik bilan birga keladi.',
              'Limonad — limon va sitrusli yangi nota; tiniq yoki biroz loyqa ichimliklar, shuningdek HoReCa uchun uy limonadlari.',
              'Krem-soda — vanil-qaymoqli, shirin va yumshoq profil; nordonlik odatda pastroq bo‘ladi.',
              'Kvas — non va solodni eslatuvchi ta’m; an’anaviy ichimlik uslubini qayta yaratishda yoki kvas ichimliklarida ishlatiladi.',
              'Tonik va zanjabil eli — tetiklantiruvchi, biroz achchiqroq yoki ziravorli yo‘nalish; kokteyl asoslari va kattalar uchun “mixer” ichimliklar.',
              'Moxito — yalpiz va laym kombinatsiyasi; alkogolsiz kokteyl va yozgi ichimliklar uchun.',
              'Iron Brew — mevali-ziravorli, yorqin “soda” profili; o‘ziga xos auditoriya uchun.',
            ],
          },
          {
            p: 'Yangi liniya boshlayotgan bo‘lsangiz, 2–3 ta qarama-qarshi yo‘nalishni (masalan, kola, limonad va krem-soda) bitta asos siropda solishtiring. Shunda qaysi ta’m auditoriyangizga yaqinroq ekanini tezroq tushunasiz va keyin shu yo‘nalish ichida aniqlashtirasiz.',
          },
          { h2: 'Shakl: suyuq aromatizator, emulsiya yoki kompaund' },
          {
            p: 'Gazlangan ichimlikda aromatizator shakli tayyor mahsulotning ko‘rinishiga bevosita ta’sir qiladi. Ko‘p ta’m beruvchi komponentlar moyda yaxshi eriydi, suvda esa yomon — shuning uchun texnologiyaga mos shaklni tanlash muhim.',
          },
          {
            ul: [
              'Suyuq aromatizator — tiniq ichimliklar va siroplar uchun eng keng tarqalgan shakl. Kola, limonad, krem-soda, kvas, tonik va moxito katalogda suyuq shaklda.',
              'Kola emulsiyasi — kola notasini suvli muhitda bir tekis tarqatish uchun mo‘ljallangan emulsiya shakli. Emulsiyani siropga qo‘shishdan oldin yaxshi aralashtirish kerak.',
              'Bulutli emulsiya (loyqalantiruvchi) — ta’mdan ko‘ra ko‘rinish uchun: ichimlikka sharbatga o‘xshash loyqalik beradi. Mevali va sitrusli “sharbat effektli” ichimliklarda aromatizator bilan birga ishlatiladi.',
              'Ichimlik kompaundi (baza) — kukun shaklidagi asos; quruq ichimlik aralashmalari va HoReCa uchun qulay. Uning dozirovka oralig‘i suyuq aromatizatorlarnikidan farq qiladi — kartochkaga qarang.',
            ],
          },
          { h2: 'Sirop tayyorlash va aromatizatorni qo‘shish tartibi' },
          {
            p: 'Ko‘p ishlab chiqaruvchilar gazlangan ichimlikni avval konsentrlangan sirop sifatida tayyorlab, keyin suv bilan suyultiradi va karbonizatsiya qiladi. Aromatizatorni qaysi bosqichda qo‘shish ta’mning barqarorligiga ta’sir qiladi.',
          },
          {
            ul: [
              'Shakar (yoki shirinlashtiruvchi) avval suvda to‘liq eritiladi; issiq usulda tayyorlansa, sirop sovishini kuting.',
              'Kislota (limon yoki boshqa kislota) eritilgan siropga qo‘shiladi va yaxshi aralashtiriladi.',
              'Aromatizator — oxirgi bosqichlardan birida, sovugan siropga: issiqda uchuvchan notalar yo‘qolishi mumkin.',
              'Emulsiyalar yetarlicha aralashtirish bilan kiritiladi, aks holda yuzada halqa yoki dog‘ paydo bo‘lishi mumkin.',
              'Konservant, rang va boshqa komponentlar o‘z texnologik reglamentingiz bo‘yicha qo‘shiladi.',
              'Tayyor siropni retseptdagi nisbatda suyultirib, karbonizatsiya qiling va ta’mni faqat shundan keyin baholang.',
            ],
          },
          { h2: 'Kislota, shakar, gaz va rang balansi' },
          {
            p: 'Bir xil aromatizator turli asosda butunlay boshqacha eshitiladi. Kola uchun sezilarli nordonlik xarakterli, krem-soda esa yumshoqroq, shirinroq asosni yaxshi ko‘radi. Limonadda kislota sitrus notasini “ochadi”, lekin ortiqcha bo‘lsa, ta’m o‘tkir va tor bo‘lib qoladi. Kvasda non-solod notasi shirinlik va biroz nordonlik bilan muvozanatda bo‘lishi kerak.',
          },
          {
            ul: [
              'Gaz (CO₂) ichimlikka o‘z nordonligini qo‘shadi — siropni gazsiz holatda emas, gazlangan ichimlikda baholang.',
              'Shakar miqdorini kamaytirsangiz yoki shirinlashtiruvchiga o‘tsangiz, aromatizator ham qayta sozlanishi kerak bo‘lishi mumkin.',
              'Rang ta’m idrokiga ta’sir qiladi: to‘q rangli kola va tiniq kola ta’mi bir xil retseptda ham turlicha qabul qilinadi.',
              'Sovuq harorat shirinlik va hidni pasaytiradi — ichimlikni iste’mol haroratida (sovutilgan holda) sinang.',
            ],
          },
          { h2: 'Dozirovkani qanday sinash kerak' },
          {
            p: 'Har bir mahsulot kartochkasida tavsiya etilgan dozirovka oralig‘i ko‘rsatilgan — sinovni shu oraliqdan boshlang. Bitta asos siropda pastki, o‘rta va yuqori nuqtada uchta namuna tayyorlang va ularni bir xil sharoitda solishtiring.',
          },
          {
            ul: [
              'Tayyor ichimlikda baholang: suyultirilgan, gazlangan va sovutilgan holda.',
              'Ko‘r (nomsiz) baholash: bir nechta kishi namunalarni kodlar bilan solishtirsin.',
              'Saqlash sinovi: ichimlikni haqiqiy qadoqda (PET, shisha, banka) bir necha hafta saqlang; yorug‘lik va issiqlikning ta’siri ham tekshirilsin.',
              'Natijalarni yozib boring: aromatizator, miqdor, qo‘shish bosqichi, kislota va shakar — keyingi partiyalar uchun tayyor retsept kartasi.',
            ],
          },
          { h2: 'Tez-tez uchraydigan xatolar' },
          {
            ul: [
              'Dozani kartochkadagi oraliqdan oshirish — ta’m “dorivor” yoki sun’iy bo‘lib qoladi.',
              'Aromatizatorni issiq siropga qo‘shish — uchuvchan notalar yo‘qoladi, ta’m tekislanadi.',
              'Siropni gazsiz holatda baholash — karbonizatsiyadan keyin ta’m boshqacha bo‘ladi.',
              'Moyda eruvchan notalarni emulsiyasiz kiritish — ichimlik yuzasida halqa yoki loyqalik paydo bo‘ladi.',
              'Faqat flakondan hidlab tanlash — konsentrat hidi tayyor ichimlik ta’midan juda farq qiladi.',
              'Hujjatlarni oxirgi bosqichga qoldirish — halol, sifat sertifikati va eksport talablarini tanlov boshida aniqlang.',
            ],
          },
          { h2: 'Saqlash, hujjatlar va namuna' },
          {
            p: 'Aromatizator va emulsiyalarni yopiq idishda, salqin va qorong‘i joyda saqlang; emulsiyani ishlatishdan oldin aralashtiring va muzlatmang. Yaroqlilik muddati va saqlash sharoitlari mahsulot kartochkasi va hujjatda ko‘rsatiladi. Halol, sifat sertifikati, spetsifikatsiya va boshqa hujjatlar aniq pozitsiya bo‘yicha so‘rov orqali beriladi; narx va minimal hajm har bir so‘rov bo‘yicha alohida hisoblanadi.',
          },
          {
            p: 'Eng ishonchli yo‘l — o‘z siropingizda sinash. Bepul namuna qutisiga 8 tagacha pozitsiya qo‘shishingiz mumkin: masalan, kola, kola emulsiyasi, limonad, krem-soda, kvas va tonikni bitta asosda solishtirish uchun.',
          },
          { h2: 'Ko‘p beriladigan savollar' },
          {
            faq: [
              {
                q: 'Kola uchun suyuq aromatizator yoki emulsiya — qaysi biri yaxshiroq?',
                a: 'Tiniq ichimlik va siroplar uchun ko‘pincha suyuq aromatizator yetarli. Kola notasini suvli muhitda bir tekis tarqatish kerak bo‘lsa yoki yuzada halqa paydo bo‘lsa, emulsiya shaklini sinab ko‘ring. Yakuniy tanlovni o‘z siropingizda ikkala variantni solishtirib qiling.',
              },
              {
                q: 'Bulutli emulsiya ta’m beradimi?',
                a: 'Bulutli emulsiyaning asosiy vazifasi — ichimlikka sharbatga o‘xshash loyqalik berish. Ta’m uchun u odatda mevali yoki sitrusli aromatizator bilan birga ishlatiladi.',
              },
              {
                q: 'Aromatizator qancha qo‘shiladi?',
                a: 'Mahsulot kartochkasidagi tavsiya etilgan oraliqdan boshlang va uchta nuqtada sinang. Yakuniy miqdor kislota, shakar, gaz darajasi va qadoqqa bog‘liq.',
              },
              {
                q: 'Bu aromatizatorlar HoReCa uchun ham mos keladimi?',
                a: 'Limonad, moxito, tonik, krem-soda va kola kabi pozitsiyalar kafe va barlarda uy limonadlari va alkogolsiz kokteyllar uchun ham ishlatiladi. Kichik hajm va hujjatlar bo‘yicha ariza qoldiring.',
              },
            ],
          },
        ],
        links: [
          { path: '/category/flavours/beverage', label: 'Ichimlik aromatizatorlari: kola, limonad, krem-soda, kvas' },
          { path: '/catalog/cola-emulsion', label: 'Kola emulsiyasi' },
          { path: '/industries/beverages', label: 'Ichimliklar ishlab chiqarish uchun' },
          { path: '/samples', label: 'Bepul namuna qutisi' },
          { path: '/quote', label: 'Narx va hujjatlarni so‘rash' },
        ],
      },
      ru: {
        title: 'Ароматизаторы кола, лимонад, крем-сода и квас',
        description:
          'Ароматизаторы кола, лимонад, крем-сода, квас и тоник: жидкая форма или эмульсия, порядок внесения в сироп, баланс кислоты и газа, подбор дозировки, ошибки.',
        intro:
          'Кола, лимонад, крем-сода, квас и тоник — классические вкусы газированных напитков, и каждый из них требует, помимо ароматизатора, своего баланса кислоты, сахара и цвета. Порядок выбора: сначала определите тип и внешний вид напитка (прозрачный или мутный), затем форму — жидкий ароматизатор или эмульсию, вносите ароматизатор в остывший сироп на последнем этапе и подбирайте дозировку в пределах диапазона из карточки товара на готовом, охлаждённом и газированном напитке. Ниже — особенности каждого вкуса, технологический порядок и самые частые ошибки.',
        blocks: [
          { h2: 'Классические вкусы: чем они отличаются' },
          {
            p: 'Вкусов газированных напитков много, но несколько «классических» направлений хорошо знакомы потребителю и поэтому считаются самым безопасным стартом для нового бренда. В группе «Напитки» каталога есть следующие позиции:',
          },
          {
            ul: [
              'Кола и вишня-кола — сложный пряно-цитрусовый профиль с карамельными нотами. В напитке кола обычно сочетается с тёмным цветом и заметной кислотностью.',
              'Лимонад — свежая лимонно-цитрусовая нота; прозрачные или слегка мутные напитки, а также домашние лимонады для HoReCa.',
              'Крем-сода — ванильно-сливочный, сладкий и мягкий профиль; кислотность обычно ниже.',
              'Квас — вкус с хлебными и солодовыми нотами; для воссоздания традиционного стиля и квасных напитков.',
              'Тоник и имбирный эль — бодрящее, слегка горьковатое или пряное направление; основы для коктейлей и «миксеры» для взрослой аудитории.',
              'Мохито — сочетание мяты и лайма; для безалкогольных коктейлей и летних напитков.',
              'Айрн-брю — яркий фруктово-пряный «содовый» профиль для своей аудитории.',
            ],
          },
          {
            p: 'Если вы запускаете новую линейку, сравните 2–3 контрастных направления (например, колу, лимонад и крем-соду) на одном базовом сиропе. Так быстрее станет понятно, какой вкус ближе вашей аудитории, а затем можно уточнять внутри выбранного направления.',
          },
          { h2: 'Форма: жидкий ароматизатор, эмульсия или компаунд' },
          {
            p: 'В газированном напитке форма ароматизатора напрямую влияет на внешний вид готового продукта. Многие вкусовые компоненты хорошо растворяются в масле и плохо — в воде, поэтому важно выбрать форму под технологию.',
          },
          {
            ul: [
              'Жидкий ароматизатор — самая распространённая форма для прозрачных напитков и сиропов. Кола, лимонад, крем-сода, квас, тоник и мохито в каталоге представлены в жидкой форме.',
              'Эмульсия кола — форма, рассчитанная на равномерное распределение колы в водной среде. Перед внесением в сироп эмульсию нужно хорошо перемешать.',
              'Облачная эмульсия (замутнитель) — скорее для внешнего вида, чем для вкуса: придаёт напитку соковую мутность. Используется вместе с ароматизатором во фруктовых и цитрусовых напитках «с эффектом сока».',
              'Напиточный компаунд (база) — основа в форме порошка; удобна для сухих смесей для напитков и HoReCa. Её диапазон дозировки отличается от жидких ароматизаторов — смотрите карточку.',
            ],
          },
          { h2: 'Приготовление сиропа и порядок внесения ароматизатора' },
          {
            p: 'Многие производители сначала готовят концентрированный сироп, затем разбавляют его водой и газируют. От того, на каком этапе вносится ароматизатор, зависит стабильность вкуса.',
          },
          {
            ul: [
              'Сахар (или подсластитель) сначала полностью растворяют в воде; при горячем способе дождитесь остывания сиропа.',
              'Кислоту (лимонную или другую) вносят в готовый раствор и тщательно перемешивают.',
              'Ароматизатор — на одном из последних этапов, в остывший сироп: при нагреве летучие ноты могут теряться.',
              'Эмульсии вносят при достаточном перемешивании, иначе на поверхности может появиться кольцо или пятна.',
              'Консервант, краситель и другие компоненты добавляют по вашему технологическому регламенту.',
              'Готовый сироп разбавьте в пропорции рецептуры, газируйте и только после этого оценивайте вкус.',
            ],
          },
          { h2: 'Баланс кислоты, сахара, газа и цвета' },
          {
            p: 'Один и тот же ароматизатор на разной основе звучит совершенно по-разному. Для колы характерна заметная кислотность, а крем-сода лучше раскрывается на мягкой и более сладкой основе. В лимонаде кислота «раскрывает» цитрусовую ноту, но при избытке вкус становится резким и узким. В квасе хлебно-солодовая нота должна быть в балансе со сладостью и лёгкой кислинкой.',
          },
          {
            ul: [
              'Газ (CO₂) добавляет напитку собственную кислинку — оценивайте не сироп без газа, а газированный напиток.',
              'Если вы снижаете сахар или переходите на подсластитель, ароматизатор, возможно, придётся перенастроить.',
              'Цвет влияет на восприятие вкуса: тёмная и прозрачная кола по одной рецептуре воспринимаются по-разному.',
              'Холод приглушает сладость и аромат — тестируйте напиток при температуре употребления (охлаждённым).',
            ],
          },
          { h2: 'Как подобрать дозировку' },
          {
            p: 'В карточке каждого товара указан рекомендуемый диапазон дозировки — начинайте тесты с него. На одном базовом сиропе приготовьте три образца: в нижней, средней и верхней точке диапазона — и сравните их в одинаковых условиях.',
          },
          {
            ul: [
              'Оценивайте готовый напиток: разбавленный, газированный и охлаждённый.',
              'Слепая дегустация: несколько человек сравнивают образцы под кодами.',
              'Тест на хранение: выдержите напиток в реальной упаковке (ПЭТ, стекло, банка) несколько недель; проверьте и влияние света и тепла.',
              'Записывайте результаты: ароматизатор, количество, этап внесения, кислота и сахар — готовая карта рецептуры для следующих партий.',
            ],
          },
          { h2: 'Частые ошибки' },
          {
            ul: [
              'Превышение дозировки сверх диапазона из карточки — вкус становится «аптечным» или искусственным.',
              'Внесение ароматизатора в горячий сироп — летучие ноты теряются, вкус становится плоским.',
              'Оценка сиропа без газа — после газирования вкус меняется.',
              'Внесение жирорастворимых нот без эмульсии — на поверхности напитка появляется кольцо или муть.',
              'Выбор только по запаху из флакона — запах концентрата сильно отличается от вкуса готового напитка.',
              'Документы «на потом» — требования к халяль, сертификатам качества и экспорту определите в начале выбора.',
            ],
          },
          { h2: 'Хранение, документы и образцы' },
          {
            p: 'Храните ароматизаторы и эмульсии в закрытой таре, в прохладном и тёмном месте; эмульсию перемешивайте перед использованием и не замораживайте. Срок годности и условия хранения указаны в карточке товара и документах. Халяль, сертификат качества, спецификация и другие документы предоставляются по запросу на конкретную позицию; цена и минимальный объём рассчитываются под каждый запрос.',
          },
          {
            p: 'Самый надёжный путь — проверить на своём сиропе. В бесплатный набор образцов можно добавить до 8 позиций: например, колу, эмульсию кола, лимонад, крем-соду, квас и тоник, чтобы сравнить их на одной основе.',
          },
          { h2: 'Частые вопросы' },
          {
            faq: [
              {
                q: 'Что лучше для колы — жидкий ароматизатор или эмульсия?',
                a: 'Для прозрачных напитков и сиропов часто достаточно жидкого ароматизатора. Если нужно равномерно распределить колу в водной среде или на поверхности появляется кольцо, попробуйте эмульсию. Окончательный выбор делайте, сравнив оба варианта на своём сиропе.',
              },
              {
                q: 'Даёт ли облачная эмульсия вкус?',
                a: 'Главная задача облачной эмульсии — придать напитку соковую мутность. Для вкуса её обычно используют вместе с фруктовым или цитрусовым ароматизатором.',
              },
              {
                q: 'Сколько добавлять ароматизатора?',
                a: 'Начните с рекомендуемого диапазона из карточки товара и проверьте три точки. Итоговое количество зависит от кислоты, сахара, уровня газации и упаковки.',
              },
              {
                q: 'Подходят ли эти ароматизаторы для HoReCa?',
                a: 'Лимонад, мохито, тоник, крем-сода и кола используются в кафе и барах для домашних лимонадов и безалкогольных коктейлей. По небольшим объёмам и документам оставьте заявку.',
              },
            ],
          },
        ],
        links: [
          { path: '/category/flavours/beverage', label: 'Ароматизаторы для напитков: кола, лимонад, крем-сода, квас' },
          { path: '/catalog/cola-emulsion', label: 'Эмульсия кола' },
          { path: '/industries/beverages', label: 'Для производства напитков' },
          { path: '/samples', label: 'Бесплатный набор образцов' },
          { path: '/quote', label: 'Запросить цену и документы' },
        ],
      },
    },
  },

  /* ------------------------------------------------------------------ 2 */
  {
    slug: 'sharqona-atir-kompozitsiyalari-ud-ambar-baxur',
    published: '2026-12-11',
    text: {
      uz: {
        title: 'Sharqona atir kompozitsiyalari: ud, ambar, baxur',
        description:
          'Ud, ambar, baxur va mushk: sharqona atir kompozitsiyalari qaysi mahsulotga mos, asos va eruvchanlik, dozani sinash, barqarorlik va hujjatlar.',
        intro:
          'Sharqona atir kompozitsiyalari — ud (agar daraxti), ambar, mushk, sandal va ziravorli notalarga asoslangan tayyor hid aralashmalari bo‘lib, ular atir, kosmetika va uy uchun xushbo‘ylagichlarga issiq, chuqur va uzoq saqlanadigan xarakter beradi. To‘g‘ri tanlash tartibi: avval mahsulot turini (moyli atir, spirtli atir, dush geli, krem, sovun yoki uy xushbo‘ylagichi) aniqlang, keyin 2–3 ta sharqona profilni qog‘oz tasmada va tayyor asosda solishtiring, mahsulot kartochkasidagi oraliqda dozani sinang hamda rang, eruvchanlik va hid barqarorligini bir necha hafta kuzating. IFRA va xavfsizlik hujjatlarini tanlov boshida so‘rang.',
        blocks: [
          { h2: 'Sharqona hid oilasi: asosiy notalar' },
          {
            p: 'Parfyumeriyada “sharqona” (oriental) deb issiq, shirin, smolali va yog‘ochli notalar ustun bo‘lgan hidlarga aytiladi. O‘zbekiston va butun Markaziy Osiyo bozorida bu yo‘nalish an’anaviy ravishda mashhur: ko‘p xaridor “ud” yoki “ambar” so‘zini atir tanlashda alohida izlaydi. Sharqona kompozitsiyalarda ko‘p uchraydigan notalar:',
          },
          {
            ul: [
              'Ud (agar daraxti) — chuqur, yog‘ochli, biroz tutunli va hayvoniy xarakter; sharqona parfyumeriyaning ramzi.',
              'Ambar — issiq, shirin-smolali, “quyuq” nota; kompozitsiyaga hajm va uzoq iz beradi.',
              'Mushk — yumshoq, toza, “teri”ga yaqin iz; boshqa notalarni bog‘laydi va hidni uzoq saqlaydi.',
              'Sandal va boshqa yog‘ochlar — qaymoqli-yog‘ochli tayanch.',
              'Ziravorlar, atirgul va gulli notalar — kompozitsiyaga yorqinlik va “yurak” beradi.',
              'Baxur uslubi — an’anaviy tutatqini eslatuvchi tutunli-shirin, smolali profil.',
            ],
          },
          { h2: 'Katalogdagi sharqona va yog‘ochli kompozitsiyalar' },
          {
            p: 'Katalogning “Sharqona” va “Yog‘ochli” guruhlarida, shuningdek “Nozik atirlar” yo‘nalishida bu oilaga yaqin bir nechta tayyor kompozitsiya bor. Ularning nomi yo‘nalishni ko‘rsatadi, lekin aniq xarakterni faqat namunani hidlab va o‘z asosingizda sinab bilish mumkin:',
          },
          {
            ul: [
              'Qirol ud (agar) atiri — ud yo‘nalishidagi asosiy kompozitsiya; shaxsiy parvarish mahsulotlari uchun.',
              'Ambar kechalari va Ekzotik ambar — ambar oilasining ikki xil talqini; atir va parvarish vositalari uchun.',
              'Ambar va ud (uy uchun) hamda Baxur (sharqona) — uy xushbo‘ylagichlari va parvarish mahsulotlari uchun mo‘ljallangan pozitsiyalar.',
              'Sharq orxideyasi — gulli-sharqona yo‘nalish; nozikroq, “ayollar” segmentiga yaqin talqin.',
              'Mushk atiri va Oq mushk — mushkli kompozitsiyalar; Oq mushk uy uchun mahsulotlarda ham ishlatiladi.',
              'Sandal Supreme, Kashmir yog‘ochi, Charm va tamaki, Dark Knight — yog‘ochli va “erkaklar” segmentiga yaqin profillar; sharqona kompozitsiyalar bilan liniya tuzish uchun.',
            ],
          },
          {
            p: 'Liniya tuzayotgan bo‘lsangiz, bitta ud, bitta ambar va bitta mushk profilidan boshlang: bu uchtasi sharqona hid oilasining asosiy “ustunlari”ni qamrab oladi va auditoriya afzalligini tez ko‘rsatadi.',
          },
          { h2: 'Qaysi mahsulotlarda ishlatiladi' },
          {
            ul: [
              'Moyli va spirtli atirlar — sharqona notalar ayniqsa moyli (roll-on) atirlarda va parfyum suvlarida talab qilinadi.',
              'Dush geli, shampun, suyuq sovun — “premium” yoki “sharqona” liniyalar uchun.',
              'Krem, loson, tana moyi — yumshoqroq ambar va mushk profillari mos keladi.',
              'Qattiq sovun — issiq ambar va ud notalari klassik tanlov, lekin rang o‘zgarishini alohida tekshirish kerak.',
              'Uy xushbo‘ylagichlari: diffuzor, sprey, tekstil uchun sprey — ambar-ud va baxur profillari.',
            ],
          },
          { h2: 'Asos va eruvchanlik: nimani tekshirish kerak' },
          {
            p: 'Katalogdagi sharqona kompozitsiyalar moyli shaklda yetkaziladi. Moyli kompozitsiyaning har bir asosda o‘zini qanday tutishi farq qiladi, shuning uchun mahsulot turiga qarab quyidagilarni tekshiring:',
          },
          {
            ul: [
              'Moyli atir: kompozitsiya tashuvchi moy bilan aralashtiriladi; tiniqlik va cho‘kma bor-yo‘qligini kuzating.',
              'Spirtli atir: kompozitsiyani spirtda eritib, loyqalanish yoki qatlamlanish bor-yo‘qligini tekshiring; atir odatda bir muddat “dam oldiriladi” (maceratsiya), keyin sovutilib filtrlanadi.',
              'Suvli asoslar (gel, shampun, sprey): moyli kompozitsiya suvda o‘zi erimaydi — solubilizator yoki to‘g‘ri kiritish tartibi kerak bo‘lishi mumkin; tiniqlik va yopishqoqlik o‘zgarishini kuzating.',
              'Sovun: ishqoriy muhit ba’zi notalarni o‘zgartiradi; shirin-ambar va vanilli notalar vaqt o‘tib rangni to‘qlashtirishi mumkin.',
              'Qadoq bilan moslik: plastik qadoq va qopqoq hidni yutishi yoki o‘zgartirishi mumkin — sinovni haqiqiy qadoqda o‘tkazing.',
            ],
          },
          { h2: 'Dozirovka va barqarorlik sinovi' },
          {
            p: 'Har bir mahsulot kartochkasida tavsiya etilgan dozirovka oralig‘i ko‘rsatilgan — sinovni shu oraliqdan boshlang. Atir (parfyum) uchun kompozitsiya ulushi kosmetika mahsulotlariga qaraganda ancha yuqori bo‘ladi; bunday mahsulotda aniq ulushni texnik hujjat va IFRA sertifikati asosida menejer bilan kelishing.',
          },
          {
            ul: [
              'Uchta nuqta: oraliqning pastki, o‘rta va yuqori nuqtasida namuna tayyorlang.',
              'Vaqt bo‘yicha baholang: hidni darhol, bir necha soatdan keyin va keyingi kuni (terida yoki qog‘oz tasmada) solishtiring — sharqona notalar asta-sekin ochiladi.',
              'Barqarorlik: namunalarni xona haroratida, issiqda va yorug‘likda bir necha hafta saqlab, hid, rang va tiniqlik o‘zgarishini kuzating.',
              'Ko‘r baholash: bir nechta kishi namunalarni kodlar bilan solishtirsin.',
              'Natijalarni yozib boring: kompozitsiya, ulush, asos, kiritish tartibi va kuzatuvlar.',
            ],
          },
          { h2: 'Tez-tez uchraydigan xatolar' },
          {
            ul: [
              'Dozani kartochkadagi oraliqdan oshirish — ud va ambar notalari og‘ir, “bo‘g‘uvchi” bo‘lib qoladi.',
              'Faqat flakondan hidlab tanlash — konsentrat hidi tayyor mahsulotdagi hiddan juda farq qiladi.',
              'Bir mahsulotda juda ko‘p kuchli nota aralashtirish (ud + tamaki + ziravor + atirgul) — kompozitsiya “loyqa” bo‘lib qoladi.',
              'Rang o‘zgarishini hisobga olmaslik — oq sovun yoki tiniq gel vaqt o‘tib sarg‘ayishi mumkin.',
              'Sinovni qisqa muddatda tugatish — sharqona notalar ochilishi va asosda barqarorlashishi uchun vaqt kerak.',
              'Hujjatlarni oxirgi bosqichga qoldirish — IFRA, SDS va allergenlar ro‘yxatini tanlov boshida so‘rang.',
            ],
          },
          { h2: 'Saqlash, hujjatlar va namuna' },
          {
            p: 'Atir kompozitsiyalarini yopiq idishda, salqin va qorong‘i joyda saqlang; ochilgan idishni tez ishlatib, qopqog‘ini mahkam yoping. Yaroqlilik muddati va saqlash sharoitlari mahsulot kartochkasi va hujjatda ko‘rsatiladi. IFRA sertifikati, xavfsizlik ma’lumotlari varaqasi (SDS), spetsifikatsiya va boshqa hujjatlar aniq pozitsiya bo‘yicha so‘rov orqali beriladi; narx va minimal hajm har bir so‘rov bo‘yicha alohida hisoblanadi.',
          },
          {
            p: 'Eng ishonchli yo‘l — o‘z asosingizda sinash. Bepul namuna qutisiga 8 tagacha pozitsiya qo‘shishingiz mumkin: masalan, Qirol ud, Ambar kechalari, Ekzotik ambar, Baxur, Mushk atiri va Sandal Supreme kompozitsiyalarini bitta asosda solishtirish uchun.',
          },
          { h2: 'Ko‘p beriladigan savollar' },
          {
            faq: [
              {
                q: 'Ud atir kompozitsiyasi tabiiy ud moyi bilan bir xilmi?',
                a: 'Yo‘q. Atir kompozitsiyasi — ud xarakterini beruvchi tayyor hid aralashmasi; u mahsulotga qo‘shishga mo‘ljallangan va tabiiy ud moyidan tarkibi bilan farq qiladi. Aniq tarkib va hujjatlar pozitsiya bo‘yicha so‘rov orqali beriladi.',
              },
              {
                q: 'Sharqona kompozitsiyani spirtli atirda ishlatish mumkinmi?',
                a: 'Ha, lekin avval spirtda eruvchanlikni kichik namunada tekshiring: loyqalanish yoki qatlamlanish bo‘lmasligi kerak. Aniq ulush texnik hujjat va IFRA sertifikati asosida belgilanadi.',
              },
              {
                q: 'Sovun uchun qaysi sharqona profil mos?',
                a: 'Ambar, ud va mushk profillari sovunda keng qo‘llanadi, lekin ishqoriy muhitda hid va rang o‘zgarishi mumkin. 2–3 ta kompozitsiyani bir necha hafta saqlab solishtiring.',
              },
              {
                q: 'IFRA sertifikati va SDS bormi?',
                a: 'Hujjatlar aniq pozitsiya bo‘yicha so‘rov orqali beriladi. Ariza qoldiring — menejer tanlangan kompozitsiyalar uchun mavjud hujjatlar ro‘yxatini yuboradi.',
              },
            ],
          },
        ],
        links: [
          { path: '/category/fragrances/oriental', label: 'Sharqona atir kompozitsiyalari: ud, ambar, baxur' },
          { path: '/catalog/oud-royal', label: 'Qirol ud (agar) atiri' },
          { path: '/industries/personal-care', label: 'Kosmetika va shaxsiy parvarish uchun hidlar' },
          { path: '/samples', label: 'Bepul namuna qutisi' },
          { path: '/quote', label: 'Narx va hujjatlarni so‘rash' },
        ],
      },
      ru: {
        title: 'Восточные отдушки: уд, амбра, бахур и мускус',
        description:
          'Восточные отдушки — уд, амбра, бахур, мускус: для каких продуктов подходят, основа и растворимость, подбор дозировки, стабильность, документы.',
        intro:
          'Восточные парфюмерные композиции (отдушки) — готовые ароматические смеси на основе нот уда (агарового дерева), амбры, мускуса, сандала и специй, которые придают духам, косметике и ароматизаторам для дома тёплый, глубокий и стойкий характер. Порядок выбора: сначала определите тип продукта (масляные духи, спиртовые духи, гель для душа, крем, мыло или ароматизатор для дома), затем сравните 2–3 восточных профиля на блоттере и в готовой основе, подберите дозировку в пределах диапазона из карточки товара и несколько недель наблюдайте за цветом, растворимостью и стабильностью запаха. Документы IFRA и по безопасности запрашивайте в начале выбора.',
        blocks: [
          { h2: 'Восточное семейство ароматов: основные ноты' },
          {
            p: 'В парфюмерии «восточными» (oriental) называют ароматы, в которых преобладают тёплые, сладкие, смолистые и древесные ноты. На рынке Узбекистана и всей Центральной Азии это направление традиционно популярно: многие покупатели при выборе духов отдельно ищут слова «уд» или «амбра». Ноты, которые часто встречаются в восточных композициях:',
          },
          {
            ul: [
              'Уд (агаровое дерево) — глубокий, древесный, слегка дымный и анималистичный характер; символ восточной парфюмерии.',
              'Амбра — тёплая, сладко-смолистая, «плотная» нота; придаёт композиции объём и долгий шлейф.',
              'Мускус — мягкий, чистый шлейф, «близкий к коже»; связывает остальные ноты и продлевает звучание.',
              'Сандал и другие древесные ноты — сливочно-древесная опора.',
              'Специи, роза и цветочные ноты — дают композиции яркость и «сердце».',
              'Стиль бахур — дымно-сладкий, смолистый профиль, напоминающий традиционные благовония.',
            ],
          },
          { h2: 'Восточные и древесные композиции в каталоге' },
          {
            p: 'В группах каталога «Восточные» и «Древесные», а также в направлении «Тонкая парфюмерия» есть несколько готовых композиций этого семейства. Название указывает направление, но точный характер можно понять только по образцу и тесту в вашей основе:',
          },
          {
            ul: [
              'Королевский уд — базовая композиция направления уд; для продуктов личной гигиены и ухода.',
              'Амбровые ночи и Экзотический амбер — две разные трактовки семейства амбры; для духов и средств ухода.',
              'Амбра и уд для дома и Бахур — позиции для ароматизаторов для дома и средств ухода.',
              'Восточная орхидея — цветочно-восточное направление; более нежная трактовка, ближе к «женскому» сегменту.',
              'Пленяющий мускус и Белый мускус — мускусные композиции; Белый мускус применяется и в продуктах для дома.',
              'Сандал Суприм, Кашемировое дерево, Кожа и табак, Тёмный рыцарь — древесные профили, ближе к «мужскому» сегменту; для линейки вместе с восточными композициями.',
            ],
          },
          {
            p: 'Если вы собираете линейку, начните с одного уда, одной амбры и одного мускуса: эти три профиля охватывают основные «опоры» восточного семейства и быстро покажут предпочтения аудитории.',
          },
          { h2: 'В каких продуктах применяются' },
          {
            ul: [
              'Масляные и спиртовые духи — восточные ноты особенно востребованы в масляных (роллерных) духах и парфюмерной воде.',
              'Гель для душа, шампунь, жидкое мыло — для «премиальных» или «восточных» линеек.',
              'Крем, лосьон, масло для тела — подходят более мягкие профили амбры и мускуса.',
              'Твёрдое мыло — тёплые ноты амбры и уда классический выбор, но изменение цвета нужно проверять отдельно.',
              'Ароматизаторы для дома: диффузоры, спреи, спреи для текстиля — профили амбра-уд и бахур.',
            ],
          },
          { h2: 'Основа и растворимость: что проверить' },
          {
            p: 'Восточные композиции в каталоге поставляются в масляной форме. Масляная композиция ведёт себя по-разному в разных основах, поэтому в зависимости от типа продукта проверьте следующее:',
          },
          {
            ul: [
              'Масляные духи: композицию смешивают с маслом-носителем; следите за прозрачностью и отсутствием осадка.',
              'Спиртовые духи: растворите композицию в спирте и проверьте, нет ли помутнения или расслоения; духи обычно выдерживают (мацерация), затем охлаждают и фильтруют.',
              'Водные основы (гель, шампунь, спрей): масляная композиция сама в воде не растворяется — может понадобиться солюбилизатор или правильный порядок внесения; следите за прозрачностью и вязкостью.',
              'Мыло: щелочная среда меняет некоторые ноты; сладкие амбровые и ванильные ноты со временем могут затемнять цвет.',
              'Совместимость с упаковкой: пластик и крышка могут впитывать или менять запах — тестируйте в реальной упаковке.',
            ],
          },
          { h2: 'Дозировка и тест на стабильность' },
          {
            p: 'В карточке каждого товара указан рекомендуемый диапазон дозировки — начинайте тесты с него. В духах доля композиции значительно выше, чем в косметических продуктах; для таких продуктов точную долю согласуйте с менеджером на основе технической документации и сертификата IFRA.',
          },
          {
            ul: [
              'Три точки: приготовьте образцы в нижней, средней и верхней точке диапазона.',
              'Оценка во времени: сравните запах сразу, через несколько часов и на следующий день (на коже или блоттере) — восточные ноты раскрываются постепенно.',
              'Стабильность: выдержите образцы несколько недель при комнатной температуре, в тепле и на свету; следите за запахом, цветом и прозрачностью.',
              'Слепая оценка: несколько человек сравнивают образцы под кодами.',
              'Записывайте результаты: композиция, доля, основа, порядок внесения и наблюдения.',
            ],
          },
          { h2: 'Частые ошибки' },
          {
            ul: [
              'Превышение дозировки сверх диапазона из карточки — ноты уда и амбры становятся тяжёлыми и «душными».',
              'Выбор только по запаху из флакона — запах концентрата сильно отличается от запаха в готовом продукте.',
              'Слишком много сильных нот в одном продукте (уд + табак + специи + роза) — композиция становится «мутной».',
              'Игнорирование изменения цвета — белое мыло или прозрачный гель со временем могут пожелтеть.',
              'Слишком короткий тест — восточным нотам нужно время, чтобы раскрыться и стабилизироваться в основе.',
              'Документы «на потом» — IFRA, SDS и перечень аллергенов запрашивайте в начале выбора.',
            ],
          },
          { h2: 'Хранение, документы и образцы' },
          {
            p: 'Храните парфюмерные композиции в закрытой таре, в прохладном и тёмном месте; вскрытую тару используйте быстрее и плотно закрывайте. Срок годности и условия хранения указаны в карточке товара и документах. Сертификат IFRA, паспорт безопасности (SDS), спецификация и другие документы предоставляются по запросу на конкретную позицию; цена и минимальный объём рассчитываются под каждый запрос.',
          },
          {
            p: 'Самый надёжный путь — проверить на своей основе. В бесплатный набор образцов можно добавить до 8 позиций: например, Королевский уд, Амбровые ночи, Экзотический амбер, Бахур, Пленяющий мускус и Сандал Суприм, чтобы сравнить их на одной основе.',
          },
          { h2: 'Частые вопросы' },
          {
            faq: [
              {
                q: 'Парфюмерная композиция «уд» — это то же самое, что натуральное масло уда?',
                a: 'Нет. Парфюмерная композиция — готовая ароматическая смесь, передающая характер уда; она предназначена для введения в продукт и отличается по составу от натурального масла уда. Точный состав и документы предоставляются по запросу на позицию.',
              },
              {
                q: 'Можно ли использовать восточную композицию в спиртовых духах?',
                a: 'Да, но сначала проверьте растворимость в спирте на небольшом образце: не должно быть помутнения или расслоения. Точная доля определяется по технической документации и сертификату IFRA.',
              },
              {
                q: 'Какой восточный профиль подходит для мыла?',
                a: 'Профили амбры, уда и мускуса широко применяются в мыле, но в щелочной среде запах и цвет могут меняться. Сравните 2–3 композиции, выдержав образцы несколько недель.',
              },
              {
                q: 'Есть ли сертификат IFRA и SDS?',
                a: 'Документы предоставляются по запросу на конкретную позицию. Оставьте заявку — менеджер пришлёт перечень доступных документов для выбранных композиций.',
              },
            ],
          },
        ],
        links: [
          { path: '/category/fragrances/oriental', label: 'Восточные композиции: уд, амбра, бахур' },
          { path: '/catalog/oud-royal', label: 'Королевский уд — парфюмерная композиция' },
          { path: '/industries/personal-care', label: 'Отдушки для косметики и средств ухода' },
          { path: '/samples', label: 'Бесплатный набор образцов' },
          { path: '/quote', label: 'Запросить цену и документы' },
        ],
      },
    },
  },
];
