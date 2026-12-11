import {
  createContext,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { CartItem, Currency, Product } from '@/lib/store';

interface ShopContextValue {
  items: CartItem[];
  count: number;
  /** Cart total in PKR (real Pakistan prices). */
  total: number;
  add: (product: Product, quantity?: number) => void;
  remove: (productId: string) => void;
  clear: () => void;
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  quickView: Product | null;
  setQuickView: (product: Product | null) => void;
  currency: Currency;
  setCurrency: (c: Currency) => void;
}

const ShopContext = createContext<ShopContextValue | null>(null);

export function ShopProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [quickView, setQuickView] = useState<Product | null>(null);
  const [currency, setCurrency] = useState<Currency>('PKR');

  const value = useMemo<ShopContextValue>(() => {
    const count = items.reduce((n, i) => n + i.quantity, 0);
    const total = items.reduce(
      (n, i) => n + i.quantity * Number(i.product.pkr_price ?? i.product.price),
      0
    );
    return {
      items,
      count,
      total,
      cartOpen,
      setCartOpen,
      quickView,
      setQuickView,
      currency,
      setCurrency,
      add: (product, quantity = 1) =>
        setItems((prev) => {
          const existing = prev.find((i) => i.product.id === product.id);
          if (existing) {
            return prev.map((i) =>
              i.product.id === product.id
                ? { ...i, quantity: i.quantity + quantity }
                : i
            );
          }
          return [...prev, { product, quantity }];
        }),
      remove: (productId) =>
        setItems((prev) =>
          prev
            .map((i) =>
              i.product.id === productId
                ? { ...i, quantity: i.quantity - 1 }
                : i
            )
            .filter((i) => i.quantity > 0)
        ),
      clear: () => setItems([]),
    };
  }, [items, cartOpen, quickView, currency]);

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
}

export function useShop(): ShopContextValue {
  const ctx = useContext(ShopContext);
  if (!ctx) throw new Error('useShop must be used within ShopProvider');
  return ctx;
}
