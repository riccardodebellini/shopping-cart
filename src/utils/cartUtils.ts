import { CartItem } from '../types/cart.types';

/**
 * Calculates the total monetary cost of all items in the shopping cart.
 *
 * @param cartItems Array of cart items
 * @returns Total cost rounded to 2 decimal places
 */
export const calculateCartTotal = (cartItems: CartItem[]): number => {
  const total = cartItems.reduce(
    (accumulatedTotal, item) => accumulatedTotal + item.product.price * item.quantity,
    0
  );
  return Math.round(total * 100) / 100;
};

/**
 * Calculates the total number of physical items (sum of quantities) in the shopping cart.
 *
 * @param cartItems Array of cart items
 * @returns Total quantity sum
 */
export const calculateCartCount = (cartItems: CartItem[]): number => {
  return cartItems.reduce((accumulatedCount, item) => accumulatedCount + item.quantity, 0);
};

/**
 * Formats a numeric price into a currency string (default currency symbol is '$').
 *
 * @param price Numeric price value
 * @param currency Symbol to prefix (default '$')
 * @returns Formatted currency string
 */
export const formatPrice = (price: number, currency: string = '$'): string => {
  return `${currency}${price.toFixed(2)}`;
};

/**
 * Capitalizes the first letter of a string.
 *
 * @param str Input string
 * @returns String with initial letter capitalized
 */
export const capitalizeFirstLetter = (str: string): string => {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1);
};

/**
 * Decodes URI component and capitalizes the first letter (useful for category URL route decoding).
 *
 * @param categoryName Encoded category string
 * @returns Decoded and capitalized category string
 */
export const decodeCategoryName = (categoryName: string): string => {
  return capitalizeFirstLetter(decodeURIComponent(categoryName));
};

/**
 * Converts a string into a URL-friendly slug.
 *
 * @param text Input text string
 * @returns Lowercase hyphen-separated slug
 */
export const slugify = (text: string): string => {
  return text.toLowerCase().trim().replace(/\s+/g, '-');
};

/**
 * Converts a URL slug back to space-separated words.
 *
 * @param slug Hyphen-separated slug string
 * @returns Space-separated word string
 */
export const unslugify = (slug: string): string => {
  return slug.replace(/-/g, ' ');
};

/**
 * Async delay execution helper function.
 *
 * @param ms Delay duration in milliseconds
 */
export const sleep = (ms: number): Promise<void> => {
  return new Promise((resolve) => setTimeout(resolve, ms));
};
