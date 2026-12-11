/*
# Add real Pakistan PKR prices to products

1. Modified tables
- `products`: adds `pkr_price` (numeric) and `pkr_was_price` (numeric, the
  pre-discount price shown struck-through). These are real Pakistan prices,
  independent of any USD conversion. All 12 existing products get their
  exact PKR price and was-price. No names, categories, USD prices,
  descriptions, or photos are changed.

2. Security
- No policy changes. The existing SELECT grant on `products` covers the new
  columns for anon and authenticated roles.
*/

ALTER TABLE products ADD COLUMN IF NOT EXISTS pkr_price numeric(10, 2);
ALTER TABLE products ADD COLUMN IF NOT EXISTS pkr_was_price numeric(10, 2);

UPDATE products SET pkr_price = 1299, pkr_was_price = 1999 WHERE name = 'Golden Bell Charm';
UPDATE products SET pkr_price = 1299, pkr_was_price = 1999 WHERE name = 'Lemon Drop Charm';
UPDATE products SET pkr_price = 1499, pkr_was_price = 2199 WHERE name = 'Bunny Friend Charm';
UPDATE products SET pkr_price = 1399, pkr_was_price = 1999 WHERE name = 'Lamb Chop Charm';
UPDATE products SET pkr_price = 799,  pkr_was_price = 1299 WHERE name = 'Leather Loop Keychain';
UPDATE products SET pkr_price = 999,  pkr_was_price = 1499 WHERE name = 'Copper Charm Keychain';
UPDATE products SET pkr_price = 1999, pkr_was_price = 2999 WHERE name = 'Purse Tidy-Up Insert';
UPDATE products SET pkr_price = 1499, pkr_was_price = 2199 WHERE name = 'Everyday Mini Organizer';
UPDATE products SET pkr_price = 1999, pkr_was_price = 2999 WHERE name = 'Golden Chain Strap';
UPDATE products SET pkr_price = 1499, pkr_was_price = 2499 WHERE name = 'Woven Market Strap';
UPDATE products SET pkr_price = 1499, pkr_was_price = 1999 WHERE name = 'Linen Makeup Pouch';
UPDATE products SET pkr_price = 1699, pkr_was_price = 2499 WHERE name = 'Marble Cosmetics Case';
