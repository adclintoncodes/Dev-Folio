"use client";

import Image from "next/image";
import { Playfair_Display } from "next/font/google";
import { useEffect, useId, useMemo, useState } from "react";
import {
  ArrowRight,
  Heart,
  Minus,
  Plus,
  ShoppingCart,
  X,
} from "lucide-react";
import { assetPath } from "@/lib/assetPath";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["700"],
});

const BRAND = "#89011A";
const BADGE = "#FA0111";

type NavId = "Home" | "Catalogue" | "Favorites" | "Profile" | "Settings";

type Product = {
  id: string;
  name: string;
  price: number;
  image: string;
  imageAlt: string;
};

const NAV: NavId[] = ["Home", "Catalogue", "Favorites", "Profile", "Settings"];

const PRODUCTS: Product[] = [
  {
    id: "headphones",
    name: "Wireless Headphones",
    price: 79.99,
    image: "/crimson-mart/headphones.png",
    imageAlt: "White wireless over-ear headphones",
  },
  {
    id: "macbook",
    name: "MacBook Air",
    price: 999.0,
    image: "/crimson-mart/macbook.png",
    imageAlt: "Open silver MacBook Air",
  },
  {
    id: "bottle",
    name: "Water Bottle",
    price: 24.5,
    image: "/crimson-mart/bottle.png",
    imageAlt: "White insulated water bottle",
  },
  {
    id: "hoodie",
    name: "Harvard Hoodie",
    price: 65.0,
    image: "/crimson-mart/hoodie.png",
    imageAlt: "Crimson Harvard hoodie",
  },
];

const FEATURES = [
  {
    src: "/crimson-mart/icon-truck.png",
    label: "Fast Delivery",
    w: 66,
    h: 46,
  },
  {
    src: "/crimson-mart/icon-shield.png",
    label: "Secure Payments",
    w: 42,
    h: 46,
  },
  {
    src: "/crimson-mart/icon-people.png",
    label: "Peer-to-Peer Sharing",
    w: 58,
    h: 41,
  },
  {
    src: "/crimson-mart/icon-heart.png",
    label: "Save Your Favorites",
    w: 48,
    h: 40,
  },
] as const;

function money(value: number) {
  return `$${value.toFixed(2)}`;
}

function AvatarMark({ className }: { className?: string }) {
  const clipId = `cm-avatar-${useId().replace(/:/g, "")}`;
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <defs>
        <clipPath id={clipId}>
          <circle cx="28" cy="28" r="20" />
        </clipPath>
      </defs>
      <circle cx="28" cy="28" r="20" fill="#fff" />
      <g clipPath={`url(#${clipId})`}>
        <circle cx="28" cy="22.2" r="6.2" fill={BRAND} />
        <ellipse cx="28" cy="39.5" rx="10.6" ry="8.4" fill={BRAND} />
      </g>
      <circle cx="42.4" cy="41.6" r="6.6" fill="#fff" />
    </svg>
  );
}

export default function CrimsonMartDemo() {
  const [active, setActive] = useState<NavId>("Home");
  const [favorites, setFavorites] = useState<Record<string, boolean>>({});
  const [cart, setCart] = useState<Record<string, number>>({});
  const [cartOpen, setCartOpen] = useState(false);
  const [dialog, setDialog] = useState<null | "about" | "contact">(null);
  const [sent, setSent] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [notifyOrders, setNotifyOrders] = useState(true);
  const [notifyDrops, setNotifyDrops] = useState(false);

  const cartCount = useMemo(
    () => Object.values(cart).reduce((sum, qty) => sum + qty, 0),
    [cart],
  );

  const cartLines = useMemo(
    () =>
      PRODUCTS.map((product) => ({
        product,
        qty: cart[product.id] ?? 0,
      })).filter((line) => line.qty > 0),
    [cart],
  );

  const subtotal = cartLines.reduce(
    (sum, line) => sum + line.product.price * line.qty,
    0,
  );

  const favoriteCount = Object.values(favorites).filter(Boolean).length;

  const catalogue =
    active === "Favorites"
      ? PRODUCTS.filter((product) => favorites[product.id])
      : PRODUCTS;

  useEffect(() => {
    if (!toast) return;
    const id = window.setTimeout(() => setToast(null), 1700);
    return () => window.clearTimeout(id);
  }, [toast]);

  function selectNav(item: NavId) {
    setActive(item);
    if (item === "Home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    window.requestAnimationFrame(() => {
      document.getElementById("catalogue")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    });
  }

  function addToCart(product: Product) {
    setCart((prev) => ({ ...prev, [product.id]: (prev[product.id] ?? 0) + 1 }));
    setToast(`${product.name} added to cart`);
  }

  function setQty(id: string, qty: number) {
    setCart((prev) => {
      const next = { ...prev };
      if (qty <= 0) delete next[id];
      else next[id] = qty;
      return next;
    });
  }

  function toggleFavorite(id: string) {
    setFavorites((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  const showCatalogue = active === "Home" || active === "Catalogue" || active === "Favorites";

  return (
    <div className="min-h-[calc(100vh-49px)] bg-white text-[#1a1a1a]">
      <h1 className="sr-only">Crimson Mart</h1>

      <header className="bg-[#89011A] text-white">
        <div className="relative mx-auto flex h-[clamp(68px,4.97vw,84px)] max-w-[1720px] items-center px-[clamp(16px,2.9vw,52px)]">
          <div className="flex items-center gap-[clamp(16px,2.6vw,46px)]">
            <ShoppingCart
              className="h-[clamp(32px,2.75vw,48px)] w-[clamp(32px,2.75vw,48px)]"
              strokeWidth={2}
              aria-hidden
            />
            <Image
              src={assetPath("/crimson-mart/logo-wordmark.png")}
              alt="Crimson Mart"
              width={166}
              height={57}
              priority
              className="h-[clamp(44px,3.42vw,58px)] w-auto"
            />
          </div>

          <span
            className="ml-[clamp(28px,6.2vw,108px)] hidden h-[46%] w-px bg-white lg:block"
            aria-hidden
          />

          <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-[clamp(18px,2.5vw,46px)] lg:flex">
            {NAV.map((item) => {
              const on = active === item;
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => selectNav(item)}
                  className={`rounded-full text-[clamp(14px,0.92vw,16px)] font-semibold transition ${
                    on
                      ? "bg-white px-[clamp(16px,1.35vw,24px)] py-[clamp(7px,0.55vw,11px)] text-[#89011A]"
                      : "px-1 py-2 text-white hover:text-white/80"
                  }`}
                >
                  {item}
                </button>
              );
            })}
          </nav>

          <div className="ml-auto flex items-center gap-[clamp(12px,1.35vw,22px)]">
            <button
              type="button"
              className="relative"
              aria-label={`Cart, ${cartCount} items`}
              onClick={() => setCartOpen(true)}
            >
              <ShoppingCart
                className="h-[clamp(26px,2vw,36px)] w-[clamp(26px,2vw,36px)]"
                strokeWidth={2}
              />
              <span
                className="absolute -right-[10px] -top-[11px] flex h-[clamp(18px,1.62vw,28px)] min-w-[clamp(18px,1.62vw,28px)] items-center justify-center rounded-full px-[3px] text-[clamp(11px,0.78vw,14px)] font-bold leading-none text-white"
                style={{ backgroundColor: BADGE }}
              >
                {cartCount}
              </span>
            </button>
            <button
              type="button"
              aria-label="Profile"
              onClick={() => selectNav("Profile")}
              className="rounded-full"
            >
              <AvatarMark className="h-[clamp(34px,2.55vw,46px)] w-[clamp(34px,2.55vw,46px)]" />
            </button>
          </div>
        </div>

        <nav className="flex justify-between gap-1 overflow-x-auto px-3 pb-3 lg:hidden">
          {NAV.map((item) => {
            const on = active === item;
            return (
              <button
                key={item}
                type="button"
                onClick={() => selectNav(item)}
                className={`shrink-0 rounded-full px-2 py-1.5 text-[12.5px] font-semibold sm:px-3.5 sm:text-sm ${
                  on ? "bg-white text-[#89011A]" : "text-white"
                }`}
              >
                {item}
              </button>
            );
          })}
        </nav>
      </header>

      <a
        href="#catalogue"
        aria-label="Welcome to Crimson Mart. Shop smarter. Together. Browse Catalogue."
        onClick={(event) => {
          event.preventDefault();
          setActive("Catalogue");
          document.getElementById("catalogue")?.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
        }}
        className="relative block w-full overflow-hidden bg-[#F7D5D8] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-white"
        style={{ aspectRatio: "1671 / 339" }}
      >
        <Image
          src={assetPath("/crimson-mart/hero-banner.png")}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-fill"
        />
      </a>

      <section className="bg-white">
        <div className="mx-auto grid max-w-[1720px] grid-cols-2 xl:grid-cols-4">
          {FEATURES.map((feature, index) => (
            <div
              key={feature.label}
              className="relative flex items-center justify-center gap-[clamp(8px,1.05vw,16px)] px-3 py-[clamp(14px,1.2vw,22px)]"
            >
              {index > 0 && (
                <span
                  className="absolute left-0 top-1/2 hidden h-[clamp(28px,2.55vw,44px)] w-px -translate-y-1/2 bg-[#c9a4ab] xl:block"
                  aria-hidden
                />
              )}
              <Image
                src={assetPath(feature.src)}
                alt=""
                width={feature.w}
                height={feature.h}
                className="h-[clamp(28px,2.4vw,42px)] w-auto"
              />
              <span className="text-[clamp(13px,1.02vw,17.5px)] font-bold tracking-[-0.01em] text-[#161616]">
                {feature.label}
              </span>
            </div>
          ))}
        </div>
      </section>

      <section
        id="catalogue"
        className="scroll-mt-16 mx-auto max-w-[1720px] px-[clamp(16px,2.95vw,52px)] pb-[clamp(18px,2.15vw,38px)] pt-[clamp(4px,0.4vw,10px)]"
      >
        <div className="mb-[clamp(10px,0.85vw,16px)] flex items-center gap-[clamp(12px,1.4vw,24px)]">
          <h2
            className={`${playfair.className} shrink-0 text-[clamp(28px,2.22vw,40px)] font-bold leading-none tracking-[-0.015em] text-[#89011A]`}
          >
            {active === "Favorites"
              ? "Your Favorites"
              : active === "Profile"
                ? "Your Profile"
                : active === "Settings"
                  ? "Settings"
                  : "Our Catalogue"}
          </h2>
          {showCatalogue && (
            <>
              <div className="h-[1.5px] min-w-[24px] flex-1 bg-[#89011A]" />
              <button
                type="button"
                onClick={() => selectNav("Catalogue")}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-full border-[1.5px] border-[#89011A] px-[clamp(12px,1.05vw,18px)] py-[clamp(6px,0.48vw,9px)] text-[clamp(13px,0.9vw,15px)] font-semibold text-[#89011A] transition hover:bg-[#89011A] hover:text-white"
              >
                View All
                <ArrowRight className="h-[1.05em] w-[1.05em]" strokeWidth={2.25} />
              </button>
            </>
          )}
        </div>

        {showCatalogue && (
          <>
            {catalogue.length === 0 ? (
              <div className="rounded-[18px] border border-[#efe7e8] bg-[#fffafa] px-6 py-16 text-center">
                <Heart className="mx-auto h-8 w-8 text-[#89011A]" />
                <p className="mt-3 text-lg font-semibold text-[#1a1a1a]">
                  No favorites yet
                </p>
                <p className="mt-1 text-sm text-[#5c5355]">
                  Tap the heart on a product to save it here.
                </p>
                <button
                  type="button"
                  onClick={() => selectNav("Home")}
                  className="mt-5 rounded-full bg-[#89011A] px-4 py-2 text-sm font-semibold text-white"
                >
                  Browse the catalogue
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 xl:grid-cols-4 xl:gap-[clamp(18px,3vw,52px)]">
                {catalogue.map((product) => {
                  const liked = Boolean(favorites[product.id]);
                  return (
                    <article
                      key={product.id}
                      className="relative flex flex-col rounded-[18px] border border-[#ece4e4] bg-white px-[clamp(14px,1.15vw,18px)] pb-[clamp(12px,0.95vw,16px)] pt-[clamp(10px,0.75vw,14px)] shadow-[0_8px_22px_-18px_rgba(60,10,20,0.55)]"
                    >
                      <button
                        type="button"
                        aria-label={
                          liked
                            ? `Remove ${product.name} from favorites`
                            : `Save ${product.name} to favorites`
                        }
                        aria-pressed={liked}
                        onClick={() => toggleFavorite(product.id)}
                        className="absolute right-[clamp(10px,0.9vw,14px)] top-[clamp(10px,0.75vw,14px)] z-10"
                      >
                        <Heart
                          className={`h-[clamp(16px,1.15vw,20px)] w-[clamp(16px,1.15vw,20px)] ${
                            liked
                              ? "fill-[#89011A] text-[#89011A]"
                              : "fill-transparent text-[#89011A]"
                          }`}
                          strokeWidth={1.75}
                        />
                      </button>
                      <div className="relative h-[148px] sm:h-[142px] xl:h-[150px]">
                        <Image
                          src={assetPath(product.image)}
                          alt={product.imageAlt}
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 25vw"
                          className="object-contain object-center"
                        />
                      </div>
                      <h3 className="mt-2 text-[clamp(14px,0.92vw,15.5px)] font-semibold leading-tight tracking-[-0.01em] text-[#1c1c1c]">
                        {product.name}
                      </h3>
                      <div className="mt-2.5 flex items-center justify-between gap-2">
                        <p className="text-[clamp(17px,1.15vw,20px)] font-bold leading-none text-[#89011A]">
                          {money(product.price)}
                        </p>
                        <button
                          type="button"
                          onClick={() => addToCart(product)}
                          className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#89011A] px-[clamp(11px,0.85vw,15px)] py-[clamp(7px,0.52vw,9px)] text-[clamp(12px,0.78vw,13.5px)] font-semibold text-white transition hover:bg-[#6f0116]"
                        >
                          <ShoppingCart
                            className="h-[1.05em] w-[1.05em]"
                            strokeWidth={2.25}
                          />
                          Add to Cart
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </>
        )}

        {active === "Profile" && (
          <div className="mx-auto max-w-xl rounded-[18px] border border-[#efe8e8] bg-white px-8 py-10 text-center shadow-[0_10px_28px_-20px_rgba(80,10,20,0.45)]">
            <AvatarMark className="mx-auto h-20 w-20" />
            <p
              className={`${playfair.className} mt-4 text-3xl font-bold text-[#89011A]`}
            >
              Clinton Adorsoo
            </p>
            <p className="mt-1 text-sm font-medium text-[#5c5355]">
              Crimson Mart member
            </p>
            <dl className="mx-auto mt-8 grid max-w-sm grid-cols-3 gap-3 text-center">
              {[
                ["In cart", String(cartCount)],
                ["Saved", String(favoriteCount)],
                ["Orders", "0"],
              ].map(([label, value]) => (
                <div key={label} className="rounded-2xl bg-[#fff5f6] px-2 py-3">
                  <dt className="text-xs font-semibold uppercase tracking-wide text-[#8a6168]">
                    {label}
                  </dt>
                  <dd className="mt-1 text-xl font-bold text-[#89011A]">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        )}

        {active === "Settings" && (
          <div className="mx-auto max-w-xl overflow-hidden rounded-[18px] border border-[#efe8e8] bg-white shadow-[0_10px_28px_-20px_rgba(80,10,20,0.45)]">
            {[
              {
                label: "Order updates",
                detail: "Email when a peer accepts a handoff.",
                on: notifyOrders,
                set: setNotifyOrders,
              },
              {
                label: "New drops",
                detail: "Hear when catalogue pieces land.",
                on: notifyDrops,
                set: setNotifyDrops,
              },
            ].map((row) => (
              <div
                key={row.label}
                className="flex items-center justify-between gap-4 border-b border-[#f3ecec] px-6 py-5 last:border-b-0"
              >
                <div>
                  <p className="font-semibold text-[#1a1a1a]">{row.label}</p>
                  <p className="text-sm text-[#6b5e60]">{row.detail}</p>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={row.on}
                  onClick={() => row.set((value) => !value)}
                  className={`relative h-7 w-12 rounded-full transition ${
                    row.on ? "bg-[#89011A]" : "bg-[#e4d7d9]"
                  }`}
                >
                  <span
                    className={`absolute top-0.5 h-6 w-6 rounded-full bg-white shadow transition ${
                      row.on ? "left-[22px]" : "left-0.5"
                    }`}
                  />
                </button>
              </div>
            ))}
          </div>
        )}
      </section>

      <footer className="bg-[#89011A] text-white">
        <div className="mx-auto flex h-[clamp(64px,5.02vw,86px)] max-w-[1720px] flex-wrap items-center justify-between gap-3 px-[clamp(16px,4.4vw,76px)] text-[clamp(13px,0.9vw,15px)]">
          <div className="flex items-center gap-[clamp(12px,1.3vw,22px)]">
            <button
              type="button"
              className="font-medium hover:underline"
              onClick={() => {
                setSent(false);
                setDialog("about");
              }}
            >
              About Us
            </button>
            <span className="h-4 w-px bg-white/80" aria-hidden />
            <button
              type="button"
              className="font-medium hover:underline"
              onClick={() => {
                setSent(false);
                setDialog("contact");
              }}
            >
              Contact
            </button>
          </div>
          <p className="font-medium text-white/95">
            © 2026 Crimson Mart. All rights reserved.
          </p>
        </div>
      </footer>

      {cartOpen && (
        <div className="fixed inset-0 z-[80]">
          <button
            type="button"
            aria-label="Close cart"
            className="absolute inset-0 bg-[#2a060c]/45"
            onClick={() => setCartOpen(false)}
          />
          <aside className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-white shadow-2xl">
            <div className="flex items-center justify-between bg-[#89011A] px-5 py-4 text-white">
              <div>
                <p className={`${playfair.className} text-2xl leading-none`}>
                  Your Cart
                </p>
                <p className="mt-1 text-sm text-white/80">
                  {cartCount === 0
                    ? "Nothing here yet"
                    : `${cartCount} item${cartCount === 1 ? "" : "s"}`}
                </p>
              </div>
              <button
                type="button"
                aria-label="Close"
                onClick={() => setCartOpen(false)}
                className="rounded-full p-1.5 hover:bg-white/10"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="flex-1 space-y-4 overflow-y-auto px-5 py-5">
              {cartLines.length === 0 && (
                <div className="px-2 py-16 text-center">
                  <ShoppingCart className="mx-auto h-8 w-8 text-[#89011A]" />
                  <p className="mt-3 font-semibold">Your cart is empty</p>
                  <button
                    type="button"
                    className="mt-4 rounded-full bg-[#89011A] px-4 py-2 text-sm font-semibold text-white"
                    onClick={() => {
                      setCartOpen(false);
                      selectNav("Catalogue");
                    }}
                  >
                    Browse Catalogue
                  </button>
                </div>
              )}
              {cartLines.map(({ product, qty }) => (
                <div key={product.id} className="flex gap-3">
                  <div className="relative h-16 w-24 shrink-0 overflow-hidden rounded-xl bg-[#faf7f7]">
                    <Image
                      src={assetPath(product.image)}
                      alt=""
                      fill
                      sizes="96px"
                      className="object-contain"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <p className="font-semibold leading-tight">{product.name}</p>
                      <button
                        type="button"
                        className="text-xs font-semibold text-[#89011A]"
                        onClick={() => setQty(product.id, 0)}
                      >
                        Remove
                      </button>
                    </div>
                    <p className="mt-1 text-sm font-bold text-[#89011A]">
                      {money(product.price)}
                    </p>
                    <div className="mt-2 inline-flex items-center rounded-full border border-[#eadfe1]">
                      <button
                        type="button"
                        aria-label={`Decrease ${product.name}`}
                        className="px-2 py-1"
                        onClick={() => setQty(product.id, qty - 1)}
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="min-w-6 text-center text-sm font-semibold">
                        {qty}
                      </span>
                      <button
                        type="button"
                        aria-label={`Increase ${product.name}`}
                        className="px-2 py-1"
                        onClick={() => setQty(product.id, qty + 1)}
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            {cartLines.length > 0 && (
              <div className="border-t border-[#f0e6e7] px-5 py-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-semibold text-[#5c5355]">Subtotal</span>
                  <span className="text-lg font-bold text-[#89011A]">
                    {money(subtotal)}
                  </span>
                </div>
                <button
                  type="button"
                  className="mt-3 w-full rounded-full bg-[#89011A] py-3 text-sm font-semibold text-white hover:bg-[#6f0116]"
                  onClick={() => {
                    setCart({});
                    setCartOpen(false);
                    setToast("Order placed. Thank you.");
                  }}
                >
                  Checkout
                </button>
              </div>
            )}
          </aside>
        </div>
      )}

      {dialog && (
        <div className="fixed inset-0 z-[80] grid place-items-center p-4">
          <button
            type="button"
            aria-label="Close dialog"
            className="absolute inset-0 bg-[#2a060c]/45"
            onClick={() => setDialog(null)}
          />
          <div className="relative w-full max-w-lg rounded-[20px] bg-white p-6 shadow-2xl sm:p-8">
            <button
              type="button"
              aria-label="Close"
              className="absolute right-4 top-4 rounded-full p-1 text-[#89011A]"
              onClick={() => setDialog(null)}
            >
              <X className="h-5 w-5" />
            </button>
            {dialog === "about" ? (
              <>
                <p className={`${playfair.className} text-3xl text-[#89011A]`}>
                  About Us
                </p>
                <p className="mt-3 text-[15px] leading-relaxed text-[#3c3335]">
                  Crimson Mart is a campus storefront for the things students
                  actually share: headphones, hoodies, laptops, and the water
                  bottle that never leaves a backpack. Fast delivery, secure
                  payments, and peer-to-peer handoffs — shop smarter, together.
                </p>
              </>
            ) : sent ? (
              <>
                <p className={`${playfair.className} text-3xl text-[#89011A]`}>
                  Message sent
                </p>
                <p className="mt-3 text-[15px] leading-relaxed text-[#3c3335]">
                  Thanks for writing in. A Crimson Mart teammate will reply
                  shortly.
                </p>
              </>
            ) : (
              <form
                className="space-y-3"
                onSubmit={(event) => {
                  event.preventDefault();
                  setSent(true);
                }}
              >
                <p className={`${playfair.className} text-3xl text-[#89011A]`}>
                  Contact
                </p>
                <label className="block text-sm font-semibold" htmlFor="cm-name">
                  Name
                </label>
                <input
                  id="cm-name"
                  required
                  className="w-full rounded-xl border border-[#eadfe1] px-3 py-2 text-sm outline-none ring-[#89011A] focus:ring-2"
                />
                <label className="block text-sm font-semibold" htmlFor="cm-msg">
                  Message
                </label>
                <textarea
                  id="cm-msg"
                  required
                  rows={4}
                  className="w-full rounded-xl border border-[#eadfe1] px-3 py-2 text-sm outline-none ring-[#89011A] focus:ring-2"
                />
                <button
                  type="submit"
                  className="rounded-full bg-[#89011A] px-5 py-2.5 text-sm font-semibold text-white"
                >
                  Send
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {toast && (
        <div className="fixed bottom-5 left-1/2 z-[90] -translate-x-1/2 rounded-full bg-[#1a1a1a] px-4 py-2 text-sm font-medium text-white shadow-lg">
          {toast}
        </div>
      )}
    </div>
  );
}
