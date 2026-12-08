"use client";

/**
 * CategoryRow
 * -----------------------------------------------------------------------------
 * "Explore The Collection" tabbed category row with a horizontally scrollable
 * list of category cards inside every tab panel.
 *
 * Behaviour kept from the original HTML:
 *  - Tabs: Bedding / Bath / Home / Gifting (first tab active by default)
 *  - Only the active panel is visible, the others keep the `hidden` attribute
 *  - Every panel has a scrollable list with Previous / Next buttons
 *  - Same class names, same ARIA wiring (tablist / tab / tabpanel)
 *
 * Improvements over the static HTML:
 *  - Real React state for the active tab (no external JS needed)
 *  - Keyboard support on tabs: ArrowLeft / ArrowRight / Home / End (roving tabindex)
 *  - Previous / Next buttons really scroll the list and enable/disable themselves
 *    based on the scroll position (also on resize and when a tab becomes visible)
 *  - `has-inline-scrollbar` / `has-overlay-scrollbar` class is chosen from real overflow
 *  - Typed data, so content is edited in one place (see DEFAULT_TABS at the bottom)
 *  - Unique ids via useId, so the component can be used more than once per page
 *
 * Usage (App Router):
 *   import CategoryRow, { DEFAULT_TABS } from "@/components/CategoryRow";
 *
 *   export default function Page() {
 *     return <CategoryRow title="Explore The Collection" tabs={DEFAULT_TABS} />;
 *   }
 */

import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";

/* -------------------------------------------------------------------------- */
/* Types                                                                      */
/* -------------------------------------------------------------------------- */

export interface CategoryItem {
  title: string;
  href: string;
  /** Absolute URL, or a path starting with "/" (resolved against assetBaseUrl) */
  image: string;
  /** Falls back to the title when omitted */
  alt?: string;
}

export interface CategoryTab {
  /** Used in ids and data attributes, keep it url-safe, e.g. "bed-categories" */
  id: string;
  label: string;
  items: CategoryItem[];
}

export interface CategoryRowProps {
  title?: string;
  tabs?: CategoryTab[];
  /**
   * Base URL used for image paths that start with "/".
   * The original markup used relative paths served by the Frette storefront.
   */
  assetBaseUrl?: string;
  /** Index of the tab that is open on first render */
  defaultTabIndex?: number;
  className?: string;
}

/* -------------------------------------------------------------------------- */
/* Helpers                                                                    */
/* -------------------------------------------------------------------------- */

const DEFAULT_ASSET_BASE_URL = "https://eu.frette.com";

function resolveImageSrc(src: string, baseUrl: string): string {
  if (src.startsWith("/") && !src.startsWith("//")) {
    return `${baseUrl.replace(/\/+$/, "")}${src}`;
  }
  return src;
}

/* -------------------------------------------------------------------------- */
/* Scrollable list (one per panel)                                            */
/* -------------------------------------------------------------------------- */

interface ScrollableListProps {
  items: CategoryItem[];
  isActive: boolean;
  assetBaseUrl: string;
}

interface ScrollState {
  canPrev: boolean;
  canNext: boolean;
  hasOverflow: boolean;
}

const INITIAL_SCROLL_STATE: ScrollState = {
  canPrev: false,
  canNext: false,
  hasOverflow: false,
};

function ScrollableList({ items, isActive, assetBaseUrl }: ScrollableListProps) {
  const listRef = useRef<HTMLDivElement>(null);
  const [scrollState, setScrollState] = useState<ScrollState>(INITIAL_SCROLL_STATE);
  const [initiated, setInitiated] = useState(false);

  const updateScrollState = useCallback(() => {
    const el = listRef.current;
    if (!el) return;

    // Math.abs keeps this working for RTL layouts where scrollLeft is negative
    const scrolled = Math.abs(el.scrollLeft);
    const maxScroll = el.scrollWidth - el.clientWidth;

    const next: ScrollState = {
      hasOverflow: maxScroll > 1,
      canPrev: scrolled > 1,
      canNext: scrolled < maxScroll - 1,
    };

    // Avoid pointless re-renders while scrolling
    setScrollState((prev) =>
      prev.hasOverflow === next.hasOverflow &&
      prev.canPrev === next.canPrev &&
      prev.canNext === next.canNext
        ? prev
        : next
    );
  }, []);

  // Listen to scroll + size changes
  useEffect(() => {
    const el = listRef.current;
    if (!el) return;

    updateScrollState();
    setInitiated(true);

    el.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", updateScrollState);

    let resizeObserver: ResizeObserver | undefined;
    if (typeof ResizeObserver !== "undefined") {
      resizeObserver = new ResizeObserver(updateScrollState);
      resizeObserver.observe(el);
    }

    return () => {
      el.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
      resizeObserver?.disconnect();
    };
  }, [updateScrollState]);

  // A hidden panel measures 0px wide, so measure again when it becomes visible
  useEffect(() => {
    if (isActive) updateScrollState();
  }, [isActive, updateScrollState]);

  const scrollByPage = (direction: 1 | -1) => {
    const el = listRef.current;
    if (!el) return;
    el.scrollBy({
      left: direction * el.clientWidth * 0.8,
      behavior: "smooth",
    });
  };

  return (
    <div
      className={`scrollable-list js-scrollable${
        initiated ? " scrollable-initiated" : ""
      }`}
    >
      <div
        ref={listRef}
        className={`scrollable-list__items js-scrollable-list ${
          scrollState.hasOverflow ? "has-inline-scrollbar" : "has-overlay-scrollbar"
        }`}
      >
        {items.map((item) => (
          <a key={item.href} className="scrollable-list-item" href={item.href}>
            <div className="scrollable-list-item__media-wrapper">
              {/* Plain <img> on purpose: images come from an external storefront */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                className="scrollable-list-item__img"
                src={resolveImageSrc(item.image, assetBaseUrl)}
                alt={item.alt ?? item.title}
                loading="lazy"
              />
            </div>

            <div className="scrollable-list-item__title">{item.title}</div>
          </a>
        ))}
      </div>

      <div className="scrollable-nav">
        <button
          type="button"
          className="scrollable-nav__prev js-scrollable-prev"
          aria-label="Previous"
          disabled={!scrollState.canPrev}
          onClick={() => scrollByPage(-1)}
        >
          Previous
        </button>
        <button
          type="button"
          className="scrollable-nav__next js-scrollable-next"
          aria-label="Next"
          disabled={!scrollState.canNext}
          onClick={() => scrollByPage(1)}
        >
          Next
        </button>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Main component                                                             */
/* -------------------------------------------------------------------------- */

export default function CategoryRow({
  title = "Explore The Collection",
  tabs = DEFAULT_TABS,
  assetBaseUrl = DEFAULT_ASSET_BASE_URL,
  defaultTabIndex = 0,
  className = "",
}: CategoryRowProps) {
  // useId may contain ":" which is valid in ids, but keep the ids simple
  const uid = useId().replace(/:/g, "");
  const idPrefix = `category-row-${uid}`;

  const safeDefaultIndex =
    defaultTabIndex >= 0 && defaultTabIndex < tabs.length ? defaultTabIndex : 0;
  const [activeTabId, setActiveTabId] = useState<string | undefined>(
    tabs[safeDefaultIndex]?.id
  );
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const tabId = (id: string) => `${idPrefix}-tab-${id}`;
  const panelId = (id: string) => `${idPrefix}-panel-${id}`;

  const selectTab = (id: string, moveFocus = false) => {
    setActiveTabId(id);
    if (moveFocus) tabRefs.current[id]?.focus();
  };

  // Keyboard navigation for the tablist (WAI-ARIA tabs pattern)
  const handleTabKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    let nextIndex: number | null = null;

    switch (event.key) {
      case "ArrowRight":
        nextIndex = (index + 1) % tabs.length;
        break;
      case "ArrowLeft":
        nextIndex = (index - 1 + tabs.length) % tabs.length;
        break;
      case "Home":
        nextIndex = 0;
        break;
      case "End":
        nextIndex = tabs.length - 1;
        break;
      default:
        return;
    }

    event.preventDefault();
    selectTab(tabs[nextIndex].id, true);
  };

  if (tabs.length === 0) return null;

  return (
    <div
      className={`slot__container category-row js-category-row${
        className ? ` ${className}` : ""
      }`}
    >
      <div className="slot__content">
        {tabs.map((tab) => {
          const isActive = tab.id === activeTabId;

          return (
            <div
              key={tab.id}
              className="category-row__panel js-category-row-panel"
              id={panelId(tab.id)}
              data-tab-panel={tab.id}
              role="tabpanel"
              aria-labelledby={tabId(tab.id)}
              hidden={!isActive}
            >
              <ScrollableList
                items={tab.items}
                isActive={isActive}
                assetBaseUrl={assetBaseUrl}
              />
            </div>
          );
        })}
      </div>

      <div className="slot__info">
        <div className="slot__info-inner">
          <h2 className="slot__title">{title}</h2>
        </div>

        <div
          className="category-row__tabs js-category-row-tabs"
          role="tablist"
          aria-label={title}
        >
          {tabs.map((tab, index) => {
            const isActive = tab.id === activeTabId;

            return (
              <button
                key={tab.id}
                ref={(node) => {
                  tabRefs.current[tab.id] = node;
                }}
                type="button"
                className="category-row__tab js-category-row-tab"
                id={tabId(tab.id)}
                data-tab-target={tab.id}
                role="tab"
                aria-controls={panelId(tab.id)}
                aria-selected={isActive}
                tabIndex={isActive ? 0 : -1}
                onClick={() => selectTab(tab.id)}
                onKeyDown={(event) => handleTabKeyDown(event, index)}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Default content (taken 1:1 from the original HTML)                         */
/* -------------------------------------------------------------------------- */

const IMG = "/on/demandware.static/-/Sites-frette-storefront-catalog/default";
const SHOP = "https://eu.frette.com/en_GB";

export const DEFAULT_TABS: CategoryTab[] = [
  {
    id: "bed-categories",
    label: "Bedding",
    items: [
      {
        title: "All Bedding",
        href: `${SHOP}/bed-linens-shop-all`,
        image: `${IMG}/dw8ee007b8/category_images/1110-HP-flip-all-bedding-desktop.jpg`,
      },
      {
        title: "Sheet Sets",
        href: `${SHOP}/sheet-sets`,
        image: `${IMG}/dwafc4361b/category_images/1110-HP-flip-sheet-sets-desktop.jpg`,
      },
      {
        title: "Duvet Covers",
        href: `${SHOP}/duvet-covers`,
        image: `${IMG}/dw8092840b/category_images/1110-HP-flip-duvet-cover-desktop.jpg`,
      },
      {
        title: "Pillowcases & Shams",
        href: `${SHOP}/pillowcases-shams`,
        image: `${IMG}/dwf973a451/category_images/1110-HP-flip-pillowcases-shams-desktop.jpg`,
      },
      {
        title: "Shop Fillers & Pillows",
        href: `${SHOP}/duvets-pillows`,
        image: `${IMG}/dw1427157f/category_images/1110-HP-flip-fillers-desktop.jpg`,
      },
      {
        title: "Shop Decorative Pillows",
        href: `${SHOP}/decorative-cushions`,
        image: `${IMG}/dw97245b68/category_images/1110-HP-flip-fillers-decorative-pillowcases-desktop.jpg`,
      },
      {
        title: "Light Quilts & Bedspreads",
        href: `${SHOP}/quilts-bedspreads`,
        image: `${IMG}/dw41ff200d/category_images/1027-hp-flip-bed-light-quilts-desktop.jpg`,
      },
      {
        title: "Shop All Throws & Blankets",
        href: `${SHOP}/throws-blankets`,
        image: `${IMG}/dwd52d5c2b/category_images/1110-HP-flip-throws-blanket-desktop.jpg`,
      },
      {
        title: "Best Sellers",
        href: `${SHOP}/bestsellers`,
        image: `${IMG}/dw97dd9ad3/category_images/1110-HP-flip-best-sellers-desktop.jpg`,
      },
    ],
  },
  {
    id: "bath-categories",
    label: "Bath",
    items: [
      {
        title: "All Bath",
        href: `${SHOP}/bath-linens-shop-all`,
        image: `${IMG}/dwd357c1d3/category_images/1110-HP-flip-all-bath-desktop-2.jpg`,
      },
      {
        title: "Bathrobes",
        href: `${SHOP}/bath-robes`,
        image: `${IMG}/dwfbeb82ca/category_images/1110-HP-flip-bath-robes-desktop.jpg`,
      },
      {
        title: "Towels",
        href: `${SHOP}/towels`,
        image: `${IMG}/dw64e6b3f0/category_images/1110-HP-flip-towels-desktop.jpg`,
      },
      {
        title: "Bath Best Sellers",
        href: `${SHOP}/best-sellers-bath`,
        image: `${IMG}/dwa8536273/category_images/1110-HP-flip-bath-best-sellers-desktop-2.jpg`,
      },
    ],
  },
  {
    id: "home-categories",
    label: "Home",
    items: [
      {
        title: "All Home",
        href: `${SHOP}/shop-all-home`,
        image: `${IMG}/dw661be381/category_images/1110-HP-flip-shop-all-desktop.jpg`,
      },
      {
        title: "Home Accessories",
        href: `${SHOP}/home-accessories`,
        image: `${IMG}/dw6e6ea6d1/category_images/1110-HP-flip-home-accessories-desktop.jpg`,
      },
      {
        title: "Shop Throws & Blankets",
        href: `${SHOP}/home-throws-blankets`,
        image: `${IMG}/dwd52d5c2b/category_images/1110-HP-flip-throws-blanket-desktop.jpg`,
      },
      {
        title: "Decorative Pillows",
        href: `${SHOP}/home-decorative-cushions`,
        image: `${IMG}/dwc84c7b40/category_images/1110-HP-flip-decorative-pillows-desktop.jpg`,
      },
      {
        title: "Table Linens",
        href: `${SHOP}/table-linens`,
        image: `${IMG}/dwc8046c52/category_images/1110-gifting-flip-gift-shop-all-table-top.jpg`,
      },
    ],
  },
  {
    id: "featured-collections-1",
    label: "Gifting",
    items: [
      {
        title: "Gift for Her",
        href: `${SHOP}/gifts-for-her`,
        image: `${IMG}/dw387fb1ff/category_images/1110-gifting-flip-gifts-for-her-desktop.jpg`,
      },
      {
        title: "Gifts for Him",
        href: `${SHOP}/gifts-for-him`,
        image: `${IMG}/dw90d7107d/category_images/fw26-design-reform-lifestyle-ftw-7-suite-sateen-pyjama-1-desktop-318x318.jpg`,
      },
      {
        title: "Little Luxuries",
        href: `${SHOP}/little-luxuries-eu`,
        image: `${IMG}/dw16aa82a6/category_images/fw26-holiday-lifestyle-6-sanctuary-silk-burgundy-blue-2-desktop-318x318.jpg`,
      },
      {
        title: "Frette Favorites",
        href: `${SHOP}/frette-favorites-eu`,
        image: `${IMG}/dw44990478/category_images/fw26-holiday-bed-6-giftbox-pure-cashmere-throw-tan-rust-anthracite-3-desktop-318x318.jpg`,
      },
      {
        title: "Extra Special",
        href: `${SHOP}/extra-special-eu`,
        image: `${IMG}/dwdd8968ef/category_images/fw26-holiday-bed-5-ultimate-modernism-throw-burgundy-tan-3-desktop-318x318.jpg`,
      },
    ],
  },
];