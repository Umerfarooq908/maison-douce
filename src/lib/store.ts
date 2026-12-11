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
  { id: 'everyday', label: 'Everyday & Office', filterCategories: ['organizers', 'straps'], comingSoon: false, blurb: 'Practical pieces that keep your daily bag neat, comfy and ready for work.' },
  { id: 'gifting', label: 'Gifting & Cute', filterCategories: ['charms', 'keychains'], comingSoon: false, blurb: 'Sweet little charms and keychains that make a lovely gift for someone you love.' },
  { id: 'travel', label: 'Travel & Makeup', filterCategories: ['pouches', 'organizers'], comingSoon: false, blurb: 'Pouches and organizers that keep makeup and essentials tidy on the go.' },
  { id: 'wedding', label: 'Wedding & Party', filterCategories: [], comingSoon: true, blurb: 'Elegant clutches and party pieces for shaadi season and special nights out.' },
  { id: 'university', label: 'University', filterCategories: [], comingSoon: true, blurb: 'Roomy, durable everyday bags made for campus life, books and laptops.' },
];

const img = (id: number) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&h=650&w=940`;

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

export function formatPrice(price: number): string {
  return `$${price.toFixed(2)}`;
}

export function formatPKR(amount: number): string {
  return `Rs ${Math.round(amount).toLocaleString('en-PK')}`;
}

export function displayPrice(product: Product, currency: Currency): string {
  if (currency === 'PKR' && product.pkr_price != null) return formatPKR(product.pkr_price);
  return formatPrice(product.price);
}

export function wasPrice(product: Product, currency: Currency): string | null {
  if (currency === 'PKR' && product.pkr_was_price != null) return formatPKR(product.pkr_was_price);
  return null;
}

export function discountPercent(product: Product): number | null {
  if (product.pkr_price != null && product.pkr_was_price != null && product.pkr_was_price > product.pkr_price) {
    return Math.round((1 - product.pkr_price / product.pkr_was_price) * 100);
  }
  return null;
}

export async function fetchProducts(): Promise<Product[]> {
  if (!hasSupabase) return FALLBACK_PRODUCTS;
  const { data, error } = await supabase.from('products').select('*').order('created_at', { ascending: true });
  if (error || !data || data.length === 0) return FALLBACK_PRODUCTS;
  return data as Product[];
}

export interface OrderInput {
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  address: string;
  city: string;
  postal_code: string;
  country: string;
  items: { product_id: string; name: string; price: number; quantity: number }[];
  total: number;
  currency: Currency;
  payment_method: 'cod' | 'card';
}

export async function placeOrder(order: OrderInput): Promise<void> {
  if (!hasSupabase) throw new Error('Online ordering is not configured yet. Please order on WhatsApp.');
  const { error } = await supabase.from('orders').insert({
    customer_name: order.customer_name,
    customer_email: order.customer_email,
    customer_phone: order.customer_phone,
    address: order.address,
    city: order.city,
    postal_code: order.postal_code,
    country: order.country,
    items: order.items,
    total: order.total,
    currency: order.currency,
    payment_method: order.payment_method,
  });
  if (error) throw error;
}
