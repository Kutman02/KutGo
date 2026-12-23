/**
 * Доступ к данным заведения.
 * Данные лежат в `src/data/restaurant.json` и попадают в бандл при сборке.
 * Редактируются через dev-админку (/admin при `npm run dev`).
 */
import rawData from '@/data/restaurant.json';
import type { Category, Product, ProductVariant, RestaurantConfig } from '@/types/restaurant';
import { withLegalDefaults } from './legal';

export const restaurant = withLegalDefaults(rawData as RestaurantConfig);

/** Цена товара с учётом выбранного варианта. */
export function getProductPrice(product: Product, variantId?: string | null): number {
  if (product.variants.length === 0) return product.price;
  const variant = product.variants.find((v) => v.id === variantId) ?? product.variants[0];
  return variant.price;
}

/** Минимальная цена — для подписи «от 450 сом». */
export function getMinPrice(product: Product): number {
  if (product.variants.length === 0) return product.price;
  return Math.min(...product.variants.map((v) => v.price));
}

export function findVariant(product: Product, variantId?: string | null): ProductVariant | null {
  return product.variants.find((v) => v.id === variantId) ?? null;
}

export interface MenuSection {
  category: Category;
  products: Product[];
}

/** Меню, сгруппированное по категориям (пустые категории скрываются). */
export function groupMenu(config: RestaurantConfig, query = ''): MenuSection[] {
  const term = query.trim().toLowerCase();
  return config.categories
    .map((category) => ({
      category,
      products: config.products.filter(
        (p) =>
          p.categoryId === category.id &&
          (!term || p.name.toLowerCase().includes(term) || p.description.toLowerCase().includes(term)),
      ),
    }))
    .filter((section) => section.products.length > 0);
}
