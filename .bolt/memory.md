# Project memory

## Product intent & audience

- **Maison Douce** — e-commerce storefront for purse accessories: bag charms, keychains, purse organizers, straps, and small pouches.
- Target shopper browsing casually on phones; values simplicity (clear prices, easy categories, simple checkout).
- Fixed catalog: 12 products across 5 categories with exact names/prices set by the user — do not add, delete, rename, or reprice products; no fake reviews.
- Pakistan-first store with global customers served secondarily: real PKR pricing as default, COD, WhatsApp ordering.

## Brand personality & voice

- Boutique, welcoming, gently feminine — "soft and elegant," premium feel (Anthropologie / Baggu / Coach); clean, real, finished, not cartoon/template.
- Store name: Maison Douce (must not be renamed).
- Competitor inspiration (style only, no copying): Enshee (clean cards, COD, 7-day exchange), WestStyle (price-first PKR cards, free-delivery message), Stylo/Borjan (clear everyday/college/office categories), Insignia (occasion-ready presentation), Jafferjees (premium look without high prices), Limelight/edenrobe (bags for Pakistani clothing, Eid/wedding occasions).

## Visual design & UX direction

- Palette: soft cream background, elegant serif headlines, clean white product cards, real existing product photos only; realistic premium look throughout.
- Trust bar under header: 'COD all over Pakistan', 'Order on WhatsApp 0340 2320338', Karachi 1–2 days, other cities 3–7 days, 7-day exchange, Free delivery in Pakistan. Hero includes WhatsApp order button; hero copy mentions COD/free delivery.
- Product cards: 4:5 photos, name, category, PKR price first, struck-through was-price, OFF % badge (PKR mode), small 'COD' badge; existing Bestseller/New badges kept.
- Homepage sections: Shop by Occasion tiles (Office, University, Daily/Crossbody, Wedding/Eid, Accessories) that filter/scroll to relevant products; Best Sellers and New Arrivals sections driven by existing tags only.
- Quick view, category pills (All + 5 categories) combined with search, sticky header with scroll shadow, cart badge all retained.
- Currency switcher: `₨ PKR` first/default, `$ USD` second — applied everywhere prices appear (cards, quick view, cart, checkout, confirmation).
- Checkout: Pakistan-first — COD highlighted/recommended; Card/PayPal shown as for global customers. Payment/delivery/returns info shown with Pakistan details prominent, global info (7–14 day international delivery, Card/PayPal, 14-day returns) smaller/less prominent.
- Mobile-first, touch-friendly patterns preferred.

## Decisions, constraints & rationale

- Stack: Vite + React, Tailwind, lucide-react icons, `@/` path alias (per `.bolt/prompt`); no extra UI packages.
- Products and orders persisted in database; products now carry real PKR price and PKR was-price columns (no USD×280 conversion — that logic removed). USD prices unchanged.
- Exact PKR prices set: Golden Bell Charm 1,299/1,999; Lemon Drop Charm 1,299/1,999; Bunny Friend Charm 1,499/2,199; Lamb Chop Charm 1,399/1,999; Leather Loop Keychain 799/1,299; Copper Charm Keychain 999/1,499; Purse Tidy-Up Insert 1,999/2,999; Everyday Mini Organizer 1,499/2,199; Golden Chain Strap 1,999/2,999; Woven Market Strap 1,499/2,499; Linen Makeup Pouch 1,499/1,999; Marble Cosmetics Case 1,699/2,499 (price/was).
- PKR mode: price first, was-price struck through, OFF % computed from the two PKR prices, labelled "Pakistan price" (no "converted from $" note). USD mode unchanged.
- WhatsApp ordering: `https://wa.me/923402320338` (0340 2320338) with prefilled message; in quick view, cart, checkout, and hero.
- Payments recorded (not charged): COD, Bank Transfer, Easypaisa, JazzCash, Card, PayPal. Delivery: Karachi 1–2 days, other Pakistan 3–7 days, international 7–14 days. Returns: 7-day exchange Pakistan, 14-day global. No shipping charge for Pakistan ("Free delivery in Pakistan"); no shipping line in PKR cart/checkout for Pakistan.
- Bag occasion categories (Office Bags, University Totes, Crossbody, Wedding Clutches) added as "Coming soon" tiles in Shop by Occasion only — no invented bag products, photos, prices, or reviews.
- User constraints honored: keep name, no publish, no GitHub, no test orders, real photos only. Build and type checks pass.
- Pakistan-first version saved as a new version (previous state remains in version history).

## Open questions & assumptions

- Actual online payment processing not integrated — payment method is recorded at checkout, not charged.
- No inventory counts, no admin dashboard yet.
- Bag categories (Office Bags, University Totes, Crossbody, Wedding Clutches) are placeholders awaiting real products.
- Candidate next features mentioned earlier: gift-wrapping option, discount code box.