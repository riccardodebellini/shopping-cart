/**
 * Product entity reflecting the database schema.
 */
export interface Product {
    /** Unique UUID identifier from DB */
    id: string;
    /** Product name ('nome' text column in DB) */
    nome: string;
    /** Product price ('prezzo' numeric column in DB) */
    prezzo: number;
    /** Array of tag UUIDs ('tags' uuid[] column in DB) */
    tags?: string[];
    /** Size options list string ('lista_taglie' text column in DB, e.g. "L, M, S, XL, XS, XXL") */
    lista_taglie?: string;
}
/**
 * Item stored inside the shopping cart.
 */
export interface CartItem {
    /** Full product details */
    product: Product;
    /** Quantity of this item in cart */
    quantity: number;
    /** Selected size variant if applicable */
    selectedSize?: string;
}
/**
 * Interface defining Shopping Cart Context value and action methods.
 */
export interface CartContextValue {
    /** List of cart items */
    cartItems: CartItem[];
    /** Total cost of all items in cart */
    cartTotal: number;
    /** Total item count in cart */
    cartCount: number;
    /**
     * Adds a product to the cart. If product with matching ID and selectedSize already exists, increments quantity.
     * @param product Product entity to add
     * @param selectedSize Optional size selection string
     */
    addToCart: (product: Product, selectedSize?: string) => void;
    /**
     * Removes a product from the cart by ID (and optional size).
     * @param productId Unique product UUID
     * @param selectedSize Optional size selection
     */
    removeFromCart: (productId: string, selectedSize?: string) => void;
    /**
     * Updates quantity for a specific item in the cart. Removes item if quantity <= 0.
     * @param productId Unique product UUID
     * @param quantity New quantity target
     * @param selectedSize Optional size selection
     */
    updateCartItemQuantity: (productId: string, quantity: number, selectedSize?: string) => void;
    /**
     * Clears all items from the cart.
     */
    clearCart: () => void;
}
/**
 * Props for CartProvider component.
 */
export interface CartProviderProps {
    /** React child elements */
    children: React.ReactNode;
    /** Optional initial cart items array */
    initialItems?: CartItem[];
    /** Optional callback invoked whenever cart state changes */
    onCartChange?: (items: CartItem[]) => void;
}
