import type { Product } from '@/types/restaurant';
import type { MenuSection as MenuSectionData } from '@/services/restaurant';
import { ProductCard } from './ProductCard';
import { sectionId } from './sectionId';

interface MenuSectionProps {
  section: MenuSectionData;
  onOpenProduct: (product: Product) => void;
}

export function MenuSection({ section, onOpenProduct }: MenuSectionProps) {
  const { category, products } = section;
  return (
    <section id={sectionId(category.id)} className="scroll-mt-36 lg:scroll-mt-40">
      <h2 className="mb-4 flex items-center gap-2 text-xl font-semibold sm:text-2xl">
        <span aria-hidden>{category.emoji}</span>
        {category.name}
        <span className="ml-1 text-sm font-sans font-semibold text-muted">{products.length}</span>
      </h2>
      <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 xl:grid-cols-3 2xl:grid-cols-4">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} fallbackEmoji={category.emoji} onOpen={onOpenProduct} />
        ))}
      </div>
    </section>
  );
}
