import { discountPercent, type Product } from '@/lib/store';
import { useShop } from '@/context/ShopContext';

export function PriceDisplay({ product, large = false }: { product: Product; large?: boolean }) {
  const { currency } = useShop();

  if (currency === 'USD') {
    return (
      <p
        className={`whitespace-nowrap font-medium text-taupe-700 ${
          large ? 'font-serif text-2xl text-taupe-900' : ''
        }`}
      >
        ${Number(product.price).toFixed(2)}
      </p>
    );
  }

  const off = discountPercent(product);
  return (
    <div className={large ? '' : 'text-right'}>
      <p
        className={`whitespace-nowrap font-medium text-taupe-900 ${
          large ? 'font-serif text-2xl' : ''
        }`}
      >
        Rs {Number(product.pkr_price).toLocaleString('en-US')}
        {off !== null && (
          <span className="ml-2 rounded bg-blush-100 px-1.5 py-0.5 align-middle text-[11px] font-medium tracking-wide text-blush-600">
            {off}% OFF
          </span>
        )}
      </p>
      {off !== null && (
        <p className="whitespace-nowrap text-xs text-taupe-400 line-through">
          Rs {Number(product.pkr_was_price).toLocaleString('en-US')}
        </p>
      )}
      <p className="text-[11px] text-taupe-400">Pakistan price</p>
    </div>
  );
}
