import { useEffect, useMemo, useState } from 'react';
import {
  Search,
  Heart,
  Package,
  Sparkles,
  Instagram,
  Facebook,
  Mail,
  MapPin,
  Phone,
  Banknote,
  Truck,
  RefreshCcw,
  BadgeCheck,
} from 'lucide-react';
import { ShopProvider, useShop } from '@/context/ShopContext';
import { CartDrawer, CheckoutModal } from '@/components/Cart';
import { ProductCard } from '@/components/ProductCard';
import { QuickViewModal } from '@/components/QuickViewModal';
import { PaymentsDeliveryReturns } from '@/components/PaymentsDeliveryReturns';
import {
  categories,
  occasions,
  fetchProducts,
  WHATSAPP_NUMBER,
  WHATSAPP_DISPLAY,
  type Product,
} from '@/lib/store';

function CurrencySwitcher() {
  const { currency, setCurrency } = useShop();
  return (
    <div className="flex items-center rounded-full border border-taupe-300 p-0.5">
      {(['PKR', 'USD'] as const).map((c) => (
        <button
          key={c}
          onClick={() => setCurrency(c)}
          aria-pressed={currency === c}
          className={`rounded-full px-3 py-1 text-xs tracking-wide transition-colors ${
            currency === c
              ? 'bg-taupe-900 text-cream-50'
              : 'text-taupe-600 hover:text-blush-500'
          }`}
        >
          {c === 'PKR' ? '₨ PKR' : '$ USD'}
        </button>
      ))}
    </div>
  );
}

function Header() {
  const { count, setCartOpen } = useShop();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled ? 'bg-cream-50/90 shadow-sm backdrop-blur' : 'bg-cream-50'
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
        <a href="#top" className="flex items-center gap-2 sm:gap-3"><img src={`${import.meta.env.BASE_URL}logo.png`} alt="YSM" className="h-10 w-10 shrink-0 object-contain sm:h-12 sm:w-12" />
          <span className="font-serif text-[28px] font-semibold tracking-[0.35em] text-taupe-900">
            YSM
          </span>
        </a>
        <nav className="hidden items-center gap-8 text-sm tracking-wide text-taupe-600 md:flex">
          <a href="#shop" className="transition-colors hover:text-blush-500">
            Shop
          </a>
          <a href="#occasions" className="transition-colors hover:text-blush-500">
            Occasions
          </a>
          <a href="#about" className="transition-colors hover:text-blush-500">
            About
          </a>
        </nav>
        <div className="flex items-center gap-3">
          <CurrencySwitcher />
          <button
            onClick={() => setCartOpen(true)}
            aria-label="Open cart"
            className="relative flex h-10 items-center gap-2 rounded-full border border-taupe-300 px-4 text-sm text-taupe-700 transition-colors hover:bg-blush-100"
          >
            Cart
            <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-taupe-900 px-1 text-[11px] text-cream-50">
              {count}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}

function TrustBar() {
  const items = [
    { icon: Banknote, text: 'COD all over Pakistan' },
    { icon: Phone, text: `Order on WhatsApp ${WHATSAPP_DISPLAY}` },
    { icon: Truck, text: 'Karachi delivery 1–2 days' },
    { icon: Truck, text: 'Other cities 3–7 days' },
    { icon: RefreshCcw, text: '7-day exchange' },
    { icon: BadgeCheck, text: 'Free delivery in Pakistan' },
  ];
  return (
    <div className="border-b border-taupe-200 bg-white">
      <div className="mx-auto flex max-w-6xl snap-x gap-6 overflow-x-auto px-4 py-3 sm:flex-wrap sm:justify-center sm:px-6">
        {items.map(({ icon: Icon, text }) => (
          <span
            key={text}
            className="flex flex-shrink-0 snap-start items-center gap-2 text-xs tracking-wide text-taupe-600"
          >
            <Icon className="h-4 w-4 text-blush-500" strokeWidth={1.5} />
            {text}
          </span>
        ))}
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-cream-100">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-10 sm:px-6 md:grid-cols-[1fr_1.1fr] md:py-14 lg:py-16">
        <div className="text-center md:text-left">
          <p className="mb-4 flex items-center justify-center gap-2 text-xs tracking-widest2 uppercase text-blush-500 md:justify-start">
            <Sparkles className="h-4 w-4" strokeWidth={1.5} />
            The finishing touch
          </p>
          <h1 className="font-serif text-4xl leading-tight text-taupe-900 sm:text-5xl md:text-6xl">
            Little luxuries for
            <span className="italic text-blush-500"> every bag</span> you love
          </h1>
          <p className="mx-auto mt-5 max-w-md text-base leading-relaxed text-taupe-600 md:mx-0">
            Charms, keychains, straps, and pouches — thoughtfully made
            accessories that make your favorite handbag feel brand new. COD all
            over Pakistan, free delivery nationwide, and orders on WhatsApp.
          </p>
          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row md:justify-start">
            <a
              href="#shop"
              className="w-full rounded-full bg-taupe-900 px-8 py-3 text-center text-sm tracking-widest2 text-cream-50 uppercase transition-colors hover:bg-taupe-700 sm:w-auto"
            >
              Shop the Collection
            </a>
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                'Hello YSM! I would like to place an order.'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full rounded-full border border-taupe-300 px-8 py-3 text-center text-sm tracking-widest2 text-taupe-700 uppercase transition-colors hover:bg-blush-100 sm:w-auto"
            >
              Order on WhatsApp
            </a>
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-xl overflow-hidden rounded-[2rem] shadow-2xl md:max-w-none">
          <img
            src={`${import.meta.env.BASE_URL}hero.jpg`}
            alt="Woman in a cream outfit holding a beige leather purse, with a chain bracelet on her wrist"
            className="h-[420px] w-full object-cover object-[center_30%] sm:h-[500px] md:h-[540px]"
          />
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-taupe-900/10 via-transparent to-cream-50/10" />
        </div>
      </div>
    </section>
  );
}

function Occasions({
  products,
  onSelect,
}: {
  products: Product[];
  onSelect: (occasionId: string) => void;
}) {
  return (
    <section id="occasions" className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <h2 className="mb-2 text-center font-serif text-3xl text-taupe-900">
        Shop by Occasion
      </h2>
      <p className="mb-8 text-center text-sm text-taupe-500">
        Pieces for the office, campus, festive days, and everything in between.
      </p>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {occasions.map((o) => {
          const count = products.filter((p) =>
            o.filterCategories.includes(p.category)
          ).length;
          return (
            <button
              key={o.id}
              onClick={() => onSelect(o.id)}
              className={`group flex flex-col rounded-xl border p-4 text-left transition-all ${
                o.comingSoon
                  ? 'border-dashed border-taupe-200 bg-cream-100/60'
                  : 'border-taupe-200 bg-white shadow-sm hover:border-blush-300 hover:shadow'
              }`}
            >
              <span className="font-serif text-lg text-taupe-900">
                {o.label}
              </span>
              <span className="mt-1 text-xs leading-snug text-taupe-500">
                {o.blurb}
              </span>
              <span className="mt-3 text-[11px] tracking-widest2 uppercase text-blush-500">
                {o.comingSoon ? 'Coming soon' : `${count} pieces`}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}

function CategoryPills({
  active,
  onChange,
}: {
  active: string;
  onChange: (id: string) => void;
}) {
  return (
    <div
      id="categories"
      className="flex snap-x gap-2 overflow-x-auto px-4 pb-2 sm:justify-center sm:px-6"
    >
      {categories.map((c) => (
        <button
          key={c.id}
          onClick={() => onChange(c.id)}
          className={`flex-shrink-0 snap-start rounded-full border px-5 py-2 text-sm tracking-wide transition-all ${
            active === c.id
              ? 'border-taupe-900 bg-taupe-900 text-cream-50'
              : 'border-taupe-200 bg-white text-taupe-600 hover:border-blush-300 hover:text-blush-600'
          }`}
        >
          {c.label}
        </button>
      ))}
    </div>
  );
}

function Shop({
  products,
  active,
  setActive,
  query,
  setQuery,
  heading,
}: {
  products: Product[];
  active: string;
  setActive: (id: string) => void;
  query: string;
  setQuery: (q: string) => void;
  heading: string;
}) {
  const filtered = useMemo(
    () =>
      products.filter(
        (p) =>
          (active === 'all' || p.category === active) &&
          p.name.toLowerCase().includes(query.trim().toLowerCase())
      ),
    [products, active, query]
  );

  return (
    <section id="shop" className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <h2 className="font-serif text-3xl text-taupe-900">{heading}</h2>
        <div className="relative">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-taupe-400"
            strokeWidth={1.5}
          />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search pieces…"
            className="w-full rounded-full border border-taupe-200 bg-white py-2.5 pl-10 pr-4 text-sm text-taupe-900 placeholder:text-taupe-300 focus:border-blush-300 focus:outline-none md:w-64"
          />
        </div>
      </div>

      <CategoryPills active={active} onChange={setActive} />

      {filtered.length === 0 ? (
        <p className="py-16 text-center text-sm text-taupe-500">
          Nothing matches your search just yet — try another word.
        </p>
      ) : (
        <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </section>
  );
}

function BadgeRow({
  products,
  badge,
  title,
  onSelect,
}: {
  products: Product[];
  badge: string;
  title: string;
  onSelect: () => void;
}) {
  const list = products.filter((p) => p.badge === badge);
  if (list.length === 0) return null;
  return (
    <section className="bg-blush-50/60 py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="font-serif text-3xl text-taupe-900">{title}</h2>
          <button
            onClick={onSelect}
            className="text-sm tracking-wide text-blush-600 underline-offset-4 hover:underline"
          >
            View in collection
          </button>
        </div>
        <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-3 xl:grid-cols-4">
          {list.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="bg-taupe-100/60 py-16">
      <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
        <p className="mb-3 text-xs tracking-widest2 uppercase text-blush-500">
          Our Story
        </p>
        <h2 className="font-serif text-3xl text-taupe-900">
          Made with a soft touch
        </h2>
        <p className="mt-4 leading-relaxed text-taupe-600">
          YSM began with a simple idea: the smallest details bring the
          most joy. What started as a table of handmade charms for friends has
          grown into a small studio in Karachi, sending soft, elegant
          accessories to handbag lovers across Pakistan and around the world.
        </p>
        <p className="mt-3 leading-relaxed text-taupe-600">
          Every piece is chosen for its craftsmanship and quiet beauty —
          materials that age gracefully, colors that whisper rather than shout,
          and details you will notice every time you pick up your bag.
        </p>
        <div className="mt-10 grid gap-8 sm:grid-cols-3">
          {[
            {
              icon: Banknote,
              title: 'COD all over Pakistan',
              text: 'Pay cash at your door — plus Easypaisa, JazzCash, and bank transfer.',
            },
            {
              icon: Package,
              title: 'Free delivery in Pakistan',
              text: 'Karachi 1–2 days, other cities 3–7 days. No shipping charge.',
            },
            {
              icon: RefreshCcw,
              title: '7-day exchange',
              text: 'Easy exchanges in Pakistan within seven days.',
            },
          ].map(({ icon: Icon, title, text }) => (
            <div key={title} className="flex flex-col items-center gap-2">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-blush-100">
                <Icon className="h-5 w-5 text-blush-600" strokeWidth={1.5} />
              </span>
              <h3 className="font-serif text-lg text-taupe-900">{title}</h3>
              <p className="text-sm text-taupe-500">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-taupe-900 py-12 text-cream-200">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <p className="font-serif text-2xl">
              <img src={`${import.meta.env.BASE_URL}logo.png`} alt="YSM" className="mb-3 block h-14 w-14 object-contain sm:h-16 sm:w-16" /><span className="font-semibold tracking-[0.35em] text-blush-300">YSM</span>
            </p>
            <p className="mt-2 max-w-xs text-sm text-cream-200/70">
              Soft, elegant accessories for every handbag. Designed in Karachi,
              shipped across Pakistan and worldwide.
            </p>
            <div className="mt-4 space-y-1 text-sm text-cream-200/70">
              <p className="flex items-center gap-2">
                <Phone className="h-4 w-4" strokeWidth={1.5} />
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-cream-50"
                >
                  WhatsApp {WHATSAPP_DISPLAY}
                </a>
              </p>
              <p className="flex items-center gap-2">
                <MapPin className="h-4 w-4" strokeWidth={1.5} />
                Karachi, Pakistan
              </p>
              <p className="flex items-center gap-2">
                <Mail className="h-4 w-4" strokeWidth={1.5} />
                hello@ysm.example
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-8 text-sm">
            <div>
              <p className="mb-3 text-xs tracking-widest2 uppercase text-blush-300">
                Shop
              </p>
              <ul className="space-y-2 text-cream-200/70">
                {categories
                  .filter((c) => c.id !== 'all')
                  .map((c) => (
                    <li key={c.id}>
                      <a href="#shop" className="hover:text-cream-50">
                        {c.label}
                      </a>
                    </li>
                  ))}
              </ul>
            </div>
            <div>
              <p className="mb-3 text-xs tracking-widest2 uppercase text-blush-300">
                Occasions
              </p>
              <ul className="space-y-2 text-cream-200/70">
                <li>
                  <a href="#occasions" className="hover:text-cream-50">
                    Office
                  </a>
                </li>
                <li>
                  <a href="#occasions" className="hover:text-cream-50">
                    University
                  </a>
                </li>
                <li>
                  <a href="#occasions" className="hover:text-cream-50">
                    Daily / Crossbody
                  </a>
                </li>
                <li>
                  <a href="#occasions" className="hover:text-cream-50">
                    Wedding / Eid
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="text-sm">
            <p className="mb-3 text-xs tracking-widest2 uppercase text-blush-300">
              Orders &amp; Support
            </p>
            <p className="text-cream-200/70">
              Pakistan: Cash on Delivery (COD), Bank Transfer, Easypaisa,
              JazzCash, Card. COD recommended.
            </p>
            <p className="mt-2 text-xs text-cream-200/50">
              Global: Card and PayPal.
            </p>
            <p className="mt-2 text-cream-200/70">
              Delivery: Karachi 1–2 days · other Pakistan cities 3–7 days. Free
              delivery in Pakistan — no shipping charge.
            </p>
            <p className="mt-2 text-xs text-cream-200/50">
              International: 7–14 days.
            </p>
            <p className="mt-2 text-cream-200/70">
              Returns: 7-day exchange in Pakistan.
            </p>
            <p className="mt-2 text-xs text-cream-200/50">
              Global: 14-day returns.
            </p>
            <div className="mt-4 flex items-center gap-3">
              {[Instagram, Facebook, Mail].map((Icon, i) => (
                <a
                  key={i}
                  href="#top"
                  aria-label="Social link"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-cream-200/20 transition-colors hover:bg-cream-200/10"
                >
                  <Icon className="h-4 w-4" strokeWidth={1.5} />
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-10 border-t border-cream-200/10 pt-6 text-center text-xs text-cream-200/50">
          © {new Date().getFullYear()} YSM. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

function StoreFront() {
  const [products, setProducts] = useState<Product[] | null>(null);
  const [loadError, setLoadError] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [active, setActive] = useState('all');
  const [query, setQuery] = useState('');

  useEffect(() => {
    fetchProducts()
      .then(setProducts)
      .catch(() => setLoadError(true));
  }, []);

  function selectOccasion(occasionId: string) {
    const occasion = occasions.find((o) => o.id === occasionId);
    if (!occasion || occasion.comingSoon) return;
    // Occasions map to a set of product categories; show the first matching
    // category filter (or All for the full-accessories occasion).
    const matches = categories.filter((c) =>
      occasion.filterCategories.includes(c.id)
    );
    setActive(matches.length === 1 ? matches[0].id : 'all');
    setQuery('');
    document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' });
  }

  return (
    <div className="min-h-screen bg-cream-50 font-sans text-taupe-900">
      <Header />
      <TrustBar />
      <Hero />
      {products && (
        <Occasions products={products} onSelect={selectOccasion} />
      )}
      <Shop
        products={products ?? []}
        active={active}
        setActive={setActive}
        query={query}
        setQuery={setQuery}
        heading="The Collection"
      />
      {products && (
        <BadgeRow
          products={products}
          badge="Bestseller"
          title="Best Sellers"
          onSelect={() => {
            setActive('all');
            setQuery('');
            document
              .getElementById('shop')
              ?.scrollIntoView({ behavior: 'smooth' });
          }}
        />
      )}
      {products && (
        <BadgeRow
          products={products}
          badge="New"
          title="New Arrivals"
          onSelect={() => {
            setActive('all');
            setQuery('');
            document
              .getElementById('shop')
              ?.scrollIntoView({ behavior: 'smooth' });
          }}
        />
      )}
      <About />
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <PaymentsDeliveryReturns />
      </section>
      <Footer />
      <CartDrawer onCheckout={() => setCheckoutOpen(true)} />
      <CheckoutModal
        open={checkoutOpen}
        onClose={() => setCheckoutOpen(false)}
      />
      <QuickViewModal />
      {products === null && (
        <div className="fixed inset-x-0 top-0 z-50 bg-blush-100 py-2 text-center text-xs tracking-wide text-taupe-700">
          {loadError
            ? 'We could not load the collection. Please refresh the page.'
            : 'Loading the collection…'}
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <ShopProvider>
      <StoreFront />
    </ShopProvider>
  );
}
