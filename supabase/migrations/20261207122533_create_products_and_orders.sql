/*
# Create products and orders tables (single-tenant, no auth)

1. New Tables
- `products`: the purse-accessory catalog.
  - `id` (uuid, primary key)
  - `name` (text, not null)
  - `category` (text, not null) — one of: charms, keychains, organizers, straps, pouches
  - `price` (numeric, not null) — USD
  - `description` (text, not null)
  - `image_url` (text, not null) — product photo
  - `badge` (text, nullable) — e.g. "New" or "Bestseller"
  - `sort_order` (integer, not null, default 0) — display ordering
  - `created_at` (timestamp)
- `orders`: customer checkout submissions.
  - `id` (uuid, primary key)
  - `customer_name`, `email`, `address` (text, not null)
  - `items` (jsonb, not null) — array of { product_id, name, price, quantity }
  - `total` (numeric, not null)
  - `status` (text, not null, default 'pending')
  - `created_at` (timestamp)

2. Security
- Enable RLS on both tables.
- Anyone can browse the catalog: SELECT open to anon + authenticated.
- Anyone can place an order: INSERT open to anon + authenticated.
- No public UPDATE/DELETE on orders; catalog editing is not part of the app.
- Grants to anon + authenticated so the Data API can reach the tables.
*/

CREATE TABLE IF NOT EXISTS products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  category text NOT NULL,
  price numeric(10, 2) NOT NULL,
  description text NOT NULL,
  image_url text NOT NULL,
  badge text,
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_name text NOT NULL,
  email text NOT NULL,
  address text NOT NULL,
  items jsonb NOT NULL,
  total numeric(10, 2) NOT NULL,
  status text NOT NULL DEFAULT 'pending',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

GRANT SELECT ON products TO anon, authenticated;
GRANT INSERT ON orders TO anon, authenticated;

DROP POLICY IF EXISTS "Anyone can browse products" ON products;
CREATE POLICY "Anyone can browse products"
ON products FOR SELECT
TO anon, authenticated
USING (true);

DROP POLICY IF EXISTS "Anyone can place an order" ON orders;
CREATE POLICY "Anyone can place an order"
ON orders FOR INSERT
TO anon, authenticated
WITH CHECK (true);
