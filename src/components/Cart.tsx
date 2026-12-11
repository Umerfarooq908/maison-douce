import { useEffect, useState } from 'react';
import {
  ShoppingBag,
  X,
  Minus,
  Plus,
  Trash2,
  Check,
} from 'lucide-react';
import { useShop } from '@/context/ShopContext';
import {
  placeOrder,
  whatsappLink,
  WHATSAPP_DISPLAY,
} from '@/lib/store';
import { PaymentsDeliveryReturns } from '@/components/PaymentsDeliveryReturns';

const PAYMENT_METHODS = [
  'Cash on Delivery (COD)',
  'Bank Transfer',
  'Easypaisa',
  'JazzCash',
  'Card',
  'PayPal',
];

export function CartDrawer({ onCheckout }: { onCheckout: () => void }) {
  const {
    items,
    total,
    cartOpen,
    setCartOpen,
    add,
    remove,
    count,
    currency,
  } = useShop();

  useEffect(() => {
    document.body.style.overflow = cartOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [cartOpen]);

  return (
    <>
      <button
        onClick={() => setCartOpen(true)}
        aria-label="Open cart"
        className="relative flex h-10 w-10 items-center justify-center rounded-full text-taupe-700 transition-colors hover:bg-blush-100"
      >
        <ShoppingBag className="h-5 w-5" strokeWidth={1.5} />
        {count > 0 && (
          <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-blush-400 px-1 text-[10px] font-medium text-white">
            {count}
          </span>
        )}
      </button>

      <div
        className={`fixed inset-0 z-50 transition-opacity duration-300 ${
          cartOpen ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
        aria-hidden={!cartOpen}
      >
        <div
          className="absolute inset-0 bg-taupe-900/40 backdrop-blur-sm"
          onClick={() => setCartOpen(false)}
        />
        <aside
          className={`absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-cream-50 shadow-2xl transition-transform duration-300 ease-out ${
            cartOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
          role="dialog"
          aria-label="Shopping cart"
        >
          <div className="flex items-center justify-between border-b border-taupe-200 px-6 py-5">
            <h2 className="font-serif text-2xl text-taupe-900">Your Cart</h2>
            <button
              onClick={() => setCartOpen(false)}
              aria-label="Close cart"
              className="flex h-9 w-9 items-center justify-center rounded-full text-taupe-600 transition-colors hover:bg-blush-100"
            >
              <X className="h-5 w-5" strokeWidth={1.5} />
            </button>
          </div>

          {items.length === 0 ? (
            <div className="flex flex-1 flex-col items-center justify-center gap-3 px-6 text-center">
              <ShoppingBag
                className="h-10 w-10 text-taupe-300"
                strokeWidth={1}
              />
              <p className="font-serif text-xl text-taupe-700">
                Your cart is empty
              </p>
              <p className="text-sm text-taupe-500">
                Add a little something lovely to get started.
              </p>
              <button
                onClick={() => setCartOpen(false)}
                className="mt-3 rounded-full border border-taupe-400 px-6 py-2 text-sm tracking-wide text-taupe-700 transition-colors hover:bg-blush-100"
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            <>
              <ul className="flex-1 space-y-4 overflow-y-auto px-6 py-5">
                {items.map(({ product, quantity }) => (
                  <li key={product.id} className="flex gap-4">
                    <img
                      src={product.image_url}
                      alt={product.name}
                      className="h-20 w-20 flex-shrink-0 rounded-lg object-cover"
                    />
                    <div className="flex flex-1 flex-col">
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-sm font-medium text-taupe-900">
                          {product.name}
                        </p>
                        <button
                          onClick={() => remove(product.id)}
                          aria-label={`Remove ${product.name}`}
                          className="text-taupe-300 transition-colors hover:text-blush-500"
                        >
                          <Trash2 className="h-4 w-4" strokeWidth={1.5} />
                        </button>
                      </div>
                      <p className="text-xs text-taupe-500">
                        {currency === 'PKR'
                          ? `Rs ${Number(product.pkr_price).toLocaleString('en-US')} each`
                          : `$${Number(product.price).toFixed(2)} each`}
                      </p>
                      <div className="mt-auto flex items-center gap-3 pt-2">
                        <div className="flex items-center rounded-full border border-taupe-200">
                          <button
                            onClick={() => remove(product.id)}
                            aria-label={`Decrease ${product.name}`}
                            className="flex h-7 w-7 items-center justify-center text-taupe-600 hover:text-blush-500"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="w-6 text-center text-sm">
                            {quantity}
                          </span>
                          <button
                            onClick={() => add(product)}
                            aria-label={`Increase ${product.name}`}
                            className="flex h-7 w-7 items-center justify-center text-taupe-600 hover:text-blush-500"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                        <span className="ml-auto text-sm font-medium text-taupe-900">
                          {currency === 'PKR'
                            ? `Rs ${(
                                Number(product.pkr_price) * quantity
                              ).toLocaleString('en-US')}`
                            : `$${(Number(product.price) * quantity).toFixed(2)}`}
                        </span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="border-t border-taupe-200 px-6 py-5">
                <div className="mb-1 flex items-center justify-between">
                  <span className="text-sm text-taupe-600">Subtotal</span>
                  <span className="font-serif text-xl text-taupe-900">
                    {currency === 'PKR'
                      ? `Rs ${total.toLocaleString('en-US')}`
                      : `$${items
                          .reduce(
                            (n, i) => n + Number(i.product.price) * i.quantity,
                            0
                          )
                          .toFixed(2)}`}
                  </span>
                </div>
                {currency === 'PKR' && (
                  <p className="mb-3 text-xs text-taupe-500">
                    Pakistan price · COD available
                  </p>
                )}
                <p className="mb-4 text-xs font-medium text-taupe-700">
                  Free delivery in Pakistan — no shipping charge.
                </p>
                <div className="flex flex-col gap-2">
                  <button
                    onClick={onCheckout}
                    className="w-full rounded-full bg-taupe-900 py-3 text-sm tracking-widest2 text-cream-50 uppercase transition-colors hover:bg-taupe-700"
                  >
                    Checkout
                  </button>
                  <a
                    href={whatsappLink(items, total)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full rounded-full border border-taupe-300 py-3 text-center text-sm tracking-widest2 text-taupe-700 uppercase transition-colors hover:bg-blush-100"
                  >
                    Order on WhatsApp
                  </a>
                </div>
                <p className="mt-3 text-center text-xs text-taupe-500">
                  Or send your order via WhatsApp {WHATSAPP_DISPLAY}
                </p>
              </div>
            </>
          )}
        </aside>
      </div>
    </>
  );
}

interface CheckoutModalProps {
  open: boolean;
  onClose: () => void;
}

export function CheckoutModal({ open, onClose }: CheckoutModalProps) {
  const { items, total, clear, currency } = useShop();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState(PAYMENT_METHODS[0]);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  if (!open) return null;

  const canSubmit =
    name.trim() !== '' && email.trim() !== '' && address.trim() !== '';

  const usdTotal = items.reduce(
    (n, i) => n + Number(i.product.price) * i.quantity,
    0
  );

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!canSubmit || submitting) return;
    setSubmitting(true);
    setError(null);
    try {
      await placeOrder({
        customerName: name.trim(),
        email: email.trim(),
        address: address.trim(),
        items,
        total,
        paymentMethod,
      });
      setDone(true);
      clear();
    } catch {
      setError(
        'We could not place your order. Please try again or order on WhatsApp.'
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center sm:items-center"
      role="dialog"
      aria-label="Checkout"
    >
      <div
        className="absolute inset-0 bg-taupe-900/50 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-t-2xl bg-cream-50 p-6 shadow-2xl sm:rounded-2xl sm:p-8">
        <button
          onClick={onClose}
          aria-label="Close checkout"
          className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full text-taupe-600 transition-colors hover:bg-blush-100"
        >
          <X className="h-5 w-5" strokeWidth={1.5} />
        </button>

        {done ? (
          <div className="flex flex-col items-center gap-3 py-10 text-center">
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-blush-100">
              <Check className="h-7 w-7 text-blush-600" strokeWidth={1.5} />
            </span>
            <h2 className="font-serif text-2xl text-taupe-900">
              Thank you, {name.trim().split(' ')[0] || 'friend'}!
            </h2>
            <p className="max-w-xs text-sm text-taupe-600">
              Your order is confirmed. A little note with your receipt is on its
              way to your inbox.
            </p>
            <p className="text-xs text-taupe-500">
              Payment: {paymentMethod}
            </p>
            <button
              onClick={onClose}
              className="mt-4 rounded-full bg-taupe-900 px-8 py-3 text-sm tracking-widest2 text-cream-50 uppercase transition-colors hover:bg-taupe-700"
            >
              Keep Shopping
            </button>
          </div>
        ) : (
          <>
            <h2 className="font-serif text-2xl text-taupe-900">Checkout</h2>
            <p className="mt-1 text-sm text-taupe-500">
              {items.length} item{items.length === 1 ? '' : 's'} ·{' '}
              {currency === 'PKR'
                ? `Rs ${total.toLocaleString('en-US')}`
                : `$${usdTotal.toFixed(2)}`}{' '}
              · free delivery in Pakistan
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label
                  htmlFor="checkout-name"
                  className="mb-1 block text-xs tracking-widest2 uppercase text-taupe-600"
                >
                  Full Name
                </label>
                <input
                  id="checkout-name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  placeholder="Ava Laurent"
                  className="w-full rounded-lg border border-taupe-200 bg-white px-4 py-2.5 text-sm text-taupe-900 placeholder:text-taupe-300 focus:border-blush-300 focus:outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="checkout-email"
                  className="mb-1 block text-xs tracking-widest2 uppercase text-taupe-600"
                >
                  Email
                </label>
                <input
                  id="checkout-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  placeholder="ava@example.com"
                  className="w-full rounded-lg border border-taupe-200 bg-white px-4 py-2.5 text-sm text-taupe-900 placeholder:text-taupe-300 focus:border-blush-300 focus:outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="checkout-address"
                  className="mb-1 block text-xs tracking-widest2 uppercase text-taupe-600"
                >
                  Shipping Address
                </label>
                <textarea
                  id="checkout-address"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  required
                  rows={3}
                  placeholder="Street, city, state, zip"
                  className="w-full resize-none rounded-lg border border-taupe-200 bg-white px-4 py-2.5 text-sm text-taupe-900 placeholder:text-taupe-300 focus:border-blush-300 focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="checkout-payment"
                  className="mb-1 block text-xs tracking-widest2 uppercase text-taupe-600"
                >
                  Payment Method
                </label>
                <select
                  id="checkout-payment"
                  value={paymentMethod}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  className="w-full rounded-lg border border-taupe-200 bg-white px-4 py-2.5 text-sm text-taupe-900 focus:border-blush-300 focus:outline-none"
                >
                  {PAYMENT_METHODS.map((m) => (
                    <option key={m} value={m}>
                      {m}
                      {m === PAYMENT_METHODS[0] ? ' — recommended' : ''}
                    </option>
                  ))}
                </select>
                <p className="mt-1 text-xs text-taupe-500">
                  <span className="font-medium">
                    Pakistan (recommended: COD):
                  </span>{' '}
                  COD, Bank Transfer, Easypaisa, JazzCash, Card ·{' '}
                  <span className="font-medium">Global:</span> Card, PayPal
                </p>
              </div>

              {error && (
                <p className="rounded-lg bg-blush-50 px-4 py-3 text-sm text-blush-600">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={!canSubmit || submitting}
                className="w-full rounded-full bg-taupe-900 py-3 text-sm tracking-widest2 text-cream-50 uppercase transition-colors hover:bg-taupe-700 disabled:cursor-not-allowed disabled:opacity-40"
              >
                {submitting
                  ? 'Placing Order…'
                  : `Place Order · ${
                      currency === 'PKR'
                        ? `Rs ${total.toLocaleString('en-US')}`
                        : `$${usdTotal.toFixed(2)}`
                    }`}
              </button>
            </form>

            <div className="mt-4 flex flex-col gap-2">
              <a
                href={whatsappLink(items, total)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full rounded-full border border-taupe-300 py-3 text-center text-sm tracking-widest2 text-taupe-700 uppercase transition-colors hover:bg-blush-100"
              >
                Order on WhatsApp
              </a>
              <p className="text-center text-xs text-taupe-500">
                Or send your order via WhatsApp {WHATSAPP_DISPLAY}
              </p>
            </div>

            <div className="mt-6">
              <PaymentsDeliveryReturns />
            </div>
          </>
        )}
      </div>
    </div>
  );
}
