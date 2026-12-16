"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { fabricMeta, productSizes, sizeMeta } from "@/lib/catalog";
import { ProductGallery } from "@/components/product-gallery";
import { inr, offPercent, savedAmount, sizedPrice, wasPrice } from "@/lib/pricing";
import { useStore } from "@/components/store";
import { cn } from "@/lib/cn";
import { useWishlist } from "@/lib/wishlist";
import { site } from "@/lib/site";
import type { AddIntent, Product, SizeId } from "@/lib/types";

type PickerLayout = "modal" | "page";

const FALLBACK_COLOR = {
  id: "ivory",
  name: "Ivory",
  hex: "#e7dcc8",
  pattern: "weave" as const,
};

export function ProductPicker({ product, layout }: { product: Product; layout: PickerLayout }) {
  const sizes = productSizes(product);
  const colors = product.colors.length ? product.colors : [FALLBACK_COLOR];
  const [size, setSize] = useState<SizeId>(sizes[0]);
  const [colorIndex, setColorIndex] = useState(0);
  const [qty, setQty] = useState(1);
  const [justAdded, setJustAdded] = useState(false);
  const { addWithIntent, setProductId, setCartOpen, count } = useStore();
  const { has, toggle } = useWishlist();
  const liked = has(product.id);

  const color = colors[Math.min(colorIndex, colors.length - 1)] ?? FALLBACK_COLOR;

  const pricing = useMemo(() => {
    const unit = sizedPrice(product.price, size);
    const compare = product.compareAt ? sizedPrice(product.compareAt, size) : undefined;
    const line = unit * qty;
    return {
      unit,
      line,
      was: wasPrice(unit, compare) * qty,
      save: savedAmount(unit, compare) * qty,
      off: offPercent(unit, compare),
    };
  }, [product.compareAt, product.price, qty, size]);

  function choose(intent: AddIntent) {
    if (!color?.id) return;
    addWithIntent(product.id, size, color.id, qty, intent);
    if (intent === "bag") {
      setJustAdded(true);
      window.setTimeout(() => setJustAdded(false), 2200);
    }
  }

  const actions = (
    <>
      <button
        type="button"
        className={cn("btn btn-solid", justAdded && "is-added")}
        onClick={() => choose("bag")}
      >
        {justAdded ? "Added to bag" : "Add to bag"}
      </button>
      <button type="button" className="btn btn-line" onClick={() => choose("checkout")}>
        Buy now
      </button>
      {justAdded || count > 0 ? (
        <button type="button" className="btn btn-line" onClick={() => setCartOpen(true)}>
          View bag{count > 0 ? ` (${count})` : ""}
        </button>
      ) : null}
    </>
  );

  return (
    <div className={cn("pdp", layout === "page" && "pdp--page", layout === "page" && "pdp--cart")}>
      <ProductGallery
        product={product}
        color={color}
        layout={layout}
        liked={liked}
        onToggleWish={() => toggle(product.id)}
      />

      <div className="pdp__copy">
        <p className="pdp__fabric">{fabricMeta[product.fabric].label}</p>
        <h1 id={layout === "modal" ? "product-title" : undefined} className="pdp__title">
          {product.name}
        </h1>
        {product.tag && (
          <p className="tag tag-inline" data-tone="ink">
            {product.tag}
          </p>
        )}
        <p className="pdp__summary">{product.summary}</p>
        {layout === "page" && product.description ? (
          <p className="pdp__description">{product.description}</p>
        ) : null}

        {product.features.length > 0 ? (
          <ul className="pdp__feature-points">
            {product.features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
        ) : null}

        <div className="pdp__price-block">
          <p className="price price-lg pdp__price">
            <strong>{inr(pricing.line)}</strong>
            <s className="was">{inr(pricing.was)}</s>
            <em className="off">{pricing.off}% OFF</em>
          </p>
          <p className="save-line pdp__save">You save {inr(pricing.save)} on this selection.</p>
          <p className="live-pick pdp__live" aria-live="polite">
            {sizeMeta[size].label}
            {sizes.length > 1 ? ` · ${sizeMeta[size].detail}` : ""} · {color.name} · Qty {qty}
          </p>
        </div>

        {sizes.length > 1 ? (
          <fieldset className="choice-set pdp__sizes">
            <legend>Size</legend>
            <div className="choice-row">
              {sizes.map((option) => (
                <button
                  key={option}
                  type="button"
                  className="choice"
                  aria-pressed={size === option}
                  onClick={() => setSize(option)}
                >
                  <strong>{sizeMeta[option].label}</strong>
                  <span>{inr(sizedPrice(product.price, option))}</span>
                </button>
              ))}
            </div>
          </fieldset>
        ) : (
          <p className="size-note">{product.sizeDetail ?? sizeMeta[size].detail}</p>
        )}

        <fieldset className="choice-set pdp__colours">
          <legend>Colour</legend>
          <div className="dot-row">
            {colors.map((swatch, index) => (
              <button
                key={swatch.id}
                type="button"
                className="dot dot-lg"
                style={{ background: swatch.hex }}
                aria-label={swatch.name}
                aria-pressed={index === colorIndex}
                onClick={() => setColorIndex(index)}
              />
            ))}
          </div>
          <p className="meta pdp__colour-note">
            {color.name}. Colour does not change the price.
          </p>
        </fieldset>

        <div className="qty-row pdp__qty">
          <span id={`${product.id}-qty`}>Quantity</span>
          <div className="qty" role="group" aria-labelledby={`${product.id}-qty`}>
            <button
              type="button"
              onClick={() => setQty((value) => Math.max(1, value - 1))}
              aria-label="Decrease quantity"
            >
              −
            </button>
            <span>{qty}</span>
            <button
              type="button"
              onClick={() => setQty((value) => Math.min(8, value + 1))}
              aria-label="Increase quantity"
            >
              +
            </button>
          </div>
        </div>

        <div className="modal-actions pdp__actions">{actions}</div>

        <p className="pdp__ship">
          Free shipping from ₹{site.freeShippingAt.toLocaleString("en-IN")}. Cash on delivery
          available in the bag.
        </p>
        <p className="includes pdp__includes">Includes {product.includes}.</p>

        {layout === "modal" && (
          <Link
            className="text-link pdp__more"
            href={`/product/${product.id}`}
            onClick={() => setProductId(null)}
          >
            Full cloth notes
          </Link>
        )}

      </div>

      {layout === "page" ? (
        <div className="pdp-sticky" aria-label="Add to bag">
          <div className="pdp-sticky__price">
            <strong>{inr(pricing.line)}</strong>
            <span>
              {sizeMeta[size].label} · {color.name} · Qty {qty}
            </span>
          </div>
          <div className="pdp-sticky__actions">
            <button
              type="button"
              className={cn("btn btn-solid", justAdded && "is-added")}
              onClick={() => choose("bag")}
            >
              {justAdded ? "Added" : "Add to bag"}
            </button>
            <button type="button" className="btn btn-line" onClick={() => choose("checkout")}>
              Buy now
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
