"use client";

/**
 * ExploreCollection ("Explore The Collection")
 * -----------------------------------------------------------------------------
 * Real-image tabbed product rows: Sheets / Layers / Finish.
 * Local photos, live catalog counts, scroll rail, tab transitions.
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
import { productsFor } from "@/lib/catalog";
import { PRODUCT_LINES } from "@/lib/product-lines";
import { cn } from "@/lib/cn";
import { fadeUp } from "@/lib/motion";
import type { CategoryId } from "@/lib/types";

export type CollectionCard = {
  title: string;
  href: string;
  image: string;
  alt?: string;
  blurb?: string;
  categoryId?: CategoryId | "store";
};

export type CollectionTab = {
  id: string;
  label: string;
  items: CollectionCard[];
};

const lineCard = (id: CategoryId): CollectionCard => {
  const line = PRODUCT_LINES.find((item) => item.id === id)!;
  return {
    title: line.label,
    href: line.href,
    categoryId: line.id,
    blurb: line.blurb,
    image: line.image,
    alt: line.label,
  };
};

export const COLLECTION_TABS: CollectionTab[] = [
  {
    id: "sheets",
    label: "Sheets",
    items: [
      lineCard("solid-bedsheets"),
      lineCard("ethnic-bedsheets"),
      lineCard("trendy-prints"),
    ],
  },
  {
    id: "layers",
    label: "Layers",
    items: [
      lineCard("single-dohars"),
      lineCard("double-dohars"),
      lineCard("bedspreads"),
      lineCard("comforters"),
    ],
  },
  {
    id: "finish",
    label: "Finish",
    items: [
      lineCard("pillows-cushions"),
      lineCard("cushion-covers"),
      {
        title: "The 1500 Store",
        href: "/the-1500-store",
        categoryId: "store",
        blurb: "Honest starting numbers",
        image: "/collections/store.jpg",
        alt: "Value bedding for everyday beds",
      },
      {
        title: "Size guide",
        href: "/size-guide",
        blurb: "Single, double, and king measures",
        image: "/collections/size-guide.jpg",
        alt: "Measured bed linen layout",
      },
    ],
  },
];

function countFor(categoryId?: CategoryId | "store") {
  if (!categoryId) return null;
  return productsFor(categoryId).length;
}

function ScrollRail({
  items,
  isActive,
}: {
  items: CollectionCard[];
  isActive: boolean;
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
  }, [measure, items]);

  useEffect(() => {
    if (!isActive) return;
    listRef.current?.scrollTo({ left: 0 });
    measure();
  }, [isActive, measure]);

  function page(dir: 1 | -1) {
    const el = listRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.78, behavior: reduce ? "auto" : "smooth" });
  }

  return (
    <div className="explore-collection__rail">
      <div ref={listRef} className="explore-collection__track">
        {items.map((item, index) => {
          const count = countFor(item.categoryId);
          return (
            <motion.div
              key={`${item.href}-${item.title}`}
              variants={reduce ? undefined : fadeUp}
              initial={reduce ? false : "hidden"}
              animate={isActive ? "show" : "hidden"}
              transition={{ delay: index * 0.045, duration: 0.38 }}
              className="explore-collection__snap"
            >
              <Link href={item.href} className="explore-collection__card">
                <span className="explore-collection__media">
                  <Image
                    src={item.image}
                    alt={item.alt ?? item.title}
                    fill
                    sizes="(max-width: 719px) 58vw, 200px"
                    className="explore-collection__img"
                    priority={index < 3}
                  />
                  <span className="explore-collection__shade" aria-hidden />
                </span>
                <span className="explore-collection__copy">
                  <span className="explore-collection__card-title">{item.title}</span>
                  {item.blurb && (
                    <span className="explore-collection__blurb">{item.blurb}</span>
                  )}
                  {count !== null && (
                    <span className="explore-collection__count">
                      {count} {count === 1 ? "piece" : "pieces"}
                    </span>
                  )}
                </span>
              </Link>
            </motion.div>
          );
        })}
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
  const uid = useId().replace(/:/g, "");
  const reduce = useReducedMotion();
  const safeIndex =
    defaultTabIndex >= 0 && defaultTabIndex < tabs.length ? defaultTabIndex : 0;
  const [activeId, setActiveId] = useState(tabs[safeIndex]?.id ?? "");
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const active = useMemo(
    () => tabs.find((tab) => tab.id === activeId) ?? tabs[0],
    [activeId, tabs],
  );
  const totalPieces = useMemo(
    () =>
      tabs.reduce((sum, tab) => {
        const seen = new Set<string>();
        for (const item of tab.items) {
          if (!item.categoryId || seen.has(item.categoryId)) continue;
          seen.add(item.categoryId);
          sum += productsFor(item.categoryId).length;
        }
        return sum;
      }, 0),
    [tabs],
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
        <div>
          <p className="eyebrow">Our products</p>
          <h2 id={`${uid}-title`} className="explore-collection__title">
            {title}
          </h2>
          <p className="explore-collection__lede">
            {active.items.length} looks in {active.label}
            {totalPieces > 0 ? ` · ${totalPieces}+ pieces across the house` : null}
          </p>
        </div>

        <div className="explore-collection__tabs" role="tablist" aria-label={title}>
          {tabs.map((tab, index) => {
            const selected = tab.id === active.id;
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
                <span className="explore-collection__tab-count">{tab.items.length}</span>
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
              <ScrollRail items={tab.items} isActive />
            </motion.div>
          ) : null,
        )}
      </AnimatePresence>
    </section>
  );
}
