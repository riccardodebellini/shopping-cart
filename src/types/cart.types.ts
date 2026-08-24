/**
 * Represents a single product entity from the store/catalog API.
 */
export interface Product {
  /** Unique product identifier */
  id: number;
  /** Name/Title of the product */
  title: string;
  /** Unit price of the product */
  price: number;
  /** Detailed description of the product */
  description: string;
  /** Category name the product belongs to */
  category: string;
  /** Image URL representing the product */
  image: string;
  /** Optional product rating object */
  rating?: {
    rate: number;
    count: number;
  };
}

/**
 * Represents an item stored inside the shopping cart.
 */
export interface CartItem {
  /** The full product details associated with this item */
  product: Product;
  /** The quantity of this product currently in the cart */
  quantity: number;
}

/**
 * Interface defining the shape of the Shopping Cart Context value and actions.
 */
export interface CartContextValue {
  /** List of all items currently in the shopping cart */
  cartItems: CartItem[];
  
  /** Total monetary value of all items in the cart */
  cartTotal: number;
  
  /** Total count of items in the cart (sum of quantities) */
  cartCount: number;
  
  /**
   * Adds a product to the cart. If the product already exists, increments its quantity by 1.
   * @param product Product to add
   */
  addToCart: (product: Product) => void;
  
  /**
   * Removes a product entirely from the cart by its ID.
   * @param productId ID of the product to remove
   */
  removeFromCart: (productId: number) => void;
  
  /**
   * Updates the quantity of a specific product in the cart.
   * If quantity is less than or equal to 0, the item is removed.
   * @param productId ID of the product to update
   * @param quantity New quantity target
   */
  updateCartItemQuantity: (productId: number, quantity: number) => void;
  
  /**
   * Clears all items from the shopping cart.
   */
  clearCart: () => void;
}

/**
 * Props for the CartProvider component.
 */
export interface CartProviderProps {
  /** React children elements wrapped by the provider */
  children: React.ReactNode;
  
  /** Optional initial cart items array */
  initialItems?: CartItem[];
  
  /** Optional callback invoked whenever the cart content changes */
  onCartChange?: (items: CartItem[]) => void;
}
