import { ShoppingBag } from 'lucide-react';
import { categories, type Product } from '@/lib/store';
import { useShop } from '@/context/ShopContext';
import { PriceDisplay } from '@/components/PriceDisplay';

export function ProductCard({ product }: { product: Product }) {
  const { add, setCartOpen, setQuickView } = useShop();

  return (
    <article className="group flex flex-col">
      <div className="relative overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-taupe-100">
        <button
          onClick={() => setQuickView(product)}
          className="block w-full cursor-pointer text-left"
          aria-label={`View ${product.name}`}
        >
          <img
            src={product.image_url}
            alt={product.name}
            loading="lazy"
            className="aspect-[4/5] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
        </button>
        <div className="pointer-events-none absolute left-3 top-3 flex flex-col items-start gap-1">
          {product.badge && (
            <span className="rounded-full bg-cream-50/95 px-3 py-1 text-[11px] tracking-widest2 uppercase text-taupe-700 shadow-sm">
              {product.badge}
            </span>
          )}
          <span className="rounded-full bg-taupe-900/85 px-3 py-1 text-[11px] tracking-widest2 uppercase text-cream-50 shadow-sm">
            COD
          </span>
        </div>
        <div className="absolute inset-x-3 bottom-3 flex gap-2 opacity-0 transition-all duration-300 group-hover:opacity-100 focus-within:opacity-100 sm:inset-x-4 sm:bottom-4">
          <button
            onClick={() => setQuickView(product)}
            className="flex-1 rounded-full bg-white/95 py-2.5 text-xs tracking-widest2 text-taupe-900 uppercase shadow backdrop-blur transition-colors hover:bg-white"
          >
            Quick View
          </button>
          <button
            onClick={() => {
              add(product);
              setCartOpen(true);
            }}
            aria-label={`Add ${product.name} to cart`}
            className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-taupe-900/90 text-cream-50 shadow backdrop-blur transition-colors hover:bg-taupe-700"
          >
            <ShoppingBag className="h-4 w-4" strokeWidth={1.5} />
          </button>
        </div>
      </div>
      <div className="flex items-start justify-between gap-3 px-1 pt-3">
        <button
          onClick={() => setQuickView(product)}
          className="cursor-pointer text-left"
        >
          <h3 className="font-serif text-lg leading-tight text-taupe-900 transition-colors group-hover:text-blush-500">
            {product.name}
          </h3>
          <p className="text-xs tracking-wide uppercase text-taupe-400">
            {categories.find((c) => c.id === product.category)?.label ??
              product.category}
          </p>
        </button>
        <PriceDisplay product={product} />
      </div>
    </article>
  );
}
