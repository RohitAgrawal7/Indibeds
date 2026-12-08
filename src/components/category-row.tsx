/**
 * ShopByCollection
 * -----------------------------------------------------------------------------
 * Horizontal row of large "collection" cards (image + title + text + Shop button).
 *
 * Same markup, class names and behaviour as the original HTML:
 *  - Each card is one <a class="sbc-item"> link
 *  - <picture>: desktop image from 1200px up, mobile image below that
 *  - Lazy loaded images, decorative alt=""
 *
 * This component has no state or browser-only code, so it is a Server Component
 * (no "use client" needed). It can still be imported inside client components.
 *
 * Usage (App Router):
 *   import ShopByCollection, { DEFAULT_COLLECTIONS } from "@/components/ShopByCollection";
 *
 *   export default function Page() {
 *     return <ShopByCollection items={DEFAULT_COLLECTIONS} />;
 *   }
 */

import { PRODUCT_LINES } from "@/lib/product-lines";

/* -------------------------------------------------------------------------- */
/* Types                                                                      */
/* -------------------------------------------------------------------------- */

export interface CollectionItem {
  title: string;
  description: string;
  href: string;
  /** Image used from 1200px viewport width and up */
  desktopImage: string;
  /** Image used below 1200px (also the <img> fallback) */
  mobileImage: string;
  /** Decorative by default, set only if the image carries meaning */
  alt?: string;
  /** Button label, defaults to "Shop" */
  buttonLabel?: string;
}

export interface ShopByCollectionProps {
  items?: CollectionItem[];
  /**
   * Base URL for image paths starting with "/".
   * The original paths were served by the Frette storefront.
   */
  assetBaseUrl?: string;
  /** Viewport width where the desktop image takes over */
  desktopBreakpoint?: number;
  className?: string;
}

/* -------------------------------------------------------------------------- */
/* Helpers                                                                    */
/* -------------------------------------------------------------------------- */

function resolveSrc(src: string, baseUrl: string): string {
  if (!baseUrl) return src;
  if (src.startsWith("/") && !src.startsWith("//")) {
    return `${baseUrl.replace(/\/+$/, "")}${src}`;
  }
  return src;
}

/* -------------------------------------------------------------------------- */
/* Component                                                                  */
/* -------------------------------------------------------------------------- */

export default function ShopByCollection({
  items = DEFAULT_COLLECTIONS,
  assetBaseUrl = "",
  desktopBreakpoint = 1200,
  className = "",
}: ShopByCollectionProps) {
  if (items.length === 0) return null;

  return (
    <div className={`slot__container shop-by-collection-wrap${className ? ` ${className}` : ""}`}>
      <div className="slot__content wrap" style={{ marginBottom: 12 }}>
        <p className="eyebrow">Our products</p>
        <h2 className="explore-collection__title" style={{ margin: 0 }}>
          Shop by product
        </h2>
      </div>
      <div className="slot__content">
        <div className="shop-by-collection">
          <div className="shop-by-collection__items has-overlay-scrollbar">
            {items.map((item) => (
              <a key={item.href} className="sbc-item" href={item.href}>
                <div className="sbc-item__media-wrapper">
                  <picture>
                    <source
                      srcSet={resolveSrc(item.desktopImage, assetBaseUrl)}
                      media={`(min-width: ${desktopBreakpoint}px)`}
                    />
                    {/* Plain <img> on purpose: <picture> art direction */}
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      className="sbc-item__background-img"
                      src={resolveSrc(item.mobileImage, assetBaseUrl)}
                      alt={item.alt ?? item.title}
                      loading="lazy"
                    />
                  </picture>
                </div>

                <div className="sbc-item__content">
                  <div className="sbc-item__content-heading">
                    <h3 className="sbc-item__content-title">{item.title}</h3>
                  </div>

                  <div className="sbc-item__content-inner">
                    <div className="sbc-item__content-body" aria-live="polite">
                      {item.description}
                    </div>

                    {/*
                      The original was <div class="sbc-item__button" href="...">.
                      A div can't have href (invalid HTML, and TypeScript rejects it),
                      and the whole card is already a link, so the button is a plain div.
                    */}
                    <div className="sbc-item__button">
                      <span>{item.buttonLabel ?? "Shop"}</span>
                    </div>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Default content — Indibeds product lines                                   */
/* -------------------------------------------------------------------------- */

/** One shoppable card per Indibeds product line, in store order. */
export const DEFAULT_COLLECTIONS: CollectionItem[] = PRODUCT_LINES.map((line) => ({
  title: line.label,
  description: line.lede,
  href: line.href,
  desktopImage: line.image,
  mobileImage: line.image,
  buttonLabel: `Shop ${line.label}`,
  alt: line.label,
}));