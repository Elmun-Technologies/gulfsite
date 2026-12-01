/**
 * ATIR KOMPOZITSIYALARI (OTDUSHKALAR) GURUHLARI — TEXNOLOGIK IZOH
 * (mahsulot sahifasi, 01 · Qo'llanilishi; /llms-full.txt).
 *
 * Nega: 64 ta atir kompozitsiyasi sahifasining tavsifi kategoriya shablonidan quriladi,
 * aromatizatorlarda esa guruh izohi bor (`flavour-group-notes.ts`). "Отдушка для мыла",
 * "отдушка для порошка" kabi so'rovlar uchun har guruhga shu turdagi kompozitsiyalar bilan
 * ishlashdagi UMUMIY texnologik jihatlar — parfyumeriya va maishiy kimyo amaliyotining
 * hammaga ma'lum qoidalari (solyubilizator, ishqoriy muhit, vanilinning qorayishi, kukunga
 * sepish va h.k.).
 *
 * QOIDA: aniq GFF mahsulotining tarkibi, sertifikati (IFRA va h.k.), foizi yoki "kafolat"
 * da'vosi YO'Q (CLAUDE.md §4.15). Matn "odatda / qoida tariqasida" ohangida.
 * O‘zbek apostroflari: o‘/g‘ = U+2018, tutuq ’ = U+2019.
 */

import type { Locale } from '@/lib/taxonomy';

type Note = Record<Locale, string>;

export const FRAGRANCE_GROUP_NOTES: Record<string, Note> = {
  'fine-fragrance': {
    uz: 'Bu guruh kompozitsiyalari atir hidining o‘zi asosiy iste’mol belgisi bo‘lgan mahsulotlar — spirtli atirlar, tana spreylari, kremlar va losonlar uchun mo‘ljallangan. Spirtli asosda konsentratsiyani mahsulot formati belgilaydi; aralashtirilgandan keyin eritma odatda bir muddat tindiriladi va loyqalanmasligi uchun sovuqda filtrlanadi. Kosmetik asos bilan moslik va dozirovka sinov partiyasida tekshiriladi.',
    ru: 'Композиции этой группы рассчитаны на продукты, где аромат — главный потребительский признак: спиртовые духи, спреи для тела, кремы и лосьоны. В спиртовой основе концентрацию задаёт формат продукта; после смешивания раствору обычно дают выдержку и фильтруют на холоде, чтобы он не мутнел. Совместимость с косметической основой и дозировку проверяют пробной партией.',
    en: 'Compositions in this group are meant for products where the scent itself is the main selling point: alcohol-based perfumes, body sprays, creams and lotions. In an alcohol base the concentration is set by the product format; after mixing, the solution is usually left to mature and then chill-filtered so that it stays clear. Compatibility with a cosmetic base and the dosage are checked in a trial batch.',
  },
  oriental: {
    uz: 'Sharqona kompozitsiyalar (ud, ambar, baxur, mushk) sekin bug‘lanadigan og‘ir notalar — smolalar, yog‘och va vanil-balzamli komponentlar asosida quriladi. Ular teri va xonada uzoq saqlanadi, shuning uchun atirlar, parvarish vositalari va uy uchun xushbo‘ylantirgichlar (diffuzor, havo xushbo‘ylantirgichlari)da ishlatiladi. Vanilin va shunga o‘xshash komponentlar och rangli asoslarda (sovun, oq kremlar) vaqt o‘tishi bilan qorayish berishi mumkin — tayyor mahsulot rangi sinov partiyasida tekshiriladi.',
    ru: 'Восточные композиции (уд, амбра, бахур, мускус) строятся на тяжёлых, медленно испаряющихся нотах — смолах, древесине, ванильно-бальзамических компонентах. Они долго держатся на коже и в помещении, поэтому их используют в парфюмерии, средствах ухода и ароматах для дома (диффузоры, освежители воздуха). Ванилин и подобные компоненты со временем могут давать потемнение в светлых основах (мыло, белые кремы) — цвет готового продукта проверяют на пробной партии.',
    en: 'Oriental compositions (oud, amber, bakhoor, musk) are built on heavy, slowly evaporating notes — resins, woods and vanilla-balsamic materials. They last long on skin and in a room, so they are used in perfumery, personal care and home fragrance (diffusers, air fresheners). Vanillin and similar materials can cause discolouration over time in light-coloured bases (soap, white creams), so the colour of the finished product is checked in a trial batch.',
  },
  'fresh-aquatic': {
    uz: 'Yangi va suvli kompozitsiyalar (dengiz salqinligi, qirqquloq, o‘tloq o‘tlari) tozalik hissi kutiladigan mahsulotlar — dush gellari, shampunlar, uy va kir yuvish vositalari uchun odatiy tanlov. Eng yengil yuqori notalar birinchi bo‘lib bug‘lanadi, shuning uchun qizdirish bor jarayonlarda (issiq quyish, kirni quritish) hidni flakonda emas, tayyor mahsulotda baholash kerak.',
    ru: 'Свежие и акватические композиции (морская свежесть, папоротник, луговые травы) — типичный выбор для продуктов, от которых ждут ощущения чистоты: гелей для душа, шампуней, средств для дома и для стирки. Самые лёгкие верхние ноты испаряются первыми, поэтому там, где есть нагрев (горячая заливка, сушка белья), аромат оценивают не во флаконе, а на готовом изделии.',
    en: 'Fresh and aquatic compositions (marine freshness, fern, meadow herbs) are a typical choice for products expected to feel clean: shower gels, shampoos, household and laundry products. The lightest top notes evaporate first, so wherever heat is involved (hot pouring, tumble drying) the scent should be judged on the finished product rather than from the bottle.',
  },
  floral: {
    uz: 'Gulli kompozitsiyalar (atirgul, yasmin, guldastalar) sovun, krem, shampun va maishiy kimyo uchun universal guruh. Ishqoriy muhitda (sovun, kir yuvish kukunlari) va oqartiruvchili mahsulotlarda gulli komponentlarning bir qismi hidini o‘zgartirishi mumkin, shuning uchun har bir asos — sovun, gel, kukun — uchun hid alohida sinaladi, dozirovka bir retsepturadan boshqasiga to‘g‘ridan-to‘g‘ri ko‘chirilmaydi.',
    ru: 'Цветочные композиции (роза, жасмин, букеты) — универсальная группа для мыла, кремов, шампуней и бытовой химии. В щелочной среде (мыло, стиральные порошки) и в продуктах с отбеливателем часть цветочных компонентов может менять звучание, поэтому для каждой основы — мыла, геля, порошка — аромат проверяют отдельно, а не переносят дозировку из одной рецептуры в другую.',
    en: 'Floral compositions (rose, jasmine, bouquets) are a universal group for soap, creams, shampoos and household products. In alkaline systems (soap, washing powders) and in products with bleach some floral materials can change character, so the scent is tested separately in each base — soap, gel, powder — rather than carrying a dosage over from one formulation to another.',
  },
  woody: {
    uz: 'Yog‘ochli kompozitsiyalar (sandal, kedr, teri, tamaki) chuqur va turg‘un asos beradi va ko‘pincha erkaklar kosmetikasi, atirlar, soqoldan keyingi vositalar va sovunda ishlatiladi. Yog‘ochli notalar teri va matoda yaxshi saqlanadi; tiniq asoslarda (gel, shampun) kompozitsiyaning erishi tekshiriladi — kerak bo‘lsa solyubilizator qo‘shiladi.',
    ru: 'Древесные композиции (сандал, кедр, кожа, табак) дают глубокую, стойкую базу и часто используются в мужской косметике, парфюмерии, средствах после бритья и мыле. Древесные ноты хорошо держатся на коже и ткани; в прозрачных основах (гели, шампуни) проверяют растворимость композиции и при необходимости вводят солюбилизатор.',
    en: 'Woody compositions (sandalwood, cedar, leather, tobacco) give a deep, long-lasting base and are often used in men’s grooming, perfumery, aftershave products and soap. Woody notes hold well on skin and fabric; in clear bases (gels, shampoos) the solubility of the composition is checked and a solubiliser is added if needed.',
  },
  'personal-care': {
    uz: 'Shaxsiy parvarish kompozitsiyalari (sut, asal, mevalar, bolalar pudrasi, aloe) sovun, dush geli, shampun, krem va losonlar uchun mo‘ljallangan. Tiniq suvli asoslarga moyli otdushka solyubilizator (masalan, polisorbat) orqali kiritiladi, aks holda eritma loyqalanadi; sovunda ishqoriy muhit va rangning o‘zgarishi hisobga olinadi. Terida qoladigan mahsulotlar uchun dozirovka odatda yuviladiganlarga qaraganda pastroq olinadi, qo‘llash cheklovlari esa yetkazib beruvchi spetsifikatsiyasi bo‘yicha tekshiriladi.',
    ru: 'Композиции для личной гигиены (молоко, мёд, фрукты, детская пудра, алоэ) рассчитаны на мыло, гели для душа, шампуни, кремы и лосьоны. В прозрачные водные основы масляную отдушку вводят через солюбилизатор (например, полисорбат), иначе раствор мутнеет; в мыле учитывают щелочную среду и возможное изменение цвета. Для продуктов, остающихся на коже, дозировку обычно берут ниже, чем для смываемых, а ограничения по применению сверяют со спецификацией поставщика.',
    en: 'Personal-care compositions (milk, honey, fruits, baby powder, aloe) are meant for soap, shower gels, shampoos, creams and lotions. In clear water-based products an oil-soluble fragrance is added via a solubiliser (for example a polysorbate), otherwise the solution turns cloudy; in soap the alkaline medium and possible colour change are taken into account. Leave-on products usually take a lower dosage than rinse-off ones, and usage restrictions are checked against the supplier’s specification.',
  },
  'home-care': {
    uz: 'Uy uchun kompozitsiyalar (sitrus, qarag‘ay, olma, lavanda, «toza paxta») idish va pol yuvish vositalari, tozalagichlar, havo xushbo‘ylantirgichlari va diffuzorlarda ishlatiladi. Sirt faol moddalar, kislota, ishqor yoki xlorli asoslar hidning turg‘unligiga turlicha ta’sir qiladi; sitrus notalari oksidlanishga eng sezgir. Shuning uchun moslik aniq asosda va mahsulot sotiladigan qadoqda tekshiriladi.',
    ru: 'Композиции для дома (цитрус, хвоя, яблоко, лаванда, «чистый хлопок») применяют в средствах для мытья посуды и пола, очистителях, освежителях воздуха и диффузорах. Основы с ПАВ, кислотой, щёлочью или хлором по-разному влияют на стойкость аромата; цитрусовые ноты наиболее чувствительны к окислению. Поэтому совместимость проверяют в конкретной основе и в той упаковке, в которой продукт будет продаваться.',
    en: 'Home-care compositions (citrus, pine, apple, lavender, “clean cotton”) are used in dishwashing and floor cleaners, surface cleaners, air fresheners and diffusers. Bases with surfactants, acid, alkali or chlorine affect fragrance stability in different ways, and citrus notes are the most sensitive to oxidation. Compatibility is therefore checked in the actual base and in the packaging the product will be sold in.',
  },
  'fabric-care': {
    uz: 'Kir yuvish kompozitsiyalari (atirgul, nastarin, dengiz shabadasi, yumshoq paxta) kukunlar, suyuq kir yuvish vositalari va kir yumshatgichlar uchun mo‘ljallangan. Xaridor uchun vositaning o‘zi emas, yuvilib quritilgan kirning hidi ham muhim, shuning uchun hid nam va quruq matoda baholanadi. Kukunga otdushka odatda aralashtirish oxirida tayyor kukunga sepiladi, suyuq vositalarga esa asosiy komponentlardan keyin qo‘shiladi.',
    ru: 'Композиции для стирки (роза, сирень, морской бриз, мягкий хлопок) рассчитаны на стиральные порошки, жидкие средства для стирки и кондиционеры-ополаскиватели. Покупателю важен запах не только самого средства, но и белья после стирки и сушки, поэтому аромат оценивают на влажной и сухой ткани. В порошок отдушку обычно вносят распылением на готовый порошок в конце смешивания, в жидкие средства — после основных компонентов.',
    en: 'Laundry compositions (rose, lilac, sea breeze, soft cotton) are meant for washing powders, liquid detergents and fabric softeners. What matters to the buyer is not only how the product smells but how the laundry smells after washing and drying, so the scent is judged on damp and dry fabric. In powders the fragrance is usually sprayed onto the finished powder at the end of mixing; in liquids it is added after the main ingredients.',
  },
};

/** Atir kompozitsiyasi guruhi uchun texnologik izoh (boshqa kategoriya yoki noma'lum guruh → null) */
export function fragranceGroupNote(category: string, group: string, locale: Locale): string | null {
  if (category !== 'fragrances') return null;
  return FRAGRANCE_GROUP_NOTES[group]?.[locale] ?? null;
}
