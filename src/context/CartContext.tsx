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
 * Helper to check if two cart items represent the same product variant (matching ID & size)
 */
const isSameCartItem = (item: CartItem, productId: string, selectedSize?: string): boolean => {
  return item.product.id === productId && item.selectedSize === selectedSize;
};

/**
 * CartProvider component providing global shopping cart state, totals calculation, and action methods.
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
   * Adds a product to the cart with optional size selection.
   * Increments quantity if matching product ID and size already exist.
   */
  const addToCart = (product: Product, selectedSize?: string) => {
    setCartItems((prevItems) => {
      const existingIndex = prevItems.findIndex((item) =>
        isSameCartItem(item, product.id, selectedSize)
      );

      if (existingIndex !== -1) {
        const updated = [...prevItems];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + 1,
        };
        return updated;
      }

      return [...prevItems, { product, quantity: 1, selectedSize }];
    });
  };

  /**
   * Removes a product from the cart by its product UUID (and optional selected size).
   */
  const removeFromCart = (productId: string, selectedSize?: string) => {
    setCartItems((prevItems) =>
      prevItems.filter((item) => !isSameCartItem(item, productId, selectedSize))
    );
  };

  /**
   * Updates quantity of a specific item in the cart.
   * If quantity <= 0, item is automatically removed.
   */
  const updateCartItemQuantity = (productId: string, quantity: number, selectedSize?: string) => {
    if (quantity <= 0) {
      removeFromCart(productId, selectedSize);
      return;
    }

    setCartItems((prevItems) => {
      const existingIndex = prevItems.findIndex((item) =>
        isSameCartItem(item, productId, selectedSize)
      );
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
   * Clears all items from the cart.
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
 * Custom hook to consume the Shopping Cart Context.
 *
 * @throws Error if used outside of <CartProvider />
 */
export const useCart = (): CartContextValue => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a <CartProvider /> component.');
  }
  return context;
};
