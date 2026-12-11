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

export const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_ANON_KEY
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
  /** product categories to show when selected; empty means no products yet */
  filterCategories: string[];
  comingSoon: boolean;
  blurb: string;
}

export const occasions: Occasion[] = [
  {
    id: 'office',
    label: 'Office',
    filterCategories: ['organizers', 'straps'],
    comingSoon: false,
    blurb: 'Structured organizers and elegant straps for your workday bag.',
  },
  {
    id: 'university',
    label: 'University',
    filterCategories: ['organizers', 'keychains'],
    comingSoon: false,
    blurb: 'Everyday keep-it-together pieces made for busy campus days.',
  },
  {
    id: 'daily',
    label: 'Daily / Crossbody',
    filterCategories: ['charms', 'keychains', 'straps'],
    comingSoon: false,
    blurb: 'Little accents that make your everyday bag feel special.',
  },
  {
    id: 'wedding',
    label: 'Wedding / Eid',
    filterCategories: ['charms', 'straps', 'pouches'],
    comingSoon: false,
    blurb: 'Dressier pieces for festive occasions and Eid gatherings.',
  },
  {
    id: 'accessories',
    label: 'Accessories',
    filterCategories: ['charms', 'keychains', 'organizers', 'straps', 'pouches'],
    comingSoon: false,
    blurb: 'The full collection of finishing touches.',
  },
  {
    id: 'office-bags',
    label: 'Office Bags',
    filterCategories: [],
    comingSoon: true,
    blurb: 'Complete bags for the workplace — coming soon.',
  },
  {
    id: 'university-totes',
    label: 'University Totes',
    filterCategories: [],
    comingSoon: true,
    blurb: 'Roomy totes for books and laptops — coming soon.',
  },
  {
    id: 'crossbody',
    label: 'Crossbody',
    filterCategories: [],
    comingSoon: true,
    blurb: 'Hands-free crossbody bags — coming soon.',
  },
  {
    id: 'wedding-clutches',
    label: 'Wedding Clutches',
    filterCategories: [],
    comingSoon: true,
    blurb: 'Occasion clutches for mehndis and walimas — coming soon.',
  },
];

export async function fetchProducts(): Promise<Product[]> {
  const { data, error } = await supabase
    .from('products')
    .select(
      'id, name, category, price, description, image_url, badge, details, pkr_price, pkr_was_price'
    )
    .order('sort_order', { ascending: true });
  if (error) throw error;
  return (data ?? []) as Product[];
}

export async function placeOrder(input: {
  customerName: string;
  email: string;
  address: string;
  items: CartItem[];
  total: number;
  paymentMethod: string;
}): Promise<void> {
  const { error } = await supabase.from('orders').insert({
    customer_name: input.customerName,
    email: input.email,
    address: input.address,
    items: input.items.map((i) => ({
      product_id: i.product.id,
      name: i.product.name,
      price: i.product.price,
      quantity: i.quantity,
    })),
    total: input.total,
    payment_method: input.paymentMethod,
  });
  if (error) throw error;
}

export function discountPercent(product: Product): number | null {
  if (!product.pkr_price || !product.pkr_was_price) return null;
  if (product.pkr_was_price <= product.pkr_price) return null;
  return Math.round(
    ((product.pkr_was_price - product.pkr_price) / product.pkr_was_price) * 100
  );
}

export function whatsappLink(items: CartItem[], total: number): string {
  const lines = items.map(
    (i) =>
      `• ${i.product.name} x${i.quantity} — Rs ${(
        Number(i.product.pkr_price ?? i.product.price) * i.quantity
      ).toLocaleString('en-US')}`
  );
  const message = `Hello Maison Douce! I would like to order:\n${lines.join(
    '\n'
  )}\nTotal: Rs ${total.toLocaleString('en-US')}`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
