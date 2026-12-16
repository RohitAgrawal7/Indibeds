"use client";

/**
 * ExploreCollection ("Explore The Collection")
 * -----------------------------------------------------------------------------
 * Premium product listings by group: Sheets / Layers / Finish.
 * Real lifestyle scenes, price, like, and add-to-bag — not category tiles.
 */

import Image from "next/image";
import Link from "next/link";
import {
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useCatalog } from "@/components/catalog-provider";
import {
  categoryInfo,
  fabricMeta,
  productsFor,
  tagTone,
} from "@/lib/catalog";
import { inr, offPercent, wasPrice } from "@/lib/pricing";
import { useStore } from "@/components/store";
import { IconBag, IconHeart } from "@/components/icons";
import { cn } from "@/lib/cn";
import { fadeUp } from "@/lib/motion";
import { useWishlist } from "@/lib/wishlist";
import type { CategoryId, Product } from "@/lib/types";

export type CollectionTab = {
  id: string;
  label: string;
  categories: CategoryId[];
};

export const COLLECTION_TABS: CollectionTab[] = [
  {
    id: "sheets",
    label: "Sheets",
    categories: ["solid-bedsheets", "ethnic-bedsheets", "trendy-prints"],
  },
  {
    id: "layers",
    label: "Layers",
    categories: ["single-dohars", "double-dohars", "bedspreads", "comforters"],
  },
  {
    id: "finish",
    label: "Finish",
    categories: ["pillows-cushions", "cushion-covers"],
  },
];

const SCENE_POOL = [
  "/collections/bedsheets.jpg",
  "/collections/satin.jpg",
  "/collections/wedding.jpg",
  "/collections/bestsellers.jpg",
  "/collections/dohars.jpg",
  "/collections/bedcovers.jpg",
  "/collections/comforters.jpg",
  "/collections/pillows.jpg",
  "/collections/cushions.jpg",
  "/varieties/kalakriti.jpg",
  "/varieties/milky-white.jpg",
  "/varieties/saffron.jpg",
];

const CATEGORY_SCENE: Record<string, string> = {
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

function hashId(id: string) {
  let hash = 0;
  for (const ch of id) hash = (hash * 31 + ch.charCodeAt(0)) >>> 0;
  return hash;
}

function sceneFor(product: Product): string {
  if (product.image) return product.image;
  const hash = hashId(product.id);
  if (hash % 3 === 0) return CATEGORY_SCENE[product.category] ?? SCENE_POOL[0];
  return SCENE_POOL[hash % SCENE_POOL.length];
}

function hoverSceneFor(product: Product, base: string): string {
  const hash = hashId(`${product.id}-hover`);
  const next = SCENE_POOL[hash % SCENE_POOL.length];
  if (next !== base) return next;
  return SCENE_POOL[(hash + 3) % SCENE_POOL.length];
}

function productsForTab(tab: CollectionTab, catalog: Product[]): Product[] {
  const seen = new Set<string>();
  const list: Product[] = [];
  for (const category of tab.categories) {
    for (const product of productsFor(category, catalog)) {
      if (seen.has(product.id)) continue;
      seen.add(product.id);
      list.push(product);
    }
  }
  return list;
}

function ExploreProductCard({
  product,
  index,
  isActive,
  liked,
  onToggleLike,
}: {
  product: Product;
  index: number;
  isActive: boolean;
  liked: boolean;
  onToggleLike: (id: string) => void;
}) {
  const { setProductId } = useStore();
  const reduce = useReducedMotion();
  const was = wasPrice(product.price, product.compareAt);
  const off = offPercent(product.price, product.compareAt);
  const scene = useMemo(() => sceneFor(product), [product]);
  const hoverScene = useMemo(() => hoverSceneFor(product, scene), [product, scene]);
  const category = categoryInfo(product.category);
  const detailHref = `/product/${product.id}`;

  return (
    <motion.article
      className="explore-product"
      variants={reduce ? undefined : fadeUp}
      initial={reduce ? false : "hidden"}
      animate={isActive ? "show" : "hidden"}
      transition={{ delay: index * 0.04, duration: 0.38 }}
    >
      <div className="explore-product__media">
        <Link
          href={detailHref}
          className="explore-product__photo-btn"
          aria-label={`Open ${product.name}`}
        >
          <Image
            src={scene}
            alt={product.name}
            fill
            sizes="(max-width: 719px) 72vw, 280px"
            className="explore-product__img explore-product__img--base"
            priority={index < 3}
          />
          <Image
            src={hoverScene}
            alt=""
            fill
            sizes="(max-width: 719px) 72vw, 280px"
            className="explore-product__img explore-product__img--hover"
            aria-hidden
          />
          <span className="explore-product__veil" aria-hidden />
        </Link>

        {product.tag && (
          <span className="explore-product__tag" data-tone={tagTone(product.tag)}>
            {product.tag}
          </span>
        )}

        <span className="explore-product__save">Save {off}%</span>

        <button
          type="button"
          className={cn("explore-product__like", liked && "is-liked")}
          aria-label={
            liked ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`
          }
          aria-pressed={liked}
          onClick={() => onToggleLike(product.id)}
        >
          <IconHeart filled={liked} />
        </button>

        <div className="explore-product__actions">
          <Link href={detailHref} className="explore-product__cart">
            <IconBag />
            <span>Check this</span>
          </Link>
          <button
            type="button"
            className="explore-product__view"
            onClick={() => setProductId(product.id)}
          >
            View
          </button>
        </div>
      </div>

      <div className="explore-product__body">
        <p className="explore-product__meta">
          {fabricMeta[product.fabric].label} · {category.label}
        </p>

        <h3 className="explore-product__title">
          <Link href={`/product/${product.id}`}>{product.name}</Link>
        </h3>

        <p className="explore-product__price">
          <s>{inr(was)}</s>
          <strong>{inr(product.price)}</strong>
        </p>
      </div>
    </motion.article>
  );
}

function ProductRail({
  products,
  isActive,
  likes,
  onToggleLike,
}: {
  products: Product[];
  isActive: boolean;
  likes: string[];
  onToggleLike: (id: string) => void;
}) {
  const listRef = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);
  const [progress, setProgress] = useState(0);
  const reduce = useReducedMotion();

  const measure = useCallback(() => {
    const el = listRef.current;
    if (!el) return;
    const max = Math.max(0, el.scrollWidth - el.clientWidth);
    const left = Math.abs(el.scrollLeft);
    setCanPrev(left > 2);
    setCanNext(max > 2 && left < max - 2);
    setProgress(max <= 0 ? 1 : Math.min(1, left / max));
  }, []);

  useEffect(() => {
    const el = listRef.current;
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
  }, [measure, products]);

  useEffect(() => {
    if (!isActive) return;
    listRef.current?.scrollTo({ left: 0 });
    measure();
  }, [isActive, measure]);

  function page(dir: 1 | -1) {
    const el = listRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth, behavior: reduce ? "auto" : "smooth" });
  }

  if (products.length === 0) {
    return (
      <p className="explore-collection__empty wrap">
        No pieces in this group yet — browse another tab.
      </p>
    );
  }

  return (
    <div className="explore-collection__rail">
      <div ref={listRef} className="explore-collection__track">
        {products.map((product, index) => (
          <div key={product.id} className="explore-collection__snap">
            <ExploreProductCard
              product={product}
              index={index}
              isActive={isActive}
              liked={likes.includes(product.id)}
              onToggleLike={onToggleLike}
            />
          </div>
        ))}
      </div>

      <div className="explore-collection__nav">
        <div className="explore-collection__progress" aria-hidden>
          <span style={{ transform: `scaleX(${Math.max(0.12, progress || 0.12)})` }} />
        </div>
        <div className="explore-collection__arrows">
          <button type="button" aria-label="Previous" disabled={!canPrev} onClick={() => page(-1)}>
            Previous
          </button>
          <button type="button" aria-label="Next" disabled={!canNext} onClick={() => page(1)}>
            Next
          </button>
        </div>
      </div>
    </div>
  );
}

export default function ExploreCollection({
  title = "Explore The Collection",
  tabs = COLLECTION_TABS,
  defaultTabIndex = 0,
  className = "",
}: {
  title?: string;
  tabs?: CollectionTab[];
  defaultTabIndex?: number;
  className?: string;
}) {
  const catalog = useCatalog();
  const uid = useId().replace(/:/g, "");
  const reduce = useReducedMotion();
  const safeIndex =
    defaultTabIndex >= 0 && defaultTabIndex < tabs.length ? defaultTabIndex : 0;
  const [activeId, setActiveId] = useState(tabs[safeIndex]?.id ?? "");
  const { ids: likes, toggle: toggleLike } = useWishlist();
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const active = useMemo(
    () => tabs.find((tab) => tab.id === activeId) ?? tabs[0],
    [activeId, tabs],
  );

  const productsByTab = useMemo(() => {
    const map = new Map<string, Product[]>();
    for (const tab of tabs) map.set(tab.id, productsForTab(tab, catalog));
    return map;
  }, [catalog, tabs]);

  const activeProducts = productsByTab.get(active?.id ?? "") ?? [];
  const totalPieces = useMemo(
    () => [...productsByTab.values()].reduce((sum, list) => sum + list.length, 0),
    [productsByTab],
  );

  function select(id: string, focus = false) {
    setActiveId(id);
    if (focus) tabRefs.current[id]?.focus();
  }

  function onKey(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next: number | null = null;
    if (event.key === "ArrowRight") next = (index + 1) % tabs.length;
    if (event.key === "ArrowLeft") next = (index - 1 + tabs.length) % tabs.length;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = tabs.length - 1;
    if (next === null) return;
    event.preventDefault();
    select(tabs[next].id, true);
  }

  if (!active) return null;

  return (
    <section className={cn("explore-collection", className)} aria-labelledby={`${uid}-title`}>
      <div className="explore-collection__head wrap">
        <p className="eyebrow">Our products</p>
        <h2 id={`${uid}-title`} className="explore-collection__title">
          {title}
        </h2>
        <p className="explore-collection__lede">
          {activeProducts.length} bed pieces in {active.label}
          {totalPieces > 0 ? ` · ${totalPieces} across the house` : null}
        </p>

        <div className="explore-collection__tabs" role="tablist" aria-label={title}>
          {tabs.map((tab, index) => {
            const selected = tab.id === active.id;
            const count = productsByTab.get(tab.id)?.length ?? 0;
            return (
              <button
                key={tab.id}
                ref={(node) => {
                  tabRefs.current[tab.id] = node;
                }}
                type="button"
                role="tab"
                id={`${uid}-tab-${tab.id}`}
                aria-controls={`${uid}-panel-${tab.id}`}
                aria-selected={selected}
                tabIndex={selected ? 0 : -1}
                className={cn("explore-collection__tab", selected && "is-active")}
                onClick={() => select(tab.id)}
                onKeyDown={(event) => onKey(event, index)}
              >
                {tab.label}
                <span className="explore-collection__tab-count">{count}</span>
              </button>
            );
          })}
        </div>
      </div>

      <AnimatePresence mode="wait">
        {tabs.map((tab) =>
          tab.id === active.id ? (
            <motion.div
              key={tab.id}
              id={`${uid}-panel-${tab.id}`}
              role="tabpanel"
              aria-labelledby={`${uid}-tab-${tab.id}`}
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: reduce ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              <ProductRail
                products={productsByTab.get(tab.id) ?? []}
                isActive
                likes={likes}
                onToggleLike={toggleLike}
              />
            </motion.div>
          ) : null,
        )}
      </AnimatePresence>
    </section>
  );
}
