import { createClient } from '@supabase/supabase-js';

export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  description: string;
  image_url: string;
  badge: string | null;
  details: string | null;
  pkr_price: number | null;
  pkr_was_price: number | null;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export type Currency = 'PKR' | 'USD';

export const WHATSAPP_NUMBER = '923402320338';
export const WHATSAPP_DISPLAY = '0340 2320338';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;
export const hasSupabase = Boolean(supabaseUrl && supabaseAnonKey);
// Placeholder values keep the app from crashing when env vars are not set
// (e.g. a static GitHub Pages build without secrets). In that case
// fetchProducts returns the built-in catalogue below instead of querying.
export const supabase = createClient(
  supabaseUrl || 'https://placeholder.supabase.co',
  supabaseAnonKey || 'placeholder-anon-key'
);

export const categories = [
  { id: 'all', label: 'All' },
  { id: 'charms', label: 'Bag Charms' },
  { id: 'keychains', label: 'Keychains' },
  { id: 'organizers', label: 'Organizers' },
  { id: 'straps', label: 'Straps' },
  { id: 'pouches', label: 'Pouches' },
] as const;

export interface Occasion {
  id: string;
  label: string;
  filterCategories: string[];
  comingSoon: boolean;
  blurb: string;
}

export const occasions: Occasion[] = [
  { id: 'everyday', label: 'Everyday & Office', filterCategories: ['organizers', 'keychains'], comingSoon: false, blurb: 'Neat, practical pieces for the daily commute.' },
  { id: 'wedding', label: 'Wedding & Party', filterCategories: ['straps', 'charms'], comingSoon: false, blurb: 'A little sparkle for the big day.' },
  { id: 'travel', label: 'Travel', filterCategories: ['pouches', 'organizers'], comingSoon: false, blurb: 'Everything in its place, wherever you go.' },
  { id: 'gifting', label: 'Gifting', filterCategories: ['charms', 'pouches'], comingSoon: false, blurb: 'Sweet little things they will actually use.' },
  { id: 'university', label: 'University', filterCategories: [], comingSoon: true, blurb: 'Backpacks, laptop sleeves and campus essentials.' },
  { id: 'luxury', label: 'Luxury Collection', filterCategories: [], comingSoon: true, blurb: 'Premium leather pieces, limited runs.' },
];

const img = (id: number) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&h=650&w=940`;

// Built-in catalogue: the same 12 products, USD and PKR prices as the
// Supabase seed, used when Supabase env vars are missing or unreachable.
export const FALLBACK_PRODUCTS: Product[] = [
  { id: 'fallback-1', name: 'Golden Bell Charm', category: 'charms', price: 24, description: 'A pair of golden bells on a leather cord that jingle softly as you walk.', image_url: img(36385199), badge: 'Bestseller', details: 'A pair of tiny golden bells on a soft leather cord. Clips onto any bag handle in seconds and jingles gently as you walk.', pkr_price: 1299, pkr_was_price: 1999 },
  { id: 'fallback-2', name: 'Lemon Drop Charm', category: 'charms', price: 22, description: 'A bright little lemon slice charm for a splash of sunshine on your tote.', image_url: img(19354612), badge: null, details: 'A cheerful lemon-slice charm with a gold-tone clip. Adds a bright pop of colour to totes, backpacks and clutches.', pkr_price: 1299, pkr_was_price: 1999 },
  { id: 'fallback-3', name: 'Bunny Friend Charm', category: 'charms', price: 28, description: 'A soft plush bunny with long ears to keep you company everywhere.', image_url: img(19539541), badge: 'New', details: 'A soft plush bunny with long floppy ears and a sturdy clip. Lightweight, cuddly and perfect for gifting.', pkr_price: 1499, pkr_was_price: 2199 },
  { id: 'fallback-4', name: 'Lamb Chop Charm', category: 'charms', price: 26, description: 'A fluffy lamb plush charm with the sweetest little face.', image_url: img(36364965), badge: null, details: 'A fluffy lamb plush charm with the sweetest little face. Secure clip keeps it attached to your favourite bag.', pkr_price: 1399, pkr_was_price: 1999 },
  { id: 'fallback-5', name: 'Leather Loop Keychain', category: 'keychains', price: 18, description: 'A smooth leather loop with a brass ring so your keys are never lost.', image_url: img(33023215), badge: 'Bestseller', details: 'A smooth leather loop with a solid brass ring. Keeps keys easy to find and clips neatly inside your purse.', pkr_price: 799, pkr_was_price: 1299 },
  { id: 'fallback-6', name: 'Copper Charm Keychain', category: 'keychains', price: 21, description: 'A warm copper-toned charm keychain with a vintage feel.', image_url: img(16043365), badge: null, details: 'A warm copper-toned charm keychain with a vintage feel. Tarnish-resistant finish and a strong split ring.', pkr_price: 999, pkr_was_price: 1499 },
  { id: 'fallback-7', name: 'Purse Tidy-Up Insert', category: 'organizers', price: 34, description: 'A felt organizer insert with pockets for everything, so switching bags takes seconds.', image_url: img(9185872), badge: 'Bestseller', details: 'A felt organizer insert with pockets for phone, cards, lipstick and more. Switch bags in seconds without losing anything.', pkr_price: 1999, pkr_was_price: 2999 },
  { id: 'fallback-8', name: 'Everyday Mini Organizer', category: 'organizers', price: 19, description: 'A compact zip pouch that keeps cables, coins and cards in one place.', image_url: img(38657557), badge: null, details: 'A compact zip pouch that keeps cables, coins and cards in one place. Fits easily in small handbags and totes.', pkr_price: 1499, pkr_was_price: 2199 },
  { id: 'fallback-9', name: 'Golden Chain Strap', category: 'straps', price: 42, description: 'A chunky gold-tone chain strap that turns any pouch into a shoulder bag.', image_url: img(20591025), badge: 'New', details: 'A chunky gold-tone chain strap that turns any pouch into a shoulder bag. Sturdy lobster clasps fit most bags.', pkr_price: 1999, pkr_was_price: 2999 },
  { id: 'fallback-10', name: 'Woven Market Strap', category: 'straps', price: 32, description: 'A hand-woven cotton strap in warm earthy tones for market days.', image_url: img(12097516), badge: null, details: 'A hand-woven cotton strap in warm earthy tones. Adjustable length for shoulder or crossbody wear.', pkr_price: 1499, pkr_was_price: 2499 },
  { id: 'fallback-11', name: 'Linen Makeup Pouch', category: 'pouches', price: 26, description: 'A soft linen pouch with a wipe-clean lining for your daily makeup.', image_url: img(21283036), badge: null, details: 'A soft linen pouch with a wipe-clean lining for your daily makeup. Roomy enough for brushes and palettes.', pkr_price: 1499, pkr_was_price: 1999 },
  { id: 'fallback-12', name: 'Marble Cosmetics Case', category: 'pouches', price: 30, description: 'A structured cosmetics case with a marble print and gold zip.', image_url: img(4938502), badge: 'New', details: 'A structured cosmetics case with a marble print and gold zip. Keeps bottles upright and protected in your bag.', pkr_price: 1699, pkr_was_price: 2499 },
];

export function formatPrice(p: Product, currency: Currency): string {
  if (currency === 'PKR' && p.pkr_price != null) {
    return `Rs ${p.pkr_price.toLocaleString('en-PK')}`;
  }
  return `$${Number(p.price).toFixed(2)}`;
}

export function formatWasPrice(p: Product, currency: Currency): string | null {
  if (currency === 'PKR' && p.pkr_was_price != null) {
    return `Rs ${p.pkr_was_price.toLocaleString('en-PK')}`;
  }
  return null;
}

export function discountPercent(p: Product): number | null {
  if (p.pkr_price == null || p.pkr_was_price == null || p.pkr_was_price <= p.pkr_price) {
    return null;
  }
  return Math.round((1 - p.pkr_price / p.pkr_was_price) * 100);
}

export function priceValue(p: Product, currency: Currency): number {
  if (currency === 'PKR' && p.pkr_price != null) return p.pkr_price;
  return Number(p.price);
}

export function formatMoney(amount: number, currency: Currency): string {
  if (currency === 'PKR') return `Rs ${amount.toLocaleString('en-PK')}`;
  return `$${amount.toFixed(2)}`;
}

export async function fetchProducts(): Promise<Product[]> {
  if (!hasSupabase) return FALLBACK_PRODUCTS;
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .order('created_at', { ascending: true });
  if (error || !data || data.length === 0) return FALLBACK_PRODUCTS;
  return data as Product[];
}

export async function placeOrder(input: {
  customerName: string;
  email: string;
  address: string;
  items: CartItem[];
  total: number;
  paymentMethod: string;
}): Promise<void> {
  if (!hasSupabase) {
    throw new Error('Online ordering is not configured yet. Please order on WhatsApp.');
  }
  const { error } = await supabase.from('orders').insert({
    customer_name: input.customerName,
    customer_email: input.email,
    address: input.address,
    items: input.items.map((i) => ({
      id: i.product.id,
      name: i.product.name,
      price: i.product.price,
      quantity: i.quantity,
    })),
    total: input.total,
    payment_method: input.paymentMethod,
  });
  if (error) throw error;
}

export function whatsappLink(items: CartItem[], total: number, currency: Currency): string {
  const lines = items.map(
    (i) => `• ${i.product.name} × ${i.quantity} — ${formatMoney(priceValue(i.product, currency) * i.quantity, currency)}`
  );
  const msg = [
    'Assalam-o-Alaikum! I would like to order from Maison Douce:',
    '',
    ...lines,
    '',
    `Total: ${formatMoney(total, currency)} (Cash on Delivery)`,
    '',
    'My name and address:',
  ].join('\n');
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
}
