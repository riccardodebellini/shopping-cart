import { Product } from '../types/cart.types';

/** Default public Fake Store API base endpoint */
export const DEFAULT_API_URL = 'https://fakestoreapi.com';

export interface FetchProductOptions {
  /** Custom base URL if using a custom backend or proxy */
  baseUrl?: string;
  /** Next.js revalidation window in seconds (default: 3600 seconds = 1 hour) */
  revalidate?: number;
  /** Custom request init cache strategy (e.g. 'force-cache', 'no-store') */
  cache?: RequestCache;
}

/**
 * Fetches all products from the catalog API.
 * Configured with Next.js ISR (Incremental Static Regeneration) revalidation.
 *
 * @param options Custom fetch & revalidation configuration
 * @returns Promise resolving to an array of products
 */
export const getProducts = async (options: FetchProductOptions = {}): Promise<Product[]> => {
  const { baseUrl = DEFAULT_API_URL, revalidate = 3600, cache } = options;
  const url = `${baseUrl}/products`;

  const fetchInit: RequestInit & { next?: { revalidate?: number } } = cache
    ? { cache }
    : { next: { revalidate } };

  const response = await fetch(url, fetchInit);
  if (!response.ok) {
    throw new Error(`Failed to fetch products: ${response.status} ${response.statusText}`);
  }

  const products: Product[] = await response.json();
  return products;
};

/**
 * Fetches all product category names from the API.
 * Uses Next.js force-cache caching by default.
 *
 * @param options Custom fetch & cache configuration
 * @returns Promise resolving to an array of category name strings
 */
export const getCategories = async (options: FetchProductOptions = {}): Promise<string[]> => {
  const { baseUrl = DEFAULT_API_URL, cache = 'force-cache' } = options;
  const url = `${baseUrl}/products/categories`;

  const response = await fetch(url, { cache });
  if (!response.ok) {
    throw new Error(`Failed to fetch categories: ${response.status} ${response.statusText}`);
  }

  const categories: string[] = await response.json();
  return categories;
};

/**
 * Fetches all products belonging to a specific category.
 *
 * @param categoryName Category identifier/name
 * @param options Custom fetch & revalidation configuration
 * @returns Promise resolving to an array of products in that category
 */
export const getCategoryProducts = async (
  categoryName: string,
  options: FetchProductOptions = {}
): Promise<Product[]> => {
  const { baseUrl = DEFAULT_API_URL, revalidate = 3600, cache } = options;
  const url = `${baseUrl}/products/category/${encodeURIComponent(categoryName)}`;

  const fetchInit: RequestInit & { next?: { revalidate?: number } } = cache
    ? { cache }
    : { next: { revalidate } };

  const response = await fetch(url, fetchInit);
  if (!response.ok) {
    throw new Error(
      `Failed to fetch products for category '${categoryName}': ${response.status} ${response.statusText}`
    );
  }

  const products: Product[] = await response.json();
  return products;
};

/**
 * Fetches a single product by its unique ID.
 *
 * @param id Product numeric or string ID
 * @param options Custom fetch & revalidation configuration
 * @returns Promise resolving to the matching product entity
 */
export const getProduct = async (
  id: string | number,
  options: FetchProductOptions = {}
): Promise<Product> => {
  const { baseUrl = DEFAULT_API_URL, revalidate = 3600, cache } = options;
  const url = `${baseUrl}/products/${id}`;

  const fetchInit: RequestInit & { next?: { revalidate?: number } } = cache
    ? { cache }
    : { next: { revalidate } };

  const response = await fetch(url, fetchInit);
  if (!response.ok) {
    throw new Error(`Failed to fetch product ${id}: ${response.status} ${response.statusText}`);
  }

  const product: Product = await response.json();
  return product;
};
