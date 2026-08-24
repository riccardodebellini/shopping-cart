# Shopping Cart (`shopping-cart`)

A clean, lightweight, headless Next.js shopping cart logic package. It provides React Context state management, customizable hooks, product API fetching services, and cart calculation utilities without any UI component dependencies.

---

## Features

- 🛒 **Headless Cart Logic**: pure state management and logic for adding, removing, updating, and clearing items.
- ⚡ **Next.js Ready**: client component friendly (`'use client'`) with Next.js fetch revalidation support for server components and API routines.
- 📐 **Fully Typed**: rich TypeScript type definitions for products, cart items, state values, and API responses.
- 🛠️ **Utility Helpers**: price formatting, total item and price calculations, category slug decoding, and more.
- 🌐 **Product API Client**: pre-configured fetch service targeting public product APIs (with support for custom base URLs).

---

## Structure

```
shopping-cart/
├── src/
│   ├── context/
│   │   └── CartContext.tsx        # CartProvider & useCart hook ('use client')
│   ├── services/
│   │   └── productApi.service.ts  # Next.js API client routines
│   ├── types/
│   │   └── cart.types.ts          # TypeScript interfaces & types
│   ├── utils/
│   │   └── cartUtils.ts           # Pure calculation & string utilities
│   └── index.ts                   # Main export barrel
├── package.json
├── tsconfig.json
└── README.md
```

---

## Quick Start

### 1. Wrap Your Next.js App with `CartProvider`

In your Next.js App Router root layout (`app/layout.tsx`):

```tsx
import { CartProvider } from 'shopping-cart';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <CartProvider>
          {children}
        </CartProvider>
      </body>
    </html>
  );
}
```

### 2. Use `useCart` in Client Components

```tsx
'use client';

import { useCart, formatPrice } from 'shopping-cart';

export function CartSummary() {
  const { cartItems, cartCount, cartTotal, removeFromCart, updateCartItemQuantity, clearCart } = useCart();

  if (cartItems.length === 0) {
    return <p>Your shopping cart is empty.</p>;
  }

  return (
    <div>
      <h2>Your Cart ({cartCount} items)</h2>
      <ul>
        {cartItems.map((item) => (
          <li key={item.product.id}>
            <span>{item.product.title}</span>
            <span>Quantity: {item.quantity}</span>
            <span>Subtotal: {formatPrice(item.product.price * item.quantity)}</span>
            <button onClick={() => updateCartItemQuantity(item.product.id, item.quantity + 1)}>+</button>
            <button onClick={() => updateCartItemQuantity(item.product.id, item.quantity - 1)}>-</button>
            <button onClick={() => removeFromCart(item.product.id)}>Remove</button>
          </li>
        ))}
      </ul>
      <p><strong>Total: {formatPrice(cartTotal)}</strong></p>
      <button onClick={clearCart}>Clear Cart</button>
    </div>
  );
}
```

### 3. Add Products to Cart

```tsx
'use client';

import { useCart, Product } from 'shopping-cart';

export function AddToCartButton({ product }: { product: Product }) {
  const { addToCart } = useCart();

  return (
    <button onClick={() => addToCart(product)}>
      Add to Cart
    </button>
  );
}
```

### 4. Fetch Products using Product API Service

In a Next.js Server Component or Server Action:

```tsx
import { getProducts, getCategories } from 'shopping-cart';

export default async function ProductsPage() {
  const products = await getProducts({ revalidate: 3600 });
  const categories = await getCategories();

  return (
    <div>
      <h1>Product Catalog</h1>
      {/* Render your custom UI components */}
    </div>
  );
}
```

---

## API Reference

### `useCart()`
Hook returning the current cart state and context actions:

| Property | Type | Description |
|---|---|---|
| `cartItems` | `CartItem[]` | Array of items currently in the cart |
| `cartTotal` | `number` | Total price of all items |
| `cartCount` | `number` | Total quantity count of items |
| `addToCart(product)` | `(product: Product) => void` | Adds product or increments quantity |
| `removeFromCart(id)` | `(productId: number) => void` | Removes product by ID |
| `updateCartItemQuantity(id, qty)` | `(productId: number, quantity: number) => void` | Updates product quantity (removes if <= 0) |
| `clearCart()` | `() => void` | Removes all items from cart |

### Utility Functions
- `calculateCartTotal(items)`: returns total rounded cost.
- `calculateCartCount(items)`: returns total item quantity.
- `formatPrice(price, currency?)`: formats number to string currency (default `$`).
- `capitalizeFirstLetter(str)` / `decodeCategoryName(category)` / `slugify(text)` / `unslugify(slug)`: string helpers.

---

## 📚 TypeDoc & GitHub Pages Documentation

This package includes **TypeDoc** for generating static API documentation.

### Generate Docs Locally

Run the following command to build the static documentation website in `./docs`:

```bash
npm run docs
```

### GitHub Pages Deployment

A GitHub Actions workflow is included at `.github/workflows/deploy-docs.yml`.

To deploy to GitHub Pages:
1. Push your repository to GitHub (`main` or `master` branch).
2. Go to **Settings > Pages** in your GitHub repository.
3. Set **Source** to **GitHub Actions**.
4. The documentation will automatically build and publish on every push!

---

## License

MIT

