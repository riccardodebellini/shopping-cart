// Types
export * from './types/cart.types';

// Context & Custom Hook
export { CartContext, CartProvider, useCart } from './context/CartContext';

// API Services
export {
  DEFAULT_API_URL,
  getProducts,
  getCategories,
  getCategoryProducts,
  getProduct,
  type FetchProductOptions,
} from './services/productApi.service';

// Utilities
export {
  calculateCartTotal,
  calculateCartCount,
  formatPrice,
  capitalizeFirstLetter,
  decodeCategoryName,
  slugify,
  unslugify,
  sleep,
} from './utils/cartUtils';
