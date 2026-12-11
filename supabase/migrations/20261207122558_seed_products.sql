/*
# Seed product catalog

1. Tables affected
- `products`: inserts 12 purse-accessory products across the five categories
  (charms, keychains, organizers, straps, pouches) with prices, descriptions,
  photos, badges, and display ordering.

2. Security
- No policy changes. Rows are referenced by stable name+category values so
  re-running stays idempotent.
*/

INSERT INTO products (name, category, price, description, image_url, badge, sort_order)
SELECT * FROM (VALUES
  ('Golden Bell Charm', 'charms', 24.00, 'A pair of soft golden bells that chime gently with every step. Clips onto any bag in seconds.', 'https://images.pexels.com/photos/36385199/pexels-photo-36385199.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', 'Bestseller', 1),
  ('Lemon Drop Charm', 'charms', 22.00, 'A cheerful lemon accent in glossy enamel. Brings a little sunshine to your favorite tote.', 'https://images.pexels.com/photos/19354612/pexels-photo-19354612.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', NULL, 2),
  ('Bunny Friend Charm', 'charms', 28.00, 'A plush bunny companion with hand-tied ribbon. Soft, sweet, and impossible to resist.', 'https://images.pexels.com/photos/19539541/pexels-photo-19539541.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', 'New', 3),
  ('Lamb Chop Charm', 'charms', 26.00, 'A knitted lamb charm in cream tones, handmade by our studio partner.', 'https://images.pexels.com/photos/36364965/pexels-photo-36364965.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', NULL, 4),
  ('Leather Loop Keychain', 'keychains', 18.00, 'Hand-stitched leather loop in a warm tan. Ages beautifully and fits every key.', 'https://images.pexels.com/photos/33023215/pexels-photo-33023215.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', 'Bestseller', 5),
  ('Copper Charm Keychain', 'keychains', 21.00, 'Solid cast copper with a satisfying weight. A tiny heirloom for your everyday carry.', 'https://images.pexels.com/photos/16043365/pexels-photo-16043365.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', NULL, 6),
  ('Purse Tidy-Up Insert', 'organizers', 34.00, 'A structured liner with roomy pockets that turns any tote into an organized bag.', 'https://images.pexels.com/photos/9185872/pexels-photo-9185872.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', 'Bestseller', 7),
  ('Everyday Mini Organizer', 'organizers', 19.00, 'Slim pocket organizer for cards, lip balm, and the little things that wander.', 'https://images.pexels.com/photos/38657557/pexels-photo-38657557.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', NULL, 8),
  ('Golden Chain Strap', 'straps', 42.00, 'A gleaming chain strap that dresses up any purse for evening.', 'https://images.pexels.com/photos/20591025/pexels-photo-20591025.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', 'New', 9),
  ('Woven Market Strap', 'straps', 32.00, 'Artisan-woven cotton strap in earthy tones. Comfortable on the shoulder all day.', 'https://images.pexels.com/photos/12097516/pexels-photo-12097516.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', NULL, 10),
  ('Linen Makeup Pouch', 'pouches', 26.00, 'A soft linen pouch with a water-safe lining and smooth zipper.', 'https://images.pexels.com/photos/21283036/pexels-photo-21283036.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', NULL, 11),
  ('Marble Cosmetics Case', 'pouches', 30.00, 'Structured case in a marble print that keeps brushes and bottles tidy.', 'https://images.pexels.com/photos/4938502/pexels-photo-4938502.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', 'New', 12)
) AS v(name, category, price, description, image_url, badge, sort_order)
WHERE NOT EXISTS (
  SELECT 1 FROM products p WHERE p.name = v.name AND p.category = v.category
);
