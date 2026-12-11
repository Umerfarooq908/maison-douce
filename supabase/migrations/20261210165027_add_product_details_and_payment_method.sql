/*
# Add product details and order payment method

1. Modified tables
- `products`: adds a `details` (text) column holding size/material notes for
  each of the 12 existing products, shown in the product quick-view modal.
  No product names, prices, categories, or photos are changed.
- `orders`: adds a `payment_method` (text) column, defaulting to
  'Cash on Delivery (COD)', so checkout can record the customer's choice.

2. Security
- No policy changes. Existing table-level INSERT grant on `orders` and SELECT
  grant on `products` already cover the new columns.
*/

ALTER TABLE products ADD COLUMN IF NOT EXISTS details text;

UPDATE products SET details = 'Polished brass bells, approx. 8 cm drop, gold-tone clip' WHERE name = 'Golden Bell Charm';
UPDATE products SET details = 'Glossy enamel lemon, approx. 6 cm, gold-tone clasp' WHERE name = 'Lemon Drop Charm';
UPDATE products SET details = 'Plush cotton bunny, approx. 10 cm, hand-tied ribbon' WHERE name = 'Bunny Friend Charm';
UPDATE products SET details = 'Hand-knitted wool blend, approx. 9 cm, cream tones' WHERE name = 'Lamb Chop Charm';
UPDATE products SET details = 'Full-grain leather, approx. 12 cm loop, brass hardware' WHERE name = 'Leather Loop Keychain';
UPDATE products SET details = 'Solid cast copper, approx. 5 cm, key ring included' WHERE name = 'Copper Charm Keychain';
UPDATE products SET details = 'Soft faux suede, fits medium totes, 8 exterior pockets' WHERE name = 'Purse Tidy-Up Insert';
UPDATE products SET details = 'Coated canvas with zip pocket, approx. 16 × 10 cm' WHERE name = 'Everyday Mini Organizer';
UPDATE products SET details = 'Gold-tone chain, approx. 60 cm drop, leather-wrapped shoulder pad' WHERE name = 'Golden Chain Strap';
UPDATE products SET details = 'Hand-woven cotton, approx. 70 cm, adjustable' WHERE name = 'Woven Market Strap';
UPDATE products SET details = 'Linen exterior, water-resistant lining, approx. 22 × 14 cm' WHERE name = 'Linen Makeup Pouch';
UPDATE products SET details = 'Structured marble-print case, approx. 20 × 12 cm' WHERE name = 'Marble Cosmetics Case';

ALTER TABLE orders ADD COLUMN IF NOT EXISTS payment_method text NOT NULL DEFAULT 'Cash on Delivery (COD)';
