"use client";

/**
 * ExploreByColor
 * -----------------------------------------------------------------------------
 * Stoa-style two-column colour explorer with real lifestyle photography:
 *  - Left: colour family grid (photo + tint) + shop-all CTA
 *  - Right: category tabs + horizontal product cards with live colour wash
 */

import Image from "next/image";
import Link from "next/link";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { categoryMeta, fabricMeta, products, tagTone } from "@/lib/catalog";
import { inr, offPercent, wasPrice } from "@/lib/pricing";
import { useStore } from "@/components/store";
import { cn } from "@/lib/cn";
import { fadeUp } from "@/lib/motion";
import type { CategoryId, Product } from "@/lib/types";

type ColorFamily = {
  id: string;
  label: string;
  hex: string;
  image: string;
  match: string[];
};

type CategoryTab = {
  id: CategoryId;
  label: string;
};

const colorImg = (name: string) => `/colors/${name}.jpg`;

const COLOR_FAMILIES: ColorFamily[] = [
  { id: "blue", label: "Blue", hex: "#31456b", image: colorImg("blue"), match: ["indigo", "navy", "midnight", "blue", "sky", "ink", "slate"] },
  { id: "purple", label: "Purple", hex: "#6a3a4a", image: colorImg("purple"), match: ["lilac", "plum", "berry", "rani", "wine"] },
  { id: "black", label: "Black", hex: "#1c1c1e", image: colorImg("black"), match: ["black", "charcoal", "graphite"] },
  { id: "mustard", label: "Mustard", hex: "#c8ae8e", image: colorImg("mustard"), match: ["marigold", "mehndi", "sand", "oat", "champagne"] },
  { id: "white", label: "White", hex: "#f3f0e8", image: colorImg("white"), match: ["white", "ivory", "pearl", "cream", "cloud"] },
  { id: "multi", label: "Multicolor", hex: "#d7e6d4", image: colorImg("multi"), match: ["stripe", "floral", "garden", "check", "stars"] },
  { id: "green", label: "Green", hex: "#7d8f72", image: colorImg("green"), match: ["sage", "olive", "forest", "mint", "moss", "leaf", "pine"] },
  { id: "beige", label: "Beige", hex: "#e4d5bf", image: colorImg("beige"), match: ["sand", "oat", "stone", "flax", "taupe", "cream", "champagne"] },
  { id: "pink", label: "Pink", hex: "#e3b7be", image: colorImg("pink"), match: ["blush", "rose", "petal", "peach"] },
  { id: "grey", label: "Grey", hex: "#c5c8ce", image: colorImg("grey"), match: ["grey", "pewter", "fog", "mist", "slate"] },
  { id: "brown", label: "Brown", hex: "#8a5a2b", image: colorImg("brown"), match: ["clay", "rust", "sand", "mehndi"] },
  { id: "maroon", label: "Maroon", hex: "#6e3040", image: colorImg("maroon"), match: ["maroon", "wine", "berry", "plum"] },
  { id: "teal", label: "Teal", hex: "#3e5c4a", image: colorImg("teal"), match: ["forest", "pine", "moss", "mint"] },
  { id: "lavender", label: "Lavender", hex: "#d7c6e6", image: colorImg("lavender"), match: ["lilac", "lavender"] },
  { id: "red", label: "Red", hex: "#a33b5b", image: colorImg("red"), match: ["rani", "rose", "berry", "maroon"] },
  { id: "ivory", label: "Ivory", hex: "#f0e2c8", image: colorImg("ivory"), match: ["ivory", "pearl", "white", "cream"] },
];

const CATEGORY_TABS: CategoryTab[] = [
  { id: "solid-bedsheets", label: "Solid Bedsheets" },
  { id: "ethnic-bedsheets", label: "Ethnic Bedsheets" },
  { id: "trendy-prints", label: "Trendy Prints" },
  { id: "bedspreads", label: "Bedspreads" },
  { id: "comforters", label: "Comforters" },
];

const CARD_SCENES = [
  colorImg("card-a"),
  colorImg("card-b"),
  colorImg("card-c"),
  colorImg("card-d"),
  "/collections/bedsheets.jpg",
  "/collections/comforters.jpg",
  "/collections/dohars.jpg",
  "/collections/bestsellers.jpg",
];

const CATEGORY_SCENE: Partial<Record<CategoryId, string>> = {
  "solid-bedsheets": "/collections/bedsheets.jpg",
  "ethnic-bedsheets": "/collections/wedding.jpg",
  "trendy-prints": "/collections/bestsellers.jpg",
  "single-dohars": "/collections/dohars.jpg",
  "double-dohars": "/collections/dohars.jpg",
  bedspreads: "/collections/bedcovers.jpg",
  "pillows-cushions": "/collections/pillows.jpg",
  "cushion-covers": "/collections/cushions.jpg",
  comforters: "/collections/comforters.jpg",
};

function matchesFamily(product: Product, family: ColorFamily): boolean {
  const hay = product.colors
    .map((c) => `${c.id} ${c.name}`.toLowerCase())
    .join(" ");
  return family.match.some((token) => hay.includes(token.toLowerCase()));
}

function preferredColorIndex(product: Product, family: ColorFamily): number {
  const index = product.colors.findIndex((c) =>
    family.match.some((token) =>
      `${c.id} ${c.name}`.toLowerCase().includes(token.toLowerCase()),
    ),
  );
  return index >= 0 ? index : 0;
}

function sceneFor(product: Product, family: ColorFamily): string {
  let hash = 0;
  for (const ch of product.id) hash = (hash * 31 + ch.charCodeAt(0)) >>> 0;
  if (hash % 3 === 0) return family.image;
  if (hash % 3 === 1) return CATEGORY_SCENE[product.category] ?? CARD_SCENES[hash % CARD_SCENES.length];
  return CARD_SCENES[hash % CARD_SCENES.length];
}

function ColorProductCard({
  product,
  family,
  index,
  active,
}: {
  product: Product;
  family: ColorFamily;
  index: number;
  active: boolean;
}) {
  const { setProductId } = useStore();
  const reduce = useReducedMotion();
  const start = preferredColorIndex(product, family);
  const [swatchIndex, setSwatchIndex] = useState(start);
  const color = product.colors[swatchIndex] ?? product.colors[0];
  const was = wasPrice(product.price);
  const off = offPercent(product.price);
  const visibleSwatches = product.colors.slice(0, 4);
  const extra = Math.max(0, product.colors.length - visibleSwatches.length);
  const scene = useMemo(() => sceneFor(product, family), [product, family]);

  useEffect(() => {
    setSwatchIndex(preferredColorIndex(product, family));
  }, [product, family]);

  return (
    <motion.article
      className="ebc-card"
      variants={reduce ? undefined : fadeUp}
      initial={reduce ? false : "hidden"}
      animate={active ? "show" : "hidden"}
      transition={{ delay: index * 0.04, duration: 0.36 }}
    >
      <button
        type="button"
        className="ebc-card__media"
        onClick={() => setProductId(product.id)}
        aria-label={`Open ${product.name}`}
      >
        <Image
          src={scene}
          alt={`${product.name} in ${color.name}`}
          fill
          sizes="(max-width: 719px) 78vw, (max-width: 1099px) 42vw, 280px"
          className="ebc-card__photo"
        />
        <span
          className="ebc-card__wash"
          style={{ background: `linear-gradient(160deg, ${color.hex}cc, ${color.hex}55 48%, transparent 78%)` }}
          aria-hidden
        />
        <span className="ebc-card__grain" aria-hidden />
        <span className="ebc-card__color-chip" style={{ background: color.hex }}>
          {color.name}
        </span>
        {product.tag && (
          <span className="ebc-card__badge" data-tone={tagTone(product.tag)}>
            {product.tag}
          </span>
        )}
      </button>

      <div className="ebc-card__body">
        <div className="ebc-card__pills">
          <span>{fabricMeta[product.fabric].label}</span>
          <span>{categoryMeta[product.category].label}</span>
        </div>

        <h3 className="ebc-card__title">
          <Link href={`/product/${product.id}`}>{product.name}</Link>
        </h3>

        <p className="ebc-card__price">
          <s>{inr(was)}</s>
          <strong>{inr(product.price)}</strong>
          <em>{off}% OFF</em>
        </p>

        <div className="ebc-card__swatches" role="group" aria-label={`Colours for ${product.name}`}>
          {visibleSwatches.map((swatch, i) => (
            <button
              key={swatch.id}
              type="button"
              className={cn("ebc-card__swatch", i === swatchIndex && "is-active")}
              style={{ background: swatch.hex }}
              aria-label={swatch.name}
              aria-pressed={i === swatchIndex}
              onClick={() => setSwatchIndex(i)}
            />
          ))}
          {extra > 0 && <span className="ebc-card__more">+{extra}</span>}
        </div>

        <button
          type="button"
          className="ebc-card__cta"
          onClick={() => setProductId(product.id)}
        >
          Add to cart
        </button>
      </div>
    </motion.article>
  );
}

export default function ExploreByColor() {
  const [colorId, setColorId] = useState(COLOR_FAMILIES[0].id);
  const [tabId, setTabId] = useState<CategoryId>("solid-bedsheets");
  const [progress, setProgress] = useState(0.18);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  const family = COLOR_FAMILIES.find((item) => item.id === colorId) ?? COLOR_FAMILIES[0];

  const filtered = useMemo(() => {
    return products
      .filter((product) => product.category === tabId)
      .filter((product) => matchesFamily(product, family))
      .slice(0, 8);
  }, [family, tabId]);

  const matchCount = useMemo(
    () =>
      products.filter(
        (product) => product.category === tabId && matchesFamily(product, family),
      ).length,
    [family, tabId],
  );

  const shopHref = `/search?q=${encodeURIComponent(family.label)}`;
  const ctaLabel = `Shop all ${family.label} ${
    CATEGORY_TABS.find((tab) => tab.id === tabId)?.label.toLowerCase() ?? "sets"
  }`;

  const measure = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const max = Math.max(0, el.scrollWidth - el.clientWidth);
    const left = Math.abs(el.scrollLeft);
    setCanPrev(left > 2);
    setCanNext(max > 2 && left < max - 2);
    setProgress(max <= 0 ? 1 : Math.min(1, Math.max(0.12, left / max || 0.12)));
  }, []);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    measure();
    el.addEventListener("scroll", measure, { passive: true });
    window.addEventListener("resize", measure);
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(measure) : null;
    ro?.observe(el);
    return () => {
      el.removeEventListener("scroll", measure);
      window.removeEventListener("resize", measure);
      ro?.disconnect();
    };
  }, [measure, filtered]);

  useEffect(() => {
    scrollerRef.current?.scrollTo({ left: 0 });
    measure();
  }, [family.id, tabId, measure]);

  function scrollProducts(direction: 1 | -1) {
    const el = scrollerRef.current;
    if (!el) return;
    el.scrollBy({
      left: direction * el.clientWidth * 0.75,
      behavior: reduce ? "auto" : "smooth",
    });
  }

  return (
    <section className="ebc section" aria-labelledby="ebc-heading">
      <div className="ebc__layout wrap">
        <aside className="ebc__sidebar">
          <p className="eyebrow">Filter the room</p>
          <h2 id="ebc-heading" className="ebc__heading">
            Explore by Color
          </h2>
          <p className="ebc__lede">
            Tap a colour, then a room. Cards update with real bed scenes washed in the colourway you pick.
          </p>

          <div className="ebc__feature">
            <Image
              key={family.id}
              src={family.image}
              alt=""
              fill
              sizes="(max-width: 979px) 90vw, 280px"
              className="ebc__feature-img"
              priority
            />
            <span
              className="ebc__feature-wash"
              style={{ background: `linear-gradient(180deg, transparent 20%, ${family.hex}dd)` }}
              aria-hidden
            />
            <span className="ebc__feature-label">{family.label}</span>
          </div>

          <div className="ebc__swatch-grid" role="listbox" aria-label="Colour families">
            {COLOR_FAMILIES.map((swatch) => (
              <button
                key={swatch.id}
                type="button"
                role="option"
                aria-selected={swatch.id === family.id}
                className={cn("ebc__swatch", swatch.id === family.id && "is-active")}
                onClick={() => setColorId(swatch.id)}
              >
                <span className="ebc__swatch-media">
                  <Image
                    src={swatch.image}
                    alt=""
                    fill
                    sizes="72px"
                    className="ebc__swatch-img"
                  />
                  <span
                    className="ebc__swatch-tint"
                    style={{ background: swatch.hex }}
                    aria-hidden
                  />
                </span>
                <span className="ebc__swatch-label">{swatch.label}</span>
              </button>
            ))}
          </div>

          <Link href={shopHref} className="ebc__shop-all">
            {ctaLabel}
          </Link>
        </aside>

        <div className="ebc__main">
          <div className="ebc__tabs" role="tablist" aria-label="Product type">
            {CATEGORY_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={tab.id === tabId}
                className={cn("ebc__tab", tab.id === tabId && "is-active")}
                onClick={() => setTabId(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <p className="ebc__result" aria-live="polite">
            {matchCount === 0
              ? `No ${family.label.toLowerCase()} pieces in this room yet`
              : `${matchCount} ${family.label.toLowerCase()} ${matchCount === 1 ? "look" : "looks"}`}
          </p>

          <AnimatePresence mode="wait">
            {filtered.length === 0 ? (
              <motion.p
                key="empty"
                className="ebc__empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                Nothing in {family.label.toLowerCase()} for this room yet. Try another colour or category.
              </motion.p>
            ) : (
              <motion.div
                key={`${family.id}-${tabId}`}
                ref={scrollerRef}
                className="ebc__products"
                role="list"
                initial={reduce ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: reduce ? 0 : 0.28 }}
              >
                {filtered.map((product, index) => (
                  <div key={product.id} role="listitem">
                    <ColorProductCard
                      product={product}
                      family={family}
                      index={index}
                      active
                    />
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>

          <div className="ebc__nav">
            <button
              type="button"
              aria-label="Previous products"
              disabled={!canPrev || filtered.length === 0}
              onClick={() => scrollProducts(-1)}
            >
              Previous
            </button>
            <div className="ebc__progress" aria-hidden>
              <span style={{ transform: `scaleX(${progress})` }} />
            </div>
            <button
              type="button"
              aria-label="Next products"
              disabled={!canNext || filtered.length === 0}
              onClick={() => scrollProducts(1)}
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
