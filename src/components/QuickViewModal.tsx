import { useEffect, useState } from 'react';
import { X, Minus, Plus, ShoppingBag } from 'lucide-react';
import { categories, whatsappLink, WHATSAPP_DISPLAY } from '@/lib/store';
import { useShop } from '@/context/ShopContext';
import { PriceDisplay } from '@/components/PriceDisplay';

export function QuickViewModal() {
  const { quickView, setQuickView, add, setCartOpen, currency } = useShop();
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setQuantity(1);
    document.body.style.overflow = quickView ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [quickView]);

  if (!quickView) return null;
  const product = quickView;
  const categoryLabel =
    categories.find((c) => c.id === product.category)?.label ?? product.category;
  const unitPkr = Number(product.pkr_price ?? product.price);
  const unitUsd = Number(product.price);

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center sm:items-center"
      role="dialog"
      aria-label={`${product.name} details`}
    >
      <div
        className="absolute inset-0 bg-taupe-900/50 backdrop-blur-sm"
        onClick={() => setQuickView(null)}
      />
      <div className="relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-t-2xl bg-cream-50 shadow-2xl sm:rounded-2xl">
        <button
          onClick={() => setQuickView(null)}
          aria-label="Close"
          className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-cream-50/90 text-taupe-600 shadow transition-colors hover:bg-blush-100"
        >
          <X className="h-5 w-5" strokeWidth={1.5} />
        </button>

        <div className="grid sm:grid-cols-2">
          <img
            src={product.image_url}
            alt={product.name}
            className="aspect-square w-full object-cover sm:aspect-auto sm:h-full sm:rounded-l-2xl"
          />
          <div className="flex flex-col p-6 sm:p-8">
            <p className="text-xs tracking-widest2 uppercase text-taupe-400">
              {categoryLabel}
            </p>
            <h2 className="mt-1 font-serif text-3xl text-taupe-900">
              {product.name}
            </h2>
            {product.badge && (
              <span className="mt-3 w-fit rounded-full bg-blush-100 px-3 py-1 text-[11px] tracking-widest2 uppercase text-blush-600">
                {product.badge}
              </span>
            )}

            <div className="mt-4">
              <PriceDisplay product={product} large />
              {currency === 'PKR' && (
                <p className="mt-1 text-xs font-medium text-taupe-600">
                  COD available · 7-day exchange
                </p>
              )}
            </div>

            <p className="mt-4 text-sm leading-relaxed text-taupe-600">
              {product.description}
            </p>
            {product.details && (
              <div className="mt-4 rounded-lg bg-taupe-100/70 px-4 py-3">
                <p className="text-xs tracking-widest2 uppercase text-taupe-500">
                  Details
                </p>
                <p className="mt-1 text-sm text-taupe-700">{product.details}</p>
              </div>
            )}

            <div className="mt-6 flex items-center gap-4">
              <div className="flex items-center rounded-full border border-taupe-200 bg-white">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="flex h-9 w-9 items-center justify-center text-taupe-600 hover:text-blush-500"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="w-8 text-center text-sm">{quantity}</span>
                <button
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="flex h-9 w-9 items-center justify-center text-taupe-600 hover:text-blush-500"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>
              <p className="text-sm text-taupe-500">
                Total{' '}
                {currency === 'PKR'
                  ? `Rs ${(unitPkr * quantity).toLocaleString('en-US')}`
                  : `$${(unitUsd * quantity).toFixed(2)}`}
              </p>
            </div>

            <div className="mt-6 flex flex-col gap-3">
              <button
                onClick={() => {
                  add(product, quantity);
                  setQuickView(null);
                  setCartOpen(true);
                }}
                className="flex items-center justify-center gap-2 rounded-full bg-taupe-900 py-3 text-sm tracking-widest2 text-cream-50 uppercase transition-colors hover:bg-taupe-700"
              >
                <ShoppingBag className="h-4 w-4" strokeWidth={1.5} />
                Add to Cart
              </button>
              <a
                href={whatsappLink([{ product, quantity }], unitPkr * quantity)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-full border border-taupe-300 py-3 text-sm tracking-widest2 text-taupe-700 uppercase transition-colors hover:bg-blush-100"
              >
                Order on WhatsApp
              </a>
              <p className="text-center text-xs text-taupe-500">
                Or via WhatsApp {WHATSAPP_DISPLAY}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
