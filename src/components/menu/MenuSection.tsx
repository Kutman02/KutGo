import type { Product } from '@/types/restaurant';
import type { MenuSection as MenuSectionData } from '@/services/restaurant';
import { ProductCard } from './ProductCard';
import { sectionId } from './sectionId';

interface MenuSectionProps {
  section: MenuSectionData;
  onOpenProduct: (product: Product) => void;
}

/** Раздел меню с «афишным» заголовком категории. */
export function MenuSection({ section, onOpenProduct }: MenuSectionProps) {
  const { category, products } = section;
  return (
    <section id={sectionId(category.id)} className="scroll-mt-28 lg:scroll-mt-24">
      <h2 className="poster mb-3 flex items-end gap-2.5 text-[28px] sm:mb-5 sm:text-4xl">
        {category.name}
        <span className="mb-0.5 font-sans text-sm font-semibold tracking-normal text-muted" aria-label={`${products.length} позиций`}>
          {products.length}
        </span>
      </h2>
      <div className="divide-y divide-line rounded-[24px] bg-surface px-4 sm:grid sm:grid-cols-2 sm:gap-x-5 sm:gap-y-8 sm:divide-y-0 sm:rounded-none sm:bg-transparent sm:px-0 md:grid-cols-3">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} fallbackEmoji={category.emoji} onOpen={onOpenProduct} />
        ))}
      </div>
    </section>
  );
}
