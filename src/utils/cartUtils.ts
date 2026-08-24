import { CartItem } from '../types/cart.types';

/**
 * Calculates the total monetary cost of all items in the shopping cart.
 * Uses product 'prezzo' property.
 *
 * @param cartItems Array of cart items
 * @returns Total cost rounded to 2 decimal places
 */
export const calculateCartTotal = (cartItems: CartItem[]): number => {
  const total = cartItems.reduce(
    (accumulatedTotal, item) => accumulatedTotal + item.product.prezzo * item.quantity,
    0
  );
  return Math.round(total * 100) / 100;
};

/**
 * Calculates the total number of items (sum of quantities) in the shopping cart.
 *
 * @param cartItems Array of cart items
 * @returns Total quantity sum
 */
export const calculateCartCount = (cartItems: CartItem[]): number => {
  return cartItems.reduce((accumulatedCount, item) => accumulatedCount + item.quantity, 0);
};

/**
 * Formats a numeric price into a currency string (default currency symbol is '€' or '$').
 *
 * @param price Numeric price value
 * @param currency Symbol to prefix/suffix (default '€')
 * @returns Formatted currency string
 */
export const formatPrice = (price: number, currency: string = '€'): string => {
  return `${currency}${price.toFixed(2)}`;
};
