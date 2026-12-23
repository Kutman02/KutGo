import { restaurant } from '@/services/restaurant';
import type { RestaurantConfig } from '@/types/restaurant';

/** Данные заведения. Единая точка доступа для компонентов. */
export function useRestaurant(): RestaurantConfig {
  return restaurant;
}
