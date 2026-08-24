'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { CartItem, Product, CartContextValue, CartProviderProps } from '../types/cart.types';
import { calculateCartTotal, calculateCartCount } from '../utils/cartUtils';

/** Default placeholder context value */
const defaultContextValue: CartContextValue = {
  cartItems: [],
  cartTotal: 0,
  cartCount: 0,
  addToCart: () => {},
  removeFromCart: () => {},
  updateCartItemQuantity: () => {},
  clearCart: () => {},
};

/** React Context for Shopping Cart State Management */
export const CartContext = createContext<CartContextValue>(defaultContextValue);

/**
 * CartProvider component that wraps application components and provides global
 * shopping cart state management, calculations, and manipulation methods.
 *
 * @example
 * ```tsx
 * import { CartProvider } from 'shopping-cart';
 *
 * export default function RootLayout({ children }: { children: React.ReactNode }) {
 *   return (
 *     <CartProvider>
 *       {children}
 *     </CartProvider>
 *   );
 * }
 * ```
 */
export const CartProvider: React.FC<CartProviderProps> = ({
  children,
  initialItems = [],
  onCartChange,
}) => {
  const [cartItems, setCartItems] = useState<CartItem[]>(initialItems);

  // Trigger optional callback whenever cart items change
  useEffect(() => {
    if (onCartChange) {
      onCartChange(cartItems);
    }
  }, [cartItems, onCartChange]);

  /**
   * Adds a product to the cart.
   * If item already exists in cart, increases its quantity by 1.
   * Otherwise, appends new item with quantity 1.
   */
  const addToCart = (product: Product) => {
    setCartItems((prevItems) => {
      const existingIndex = prevItems.findIndex((item) => item.product.id === product.id);

      if (existingIndex !== -1) {
        const updated = [...prevItems];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + 1,
        };
        return updated;
      }

      return [...prevItems, { product, quantity: 1 }];
    });
  };

  /**
   * Removes a product from the cart by its unique product ID.
   */
  const removeFromCart = (productId: number) => {
    setCartItems((prevItems) => prevItems.filter((item) => item.product.id !== productId));
  };

  /**
   * Updates quantity of a specific item in the cart.
   * If quantity <= 0, item is automatically removed from the cart.
   */
  const updateCartItemQuantity = (productId: number, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }

    setCartItems((prevItems) => {
      const existingIndex = prevItems.findIndex((item) => item.product.id === productId);
      if (existingIndex === -1) return prevItems;

      const updated = [...prevItems];
      updated[existingIndex] = {
        ...updated[existingIndex],
        quantity,
      };
      return updated;
    });
  };

  /**
   * Clears all items from the shopping cart state.
   */
  const clearCart = () => {
    setCartItems([]);
  };

  // Computed totals
  const cartTotal = calculateCartTotal(cartItems);
  const cartCount = calculateCartCount(cartItems);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        cartTotal,
        cartCount,
        addToCart,
        removeFromCart,
        updateCartItemQuantity,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

/**
 * Custom hook to consume the Shopping Cart Context within any React Client Component.
 *
 * @throws Error if used outside of a <CartProvider />
 * @returns CartContextValue containing cartItems, cartTotal, cartCount, and action methods.
 *
 * @example
 * ```tsx
 * 'use client';
 * import { useCart } from 'shopping-cart';
 *
 * export function CartSummary() {
 *   const { cartCount, cartTotal, clearCart } = useCart();
 *   return (
 *     <div>
 *       <span>Items: {cartCount}</span>
 *       <span>Total: ${cartTotal}</span>
 *       <button onClick={clearCart}>Clear</button>
 *     </div>
 *   );
 * }
 * ```
 */
export const useCart = (): CartContextValue => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a <CartProvider /> component.');
  }
  return context;
};
