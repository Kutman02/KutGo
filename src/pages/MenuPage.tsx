import { useMemo, useState } from 'react';
import type { Product } from '@/types/restaurant';
import { useRestaurant } from '@/hooks/useRestaurant';
import { useScrollSpy } from '@/hooks/useScrollSpy';
import { groupMenu } from '@/services/restaurant';
import { VenueHeader } from '@/components/menu/VenueHeader';
import { CategoryNav } from '@/components/menu/CategoryNav';
import { sectionId } from '@/components/menu/sectionId';
import { MenuSection } from '@/components/menu/MenuSection';
import { ProductDialog } from '@/components/menu/ProductDialog';
import { CartSidePanel } from '@/components/cart/CartSidePanel';
import { MobileCartBar } from '@/components/layout/MobileCartBar';
import { StoreStatusBanner } from '@/components/layout/StoreStatusBanner';
import { EmptyState } from '@/components/ui/EmptyState';

export default function MenuPage() {
  const config = useRestaurant();
  const [query, setQuery] = useState('');
  const [openProduct, setOpenProduct] = useState<Product | null>(null);

  const allSections = useMemo(() => groupMenu(config), [config]);
  const sections = useMemo(() => groupMenu(config, query), [config, query]);
  const activeSection = useScrollSpy(sections.map((s) => sectionId(s.category.id)));
  const activeCategoryId = activeSection?.replace(/^cat-/, '') ?? null;

  const openEmoji = config.categories.find((c) => c.id === openProduct?.categoryId)?.emoji ?? '🍽️';

  return (
    <div className="mx-auto flex max-w-[1320px] items-start gap-8 px-4 sm:px-6 lg:px-10">
      <div className="min-w-0 flex-1">
        <VenueHeader />
        <CategoryNav
          categories={allSections.map((s) => s.category)}
          activeId={activeCategoryId}
          query={query}
          onQueryChange={setQuery}
        />
        <StoreStatusBanner className="mt-1.5" />

        <div className="mt-6 flex flex-col gap-9 sm:gap-12">
          {sections.length === 0 ? (
            <EmptyState emoji="🔍" title={`«${query}» не нашлось`} text="Попробуйте другое название или посмотрите всё меню" />
          ) : (
            sections.map((section) => (
              <MenuSection key={section.category.id} section={section} onOpenProduct={setOpenProduct} />
            ))
          )}
        </div>
        {/* Место под плавающую кнопку корзины, чтобы она не закрывала последние блюда */}
        <div className="h-20 xl:hidden" aria-hidden />
      </div>

      <CartSidePanel />

      <ProductDialog product={openProduct} fallbackEmoji={openEmoji} onClose={() => setOpenProduct(null)} />
      <MobileCartBar />
    </div>
  );
}
