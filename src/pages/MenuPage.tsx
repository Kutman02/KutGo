import { useMemo, useState } from 'react';
import type { Product } from '@/types/restaurant';
import { useRestaurant } from '@/hooks/useRestaurant';
import { useScrollSpy } from '@/hooks/useScrollSpy';
import { groupMenu } from '@/services/restaurant';
import { RestaurantHero } from '@/components/menu/RestaurantHero';
import { CategoryNav } from '@/components/menu/CategoryNav';
import { sectionId } from '@/components/menu/sectionId';
import { MenuSection } from '@/components/menu/MenuSection';
import { PopularRow } from '@/components/menu/PopularRow';
import { ProductDialog } from '@/components/menu/ProductDialog';
import { CartSidePanel } from '@/components/cart/CartSidePanel';
import { MobileCartBar } from '@/components/layout/MobileCartBar';
import { EmptyState } from '@/components/ui/EmptyState';

export default function MenuPage() {
  const config = useRestaurant();
  const [query, setQuery] = useState('');
  const [openProduct, setOpenProduct] = useState<Product | null>(null);

  const sections = useMemo(() => groupMenu(config, query), [config, query]);
  const popular = useMemo(() => config.products.filter((p) => p.popular && p.available), [config.products]);
  const activeSection = useScrollSpy(sections.map((s) => sectionId(s.category.id)));
  const activeCategoryId = activeSection?.replace(/^cat-/, '') ?? null;

  const openEmoji = config.categories.find((c) => c.id === openProduct?.categoryId)?.emoji ?? '🍽️';

  return (
    <div className="mx-auto max-w-7xl px-4 pt-4 sm:px-6 sm:pt-6 lg:px-8">
      <RestaurantHero />

      <div className="mt-6 flex items-start gap-8">
        <div className="min-w-0 flex-1">
          <CategoryNav
            categories={groupMenu(config).map((s) => s.category)}
            activeId={activeCategoryId}
            query={query}
            onQueryChange={setQuery}
          />

          <div className="mt-6 flex flex-col gap-10">
            {!query && <PopularRow products={popular} onOpen={setOpenProduct} />}

            {sections.length === 0 ? (
              <EmptyState emoji="🔍" title="Ничего не нашли" text={`По запросу «${query}» блюд нет. Попробуйте другое название.`} />
            ) : (
              sections.map((section) => (
                <MenuSection key={section.category.id} section={section} onOpenProduct={setOpenProduct} />
              ))
            )}
          </div>
        </div>

        <CartSidePanel />
      </div>

      <ProductDialog product={openProduct} fallbackEmoji={openEmoji} onClose={() => setOpenProduct(null)} />
      <MobileCartBar />
    </div>
  );
}
