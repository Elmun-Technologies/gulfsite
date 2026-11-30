/**
 * BLOG — 2026-noyabr, 11-to‘plam: oziq-ovqat bo‘yoqlari (ishlab chiqarish uchun
 * tanlash) va sitrus aromatizatorlari (limon, laym, apelsin, mandarin …).
 * Qoidalar `blog.ts` sarlavhasida: faqat UZ/RU, to‘qilgan raqam/da’vo yo‘q,
 * tibbiy/sog‘liq va’dasi yo‘q, aniq dozirovka — faqat “kartochkadagi oraliq”.
 * Ma’lumot katalogdan: “Bo‘yoqlar” guruhi (E102, E110, E122, E124, E129, E133,
 * E151, E155, E163, E160a, E100, E162, E141, E150d, E171) — oziq-ovqat
 * qo‘shimchalari kartochkasida doza ko‘rsatilmaydi (#54), shuning uchun matnda
 * miqdor “texnik hujjat va bozor me’yori bo‘yicha” deyiladi; “Sitrus” guruhi
 * (limon, pishgan/shirin/yashil limon, limon sedrasi, limon bon-bon, laym,
 * limon-laym, kaktus-laym, bodring-laym, apelsin, mandarin, tanjerin, greypfrut,
 * bergamot, sitron, yuzu, sitrus miks), sitrus efir moylari va terpenlar,
 * “Bulutli emulsiya”, limon va olma kislotasi. Saqlash sharti — `catalog-copy.ts`.
 */

import type { BlogArticle } from './blog';

export const ARTICLES_2026_11_K: BlogArticle[] = [
  /* ------------------------------------------------------------------ 1 */
  {
    slug: 'oziq-ovqat-boyoqlari-tanlash',
    published: '2026-11-30',
    text: {
      uz: {
        title: 'Oziq-ovqat bo‘yoqlari: tanlash va sinash',
        description:
          'Ishlab chiqarish uchun oziq-ovqat bo‘yog‘i: tabiiy va sintetik, suv yoki yog‘da eruvchanlik, pH, issiqlik va yorug‘lik, eritma tayyorlash, bozor qoidalari.',
        intro:
          'Oziq-ovqat bo‘yog‘ini tanlash uchun to‘rt savolga javob bering: qaysi tus kerak, bo‘yoq suvda yoki yog‘da tarqalishi kerakmi, mahsulot qanday sharoitdan o‘tadi (kislotalilik, issiqlik, yorug‘lik, saqlash muddati) va yorliqda nima yozilishi mumkin — tabiiy kelib chiqishli rang yoki sintetik bo‘yoq. Shu javoblarga qarab bir nechta nomzod tanlanadi va ular yakuniy retseptda, haqiqiy qadoqda sinaladi. Miqdor esa bo‘yoqning texnik hujjati va mahsulot sotiladigan bozorda ruxsat etilgan me’yor bo‘yicha belgilanadi.',
        blocks: [
          { h2: 'Bo‘yoq nima uchun kerak va qayerda ishlatiladi' },
          {
            p: 'Rang — iste’molchi mahsulotni ochmasdan turib baholaydigan birinchi belgi. U ta’m haqidagi kutishni ham shakllantiradi: sariq limonad “limonli”, pushti yogurt “qulupnayli” deb qabul qilinadi. Shuning uchun bo‘yoq aromatizator bilan birga tanlanadi: rang va ta’m bir-biriga mos kelmasa, mahsulot sun’iy tuyuladi. Ishlab chiqarishda bo‘yoqlar odatda quyidagi mahsulotlarda ishlatiladi:',
          },
          {
            ul: [
              'Qandolat: karamel, marmelad, draje qobig‘i, glazur, krem va bezaklar.',
              'Ichimliklar: gazli ichimlik, limonad, sirop, energetik va quruq ichimlik aralashmalari.',
              'Sut mahsulotlari va muzqaymoq: mevali yogurt, sut kokteyli, muzqaymoq va desertlar.',
              'Snek, sous va ziravorli aralashmalar: ko‘pincha sariq va to‘q sariq tuslar.',
              'Pishiriq: xamir, krem va to‘ldirgichlar, bezak uchun kukunlar.',
            ],
          },
          { h2: 'Tabiiy va sintetik bo‘yoqlar: asosiy farq' },
          {
            p: 'Bo‘yoqlar ikki katta guruhga bo‘linadi. Ikkalasi ham o‘z o‘rnida to‘g‘ri tanlov bo‘lishi mumkin — farq barqarorlikda, tusning aniqligida va yorliqdagi yozuvda.',
          },
          {
            ul: [
              'Sintetik bo‘yoqlar — tartrazin (E102), “quyosh botishi” sarig‘i (E110), karmuazin (E122), ponso 4R (E124), “allura” qizili (E129), yorqin ko‘k (E133), qora PN (E151), jigarrang HT (E155). Tusi aniq va partiyadan partiyaga takrorlanadi, odatda issiqlik, yorug‘lik va kislotaga chidamliroq, suvda yaxshi eriydi.',
              'Tabiiy kelib chiqishli bo‘yoqlar — antotsian (E163), beta-karotin (E160a), kurkumin (E100), lavlagi qizili (E162), xlorofillning mis kompleksi (E141). “Toza yorliq” yo‘nalishidagi mahsulotlar uchun tanlanadi, lekin pH, issiqlik va yorug‘likka sezgirroq bo‘lishi mumkin.',
              'Alohida guruh — karamel koler (E150d): jigarrang tus, kola, sous va pishiriq uchun; titan dioksidi (E171): oq, xiralashtiruvchi pigment, draje va glazur uchun.',
            ],
          },
          {
            p: 'Ro‘yxatdagi pozitsiyalar Gulf Flavours katalogining “Bo‘yoqlar” guruhidan olingan. Har biri bo‘yicha texnik ma’lumot, qadoq va mavjudlikni so‘rov orqali aniqlash mumkin.',
          },
          { h2: 'Tabiiy bo‘yoqlarning xususiyatlari' },
          {
            p: 'Tabiiy bo‘yoq tanlaganda uning “zaif joyi”ni oldindan bilish kerak — shunda rang yaroqlilik muddati oxirigacha saqlanadi.',
          },
          {
            ul: [
              'Antotsianlar — tusi muhit kislotaliligiga bog‘liq: kislotali muhitda qizil-pushti, kislotalilik pasaygan sari binafsha va ko‘kimtir tomonga siljiydi. Kislotali ichimliklar, mevali sut mahsulotlari va qandolat uchun mos.',
              'Lavlagi qizili — yorqin pushti-qizil, lekin kuchli issiqlik ishloviga sezgir. Ko‘pincha yogurt, muzqaymoq va sovuq desertlarda ishlatiladi.',
              'Beta-karotin — sariq va to‘q sariq; sof holda yog‘da eriydi, ichimlik va suvli mahsulotlar uchun suvda dispersiyalanadigan shakllari qo‘llanadi. Yorug‘lik va kislorodga sezgir.',
              'Kurkumin — yorqin sariq; yorug‘likda so‘nishi mumkin, ishqoriy muhitda tusi o‘zgaradi. Sous, snek va ziravorli aralashmalarda keng tarqalgan.',
              'Xlorofillning mis kompleksi — yashil tus; oddiy xlorofilldan barqarorroq. Ichimlik, sut mahsulotlari va qandolatda ishlatiladi.',
            ],
          },
          { h2: 'Eruvchanlik va shakl: suv, yog‘ yoki quruq aralashma' },
          {
            p: 'Ko‘pchilik sintetik bo‘yoqlar va ko‘plab tabiiy bo‘yoqlar suvda eriydi. Bu ichimlik, sirop, marmelad va suvli massalar uchun qulay. Ammo yog‘li muhitni (shokolad glazuri, yog‘li krem, margarin) suvda eriydigan bo‘yoq bilan bir tekis bo‘yash qiyin: rang dog‘-dog‘ bo‘lib qoladi. Yog‘li mahsulotlar uchun yog‘da eriydigan yoki dispersiyalanadigan shakl kerak — buni yetkazib beruvchi bilan oldindan aniqlang.',
          },
          {
            ul: [
              'Kukun bo‘yoqni to‘g‘ridan-to‘g‘ri massaga sepmang: avval oz miqdordagi suvda yoki retseptdagi suyuq fazada eritma tayyorlang. Shunda nuqtalar va notekis rang bo‘lmaydi.',
              'Eritmani bir partiya uchun tayyorlang va idishni yopiq saqlang: uzoq turgan eritmada tus o‘zgarishi mumkin.',
              'Quruq aralashmalar (ichimlik kukuni, krem uchun premiks) uchun bo‘yoqni avval kichik hajmdagi tashuvchi bilan — masalan, shakar yoki maltodekstrin bilan — aralashtiring, keyin umumiy massaga qo‘shing.',
              'Bir nechta bo‘yoqni aralashtirib yangi tus olish mumkin (masalan, sariq va ko‘k — yashil). Bunday “rang retsepti”ni og‘irlik bo‘yicha aniq yozib qo‘ying, aks holda partiyadan partiyaga tus farq qiladi.',
            ],
          },
          { h2: 'Rang barqarorligi: pH, issiqlik, yorug‘lik va boshqa ingredientlar' },
          {
            p: 'Laboratoriyada chiroyli chiqqan rang javonda bir necha hafta ichida so‘nishi mumkin. Sinov paytida quyidagilarni tekshiring:',
          },
          {
            ul: [
              'Kislotalilik — ayniqsa antotsianlar uchun hal qiluvchi. Retsept pH’ini o‘zgartirsangiz (limon kislotasi miqdori, sharbat ulushi), rangni qayta sinang.',
              'Issiqlik ishlovi — pasterizatsiya, pishirish, karamel qaynatish. Bo‘yoqni imkon qadar jarayonning keyingi bosqichida qo‘shish tusni saqlashga yordam beradi.',
              'Yorug‘lik — shaffof shisha yoki PET idishdagi ichimlik vitrina yorug‘ida so‘nishi mumkin. Namunalarni yorug‘likda va qorong‘ida parallel saqlab solishtiring.',
              'Boshqa ingredientlar — askorbin kislotasi (vitamin C), ayrim konservantlar va metall ionlari ba’zi bo‘yoqlar tusini o‘zgartirishi mumkin. Boyitilgan ichimliklarda buni alohida tekshiring.',
              'Aromatizator bilan moslik — rang va ta’mni bir vaqtda baholang: tus ta’m haqidagi kutishga mos kelishi kerak.',
            ],
          },
          { h2: 'Yorliq va bozor qoidalari' },
          {
            p: 'Bo‘yoq — oziq-ovqat qo‘shimchasi, shuning uchun uni ishlatish mahsulot sotiladigan bozor qoidalari bilan belgilanadi: qaysi bo‘yoqqa qaysi mahsulot turida ruxsat berilgan, eng yuqori me’yor qancha va yorliqda qanday yozilishi kerak. O‘zbekiston bozorida, YeOII mamlakatlarida (u yerda oziq-ovqat qo‘shimchalariga TR TS 029/2012 texnik reglamenti amal qiladi) va boshqa eksport bozorlarida talablar farq qilishi mumkin.',
          },
          {
            ul: [
              'Retseptni tasdiqlashdan oldin har bir bo‘yoq maqsadli bozorda shu mahsulot turi uchun ruxsat etilganini tekshiring.',
              'Ayrim bozorlarda ba’zi sintetik bo‘yoqlar uchun yorliqda qo‘shimcha ogohlantiruvchi yozuv talab qilinadi (masalan, Yevropa Ittifoqida E102, E110, E122, E124, E129 uchun).',
              'Titan dioksidi (E171) Yevropa Ittifoqida oziq-ovqat qo‘shimchasi sifatida endi ishlatilmaydi; boshqa bozorlarda holat farq qiladi — eksport rejangiz bo‘lsa, buni oldindan hisobga oling.',
              'Halol mahsulot uchun bo‘yoqning kelib chiqishi va tashuvchi moddalarini so‘rang: masalan, hasharotdan olinadigan karmin ba’zi sertifikatlash talablarida alohida ko‘rib chiqiladi.',
            ],
          },
          {
            p: 'Bu bo‘lim huquqiy maslahat emas: aniq talablarni mahsulotingiz sotiladigan bozorning amaldagi me’yoriy hujjatlaridan yoki mutaxassisdan aniqlang.',
          },
          { h2: 'Bo‘yoqni sinash tartibi va ko‘p uchraydigan xatolar' },
          {
            ul: [
              '1-qadam: maqsadli tusni aniqlang — etalon namuna yoki rang shkalasi bo‘yicha, har doim bir xil yorug‘likda.',
              '2-qadam: bir nechta nomzod tanlang, masalan, bitta sintetik va bitta tabiiy variant.',
              '3-qadam: har birini texnik hujjatdagi tavsiya bo‘yicha, yakuniy retseptda va haqiqiy jarayonda (issiqlik, kislota) sinang.',
              '4-qadam: namunalarni haqiqiy qadoqda, yorug‘likda va qorong‘ida saqlab, rangni muntazam solishtiring.',
              '5-qadam: tanlangan bo‘yoq, uning miqdori va qo‘shilish bosqichini texnologik kartaga yozing.',
            ],
          },
          {
            p: 'Eng ko‘p uchraydigan xatolar: kukun bo‘yoqni eritmasdan qo‘shish (dog‘ va nuqtalar paydo bo‘ladi), yog‘li massaga suvda eriydigan bo‘yoq qo‘shish, tabiiy bo‘yoqni retsept pH’ini hisobga olmasdan tanlash, rangni faqat tayyorlangan kuni baholash va bozor qoidalarini retsept tasdiqlangandan keyin tekshirish — oxirgisi qayta ishlash va yorliqni almashtirishga olib keladi.',
          },
          { h2: 'Ko‘p beriladigan savollar' },
          {
            faq: [
              {
                q: 'Tabiiy bo‘yoq sintetikdan yaxshiroqmi?',
                a: 'Bu vazifaga bog‘liq. Tabiiy kelib chiqishli bo‘yoqlar “toza yorliq” yo‘nalishidagi mahsulotlar uchun tanlanadi, sintetik bo‘yoqlar esa odatda tusni aniqroq beradi va issiqlik, yorug‘lik, kislotaga chidamliroq. Ikkalasini ham o‘z retseptingizda va qadog‘ingizda sinab, natija bo‘yicha tanlang.',
              },
              {
                q: 'Bo‘yoq miqdori qanday aniqlanadi?',
                a: 'Miqdor kerakli tus, mahsulot turi va bozorda ruxsat etilgan eng yuqori me’yor bilan belgilanadi. Boshlang‘ich miqdorni bo‘yoqning texnik hujjatidan oling va bir nechta darajani yakuniy retseptda solishtiring. Texnik ma’lumotni narx so‘rovi bilan birga so‘rashingiz mumkin.',
              },
              {
                q: 'Ichimlik nega vitrinada rangini yo‘qotadi?',
                a: 'Ko‘pincha sabab — yorug‘lik, ba’zan askorbin kislotasi yoki boshqa ingredientlar bilan o‘zaro ta’sir. Yorug‘likka chidamliroq bo‘yoqni tanlang, namunani yorug‘likda saqlab sinang va kerak bo‘lsa qadoqni o‘zgartiring.',
              },
              {
                q: 'Shokolad glazurini qanday bo‘yash mumkin?',
                a: 'Yog‘li glazur suvda eriydigan bo‘yoq bilan bir tekis bo‘yalmaydi — yog‘da dispersiyalanadigan shakl kerak. Mahsulot va texnologiyangizni yozib so‘rov qoldiring, mos variantni aniqlashda yordam beramiz.',
              },
            ],
          },
        ],
        links: [
          { path: '/category/food-ingredients/colour', label: 'Oziq-ovqat bo‘yoqlari katalogi' },
          { path: '/industries/confectionery', label: 'Qandolat mahsulotlari uchun ingredientlar' },
          { path: '/industries/beverages', label: 'Ichimliklar uchun aromatizator va ingredientlar' },
          { path: '/samples', label: 'Bepul namuna qutisi' },
          { path: '/quote', label: 'Narx va texnik ma’lumot so‘rash' },
        ],
      },
      ru: {
        title: 'Пищевые красители для производства',
        description:
          'Как выбрать пищевой краситель для производства: натуральные и синтетические, растворимость в воде или жире, pH, нагрев и свет, раствор, требования рынка.',
        intro:
          'Чтобы выбрать пищевой краситель, ответьте на четыре вопроса: какой нужен оттенок, должен ли краситель распределяться в воде или в жире, через какие условия проходит продукт (кислотность, нагрев, свет, срок хранения) и что можно указать на этикетке — краситель натурального происхождения или синтетический. По этим ответам выбирают несколько кандидатов и проверяют их в финальной рецептуре и реальной упаковке. Количество определяют по технической документации красителя и нормам, допустимым на рынке, где продаётся продукт.',
        blocks: [
          { h2: 'Зачем нужен краситель и где его применяют' },
          {
            p: 'Цвет — первый признак, по которому покупатель оценивает продукт, ещё не открыв упаковку. Он же формирует ожидание вкуса: жёлтый лимонад воспринимается как «лимонный», розовый йогурт — как «клубничный». Поэтому краситель подбирают вместе с ароматизатором: если цвет и вкус не совпадают, продукт кажется искусственным. В производстве красители обычно используют в таких продуктах:',
          },
          {
            ul: [
              'Кондитерские изделия: карамель, мармелад, оболочка драже, глазурь, кремы и декор.',
              'Напитки: газированные напитки, лимонады, сиропы, энергетики и сухие напиточные смеси.',
              'Молочные продукты и мороженое: фруктовые йогурты, молочные коктейли, мороженое и десерты.',
              'Снеки, соусы и приправы: чаще всего жёлтые и оранжевые оттенки.',
              'Выпечка: тесто, кремы и начинки, порошки для декора.',
            ],
          },
          { h2: 'Натуральные и синтетические красители: главное отличие' },
          {
            p: 'Красители делятся на две большие группы. Обе могут быть правильным выбором — разница в стабильности, точности оттенка и в том, что пишется на этикетке.',
          },
          {
            ul: [
              'Синтетические красители — тартразин (E102), жёлтый «солнечный закат» (E110), кармуазин (E122), понсо 4R (E124), красный очаровательный (E129), синий блестящий (E133), чёрный блестящий PN (E151), коричневый HT (E155). Оттенок точный и воспроизводится от партии к партии, обычно они устойчивее к нагреву, свету и кислоте и хорошо растворяются в воде.',
              'Красители натурального происхождения — антоциан (E163), бета-каротин (E160a), куркумин (E100), свекольный красный (E162), медный комплекс хлорофилла (E141). Их выбирают для продуктов в направлении «чистой этикетки», но они могут быть чувствительнее к pH, нагреву и свету.',
              'Отдельная группа — карамельный колер IV (E150d): коричневый цвет для колы, соусов и выпечки; диоксид титана (E171): белый замутняющий пигмент для драже и глазурей.',
            ],
          },
          {
            p: 'Позиции из списка взяты из группы «Красители» каталога Gulf Flavours. Техническую информацию, фасовку и наличие по каждой можно уточнить по запросу.',
          },
          { h2: 'Особенности натуральных красителей' },
          {
            p: 'Выбирая натуральный краситель, заранее узнайте его «слабое место» — тогда цвет сохранится до конца срока годности.',
          },
          {
            ul: [
              'Антоцианы — оттенок зависит от кислотности среды: в кислой среде красно-розовый, при снижении кислотности смещается к фиолетовому и синеватому. Подходят для кислых напитков, фруктовых молочных продуктов и кондитерских изделий.',
              'Свекольный красный — яркий розово-красный, но чувствителен к сильной термообработке. Чаще применяется в йогуртах, мороженом и холодных десертах.',
              'Бета-каротин — жёлтый и оранжевый; в чистом виде растворяется в жире, для напитков и водных продуктов применяют вододиспергируемые формы. Чувствителен к свету и кислороду.',
              'Куркумин — ярко-жёлтый; может выцветать на свету, в щелочной среде меняет оттенок. Широко используется в соусах, снеках и приправах.',
              'Медный комплекс хлорофилла — зелёный цвет; стабильнее обычного хлорофилла. Используется в напитках, молочных продуктах и кондитерских изделиях.',
            ],
          },
          { h2: 'Растворимость и форма: вода, жир или сухая смесь' },
          {
            p: 'Большинство синтетических и многие натуральные красители растворяются в воде. Это удобно для напитков, сиропов, мармелада и водных масс. Но жировую среду (шоколадную глазурь, жирный крем, маргарин) водорастворимым красителем равномерно окрасить сложно: цвет ложится пятнами. Для жировых продуктов нужна жирорастворимая или диспергируемая в жире форма — уточните это у поставщика заранее.',
          },
          {
            ul: [
              'Не насыпайте порошковый краситель прямо в массу: сначала приготовьте раствор в небольшом количестве воды или жидкой фазы рецептуры. Так не будет точек и неравномерного цвета.',
              'Готовьте раствор на одну партию и держите ёмкость закрытой: в долго стоящем растворе оттенок может измениться.',
              'Для сухих смесей (порошковые напитки, премиксы для кремов) сначала смешайте краситель с небольшим количеством носителя — например, сахара или мальтодекстрина, — а затем вводите в общую массу.',
              'Смешивая несколько красителей, можно получить новый оттенок (например, жёлтый и синий — зелёный). Записывайте такой «рецепт цвета» точно по массе, иначе оттенок будет отличаться от партии к партии.',
            ],
          },
          { h2: 'Стабильность цвета: pH, нагрев, свет и другие ингредиенты' },
          {
            p: 'Цвет, который красиво получился в лаборатории, может выцвести на полке за несколько недель. При испытаниях проверьте:',
          },
          {
            ul: [
              'Кислотность — особенно важна для антоцианов. Если меняете pH рецептуры (количество лимонной кислоты, долю сока), проверьте цвет заново.',
              'Термообработку — пастеризация, выпечка, уваривание карамели. Внесение красителя на более позднем этапе процесса помогает сохранить оттенок.',
              'Свет — напиток в прозрачной стеклянной или ПЭТ-бутылке может выцветать под освещением витрины. Храните образцы параллельно на свету и в темноте и сравнивайте.',
              'Другие ингредиенты — аскорбиновая кислота (витамин C), некоторые консерванты и ионы металлов могут менять оттенок ряда красителей. В обогащённых напитках проверяйте это отдельно.',
              'Совместимость с ароматизатором — оценивайте цвет и вкус одновременно: оттенок должен соответствовать ожиданию вкуса.',
            ],
          },
          { h2: 'Этикетка и требования рынка' },
          {
            p: 'Краситель — пищевая добавка, поэтому его применение определяется правилами рынка, на котором продаётся продукт: какой краситель разрешён в каком виде продукции, каков максимальный уровень и как он указывается на этикетке. Требования в Узбекистане, в странах ЕАЭС (там для пищевых добавок действует технический регламент ТР ТС 029/2012) и на других экспортных рынках могут различаться.',
          },
          {
            ul: [
              'До утверждения рецептуры проверьте, разрешён ли каждый краситель для этого вида продукции на целевом рынке.',
              'На некоторых рынках для отдельных синтетических красителей требуется дополнительная предупредительная надпись на этикетке (например, в Евросоюзе — для E102, E110, E122, E124, E129).',
              'Диоксид титана (E171) в Евросоюзе больше не применяется как пищевая добавка; на других рынках ситуация иная — если планируете экспорт, учитывайте это заранее.',
              'Для халяльной продукции уточняйте происхождение красителя и носителей: например, кармин, получаемый из насекомых, в ряде требований сертификации рассматривается отдельно.',
            ],
          },
          {
            p: 'Этот раздел не является юридической консультацией: точные требования уточняйте по действующим нормативным документам рынка, на котором продаётся ваш продукт, или у специалиста.',
          },
          { h2: 'Порядок испытаний и частые ошибки' },
          {
            ul: [
              'Шаг 1: определите целевой оттенок — по эталонному образцу или цветовой шкале, всегда при одинаковом освещении.',
              'Шаг 2: выберите несколько кандидатов, например, один синтетический и один натуральный вариант.',
              'Шаг 3: проверьте каждый по рекомендации технической документации, в финальной рецептуре и реальном процессе (нагрев, кислота).',
              'Шаг 4: храните образцы в реальной упаковке на свету и в темноте и регулярно сравнивайте цвет.',
              'Шаг 5: запишите выбранный краситель, его количество и этап внесения в технологическую карту.',
            ],
          },
          {
            p: 'Самые частые ошибки: внесение порошкового красителя без растворения (появляются пятна и точки), водорастворимый краситель в жировой массе, выбор натурального красителя без учёта pH рецептуры, оценка цвета только в день изготовления и проверка требований рынка уже после утверждения рецептуры — последнее ведёт к переделке и замене этикетки.',
          },
          { h2: 'Частые вопросы' },
          {
            faq: [
              {
                q: 'Натуральный краситель лучше синтетического?',
                a: 'Зависит от задачи. Красители натурального происхождения выбирают для продуктов в направлении «чистой этикетки», а синтетические обычно дают более точный оттенок и устойчивее к нагреву, свету и кислоте. Проверьте оба варианта в своей рецептуре и упаковке и выбирайте по результату.',
              },
              {
                q: 'Как определить дозировку красителя?',
                a: 'Количество зависит от нужного оттенка, вида продукции и максимального уровня, допустимого на рынке. Стартовое количество возьмите из технической документации красителя и сравните несколько уровней в финальной рецептуре. Техническую информацию можно запросить вместе с ценой.',
              },
              {
                q: 'Почему напиток теряет цвет на витрине?',
                a: 'Чаще всего причина — свет, иногда взаимодействие с аскорбиновой кислотой или другими ингредиентами. Выберите более светостойкий краситель, проверьте образец при хранении на свету и при необходимости смените упаковку.',
              },
              {
                q: 'Чем окрасить шоколадную глазурь?',
                a: 'Жировая глазурь не окрашивается равномерно водорастворимым красителем — нужна форма, диспергируемая в жире. Опишите продукт и технологию в запросе, и мы поможем подобрать подходящий вариант.',
              },
            ],
          },
        ],
        links: [
          { path: '/category/food-ingredients/colour', label: 'Каталог пищевых красителей' },
          { path: '/industries/confectionery', label: 'Ингредиенты для кондитерских изделий' },
          { path: '/industries/beverages', label: 'Ароматизаторы и ингредиенты для напитков' },
          { path: '/samples', label: 'Бесплатный набор образцов' },
          { path: '/quote', label: 'Запросить цену и техническую информацию' },
        ],
      },
    },
  },

  /* ------------------------------------------------------------------ 2 */
  {
    slug: 'sitrus-aromatizatorlari-limon-apelsin-laym',
    published: '2026-11-30',
    text: {
      uz: {
        title: 'Sitrus aromatizatori: limon, apelsin, laym',
        description:
          'Limon, laym, apelsin, mandarin, greypfrut va bergamot aromatizatori: profil tanlash, efir moyidan farqi, kislota balansi, saqlash va sinov tartibi.',
        intro:
          'Sitrus aromatizatorini tanlashda avval qaysi “limon” kerakligini aniqlang: sharbatga o‘xshash yangi ta’m, po‘stloq (sedra) notasi yoki konfetga xos shirin limon. Keyin mahsulot muhitini hisobga oling — ichimlik tiniq bo‘lishi kerakmi, mahsulot pishiriladimi, unda sut oqsili bormi va u yorug‘likda saqlanadimi. Sitrus notalari eng uchuvchan va oksidlanishga sezgir notalardan, shuning uchun to‘g‘ri shakl va saqlash ta’m qanchalik barqaror bo‘lishini belgilaydi. Dozirovkani katalog kartochkasidagi oraliqdan boshlab, yakuniy retseptda sinang.',
        blocks: [
          { h2: 'Sitrus ta’mi qayerdan keladi' },
          {
            p: 'Limon yoki apelsin hidining asosiy qismi meva po‘stlog‘idagi efir moyida joylashgan, sharbatning o‘zi esa nordon-shirin ta’m beradi. Shuning uchun sitrus aromatizatorlari ikki tomonni muvozanatlaydi: “po‘stloq” notalari (yorqin, biroz achchiq, terpenli) va “sharbat” notalari (yangi, suvli, shirin). Mahsulotda qaysi tomon ustun bo‘lishi kerakligi tanlovni belgilaydi:',
          },
          {
            ul: [
              'Sharbatga o‘xshash profil — limonad, sharbatli ichimlik, sut kokteyli.',
              'Sedra (po‘stloq) profili — pishiriq, keks, krem, choy aralashmalari.',
              'Konfetli profil — karamel, marmelad, saqich kabi qandolat mahsulotlari.',
            ],
          },
          { h2: 'Katalogdagi sitrus yo‘nalishlari' },
          {
            p: 'Gulf Flavours katalogining “Sitrus” guruhida bitta meva ham bir nechta talqinda beriladi:',
          },
          {
            ul: [
              'Limon — oddiy, pishgan, shirin va yashil limon, limon sedrasi hamda “limon konfeti” (bon-bon).',
              'Laym va kombinatsiyalar — laym, limon-laym, yashil limon-laym, kaktus-laym, bodring-laym.',
              'Apelsin guruhi — apelsin, mandarin, “shirali mandarin”, tanjerin.',
              'Boshqa sitruslar — greypfrut, bergamot, sitron, yuzu va sitrus miks.',
            ],
          },
          {
            p: 'Bundan tashqari, “Efir moylari” bo‘limida limon, apelsin, mandarin, greypfrut, bergamot va yuzu efir moylari, shuningdek apelsin va laym terpenlari bor. Har bir pozitsiyaning qo‘llanish sohalari, shakli va qadog‘i kartochkada ko‘rsatilgan.',
          },
          { h2: 'Aromatizator yoki efir moyi' },
          {
            p: 'Sitrus efir moyi — tabiiy xom ashyo, aromatizator esa tayyor ta’m kompozitsiyasi. Oziq-ovqat ishlab chiqarishda ularning farqi amalda shunday seziladi:',
          },
          {
            ul: [
              'Aromatizator aniq mahsulot turlari uchun tayyorlanadi: ta’m profili tayyor, dozirovka oralig‘i kartochkada ko‘rsatilgan va uni retseptga kiritish oson.',
              'Efir moyi suvda erimaydi: ichimlikda uni emulsiya yoki maxsus eritish usulisiz ishlatib bo‘lmaydi — aks holda moy yuzaga qalqib chiqadi yoki idish bo‘ynida halqa hosil qiladi.',
              'Efir moyining tarkibi hosil va manbaga qarab o‘zgarishi mumkin; aromatizator esa partiyadan partiyaga barqaror profil uchun mo‘ljallangan.',
              'Terpenlar (masalan, apelsin terpenlari) ko‘proq maishiy kimyo va texnik maqsadlarda ishlatiladi; oziq-ovqatda qo‘llanishini har bir pozitsiyaning kartochkasidan tekshiring.',
            ],
          },
          { h2: 'Mahsulot turiga qarab tanlash' },
          {
            ul: [
              'Limonad va gazli ichimliklar — tiniq ichimlik uchun suvda yaxshi taqsimlanadigan shakl kerak; sharbatsimon xira ko‘rinish uchun aromatizator loyqalantiruvchi emulsiya (“Bulutli emulsiya”) bilan birga ishlatiladi. Limon-laym va apelsin — eng ko‘p so‘raladigan yo‘nalishlar.',
              'Pishiriq — sedra profilini va kartochkasida pishiriq ko‘rsatilgan pozitsiyani tanlang; aromatizatorni xamir tayyorlashning oxirida qo‘shing va ta’mni mahsulot to‘liq sovigandan keyin baholang.',
              'Qandolat — karamel va marmelad uchun yorqin, konfetli profillar; yuqori haroratda qaynatiladigan massaga aromatizator odatda sovitish bosqichida qo‘shiladi.',
              'Sut mahsulotlari va muzqaymoq — apelsin, mandarin, greypfrut. Sitrus ta’mini sharbat yoki kislota bilan emas, aromatizator bilan bering: kislota sut oqsilini ivitib qo‘yishi mumkin.',
              'Choy aralashmalari — bergamot (Earl Grey uslubi), limon va apelsin sedrasi.',
              'HoReCa — yuzu, bodring-laym kabi zamonaviy kombinatsiyalar kokteyl va limonad menyusi uchun.',
            ],
          },
          {
            p: 'Bitta mahsulotda bir nechta sitrusni birlashtirish ham mumkin: limon-laym, apelsin-mandarin yoki sitrus miks ta’mni “to‘liqroq” qiladi. Ammo bunday kombinatsiyada asosiy notani aniq belgilang — iste’molchi mahsulot nomida yozilgan mevani tanishi kerak. Qishki assortiment (desertlar, pishiriq, issiq ichimliklar) uchun mandarin va apelsin, yozgi ichimliklar uchun esa limon, laym va greypfrut ko‘proq tanlanadi; mavsumiy liniyani oldindan sinab, ishlab chiqarishni rejalashtiring.',
          },
          { h2: 'Kislota, shirinlik va rang bilan muvozanat' },
          {
            p: 'Sitrus ta’mi kislotasiz “yassi” bo‘lib qoladi: iste’molchi limonni avvalo nordonlik orqali taniydi. Shuning uchun aromatizator miqdorini oshirishdan oldin kislota va shakar nisbatini tekshiring.',
          },
          {
            ul: [
              'Limon kislotasi — sitrus ichimliklar va qandolat uchun asosiy kislota; olma kislotasi nordonlikni yumshoqroq va uzoqroq qiladi. Ikkalasi ham katalogning oziq-ovqat ingredientlari bo‘limida bor.',
              'Shakar kamaytirilgan yoki shirinlashtirgich bilan almashtirilgan retseptda sitrus notasi boshqacha seziladi — retsept o‘zgarsa, aromatizatorni qayta sinang.',
              'Rang ham ta’m haqidagi kutishni belgilaydi: sariq limonad “limonli”, och yashil — “laymli”, to‘q sariq — “apelsinli” deb qabul qilinadi.',
            ],
          },
          { h2: 'Saqlash va barqarorlik' },
          {
            p: 'Sitrus notalari yorug‘lik, kislorod va issiqlik ta’sirida tez o‘zgaradi: yangi ta’m o‘rniga “eskirgan”, terpenli yoki achchiq nota paydo bo‘lishi mumkin. Shuning uchun:',
          },
          {
            ul: [
              'Aromatizatorni zich yopilgan original idishda, salqin va quruq joyda, +5…+25 °C da, quyosh nuridan uzoqda saqlang; yaroqlilik muddati kartochkada ko‘rsatilgan.',
              'Efir moylarini qorong‘i shisha yoki alyuminiy idishda, +5…+20 °C da saqlang; ochilgan idishdagi bo‘sh havo hajmini kamaytiring.',
              'Ochilgan idishni har safar darhol yoping; katta qadoqdan kichik ishchi idishga quyib ishlatish qulay.',
              'Tayyor mahsulotni haqiqiy qadoqda sinang: ayrim plastik materiallar sitrus komponentlarini yutib olishi mumkin, shaffof idishda esa yorug‘lik ta’sir qiladi.',
            ],
          },
          { h2: 'Sinov tartibi va ko‘p uchraydigan xatolar' },
          {
            p: 'Sinovni bir xil retseptda, bir vaqtda o‘tkazing: bir nechta aromatizatorni (masalan, limon, limon sedrasi va limon-laym) kartochkadagi oraliqning past chegarasidan boshlab solishtiring va ta’mni iste’mol haroratida baholang — ichimlikni sovutilgan holda, pishiriqni to‘liq sovigandan keyin. Natijani yaroqlilik muddati davomida qayta tekshiring.',
          },
          {
            ul: [
              'Ortiqcha miqdor — sitrus achchiq va “kimyoviy” bo‘lib qoladi.',
              'Aromatizatorni issiq massaga jarayon boshida qo‘shish — uchuvchan notalar bug‘lanib ketadi.',
              'Ichimlikda efir moyini to‘g‘ridan-to‘g‘ri ishlatish — moy yuzaga qalqib chiqadi.',
              'Kislota va shakarni o‘zgartirib, aromatizatorni qayta sinamaslik.',
              'Ta’mni faqat tayyorlangan kuni baholash — sitrus notasining o‘zgarishi saqlash davomida seziladi.',
            ],
          },
          { h2: 'Ko‘p beriladigan savollar' },
          {
            faq: [
              {
                q: 'Limonad uchun qaysi sitrus aromatizatori mos?',
                a: 'Klassik limonad uchun limon yoki limon-laym, apelsinli ichimlik uchun apelsin yoki mandarin aromatizatori ko‘p tanlanadi. Tiniq ichimlik uchun suvda yaxshi taqsimlanadigan shakl kerak. Bir nechta variantni o‘z retseptingizda, kislota va shakar bilan birga sinang.',
              },
              {
                q: 'Limon aromatizatori va limon efir moyining farqi nima?',
                a: 'Efir moyi — tabiiy xom ashyo: u suvda erimaydi va tarkibi manbaga qarab o‘zgarishi mumkin. Aromatizator esa ma’lum mahsulot turlari uchun tayyorlangan kompozitsiya bo‘lib, dozirovka oralig‘i kartochkada ko‘rsatilgan. Ichimliklar uchun odatda aromatizator yoki emulsiya qulayroq.',
              },
              {
                q: 'Sitrus ta’mi nima uchun vaqt o‘tib o‘zgaradi?',
                a: 'Sitrus komponentlari yorug‘lik, kislorod va issiqlikka sezgir. Aromatizatorni to‘g‘ri saqlash, yorug‘likdan himoyalangan qadoq va sinovni yaroqlilik muddati davomida o‘tkazish bu muammoni kamaytiradi.',
              },
              {
                q: 'Sitrus aromatizatorlarini sinab ko‘rish mumkinmi?',
                a: 'Ha. Bepul namuna qutisiga 8 tagacha mahsulot qo‘shib ariza qoldiring. Hajm va narx bo‘yicha savollar uchun narx so‘rash formasidan foydalaning.',
              },
            ],
          },
        ],
        links: [
          { path: '/category/flavours/citrus', label: 'Sitrus aromatizatorlari' },
          { path: '/category/essential-oils/citrus', label: 'Sitrus efir moylari' },
          { path: '/industries/beverages', label: 'Ichimliklar uchun aromatizatorlar' },
          { path: '/samples', label: 'Bepul namuna qutisi' },
          { path: '/quote', label: 'Narx so‘rash' },
        ],
      },
      ru: {
        title: 'Цитрусовые ароматизаторы: лимон, апельсин',
        description:
          'Ароматизатор лимона, лайма, апельсина, мандарина, грейпфрута и бергамота: выбор профиля, отличие от эфирного масла, баланс кислоты, хранение, испытания.',
        intro:
          'Выбирая цитрусовый ароматизатор, сначала определите, какой «лимон» нужен: свежий, похожий на сок, нота цедры или сладкий конфетный лимон. Затем учтите среду продукта — должен ли напиток быть прозрачным, запекается ли изделие, есть ли в нём молочный белок и хранится ли он на свету. Цитрусовые ноты — одни из самых летучих и чувствительных к окислению, поэтому от правильной формы и хранения зависит, насколько стабильным будет вкус. Дозировку проверяйте в финальной рецептуре, начиная с диапазона из карточки каталога.',
        blocks: [
          { h2: 'Откуда берётся цитрусовый вкус' },
          {
            p: 'Основная часть аромата лимона или апельсина находится в эфирном масле кожуры, а сам сок даёт кисло-сладкий вкус. Поэтому цитрусовые ароматизаторы балансируют две стороны: ноты «кожуры» (яркие, слегка горьковатые, терпеновые) и ноты «сока» (свежие, сочные, сладкие). Выбор определяется тем, какая сторона должна преобладать в продукте:',
          },
          {
            ul: [
              'Профиль, похожий на сок, — лимонады, сокосодержащие напитки, молочные коктейли.',
              'Профиль цедры — выпечка, кексы, кремы, чайные смеси.',
              'Конфетный профиль — карамель, мармелад, жевательная резинка и другие кондитерские изделия.',
            ],
          },
          { h2: 'Цитрусовые направления в каталоге' },
          {
            p: 'В группе «Цитрусовые» каталога Gulf Flavours один и тот же фрукт представлен в нескольких интерпретациях:',
          },
          {
            ul: [
              'Лимон — классический, спелый, сладкий и зелёный лимон, цедра лимона и «лимонный леденец» (бон-бон).',
              'Лайм и сочетания — лайм, лимон-лайм, зелёный лимон-лайм, кактус с лаймом, огурец с лаймом.',
              'Апельсиновая группа — апельсин, мандарин, «сочный мандарин», танжерин.',
              'Другие цитрусы — грейпфрут, бергамот, цитрон, юдзу и цитрусовый микс.',
            ],
          },
          {
            p: 'Кроме того, в разделе «Эфирные масла» есть эфирные масла лимона, апельсина, мандарина, грейпфрута, бергамота и юдзу, а также терпены апельсина и лайма. Области применения, форма и фасовка каждой позиции указаны в карточке.',
          },
          { h2: 'Ароматизатор или эфирное масло' },
          {
            p: 'Цитрусовое эфирное масло — натуральное сырьё, а ароматизатор — готовая вкусоароматическая композиция. В пищевом производстве разница на практике выглядит так:',
          },
          {
            ul: [
              'Ароматизатор создаётся для конкретных видов продукции: профиль готов, диапазон дозировки указан в карточке, его легко ввести в рецептуру.',
              'Эфирное масло не растворяется в воде: в напитке его нельзя использовать без эмульсии или специального способа солюбилизации — иначе масло всплывает или образует кольцо на горлышке.',
              'Состав эфирного масла может меняться в зависимости от урожая и источника; ароматизатор рассчитан на стабильный профиль от партии к партии.',
              'Терпены (например, терпены апельсина) чаще применяются в бытовой химии и для технических целей; применимость в пищевых продуктах проверяйте по карточке каждой позиции.',
            ],
          },
          { h2: 'Выбор по виду продукции' },
          {
            ul: [
              'Лимонады и газированные напитки — для прозрачного напитка нужна форма, хорошо распределяющаяся в воде; для мутного «сокового» вида ароматизатор применяют вместе с замутняющей эмульсией («Облачная эмульсия»). Лимон-лайм и апельсин — самые востребованные направления.',
              'Выпечка — выбирайте профиль цедры и позицию, в карточке которой указана выпечка; вносите ароматизатор в конце замеса и оценивайте вкус после полного остывания изделия.',
              'Кондитерские изделия — для карамели и мармелада подходят яркие конфетные профили; в массу, уваренную при высокой температуре, ароматизатор обычно вносят на этапе охлаждения.',
              'Молочные продукты и мороженое — апельсин, мандарин, грейпфрут. Цитрусовый вкус давайте ароматизатором, а не соком или кислотой: кислота может свернуть молочный белок.',
              'Чайные смеси — бергамот (в стиле Earl Grey), цедра лимона и апельсина.',
              'HoReCa — юдзу, огурец с лаймом и другие современные сочетания для коктейльного и лимонадного меню.',
            ],
          },
          {
            p: 'В одном продукте можно сочетать несколько цитрусов: лимон-лайм, апельсин-мандарин или цитрусовый микс делают вкус «полнее». Но в таком сочетании чётко определите главную ноту — потребитель должен узнавать фрукт, указанный в названии продукта. Для зимнего ассортимента (десерты, выпечка, горячие напитки) чаще выбирают мандарин и апельсин, для летних напитков — лимон, лайм и грейпфрут; сезонную линейку проверяйте заранее, чтобы спокойно спланировать производство.',
          },
          { h2: 'Баланс с кислотой, сладостью и цветом' },
          {
            p: 'Без кислоты цитрусовый вкус становится «плоским»: потребитель узнаёт лимон прежде всего по кислинке. Поэтому, прежде чем увеличивать дозировку ароматизатора, проверьте соотношение кислоты и сахара.',
          },
          {
            ul: [
              'Лимонная кислота — основная кислота для цитрусовых напитков и кондитерских изделий; яблочная кислота делает кислинку мягче и продолжительнее. Обе есть в разделе пищевых ингредиентов каталога.',
              'В рецептуре со сниженным сахаром или с подсластителем цитрусовая нота ощущается иначе — при изменении рецептуры проверьте ароматизатор заново.',
              'Цвет тоже задаёт ожидание вкуса: жёлтый лимонад воспринимается как «лимонный», светло-зелёный — как «лаймовый», оранжевый — как «апельсиновый».',
            ],
          },
          { h2: 'Хранение и стабильность' },
          {
            p: 'Цитрусовые ноты быстро меняются под действием света, кислорода и тепла: вместо свежего вкуса может появиться «лежалая», терпеновая или горькая нота. Поэтому:',
          },
          {
            ul: [
              'Храните ароматизатор в плотно закрытой оригинальной таре, в прохладном сухом месте при +5…+25 °C, вдали от прямых солнечных лучей; срок годности указан в карточке.',
              'Эфирные масла храните в тёмной стеклянной или алюминиевой таре при +5…+20 °C; уменьшайте объём воздуха в открытой ёмкости.',
              'Закрывайте вскрытую тару сразу после каждого использования; удобно переливать из большой фасовки в небольшую рабочую ёмкость.',
              'Проверяйте готовый продукт в реальной упаковке: некоторые пластики могут поглощать цитрусовые компоненты, а в прозрачной таре действует свет.',
            ],
          },
          { h2: 'Порядок испытаний и частые ошибки' },
          {
            p: 'Проводите испытание на одной рецептуре и в одно время: сравните несколько ароматизаторов (например, лимон, цедру лимона и лимон-лайм), начиная с нижней границы диапазона из карточки, и оценивайте вкус при температуре употребления — напиток охлаждённым, выпечку после полного остывания. Повторите оценку в течение срока годности.',
          },
          {
            ul: [
              'Избыточная дозировка — цитрус становится горьким и «химическим».',
              'Внесение ароматизатора в горячую массу в начале процесса — летучие ноты испаряются.',
              'Эфирное масло напрямую в напитке — масло всплывает на поверхность.',
              'Изменение кислоты и сахара без повторной проверки ароматизатора.',
              'Оценка вкуса только в день изготовления — изменение цитрусовой ноты проявляется при хранении.',
            ],
          },
          { h2: 'Частые вопросы' },
          {
            faq: [
              {
                q: 'Какой цитрусовый ароматизатор подходит для лимонада?',
                a: 'Для классического лимонада чаще выбирают ароматизатор лимона или лимон-лайма, для апельсинового напитка — апельсина или мандарина. Для прозрачного напитка нужна форма, хорошо распределяющаяся в воде. Сравните несколько вариантов в своей рецептуре вместе с кислотой и сахаром.',
              },
              {
                q: 'Чем лимонный ароматизатор отличается от эфирного масла лимона?',
                a: 'Эфирное масло — натуральное сырьё: оно не растворяется в воде, и его состав может зависеть от источника. Ароматизатор — композиция, подготовленная для определённых видов продукции, с диапазоном дозировки в карточке. Для напитков обычно удобнее ароматизатор или эмульсия.',
              },
              {
                q: 'Почему цитрусовый вкус меняется со временем?',
                a: 'Цитрусовые компоненты чувствительны к свету, кислороду и теплу. Правильное хранение ароматизатора, защищённая от света упаковка и проверка в течение срока годности снижают эту проблему.',
              },
              {
                q: 'Можно ли попробовать цитрусовые ароматизаторы?',
                a: 'Да. Добавьте до 8 позиций в бесплатный набор образцов и оставьте заявку. По объёмам и цене воспользуйтесь формой запроса цены.',
              },
            ],
          },
        ],
        links: [
          { path: '/category/flavours/citrus', label: 'Цитрусовые ароматизаторы' },
          { path: '/category/essential-oils/citrus', label: 'Цитрусовые эфирные масла' },
          { path: '/industries/beverages', label: 'Ароматизаторы для напитков' },
          { path: '/samples', label: 'Бесплатный набор образцов' },
          { path: '/quote', label: 'Запросить цену' },
        ],
      },
    },
  },
];
