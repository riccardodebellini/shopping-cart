# Shopping Cart (`shopping-cart`)

A clean, lightweight, headless Next.js shopping cart logic package. It provides React Context state management, customizable hooks, and cart calculation utilities without any UI or external API dependencies.

---

## Features

- 🛒 **Headless Cart Logic**: pure state management for adding, removing, updating, and clearing cart items.
- ⚡ **Next.js Ready**: client component friendly (`'use client'`).
- 📐 **DB Aligned Product Model**: matching PostgreSQL/DB schema (`id: string` (UUID), `nome: string`, `prezzo: number`, `tags: string[]`, `lista_taglie: string`).
- 🏷️ **Variant/Size Support**: optional size variant management for items added to cart (`selectedSize`).
- 🛠️ **Utility Helpers**: price formatting (`formatPrice`), total count (`calculateCartCount`), and total cost (`calculateCartTotal`) calculations.

---

## Structure

```
shopping-cart/
├── src/
│   ├── context/
│   │   └── CartContext.tsx        # CartProvider & useCart hook ('use client')
│   ├── types/
│   │   └── cart.types.ts          # Product, CartItem, CartContextValue interfaces
│   ├── utils/
│   │   └── cartUtils.ts           # Cart calculation utilities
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
    return <p>Il tuo carrello è vuoto.</p>;
  }

  return (
    <div>
      <h2>Carrello ({cartCount} articoli)</h2>
      <ul>
        {cartItems.map((item) => (
          <li key={`${item.product.id}-${item.selectedSize ?? ''}`}>
            <span>{item.product.nome}</span>
            {item.selectedSize && <span> (Taglia: {item.selectedSize})</span>}
            <span>Quantità: {item.quantity}</span>
            <span>Totale: {formatPrice(item.product.prezzo * item.quantity)}</span>
            <button onClick={() => updateCartItemQuantity(item.product.id, item.quantity + 1, item.selectedSize)}>+</button>
            <button onClick={() => updateCartItemQuantity(item.product.id, item.quantity - 1, item.selectedSize)}>-</button>
            <button onClick={() => removeFromCart(item.product.id, item.selectedSize)}>Rimuovi</button>
          </li>
        ))}
      </ul>
      <p><strong>Totale: {formatPrice(cartTotal)}</strong></p>
      <button onClick={clearCart}>Svuota Carrello</button>
    </div>
  );
}
```

### 3. Add Products to Cart

```tsx
'use client';

import { useCart, Product } from 'shopping-cart';

export function AddToCartButton({ product, size }: { product: Product; size?: string }) {
  const { addToCart } = useCart();

  return (
    <button onClick={() => addToCart(product, size)}>
      Aggiungi al Carrello
    </button>
  );
}
```

---

## Data Model

```typescript
export interface Product {
  id: string;          // UUID
  nome: string;        // Name
  prezzo: number;      // Numeric price
  tags?: string[];     // Array of tag UUIDs
  lista_taglie?: string; // Text size list (e.g. "L, M, S, XL, XS")
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedSize?: string;
}
```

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

---

## 👤 Credits & Attribution

- **Original Author & Maintainer**: [Riccardo Debellini](https://github.com/riccardodebellini)
- **Development**: Originally designed by Riccardo Debellini and extracted, refactored, and documented primarily with AI assistance.

---

## License

MIT

