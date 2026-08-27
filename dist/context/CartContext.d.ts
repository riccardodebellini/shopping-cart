import React from 'react';
import { CartContextValue, CartProviderProps } from '../types/cart.types';
/** React Context for Shopping Cart State Management */
export declare const CartContext: React.Context<CartContextValue>;
/**
 * CartProvider component providing global shopping cart state, totals calculation, and action methods.
 */
export declare const CartProvider: React.FC<CartProviderProps>;
/**
 * Custom hook to consume the Shopping Cart Context.
 *
 * @throws Error if used outside of <CartProvider />
 */
export declare const useCart: () => CartContextValue;
