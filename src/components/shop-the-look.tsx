"use client";

/**
 * ShopTheLook
 * -----------------------------------------------------------------------------
 * Real-photo shop-the-look: lifestyle scene, priced hotspots, product rail,
 * look switcher, and add-all — rose-gold / white Indibeds chrome.
 */

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useCatalog } from "@/components/catalog-provider";
import { categoryInfo, fabricMeta, getProduct, productSizes } from "@/lib/catalog";
import { inr, wasPrice } from "@/lib/pricing";
import { useStore } from "@/components/store";
import { cn } from "@/lib/cn";
import type { Product, SizeId } from "@/lib/types";

type LookHotspot = {
  id: string;
  productId: string;
  x: number;
  y: number;
  label?: string;
};

type LookDefinition = {
  id: string;
  title: string;
  blurb: string;
  href: string;
  image: string;
  alt: string;
  productIds: string[];
  thumbs: Record<string, string>;
  hotspots: LookHotspot[];
};

const LOOKS: LookDefinition[] = [
  {
    id: "verandah",
    title: "Verandah stripe bed",
    blurb: "Daylight cotton stripe with a block-print cover and matching pillows.",
    href: "/trendy-prints",
    image: "/looks/verandah-v4.jpg",
    alt: "Styled bedroom with stripe bedding and layered pillows",
    productIds: ["verandah-stripe", "cotton-pillow", "block-cover"],
    thumbs: {
      "verandah-stripe": "/looks/thumb-sheet.jpg",
      "cotton-pillow": "/looks/thumb-pillow.jpg",
      "block-cover": "/looks/thumb-cover.jpg",
    },
    hotspots: [
      { id: "pillow", productId: "cotton-pillow", x: 34, y: 42, label: "Pillow" },
      { id: "sheet", productId: "verandah-stripe", x: 52, y: 58, label: "Sheet" },
      { id: "cover", productId: "block-cover", x: 64, y: 74, label: "Cover" },
    ],
  },
  {
    id: "hotel",
    title: "Hotel satin bed",
    blurb: "Smooth sheen for a finished guest room — sheet, pillow, and quilt cover.",
    href: "/solid-bedsheets",
    image: "/looks/hotel-v4.jpg",
    alt: "Crisp hotel-style white bed with satin finish",
    productIds: ["hotel-satin", "satin-pillow", "quilt-satin-cover"],
    thumbs: {
      "hotel-satin": "/looks/thumb-satin.jpg",
      "satin-pillow": "/looks/thumb-pillow.jpg",
      "quilt-satin-cover": "/looks/thumb-cover.jpg",
    },
    hotspots: [
      { id: "pillow", productId: "satin-pillow", x: 36, y: 40, label: "Pillow" },
      { id: "sheet", productId: "hotel-satin", x: 50, y: 56, label: "Sheet" },
      { id: "cover", productId: "quilt-satin-cover", x: 62, y: 72, label: "Cover" },
    ],
  },
  {
    id: "linen",
    title: "Washed linen bed",
    blurb: "Airy linen sheet with a soft coverlet — lived-in texture, quiet colour.",
    href: "/bedspreads",
    image: "/looks/linen-v4.jpg",
    alt: "Relaxed linen bedding in a bright bedroom",
    productIds: ["washed-linen", "cotton-pillow", "linen-coverlet"],
    thumbs: {
      "washed-linen": "/looks/thumb-dohar.jpg",
      "cotton-pillow": "/looks/thumb-pillow.jpg",
      "linen-coverlet": "/looks/thumb-cover.jpg",
    },
    hotspots: [
      { id: "pillow", productId: "cotton-pillow", x: 32, y: 38, label: "Pillow" },
      { id: "sheet", productId: "washed-linen", x: 48, y: 54, label: "Sheet" },
      { id: "cover", productId: "linen-coverlet", x: 66, y: 70, label: "Coverlet" },
    ],
  },
];

function resolveLookProducts(ids: string[], catalog: Product[]): Product[] {
  return ids
    .map((id) => getProduct(id, catalog))
    .filter((product): product is Product => Boolean(product));
}

function LookThumb({
  product,
  src,
  active,
}: {
  product: Product;
  src: string;
  active: boolean;
}) {
  const color = product.colors[0];
  return (
    <span className={cn("stl__thumb", active && "is-active")}>
      <Image
        src={src}
        alt=""
        fill
        sizes="88px"
        className="stl__thumb-img"
      />
      {color && (
        <span
          className="stl__thumb-wash"
          style={{ background: color.hex }}
          aria-hidden
        />
      )}
    </span>
  );
}

export default function ShopTheLook({
  title = "Shop the look",
  allLooksHref = "/solid-bedsheets",
}: {
  title?: string;
  allLooksHref?: string;
}) {
  const catalog = useCatalog();
  const [lookIndex, setLookIndex] = useState(0);
  const [activeHotspot, setActiveHotspot] = useState<string | null>(null);
  const reduce = useReducedMotion();
  const { add, setCartOpen, setProductId, pushToast } = useStore();

  const look = LOOKS[lookIndex] ?? LOOKS[0];
  const products = useMemo(
    () => resolveLookProducts(look.productIds, catalog),
    [catalog, look.productIds],
  );
  const heroProduct = products[0] ?? getProduct("verandah-stripe", catalog);

  const total = useMemo(
    () => products.reduce((sum, product) => sum + product.price, 0),
    [products],
  );
  const wasTotal = useMemo(
    () => products.reduce((sum, product) => sum + wasPrice(product.price, product.compareAt), 0),
    [products],
  );

  function selectLook(index: number) {
    setLookIndex(index);
    setActiveHotspot(null);
  }

  function addAll() {
    if (products.length === 0) return;
    for (const product of products) {
      const size: SizeId = productSizes(product)[0];
      const colorId = product.colors[0]?.id;
      if (!colorId) continue;
      add(product.id, size, colorId, 1);
    }
    pushToast({
      tone: "success",
      title: "Look added to bag",
      detail: `${products.length} pieces from ${look.title}`,
    });
    setCartOpen(true);
  }

  return (
    <section className="stl section" id="shop" aria-labelledby="stl-heading">
      <div className="stl__header wrap">
        <div>
          <p className="eyebrow">Styled rooms</p>
          <h2 id="stl-heading" className="stl__title">
            {title}
          </h2>
          <p className="stl__lede">
            Tap a pin on the bed, open a piece, or add the full look in one step.
          </p>
        </div>
        <Link href={allLooksHref} className="stl__all">
          Shop all looks
        </Link>
      </div>

      <div className="stl__layout wrap">
        <div className="stl__stage">
          <div className="stl__look">
            <AnimatePresence mode="wait">
              <motion.div
                key={look.id}
                className="stl__scene"
                initial={reduce ? false : { opacity: 0.35, scale: 1.02 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={reduce ? undefined : { opacity: 0 }}
                transition={{ duration: reduce ? 0 : 0.35 }}
              >
                <Image
                  src={look.image}
                  alt={look.alt}
                  fill
                  priority={lookIndex === 0}
                  sizes="(max-width: 899px) 100vw, 65vw"
                  className="stl__photo"
                />
                <span className="stl__shade" aria-hidden />
              </motion.div>
            </AnimatePresence>

            <div className="stl__look-badge">
              <span>{look.title}</span>
              <em>
                {products.length} pieces · {inr(total)}
              </em>
            </div>

            {look.hotspots.map((spot) => {
              const product = getProduct(spot.productId, catalog);
              if (!product) return null;
              const active = activeHotspot === spot.id;
              return (
                <button
                  key={spot.id}
                  type="button"
                  className={cn("stl__hotspot", active && "is-active")}
                  style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                  aria-label={`${spot.label ?? product.name}, ${inr(product.price)}`}
                  onClick={() => {
                    setActiveHotspot(spot.id);
                    setProductId(product.id);
                  }}
                  onMouseEnter={() => setActiveHotspot(spot.id)}
                  onFocus={() => setActiveHotspot(spot.id)}
                  onMouseLeave={() => setActiveHotspot(null)}
                  onBlur={() => setActiveHotspot(null)}
                >
                  <span className="stl__hotspot-dot" aria-hidden />
                  <span className="stl__hotspot-card">
                    <strong>{spot.label ?? product.name}</strong>
                    <span>{inr(product.price)}</span>
                  </span>
                </button>
              );
            })}

            <button
              type="button"
              className="stl__zoom"
              aria-label="Open first piece in this look"
              onClick={() => heroProduct && setProductId(heroProduct.id)}
            >
              View
            </button>
          </div>

          <div className="stl__look-tabs" role="tablist" aria-label="Looks">
            {LOOKS.map((item, index) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={index === lookIndex}
                className={cn("stl__look-tab", index === lookIndex && "is-active")}
                onClick={() => selectLook(index)}
              >
                <span className="stl__look-tab-media">
                  <Image
                    src={item.image}
                    alt=""
                    fill
                    sizes="120px"
                    className="stl__look-tab-img"
                  />
                </span>
                <span className="stl__look-tab-copy">
                  <span className="stl__look-tab-title">{item.title}</span>
                  <span className="stl__look-tab-count">{item.productIds.length} pieces</span>
                </span>
              </button>
            ))}
          </div>
        </div>

        <aside className="stl__side">
          <div className="stl__side-head">
            <p className="stl__side-kicker">This look</p>
            <h3 className="stl__side-title">{look.title}</h3>
            <p className="stl__side-blurb">{look.blurb}</p>
            <p className="stl__side-total">
              <s>{inr(wasTotal)}</s>
              <strong>{inr(total)}</strong>
              <span>for {products.length} pieces</span>
            </p>
          </div>

          <ul className="stl__list">
            {products.map((product) => {
              const highlighted = look.hotspots.some(
                (spot) => spot.productId === product.id && spot.id === activeHotspot,
              );
              const thumb = look.thumbs[product.id] ?? "/looks/thumb-sheet.jpg";
              return (
                <li key={product.id}>
                  <button
                    type="button"
                    className={cn("stl__item", highlighted && "is-active")}
                    onClick={() => setProductId(product.id)}
                    onMouseEnter={() => {
                      const spot = look.hotspots.find((h) => h.productId === product.id);
                      if (spot) setActiveHotspot(spot.id);
                    }}
                    onMouseLeave={() => setActiveHotspot(null)}
                  >
                    <LookThumb product={product} src={thumb} active={highlighted} />
                    <span className="stl__meta">
                      <span className="stl__pills">
                        <span>{fabricMeta[product.fabric].label}</span>
                        <span>{categoryInfo(product.category).label}</span>
                      </span>
                      <span className="stl__name">{product.name}</span>
                      <span className="stl__price">
                        <s>{inr(wasPrice(product.price, product.compareAt))}</s>
                        {inr(product.price)}
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>

          <button type="button" className="stl__add-all" onClick={addAll}>
            Add all to cart · {inr(total)}
          </button>

          <p className="stl__note">
            Pins open the piece with size and colour. Starting sizes are added when you take the
            full look — change them in the bag before you send the order.
          </p>

          <Link href={look.href} className="stl__side-link">
            Browse {look.title.toLowerCase()} room
          </Link>
        </aside>
      </div>
    </section>
  );
}
