/**
 * AROMATIZATOR GURUHLARI — TEXNOLOGIK IZOH (mahsulot sahifasi, 01 · Qo'llanilishi).
 *
 * Nega: 354 ta aromatizator sahifasining tavsifi 3 ta kategoriya shablonidan quriladi
 * (`catalog-copy.ts`), shuning uchun sahifalar deyarli bir xil. Bu yerda har guruh
 * (19 ta) uchun shu turdagi aromatizatorlar bilan ishlashdagi UMUMIY texnologik
 * jihatlar — oziq-ovqat texnologiyasining hammaga ma'lum qoidalari.
 *
 * QOIDA: aniq GFF mahsulotining tarkibi, sertifikati, foizi yoki "kafolat" da'vosi YO'Q
 * (CLAUDE.md §4.15). Matn "odatda / qoida tariqasida" ohangida — umumiy amaliyot.
 * O‘zbek apostroflari: o‘/g‘ = U+2018, tutuq ’ = U+2019.
 */

import type { Locale } from '@/lib/taxonomy';

type Note = Record<Locale, string>;

export const FLAVOUR_GROUP_NOTES: Record<string, Note> = {
  fruit: {
    uz: 'Mevali aromatizatorlar odatda kislota bilan birga ochiladi: olma, nok yoki shaftoli ta’mi limon yoki olma kislotasi qo‘shilgan retsepturada tabiiyroq seziladi. Pishiriq va issiq quyishda uchuvchan notalarning bir qismi yo‘qoladi, shuning uchun dozani sinov partiyasida yuqori chegaraga yaqin tekshirish tavsiya etiladi.',
    ru: 'Фруктовые ароматизаторы, как правило, раскрываются вместе с кислотой: вкус яблока, груши или персика звучит естественнее в рецептуре с лимонной или яблочной кислотой. При выпечке и горячем розливе часть летучих нот теряется, поэтому дозировку стоит проверять пробной закладкой ближе к верхней границе диапазона.',
    en: 'Fruit flavours usually open up together with acid: apple, pear or peach reads more natural in a recipe that contains citric or malic acid. Baking and hot filling drive off part of the volatile top notes, so it is worth checking the dosage in a trial batch towards the upper end of the range.',
  },
  berry: {
    uz: 'Rezavor aromatizatorlar (qulupnay, malina, qora smorodina) sut asosida — yogurt, muzqaymoq, kremlarda — va jele, marmelad, ichimliklarda eng ko‘p ishlatiladi. Rang odatda alohida bo‘yoq bilan beriladi; nordon muhitda rezavor notasi yorqinroq, yog‘li va sutli muhitda esa yumshoqroq seziladi.',
    ru: 'Ягодные ароматизаторы (клубника, малина, чёрная смородина) чаще всего используют в молочной основе — йогуртах, мороженом, кремах — а также в желе, мармеладе и напитках. Цвет обычно задают отдельным красителем; в кислой среде ягодная нота звучит ярче, в жирной и молочной — мягче.',
    en: 'Berry flavours (strawberry, raspberry, blackcurrant) are most often used in dairy bases — yoghurt, ice cream, creams — and in jellies, marmalade and beverages. Colour is normally added with a separate colourant; in acidic systems the berry note reads brighter, in fatty or milky systems it comes across softer.',
  },
  citrus: {
    uz: 'Sitrus aromatizatorlari ko‘pincha sitrus efir moylari va ularning komponentlari (limonen, sitral) asosida quriladi; bu moddalar yorug‘lik, havo va issiqlikda oksidlanib, «eskirgan» nota berishi mumkin. Shuning uchun ularni salqin va qorong‘i joyda saqlash, tiniq ichimliklar uchun esa suvda eruvchan shakl yoki emulsiyani tanlash maqsadga muvofiq.',
    ru: 'Цитрусовые ароматизаторы часто строятся на цитрусовых эфирных маслах и их компонентах (лимонен, цитраль); эти вещества окисляются на свету, воздухе и при нагреве и могут давать «несвежую» ноту. Поэтому их лучше хранить в прохладном тёмном месте, а для прозрачных напитков выбирать водорастворимую форму или эмульсию.',
    en: 'Citrus flavours are often built on citrus essential oils and their components (limonene, citral); these oxidise under light, air and heat and can develop a stale note. Store them cool and dark, and for clear beverages choose a water-soluble form or an emulsion.',
  },
  tropical: {
    uz: 'Tropik aromatizatorlar (mango, ananas, kokos, marakuyya) ichimliklar, muzqaymoq, yogurt va qandolatda keng qo‘llanadi va ko‘pincha sitrus yoki sutli notalar bilan aralashmalarda ishlatiladi. Kokos notasi yog‘li asosda yaxshi saqlanadi; mango va ananas esa kislotali ichimliklarda yorqinroq ochiladi.',
    ru: 'Тропические ароматизаторы (манго, ананас, кокос, маракуйя) широко применяются в напитках, мороженом, йогуртах и кондитерских изделиях и часто работают в миксах с цитрусовыми или молочными нотами. Кокосовая нота хорошо держится в жировой основе, а манго и ананас ярче раскрываются в кислых напитках.',
    en: 'Tropical flavours (mango, pineapple, coconut, passion fruit) are widely used in beverages, ice cream, yoghurt and confectionery and often work in blends with citrus or dairy notes. A coconut note holds well in a fat base, while mango and pineapple open up best in acidic drinks.',
  },
  nut: {
    uz: 'Yong‘oqli aromatizatorlar (fundiq, bodom, pista, yeryong‘oq) shokolad, pralin, pishiriq, muzqaymoq va kremlarda ishlatiladi va qovurilgan notani kuchaytirish uchun tabiiy yong‘oq pastasi bilan birga qo‘llanishi mumkin. Tayyor mahsulot yorlig‘i uchun allergen ma’lumoti aromatizator spetsifikatsiyasi bo‘yicha tekshiriladi.',
    ru: 'Ореховые ароматизаторы (фундук, миндаль, фисташка, арахис) используют в шоколаде, пралине, выпечке, мороженом и кремах; для усиления обжаренной ноты их можно сочетать с натуральной ореховой пастой. Аллергенная информация для этикетки готового продукта сверяется по спецификации ароматизатора.',
    en: 'Nut flavours (hazelnut, almond, pistachio, peanut) are used in chocolate, praline, bakery, ice cream and creams, and can be combined with natural nut paste to strengthen the roasted note. Allergen information for the finished-product label is checked against the flavour specification.',
  },
  dairy: {
    uz: 'Sutli aromatizatorlar (sut, qaymoq, sariyog‘, pishgan sut, quyultirilgan sut) sut xomashyosini qisman almashtirganda yoki retseptura yog‘liligi kamaytirilganda «to‘liq» sutli ta’mni tiklash uchun ishlatiladi. Pishiriq, shokolad glazuri, muzqaymoq va ichimliklarda qo‘llanadi; sariyog‘ va qaymoq notasi yog‘li fazada yaxshiroq saqlanadi.',
    ru: 'Молочные ароматизаторы (молоко, сливки, сливочное масло, топлёное молоко, сгущёнка) применяют, чтобы вернуть «полный» молочный вкус при частичной замене молочного сырья или снижении жирности рецептуры. Используются в выпечке, глазури, мороженом и напитках; сливочная и масляная ноты лучше держатся в жировой фазе.',
    en: 'Dairy flavours (milk, cream, butter, baked milk, condensed milk) are used to restore a full dairy taste when part of the milk raw material is replaced or the fat content of a recipe is reduced. They are used in bakery, coatings, ice cream and beverages; butter and cream notes hold better in the fat phase.',
  },
  sweet: {
    uz: 'Shirin va desert aromatizatorlari (vanil, karamel, iriska, krem, chizkeyk) — qandolat, muzqaymoq, pishiriq va sut desertlari uchun asosiy guruh. Vanil va karamel notalari boshqa ta’mlarni yumshatadi va shirinlik tuyg‘usini oshiradi, shuning uchun ko‘pincha mevali va shokoladli aromatizatorlarga «fon» sifatida qo‘shiladi.',
    ru: 'Сладкие и десертные ароматизаторы (ваниль, карамель, ириска, крем, чизкейк) — базовая группа для кондитерских изделий, мороженого, выпечки и молочных десертов. Ванильные и карамельные ноты смягчают другие вкусы и усиливают ощущение сладости, поэтому их часто добавляют «фоном» к фруктовым и шоколадным ароматизаторам.',
    en: 'Sweet and dessert flavours (vanilla, caramel, toffee, custard, cheesecake) are the core group for confectionery, ice cream, bakery and dairy desserts. Vanilla and caramel notes round off other flavours and raise perceived sweetness, so they are often added in the background to fruit and chocolate flavours.',
  },
  chocolate: {
    uz: 'Shokolad va kakao aromatizatorlari kakao kukuni yoki glazurdagi ta’mni kuchaytirish, kakao miqdori kam bo‘lgan retsepturada esa shokolad ta’mini to‘ldirish uchun ishlatiladi. Pishiriq, glazur, to‘ldirgich, muzqaymoq va ichimliklarda qo‘llanadi; yong‘oq, karamel yoki mevali notalar bilan yaxshi uyg‘unlashadi.',
    ru: 'Шоколадные и какао-ароматизаторы используют, чтобы усилить вкус какао-порошка или глазури, а в рецептурах с пониженным содержанием какао — дополнить шоколадный профиль. Применяются в выпечке, глазурях, начинках, мороженом и напитках; хорошо сочетаются с ореховыми, карамельными и фруктовыми нотами.',
    en: 'Chocolate and cocoa flavours are used to boost the taste of cocoa powder or coatings and, in recipes with reduced cocoa content, to round out the chocolate profile. They are used in bakery, coatings, fillings, ice cream and beverages and pair well with nut, caramel and fruit notes.',
  },
  bakery: {
    uz: 'Pishiriq aromatizatorlari (pechene, tort, keks, non, solod) tayyor mahsulotga «yangi pishgan» hidni berish yoki uni kuchaytirish uchun ishlatiladi. Pechda uchuvchan notalar qisman yo‘qolgani uchun bu guruhda issiqqa chidamli shakl muhim; kukunli shakl quruq aralashmalar va un mahsulotlarida qulay.',
    ru: 'Ароматизаторы выпечки (печенье, торт, кекс, хлеб, солод) придают или усиливают запах «свежей выпечки» в готовом продукте. Поскольку в печи летучие ноты частично теряются, в этой группе важна термостойкая форма; порошковая форма удобна для сухих смесей и мучных изделий.',
    en: 'Bakery flavours (biscuit, cake, muffin, bread, malt) give or boost a freshly baked aroma in the finished product. Since volatile notes are partly lost in the oven, a heat-tolerant form matters in this group; powder forms are convenient for dry mixes and flour products.',
  },
  savoury: {
    uz: 'Tuzli va go‘shtli aromatizatorlar (go‘sht, tovuq, pishloq, qo‘ziqorin, sarimsoq, piyoz) chips, kraker, souslar, bulyon, yarim tayyor mahsulotlar va ziravor aralashmalarida ishlatiladi. Ular ko‘pincha tuz, umami komponentlari (glutamat, xamirturush ekstrakti) va ziravorlar bilan birga ishlaydi; chips uchun odatda kukunli sepma (seasoning) tarkibida qo‘llanadi.',
    ru: 'Солёные и мясные ароматизаторы (мясо, курица, сыр, грибы, чеснок, лук) применяют в чипсах, крекерах, соусах, бульонах, полуфабрикатах и приправах. Обычно они работают вместе с солью, усилителями вкуса (глутамат, дрожжевой экстракт) и специями; для чипсов их, как правило, вводят в состав порошковой посыпки.',
    en: 'Savoury and meat flavours (meat, chicken, cheese, mushroom, garlic, onion) are used in crisps, crackers, sauces, stocks, ready meals and seasonings. They usually work alongside salt, taste enhancers (glutamate, yeast extract) and spices; for crisps they are normally part of a powder seasoning.',
  },
  vegetable: {
    uz: 'Sabzavotli aromatizatorlar (pomidor, qalampir, zaytun, makkajo‘xori, sabzi) souslar, ketchup, snack sepmalari, sho‘rvalar va konservalarda tabiiy sabzavot xomashyosining ta’mini kuchaytirish yoki barqarorlashtirish uchun ishlatiladi. Termik ishlov va sterilizatsiyadan keyin ta’mni tekislash uchun sinov partiyasida tekshirish tavsiya etiladi.',
    ru: 'Овощные ароматизаторы (томат, перец, оливки, кукуруза, морковь) используют в соусах, кетчупах, снековых посыпках, супах и консервах — чтобы усилить или выровнять вкус натурального овощного сырья. Вкус после термообработки и стерилизации лучше проверить пробной партией.',
    en: 'Vegetable flavours (tomato, pepper, olive, corn, carrot) are used in sauces, ketchup, snack seasonings, soups and canned foods to boost or standardise the taste of natural vegetable raw material. The taste after heat treatment and sterilisation is best checked in a trial batch.',
  },
  'herb-spice': {
    uz: 'Ziravor va o‘t aromatizatorlari (dolchin, kardamon, qora murch, rayhon, oregano) tabiiy ziravorning ta’mini partiyadan partiyaga bir xil beradi va mikrobiologik yuk qo‘shmaydi. Souslar, go‘sht mahsulotlari, pishiriq va ichimliklarda ishlatiladi; achchiqlik (qalampir o‘tkirligi) odatda aromatizator emas, oleorezin yoki ziravorning o‘zi bilan beriladi.',
    ru: 'Ароматизаторы трав и специй (корица, кардамон, чёрный перец, базилик, орегано) дают вкус пряности стабильно от партии к партии и не добавляют микробиологической нагрузки, как молотые специи. Используются в соусах, мясных продуктах, выпечке и напитках; жгучесть перца обычно задают не ароматизатором, а олеорезином или самой специей.',
    en: 'Herb and spice flavours (cinnamon, cardamom, black pepper, basil, oregano) give a consistent spice taste from batch to batch without adding the microbial load of ground spices. They are used in sauces, meat products, bakery and beverages; pepper heat is usually delivered by an oleoresin or the spice itself, not by the flavour.',
  },
  'mint-cool': {
    uz: 'Yalpiz va sovutuvchi aromatizatorlar saqich, konfet, draje, ichimliklar va gigiyena mahsulotlarida ishlatiladi. Sovuqlik hissi asosan mentol va shunga o‘xshash sovutuvchi moddalardan keladi; ularning miqdori kuchli ta’sir qiladi, shuning uchun dozani kichik qadamlar bilan tanlash maqsadga muvofiq.',
    ru: 'Мятные и охлаждающие ароматизаторы применяют в жевательной резинке, конфетах, драже, напитках и средствах гигиены. Ощущение холода дают в основном ментол и подобные охлаждающие вещества; их количество сильно влияет на результат, поэтому дозировку лучше подбирать небольшими шагами.',
    en: 'Mint and cooling flavours are used in chewing gum, sweets, dragées, beverages and oral-care products. The cooling sensation comes mainly from menthol and similar cooling agents; their level has a strong effect, so the dosage is best adjusted in small steps.',
  },
  floral: {
    uz: 'Gulli aromatizatorlar (atirgul, yasmin, lavanda, gibiskus, kevra) sharq shirinliklari, sharbat va siroplar, choy, lukum va muzqaymoqda ishlatiladi. Gul notasi juda kuchli seziladi va oshirib yuborilsa «sovun» taassurotini beradi, shuning uchun bu guruhda doza odatda diapazonning pastki chegarasidan boshlanadi.',
    ru: 'Цветочные ароматизаторы (роза, жасмин, лаванда, гибискус, кевра) используют в восточных сладостях, шербетах и сиропах, чае, лукуме и мороженом. Цветочная нота воспринимается очень сильно и при передозировке даёт «мыльное» впечатление, поэтому в этой группе дозировку обычно начинают с нижней границы диапазона.',
    en: 'Floral flavours (rose, jasmine, lavender, hibiscus, kewra) are used in oriental sweets, sherbets and syrups, tea, Turkish delight and ice cream. A floral note is perceived very strongly and tastes soapy when overdosed, so in this group the dosage usually starts at the lower end of the range.',
  },
  beverage: {
    uz: 'Ichimlik aromatizatorlari (kola, limonad, energetik, krem-soda, kokteyllar) gazlangan va gazlanmagan ichimliklar, siroplar va kukunli ichimliklar uchun mo‘ljallangan. Tiniq ichimlikda aromatizatorning suvda erishi muhim; xira (bulutli) ko‘rinish kerak bo‘lsa, alohida emulsiya-xiralashtiruvchi ishlatiladi.',
    ru: 'Ароматизаторы для напитков (кола, лимонад, энергетик, крем-сода, коктейли) предназначены для газированных и негазированных напитков, сиропов и растворимых порошковых напитков. Для прозрачного напитка важна растворимость ароматизатора в воде; если нужна мутность, используют отдельную облачную эмульсию (замутнитель).',
    en: 'Beverage flavours (cola, lemonade, energy drink, cream soda, cocktails) are designed for carbonated and still drinks, syrups and powdered drink mixes. For a clear drink the flavour must be water-soluble; where a cloudy look is wanted, a separate clouding emulsion is used.',
  },
  alcohol: {
    uz: 'Spirtli ta’m aromatizatorlari (rom, viski, vino, shampan) ko‘pincha alkogolsiz mahsulotlarda — qandolat, shokolad to‘ldirgichlari, tortlar, muzqaymoq va alkogolsiz kokteyllarda — ichimlik notasini spirtsiz berish uchun ishlatiladi. Tayyor mahsulot yorlig‘idagi ma’lumot aromatizator spetsifikatsiyasi (erituvchi turi) bo‘yicha tekshiriladi.',
    ru: 'Ароматизаторы алкогольных напитков (ром, виски, вино, шампанское) часто применяют в безалкогольной продукции — кондитерских изделиях, начинках для шоколада, тортах, мороженом и безалкогольных коктейлях, — чтобы передать ноту напитка без спирта. Информация для этикетки готового продукта сверяется по спецификации ароматизатора (тип растворителя).',
    en: 'Alcoholic-drink flavours (rum, whisky, wine, champagne) are often used in non-alcoholic products — confectionery, chocolate fillings, cakes, ice cream and alcohol-free cocktails — to give the note of a drink without the alcohol. Label information for the finished product is checked against the flavour specification (carrier solvent).',
  },
  'tea-coffee': {
    uz: 'Choy va kofe aromatizatorlari tayyor choy va kofe ichimliklari, 3-in-1 aralashmalar, muzqaymoq, qandolat va pishiriqda ishlatiladi. Ular eriydigan kofe yoki choy ekstrakti bilan birga qo‘llanganda ichimlikka «yangi damlangan» notani qaytaradi; kukunli aralashmalar uchun quruq shakl qulay.',
    ru: 'Чайные и кофейные ароматизаторы применяют в готовых чайных и кофейных напитках, смесях 3-в-1, мороженом, кондитерских изделиях и выпечке. В сочетании с растворимым кофе или чайным экстрактом они возвращают напитку ноту «свежей заварки»; для порошковых смесей удобна сухая форма.',
    en: 'Tea and coffee flavours are used in ready-to-drink tea and coffee, 3-in-1 mixes, ice cream, confectionery and bakery. Combined with instant coffee or tea extract they bring back a freshly brewed note; a dry form is convenient for powder mixes.',
  },
  tobacco: {
    uz: 'Tamaki aromatizatorlari tamaki mahsulotlari ishlab chiqaruvchilari uchun texnik xomashyo hisoblanadi va oziq-ovqatda ishlatilmaydi. Mahsulot tarkibidagi komponentlarga oid cheklovlar mamlakat reglamentiga bog‘liq — ishlatishdan oldin spetsifikatsiyani so‘rang.',
    ru: 'Табачные ароматизаторы — техническое сырьё для производителей табачной продукции, в пищевых продуктах не применяются. Ограничения по компонентам зависят от регламента страны — перед применением запросите спецификацию.',
    en: 'Tobacco flavours are a technical raw material for tobacco-product manufacturers and are not used in food. Restrictions on components depend on national regulations — request the specification before use.',
  },
  snack: {
    uz: 'Snack aromatizatorlari (popkorn, shokoladli popkorn) popkorn, ekstrudirlangan snacklar va donli nonushtalar uchun ishlatiladi. Odatda yog‘ yoki shakar glazuri orqali qobiqqa surtiladi yoki sepma tarkibida qo‘llanadi; ekstruziyada notaning bir qismi yo‘qolgani uchun qobiqqa kiritish samaraliroq.',
    ru: 'Снековые ароматизаторы (попкорн, шоколадный попкорн) используют для попкорна, экструдированных снеков и сухих завтраков. Обычно их наносят на поверхность через масло или сахарную глазурь либо вводят в посыпку; при экструзии часть ноты теряется, поэтому нанесение на поверхность эффективнее.',
    en: 'Snack flavours (popcorn, chocolate popcorn) are used for popcorn, extruded snacks and breakfast cereals. They are usually applied to the surface via oil or a sugar glaze, or added to a seasoning; part of the note is lost during extrusion, so surface application is more efficient.',
  },
};

/** Aromatizator guruhi uchun texnologik izoh (boshqa kategoriya yoki noma'lum guruh → null) */
export function flavourGroupNote(category: string, group: string, locale: Locale): string | null {
  if (category !== 'flavours') return null;
  return FLAVOUR_GROUP_NOTES[group]?.[locale] ?? null;
}
