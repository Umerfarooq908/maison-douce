import { CreditCard, Truck, RefreshCcw, Banknote } from 'lucide-react';

export function PaymentsDeliveryReturns() {
  return (
    <div className="grid gap-6 rounded-2xl border border-taupe-200 bg-white p-6 sm:grid-cols-3 sm:p-8">
      <div>
        <p className="mb-2 flex items-center gap-2 text-xs tracking-widest2 uppercase text-blush-500">
          <Banknote className="h-4 w-4" strokeWidth={1.5} />
          Payment
        </p>
        <p className="text-sm text-taupe-600">
          <span className="font-medium text-taupe-800">Pakistan: </span>
          Cash on Delivery (COD), Bank Transfer, Easypaisa, JazzCash, Card.
          COD recommended.
        </p>
        <p className="mt-1 text-xs text-taupe-400">
          Global: Card and PayPal.
        </p>
      </div>
      <div>
        <p className="mb-2 flex items-center gap-2 text-xs tracking-widest2 uppercase text-blush-500">
          <Truck className="h-4 w-4" strokeWidth={1.5} />
          Delivery
        </p>
        <p className="text-sm text-taupe-600">
          Karachi 1–2 days · other Pakistan cities 3–7 days.
        </p>
        <p className="mt-1 text-sm font-medium text-taupe-800">
          Free delivery in Pakistan — no shipping charge.
        </p>
        <p className="mt-1 text-xs text-taupe-400">
          International: 7–14 days.
        </p>
      </div>
      <div>
        <p className="mb-2 flex items-center gap-2 text-xs tracking-widest2 uppercase text-blush-500">
          <RefreshCcw className="h-4 w-4" strokeWidth={1.5} />
          Returns
        </p>
        <p className="text-sm text-taupe-600">
          7-day exchange in Pakistan.
        </p>
        <p className="mt-1 text-xs text-taupe-400">
          Global: 14-day returns.
        </p>
      </div>
    </div>
  );
}
