import { createSelector } from '@reduxjs/toolkit';
import { RootState } from '../index';

// Basic selectors
export const selectCartItems = (state: RootState) => state.cart.items;
export const selectCartUserId = (state: RootState) => state.cart.userId;

// Memoized selectors for performance
export const selectCartItemsCount = createSelector(
  [selectCartItems],
  (items) => items.reduce((total, item) => total + item.quantity, 0)
);

export const selectCartSubtotal = createSelector(
  [selectCartItems],
  (items) => items.reduce((total, item) => total + (item.price * item.quantity), 0)
);

export const selectCartTax = createSelector(
  [selectCartSubtotal],
  (subtotal) => subtotal * 0.08 // 8% tax
);

export const selectCartShipping = createSelector(
  [selectCartSubtotal],
  (subtotal) => subtotal > 500 ? 0 : 29.99 // Free shipping over $500
);

export const selectCartTotal = createSelector(
  [selectCartSubtotal, selectCartTax, selectCartShipping],
  (subtotal, tax, shipping) => subtotal + tax + shipping
);

export const selectCartItemById = createSelector(
  [selectCartItems, (state: RootState, itemId: number) => itemId],
  (items, itemId) => items.find(item => item.id === itemId)
);

export const selectIsItemInCart = createSelector(
  [selectCartItems, (state: RootState, itemId: number) => itemId],
  (items, itemId) => items.some(item => item.id === itemId)
);
