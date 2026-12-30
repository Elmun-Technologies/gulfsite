/**
 * MAQOLA → KATALOG POZITSIYALARI (ichki havola, 2026-12-13)
 * ----------------------------------------------------------------
 * 40 ta maqoladan 38 tasi mahsulot sahifalariga havola bermasdi: "vanilin" maqolasi
 * 12 ta vanil pozitsiyasiga, "sitrus" maqolasi limon/laym sahifalariga olib bormasdi,
 * mahsulot sahifasidagi "Mavzu bo'yicha maqolalar" esa faqat guruh/kategoriya
 * havolasiga tayanardi. Bu xarita ikkala yo'nalishni ham beradi:
 *   - maqola sahifasi → "Mavzu bo'yicha pozitsiyalar" (shu ro'yxat);
 *   - mahsulot sahifasi → shu mahsulotni ko'rsatgan maqola birinchi (`articlesLinkingTo`).
 * Faqat katalogdagi haqiqiy slug'lar (yashirilgani sahifada chiqmaydi); umumiy
 * mavzudagi maqolalar (turlar, doza, halol, saqlash, buyurtma) ro'yxatda YO'Q.
 * Tartib — maqola mavzusiga yaqinligi bo'yicha. Maks. 6 ta.
 */

export const ARTICLE_PRODUCTS: Readonly<Record<string, readonly string[]>> = {
  'pishiriq-uchun-aromatizator-qanday-tanlanadi': ['vanilla', 'biscuit', 'muffin', 'cake', 'cinnamon-pie', 'apple-pie'],
  'tam-va-hid-aromatizator-va-atir-farqi': ['strawberry', 'strawberry-home', 'peach', 'peach-2', 'lemon', 'lemon-fresh'],
  'vanilin-va-vanil-ekstrakti-farqi': ['vanilla', 'vanilla-premium', 'bourbon-vanilla', 'french-vanilla', 'vanilla-creamy', 'vanilla-custard'],
  'ichimliklar-uchun-aromatizator': ['lemonade', 'cola', 'energy', 'mojito', 'tonic-water', 'orange'],
  'yuvish-vositalari-uchun-otdushka': ['freshness', 'ocean-breeze', 'cotton-soft', 'lavender-fabric', 'lemon-fresh', 'alpine-air'],
  'gosht-va-kolbasa-uchun-aromatizator': ['beef', 'chicken', 'smoke', 'bacon', 'black-pepper', 'garlic'],
  'sut-mahsulotlari-uchun-aromatizator': ['yogurt', 'peach-yogurt', 'condensed-milk', 'baked-milk', 'cream', 'strawberry'],
  'qandolat-uchun-aromatizator-tanlash': ['caramel', 'chocolate', 'strawberry', 'cherry', 'toffee', 'peppermint'],
  'snack-va-chips-uchun-aromatizator': ['cheese', 'sour-cream', 'bbq', 'onion', 'mushroom', 'popcorn'],
  'sous-va-mayonez-uchun-aromatizator': ['mustard', 'garlic', 'ketchup', 'caesar-sauce', 'dill', 'tomato'],
  'kosmetika-uchun-atir-kompozitsiyasi': ['aloe-vera', 'coconut-milk', 'vanilla-shea', 'baby-powder', 'green-tea-care', 'white-musk'],
  'choy-va-kofe-uchun-aromatizator': ['black-tea', 'green-tea', 'earl-grey', 'coffee', 'cappuccino', 'matcha'],
  'sport-ozuqasi-va-baa-uchun-aromatizator': ['chocolate', 'vanilla-creamy', 'strawberry', 'cocoa', 'caramel', 'coffee'],
  'mevali-va-rezavor-aromatizatorlar': ['strawberry', 'raspberry', 'cherry', 'apple', 'peach', 'black-currant'],
  'shokolad-va-kakao-aromatizatori': ['chocolate', 'dark-chocolate', 'milk-chocolate', 'white-chocolate', 'cocoa', 'chocolate-hazelnut'],
  'sitrus-aromatizatorlari-limon-apelsin-laym': ['lemon', 'lime', 'orange', 'mandarin', 'grapefruit', 'bergamot'],
  'yalpiz-va-mentol-aromatizatorlari': ['peppermint', 'spearmint', 'menthol', 'mint', 'eucalyptus', 'ice'],
  'tropik-aromatizatorlar-mango-kokos': ['mango', 'coconut', 'pineapple', 'passion-fruit', 'papaya', 'pinacolada'],
  'muzqaymoq-uchun-aromatizator-tanlash': ['vanilla-ice-cream', 'kulfi', 'milk', 'pistachio', 'strawberry-cream', 'cooked-condensed-milk'],
  'sovun-uchun-atir-kompozitsiyasi': ['honey-2', 'milk-2', 'aloe-vera', 'peach-2', 'strawberry-cream-care', 'cucumber'],
  'karamel-va-iris-aromatizatorlari': ['caramel', 'salt-caramel', 'milk-caramel', 'toffee', 'creamy-toffee', 'butterscotch'],
  'gulli-aromatizatorlar-atirgul-kevra-yasmin': ['rose', 'kewra', 'jasmine', 'lavender', 'hibiscus', 'violet'],
  'rom-konyak-amaretto-aromatizatorlari': ['rum', 'cognac-brandy', 'amaretto', 'irish-cream', 'whisky', 'limoncello'],
  'ziravor-aromatizatorlari-dolchin-kardamon-zanjabil': ['cinnamon', 'cardamom', 'ginger', 'nutmeg', 'anise', 'saffron'],
  'qaymoq-va-sariyog-aromatizatorlari': ['cream', 'fresh-cream', 'butter', 'ghee', 'sour-cream', 'butter-vanilla'],
  'kompot-va-murabbo-uchun-aromatizator': ['apple-compote', 'cherry', 'apricot', 'quince', 'raspberry', 'strawberry'],
  'havo-xushboylagich-va-diffuzor-uchun-otdushka': ['bakhoor', 'amber-oud-home', 'ocean-fresh', 'lavender-fields', 'clean-cotton', 'citrus-burst'],
  'sabzavot-aromatizatorlari-pomidor-qalampir-zaytun': ['tomato', 'red-pepper', 'jalapeno', 'olive', 'corn', 'carrot'],
  'pishloq-aromatizatorlari-chedder-gauda-motsarella': ['cheddar-cheese', 'cheese-gouda', 'cheese-mozzarella', 'four-cheese', 'cream-cheese', 'cheese'],
  'aroma-kimyoviy-moddalar-atir-ishlab-chiqarish-uchun': ['exotic-amber', 'white-musk', 'captivating-musk', 'citrus-noir', 'oud-royal'],
  'kola-limonad-krem-soda-kvas-aromatizatorlari': ['cola', 'cola-emulsion', 'cream-soda', 'kvass', 'lemonade', 'cherry-cola'],
  'sharqona-atir-kompozitsiyalari-ud-ambar-baxur': ['oud-royal', 'amber-nights', 'bakhoor', 'oriental-orchid', 'amber-oud-home', 'exotic-amber'],
  'bubble-gum-paxta-qand-marshmallow-aromatizatorlari': ['bubble-gum', 'cotton-candy', 'marshmallow', 'sweet-gum', 'gum-royal', 'tutti-frutti'],
  'atir-kompozitsiyalari-yogochli-dengiz-gulli': ['sandal-supreme', 'cashmere-wood', 'ocean-rush', 'aqua-lily', 'wild-fern', 'velvet-rose'],
  'yongoq-aromatizatorlari-funduk-pista-bodom': ['hazelnut', 'pistachio', 'almond', 'walnut', 'peanut', 'cashewnut'],
  'bulyon-shorva-va-lapsha-uchun-aromatizator': ['chicken', 'beef', 'lamb', 'mushroom', 'fried-onion', 'garlic'],
  'energetik-ichimlik-va-kokteyl-aromatizatorlari': ['energy', 'energy-red-bull', 'mojito', 'blueberry-magarita', 'ginger-ale', 'grenadine'],
  'desert-aromatizatorlari-chizkeyk-tiramisu-krem-bryule': ['cheesecake', 'tiramisu', 'creme-brulee', 'vanilla-custard', 'blueberry-cheesecake', 'kulfi'],
  'qovun-va-tarvuz-aromatizatorlari': ['melon', 'melon-honey-dew', 'melon-cantaloupe', 'musk-melon', 'watermelon', 'sweet-watermelon'],
  'sut-va-quyultirilgan-sut-aromatizatorlari': ['condensed-milk', 'cooked-condensed-milk', 'baked-milk', 'cooked-milk', 'fresh-milk', 'milk'],
  'asal-holva-va-zarang-aromatizatorlari': ['honey', 'halva', 'maple', 'sesame', 'peanut', 'toffee-and-pistachio'],
  'uzum-anor-va-tut-aromatizatorlari': ['grape', 'white-grape', 'black-grape', 'grape-concord', 'pomegranate', 'mulberry'],
  'pechene-tort-va-solod-aromatizatorlari': ['biscuit', 'lotus-biscuit', 'marie', 'red-velvet', 'malt', 'bread'],
  'sirop-va-topping-uchun-aromatizator': ['salt-caramel', 'hazelnut', 'french-vanilla', 'irish-coffee', 'chocolate-hazelnut', 'grenadine'],
  'tutun-barbekyu-va-bekon-aromatizatorlari': ['smoke', 'bbq', 'bacon', 'turkey-bacon', 'turkey-ham', 'cheese'],
  'otli-aromatizatorlar-ukrop-rayhon-oregano': ['dill', 'basil', 'oregano', 'rosemary', 'provence-herbs', 'cilantro'],
  'qulupnay-aromatizatori-tanlash': ['strawberry', 'ripe-strawberry', 'wild-strawberry', 'strawberry-cream', 'white-strawberry', 'strawberry-sweet'],
  'olcha-va-gilos-aromatizatorlari': ['cherry', 'sour-cherry', 'sweet-cherry', 'cherry-cheesecake', 'cherry-cola', 'cococherry'],
  'olma-nok-va-behi-aromatizatorlari': ['apple', 'green-apple', 'red-apple', 'pear', 'pear-duchess', 'quince'],
  'shaftoli-orik-va-olxori-aromatizatorlari': ['peach', 'white-peach', 'melba-peach', 'apricot', 'peach-apricot', 'plum'],
};

/** Maqola ko'rsatgan mahsulot yo'llari (`/catalog/<slug>`, til prefiksisiz) */
export function articleProductPaths(slug: string): string[] {
  return (ARTICLE_PRODUCTS[slug] ?? []).map((s) => `/catalog/${s}`);
}
