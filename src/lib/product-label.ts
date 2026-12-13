/**
 * Mahsulotning turli nomi: "Ароматизатор «Клубника»" / "Qulupnay aromatizatori".
 * Mahsulot title/snippet/Product JSON-LD va blogdagi "Mavzu bo'yicha pozitsiyalar"
 * — hammasi shu bitta manbadan (EN nomlarda tur allaqachon bor: "Apple Flavour").
 */

import type { Translator } from '@/i18n';

export const KIND_IN_NAME = /flavou?r|fragrance|ароматизатор|отдушк|aromatizator|otdushka/i;

export function productKindLabel(name: string, category: string, t: Translator): string {
  return KIND_IN_NAME.test(name)
    ? name
    : t('seo.product.kindName', {
        name,
        kind: t(category === 'fragrances' ? 'seo.product.kindFrag' : 'seo.product.kindFlav'),
      });
}
