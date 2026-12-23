/**
 * Корзина хранит только ссылки на товар (id + вариант + количество).
 * Название и цена берутся из актуальных данных меню, поэтому изменения
 * цен в админке сразу отражаются и в уже собранной корзине.
 */
import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { readStorage } from '@/lib/storage';

export interface CartItem {
  /** productId::variantId — уникальная позиция */
  key: string;
  productId: string;
  variantId: string | null;
  quantity: number;
}

export interface CartState {
  items: CartItem[];
}

export const CART_STORAGE_KEY = 'cart';
const MAX_QUANTITY = 99;

export const makeCartKey = (productId: string, variantId: string | null) =>
  `${productId}::${variantId ?? ''}`;

const initialState: CartState = readStorage<CartState>(CART_STORAGE_KEY, { items: [] });

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addItem(state, action: PayloadAction<{ productId: string; variantId: string | null; quantity?: number }>) {
      const { productId, variantId, quantity = 1 } = action.payload;
      const key = makeCartKey(productId, variantId);
      const existing = state.items.find((i) => i.key === key);
      if (existing) {
        existing.quantity = Math.min(MAX_QUANTITY, existing.quantity + quantity);
      } else {
        state.items.push({ key, productId, variantId, quantity: Math.min(MAX_QUANTITY, quantity) });
      }
    },
    setQuantity(state, action: PayloadAction<{ key: string; quantity: number }>) {
      const { key, quantity } = action.payload;
      if (quantity <= 0) {
        state.items = state.items.filter((i) => i.key !== key);
        return;
      }
      const item = state.items.find((i) => i.key === key);
      if (item) item.quantity = Math.min(MAX_QUANTITY, quantity);
    },
    removeItem(state, action: PayloadAction<string>) {
      state.items = state.items.filter((i) => i.key !== action.payload);
    },
    clearCart(state) {
      state.items = [];
    },
  },
});

export const { addItem, setQuantity, removeItem, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
