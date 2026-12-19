"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { categoryInfo, fabricMeta, productSizes, sizeMeta } from "@/lib/catalog";
import { sceneFor } from "@/lib/product-scenes";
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

export function ProductPicker({
  product,
  layout,
  rating,
}: {
  product: Product;
  layout: PickerLayout;
  rating?: { average: number; count: number };
}) {
  const sizes = productSizes(product);
  const colors = product.colors.length ? product.colors : [FALLBACK_COLOR];
  const [size, setSize] = useState<SizeId>(sizes[0]);
  const [colorIndex, setColorIndex] = useState(0);
  const [qty, setQty] = useState(1);
  const [justAdded, setJustAdded] = useState(false);
  const { addWithIntent, setProductId, setCartOpen, count } = useStore();
  const { has, toggle } = useWishlist();
  const liked = has(product.id);
  const stockLeft = Math.max(0, Math.floor(product.stock ?? 10));
  const outOfStock = stockLeft <= 0;
  const maxQty = Math.max(1, Math.min(8, stockLeft || 1));
  const stockLine = outOfStock ? null : (
    <p className={cn("pdp__stock", stockLeft <= 5 && "is-low")} aria-live="polite">
      <span className="pdp__stock-dot" aria-hidden />
      {stockLeft <= 5
        ? `Only ${stockLeft} left in stock`
        : `${stockLeft} left in stock`}
    </p>
  );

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
    if (outOfStock || !color?.id) return;
    addWithIntent(product.id, size, color.id, qty, intent);
    if (intent === "bag") {
      setJustAdded(true);
      window.setTimeout(() => setJustAdded(false), 2200);
    }
  }

  const isPage = layout === "page";
  const fabric = fabricMeta[product.fabric];

  const actions = outOfStock ? (
    <button type="button" className="btn btn-line" disabled aria-disabled="true">
      Out of stock · Coming soon
    </button>
  ) : isPage ? (
    <>
      <button
        type="button"
        className={cn("btn btn-line", justAdded && "is-added")}
        onClick={() => choose("bag")}
      >
        {justAdded ? "Added to bag" : "Add to bag"}
      </button>
      <button type="button" className="btn btn-solid" onClick={() => choose("checkout")}>
        Buy now
      </button>
    </>
  ) : (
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

  if (isPage) {
    const highlights = [fabric.label, product.includes, ...product.features.slice(0, 1)].filter(Boolean);
    const category = categoryInfo(product.category);
    const optionImage = sceneFor(product);
    const hasDescription =
      Boolean(product.description) && product.description.trim() !== product.summary.trim();

    return (
      <div className="pdp pdp--page pdp--cart pdp--shop">
        <ProductGallery
          product={product}
          color={color}
          layout={layout}
          liked={liked}
          onToggleWish={() => toggle(product.id)}
        />

        <div className="pdp__copy">
          <h1 className="pdp__title">{product.name}</h1>

          <p className="pdp__highlights">
            {highlights.map((item, index) => (
              <span key={item}>
                {index > 0 ? <i aria-hidden>|</i> : null}
                {item}
              </span>
            ))}
          </p>

          {rating ? (
            <a className="pdp__rating" href="#reviews">
              <span className="pdp__rating-stars" aria-hidden>
                {"★★★★★".slice(0, Math.round(rating.average))}
                <span>{"★★★★★".slice(Math.round(rating.average))}</span>
              </span>
              {rating.count > 0
                ? `${rating.average.toFixed(1)} · ${rating.count} ${rating.count === 1 ? "review" : "reviews"}`
                : "No reviews yet · Write one"}
            </a>
          ) : null}

          {outOfStock ? (
            <p className="tag tag-inline" data-tone="ink">
              Out of stock · Coming soon
            </p>
          ) : product.tag ? (
            <p className="tag tag-inline" data-tone="ink">
              {product.tag}
            </p>
          ) : null}

          {colors.length > 1 ? (
            <fieldset className="pdp__options">
              <legend>Available options:</legend>
              <div className="pdp__option-row">
                {colors.map((swatch, index) => (
                  <button
                    key={swatch.id}
                    type="button"
                    className="pdp__option"
                    aria-pressed={index === colorIndex}
                    aria-label={swatch.name}
                    title={swatch.name}
                    onClick={() => setColorIndex(index)}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={optionImage} alt="" />
                    <span className="pdp__option-tint" style={{ background: swatch.hex }} aria-hidden />
                    <span className="pdp__option-name">{swatch.name}</span>
                  </button>
                ))}
              </div>
              <p className="pdp__option-note">
                <strong>Note:</strong> Colour may vary slightly from the images shown. Selected:{" "}
                {color.name}.
              </p>
            </fieldset>
          ) : null}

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
              <p className="pdp__option-note">{sizeMeta[size].detail}</p>
            </fieldset>
          ) : (
            <p className="size-note">{product.sizeDetail ?? sizeMeta[size].detail}</p>
          )}

          <div className="pdp__price-block">
            <p className="price price-lg pdp__price">
              <strong>{inr(pricing.line)}</strong>
              {pricing.off > 0 ? <s className="was">{inr(pricing.was)}</s> : null}
              {pricing.off > 0 ? <em className="off">{pricing.off}% OFF</em> : null}
            </p>
            <p className="pdp__tax">Inclusive of all taxes.</p>
            {pricing.save > 0 ? (
              <p className="save-line pdp__save">You save {inr(pricing.save)} on this selection.</p>
            ) : null}
          </div>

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
                onClick={() => setQty((value) => Math.min(maxQty, value + 1))}
                disabled={qty >= maxQty}
                aria-label="Increase quantity"
              >
                +
              </button>
            </div>
            {stockLine}
          </div>

          <div className="modal-actions pdp__actions">{actions}</div>
          {justAdded || count > 0 ? (
            <button type="button" className="text-link pdp__view-bag" onClick={() => setCartOpen(true)}>
              View bag{count > 0 ? ` (${count})` : ""}
            </button>
          ) : null}

          <div className="pdp__folds">
            <details className="pdp__fold" open>
              <summary>Product description</summary>
              <div className="pdp__fold-body">
                <p className="pdp__fold-lead">{product.summary}</p>
                {hasDescription ? <p>{product.description}</p> : null}
                <p>{fabric.guide}</p>
                <p>
                  <strong>In the box:</strong> {product.includes}.
                </p>
              </div>
            </details>

            <details className="pdp__fold">
              <summary>Materials</summary>
              <div className="pdp__fold-body">
                {product.features.length > 0 ? (
                  <ul className="pdp__feature-points">
                    {product.features.map((feature) => (
                      <li key={feature}>{feature}</li>
                    ))}
                  </ul>
                ) : null}
                <dl className="pdp__specs">
                  <div>
                    <dt>Fabric</dt>
                    <dd>
                      {fabric.label} — {fabric.line}
                    </dd>
                  </div>
                  <div>
                    <dt>Colours</dt>
                    <dd>{colors.map((c) => c.name).join(", ")}</dd>
                  </div>
                  <div>
                    <dt>Collection</dt>
                    <dd>{category.label}</dd>
                  </div>
                </dl>
              </div>
            </details>

            <details className="pdp__fold">
              <summary>Care and clean</summary>
              <div className="pdp__fold-body">
                <p>{product.care ?? fabric.care}</p>
                <ul className="pdp__feature-points">
                  <li>Wash before first use to settle the dye and soften the cloth.</li>
                  <li>Wash dark and light colours separately.</li>
                  <li>Dry in the shade to keep colours clear for longer.</li>
                </ul>
                <p>
                  Full notes for every fabric are on the <Link href="/care">care page</Link>.
                </p>
              </div>
            </details>

            <details className="pdp__fold">
              <summary>Size and delivery</summary>
              <div className="pdp__fold-body">
                <ul className="pdp__feature-points">
                  {sizes.map((s) => (
                    <li key={s}>
                      {sizeMeta[s].label}: {sizeMeta[s].detail} · {inr(sizedPrice(product.price, s))}
                    </li>
                  ))}
                </ul>
                {product.sizeDetail ? <p>{product.sizeDetail}</p> : null}
                <p>
                  Free shipping from ₹{site.freeShippingAt.toLocaleString("en-IN")}. Cash on delivery
                  is available in the bag. See the <Link href="/size-guide">size guide</Link> and{" "}
                  <Link href="/shipping">shipping &amp; returns</Link>.
                </p>
              </div>
            </details>
          </div>
        </div>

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
              className={cn("btn btn-line", justAdded && "is-added")}
              onClick={() => choose("bag")}
              disabled={outOfStock}
            >
              {justAdded ? "Added" : "Add to bag"}
            </button>
            <button
              type="button"
              className="btn btn-solid"
              onClick={() => choose("checkout")}
              disabled={outOfStock}
            >
              Buy now
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="pdp">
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
        {rating ? (
          <a className="pdp__rating" href="#reviews">
            <span className="pdp__rating-stars" aria-hidden>
              {"★★★★★".slice(0, Math.round(rating.average))}
              <span>{"★★★★★".slice(Math.round(rating.average))}</span>
            </span>
            {rating.count > 0
              ? `${rating.average.toFixed(1)} · ${rating.count} ${rating.count === 1 ? "review" : "reviews"}`
              : "No reviews yet · Write one"}
          </a>
        ) : null}
        {outOfStock ? (
          <p className="tag tag-inline" data-tone="ink">
            Out of stock · Coming soon
          </p>
        ) : product.tag ? (
          <p className="tag tag-inline" data-tone="ink">
            {product.tag}
          </p>
        ) : null}
        <p className="pdp__summary">{product.summary}</p>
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
                onClick={() => setQty((value) => Math.min(maxQty, value + 1))}
                disabled={qty >= maxQty}
                aria-label="Increase quantity"
              >
                +
              </button>
            </div>
            {stockLine}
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

    </div>
  );
}
