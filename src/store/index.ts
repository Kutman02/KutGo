import { configureStore } from '@reduxjs/toolkit';
import { writeStorage } from '@/lib/storage';
import cartReducer, { CART_STORAGE_KEY } from './cartSlice';

export const store = configureStore({
  reducer: {
    cart: cartReducer,
  },
});

// Сохраняем корзину в localStorage при каждом изменении
let lastCart = store.getState().cart;
store.subscribe(() => {
  const cart = store.getState().cart;
  if (cart !== lastCart) {
    lastCart = cart;
    writeStorage(CART_STORAGE_KEY, cart);
  }
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
