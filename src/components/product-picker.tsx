"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { fabricMeta, productSizes, sizeMeta } from "@/lib/catalog";
import { ClothStudy } from "@/components/cloth";
import { inr, offPercent, savedAmount, sizedPrice, wasPrice } from "@/lib/pricing";
import { useStore } from "@/components/store";
import { cn } from "@/lib/cn";
import { easeQuick } from "@/lib/motion";
import type { AddIntent, Product, SizeId } from "@/lib/types";

type PickerLayout = "modal" | "page";

export function ProductPicker({ product, layout }: { product: Product; layout: PickerLayout }) {
  const sizes = productSizes(product);
  const [size, setSize] = useState<SizeId>(sizes[0]);
  const [colorIndex, setColorIndex] = useState(0);
  const [qty, setQty] = useState(1);
  const { addWithIntent, setProductId } = useStore();
  const reduce = useReducedMotion();

  const color = product.colors[colorIndex] ?? product.colors[0];
  const pricing = useMemo(() => {
    const unit = sizedPrice(product.price, size);
    const line = unit * qty;
    return {
      unit,
      line,
      was: wasPrice(unit) * qty,
      save: savedAmount(unit) * qty,
      off: offPercent(unit),
    };
  }, [product.price, qty, size]);

  function choose(intent: AddIntent) {
    addWithIntent(product.id, size, color.id, qty, intent);
  }

  return (
    <div
      className={cn(
        "grid gap-2",
        layout === "modal" ? "md:grid-cols-[0.9fr_1.1fr]" : "md:grid-cols-[0.9fr_1.1fr]",
      )}
    >
      <div className="p-4.5">
        <AnimatePresence mode="wait">
          <motion.div
            key={`${color.id}-${color.pattern}`}
            initial={reduce ? false : { opacity: 0.4 }}
            animate={{ opacity: 1, transition: easeQuick }}
            exit={reduce ? undefined : { opacity: 0.2 }}
          >
            <ClothStudy
              color={color.hex}
              pattern={color.pattern}
              label={`${product.name} in ${color.name}`}
            />
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="grid content-start gap-2 p-4.5">
        <p className="eyebrow m-0">{fabricMeta[product.fabric].label}</p>
        <h2 id={layout === "modal" ? "product-title" : undefined} className="m-0">
          {product.name}
        </h2>
        {product.tag && (
          <p className="tag tag-inline" data-tone="ink">
            {product.tag}
          </p>
        )}
        <p className="summary m-0">{product.summary}</p>

        <p className="price price-lg m-0">
          <strong>{inr(pricing.line)}</strong>
          <s className="was">{inr(pricing.was)}</s>
          <em className="off">{pricing.off}% OFF</em>
        </p>
        <p className="save-line m-0">You save {inr(pricing.save)} on this selection.</p>
        <p className="live-pick m-0" aria-live="polite">
          {sizeMeta[size].label}
          {sizes.length > 1 ? ` · ${sizeMeta[size].detail}` : ""} · {color.name} · Qty {qty}
        </p>

        {sizes.length > 1 ? (
          <fieldset className="choice-set">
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
          <p className="size-note m-0">{product.sizeDetail ?? sizeMeta[size].detail}</p>
        )}

        <fieldset className="choice-set">
          <legend>Colour</legend>
          <div className="dot-row">
            {product.colors.map((swatch, index) => (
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
          <p className="meta m-0 mt-2">{color.name}. Colour does not change the price.</p>
        </fieldset>

        <div className="qty-row">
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

        <div className="modal-actions">
          <button type="button" className="btn btn-solid" onClick={() => choose("bag")}>
            Add to cart
          </button>
          <button type="button" className="btn btn-line" onClick={() => choose("checkout")}>
            Buy now
          </button>
        </div>

        {layout === "modal" && (
          <Link
            className="text-link"
            href={`/product/${product.id}`}
            onClick={() => setProductId(null)}
          >
            Full cloth notes
          </Link>
        )}

        <p className="includes m-0">Includes {product.includes}.</p>
        <ul className="feature-list">
          {product.features.map((feature) => (
            <li key={feature}>{feature}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
