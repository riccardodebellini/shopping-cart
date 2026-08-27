import { CartItem } from '../types/cart.types';
/**
 * Calculates the total monetary cost of all items in the shopping cart.
 * Uses product 'prezzo' property.
 *
 * @param cartItems Array of cart items
 * @returns Total cost rounded to 2 decimal places
 */
export declare const calculateCartTotal: (cartItems: CartItem[]) => number;
/**
 * Calculates the total number of items (sum of quantities) in the shopping cart.
 *
 * @param cartItems Array of cart items
 * @returns Total quantity sum
 */
export declare const calculateCartCount: (cartItems: CartItem[]) => number;
/**
 * Formats a numeric price into a currency string (default currency symbol is '€' or '$').
 *
 * @param price Numeric price value
 * @param currency Symbol to prefix/suffix (default '€')
 * @returns Formatted currency string
 */
export declare const formatPrice: (price: number, currency?: string) => string;
