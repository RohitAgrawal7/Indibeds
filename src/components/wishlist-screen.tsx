"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { Crumbs } from "@/components/blocks";
import { IconHeart } from "@/components/icons";
import { useCatalog } from "@/components/catalog-provider";
import { useStore } from "@/components/store";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/reveal";
import { categoryInfo, fabricMeta, productSizes, sizeMeta } from "@/lib/catalog";
import { inr, offPercent, wasPrice } from "@/lib/pricing";
import { sceneFor } from "@/lib/product-scenes";
import { useWishlist } from "@/lib/wishlist";
import { writeWishlistIds } from "@/lib/wishlist-store";
import type { Product } from "@/lib/types";

export function WishlistScreen() {
  const catalog = useCatalog();
  const { ids, count, setLiked, clear } = useWishlist();
  const { setProductId } = useStore();
  const [signedIn, setSignedIn] = useState<boolean | null>(null);

  useEffect(() => {
    let alive = true;
    fetch("/api/auth/me")
      .then((response) => {
        if (alive) setSignedIn(response.ok);
      })
      .catch(() => {
        if (alive) setSignedIn(false);
      });
    return () => {
      alive = false;
    };
  }, []);

  const products = useMemo(() => {
    const map = new Map(catalog.map((product) => [product.id, product]));
    return ids.flatMap((id) => {
      const product = map.get(id);
      return product ? [product] : [];
    });
  }, [catalog, ids]);

  const missing = Math.max(0, ids.length - products.length);
  const inStock = products.filter((product) => Math.max(0, Math.floor(product.stock ?? 10)) > 0);
  const startingTotal = products.reduce((sum, product) => sum + product.price, 0);

  useEffect(() => {
    if (ids.length === 0 || catalog.length === 0) return;
    const valid = new Set(catalog.map((product) => product.id));
    const next = ids.filter((id) => valid.has(id));
    if (next.length !== ids.length) writeWishlistIds(next);
  }, [catalog, ids]);

  function clearAll() {
    if (!window.confirm("Remove every saved piece from your wishlist?")) return;
    clear();
  }

  return (
    <div className="page-stack wish-page">
      <Crumbs items={[{ label: "Wishlist" }]} />

      <header className="wish-hero wrap">
        <p className="eyebrow">Saved pieces</p>
        <h1>Wishlist</h1>
        <p className="wish-hero__lede">
          {products.length === 0
            ? "Tap the heart on any product to keep it here. Open a saved piece later to choose size and colour."
            : `${products.length} ${products.length === 1 ? "piece" : "pieces"} saved. Check cloth, size, and stock, then add to bag when you are ready.`}
        </p>
      </header>

      {products.length === 0 ? (
        <Reveal>
          <section className="wish-empty wrap" aria-labelledby="wish-empty-title">
            <span className="wish-empty__icon" aria-hidden>
              <IconHeart />
            </span>
            <h2 id="wish-empty-title">Your wishlist is empty</h2>
            <p>
              Save a bedsheet, dohar, or comforter with the heart. The list stays on this device, and
              it syncs to your account after you sign in.
            </p>
            <div className="wish-empty__actions">
              <Link className="btn btn-solid" href="/solid-bedsheets">
                Browse solid sheets
              </Link>
              <Link className="btn btn-line" href="/new-arrivals">
                New arrivals
              </Link>
              <Link className="btn btn-line" href="/sale">
                FOMO Sale
              </Link>
            </div>
            {signedIn === false ? (
              <p className="wish-empty__note">
                <Link href="/login">Sign in</Link> to keep the same wishlist across devices.
              </p>
            ) : null}
          </section>
        </Reveal>
      ) : (
        <div className="wish-layout wrap">
          <Stagger className="wish-list" premium>
            {products.map((product) => (
              <StaggerItem key={product.id} premium>
                <WishlistRow
                  product={product}
                  onRemove={() => setLiked(product.id, false)}
                  onChoose={() => setProductId(product.id)}
                />
              </StaggerItem>
            ))}
          </Stagger>

          <aside className="wish-summary" aria-label="Wishlist summary">
            <h2>Saved summary</h2>
            <dl>
              <div>
                <dt>Pieces</dt>
                <dd>{products.length}</dd>
              </div>
              <div>
                <dt>In stock</dt>
                <dd>{inStock.length}</dd>
              </div>
              <div>
                <dt>Starting total</dt>
                <dd>{inr(startingTotal)}</dd>
              </div>
            </dl>
            <p>
              Prices shown are the starting size. Open a piece to choose single, double, or king
              before adding it to the bag.
            </p>
            {missing > 0 ? (
              <p className="wish-summary__note">
                {missing} saved {missing === 1 ? "item is" : "items are"} no longer in the shop.
              </p>
            ) : null}
            <p className="wish-summary__note">
              {signedIn
                ? "Signed in — this wishlist syncs to your account."
                : signedIn === false
                  ? "Sign in to keep this wishlist on every device."
                  : "Checking account…"}
            </p>
            <div className="wish-summary__actions">
              <Link className="btn btn-solid" href="/solid-bedsheets">
                Continue shopping
              </Link>
              {signedIn === false ? (
                <Link className="btn btn-line" href="/login">
                  Sign in
                </Link>
              ) : null}
              <button type="button" className="btn btn-line" onClick={clearAll}>
                Clear wishlist
              </button>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}

function WishlistRow({
  product,
  onRemove,
  onChoose,
}: {
  product: Product;
  onRemove: () => void;
  onChoose: () => void;
}) {
  const category = categoryInfo(product.category);
  const sizes = productSizes(product);
  const stockLeft = Math.max(0, Math.floor(product.stock ?? 10));
  const outOfStock = stockLeft <= 0;
  const was = wasPrice(product.price, product.compareAt);
  const off = offPercent(product.price, product.compareAt);
  const image = sceneFor(product);

  return (
    <article className={`wish-card${outOfStock ? " is-out" : ""}`}>
      <Link href={`/product/${product.id}`} className="wish-card__media">
        <Image
          src={image}
          alt={product.name}
          fill
          sizes="(max-width: 719px) 100vw, 220px"
        />
        {outOfStock ? <span>Out of stock</span> : product.tag ? <span>{product.tag}</span> : null}
      </Link>

      <div className="wish-card__body">
        <p className="wish-card__meta">
          {fabricMeta[product.fabric].label} · {category.label}
        </p>
        <h2>
          <Link href={`/product/${product.id}`}>{product.name}</Link>
        </h2>
        {product.includes ? <p className="wish-card__includes">{product.includes}</p> : null}
        <p className="wish-card__summary">{product.summary}</p>

        <div className="wish-card__facts">
          <div>
            <span>Sizes</span>
            <strong>{sizes.map((size) => sizeMeta[size].label).join(" · ")}</strong>
          </div>
          <div>
            <span>Colours</span>
            <strong className="wish-card__swatches">
              {product.colors.slice(0, 6).map((color) => (
                <i key={color.id} style={{ background: color.hex }} title={color.name} />
              ))}
              <em>{product.colors[0]?.name}</em>
            </strong>
          </div>
          <div>
            <span>Stock</span>
            <strong className={outOfStock ? "is-out" : stockLeft <= 5 ? "is-low" : ""}>
              {outOfStock ? "Coming soon" : `${stockLeft} left`}
            </strong>
          </div>
        </div>

        <p className="wish-card__price">
          <s>{inr(was)}</s>
          <strong>{inr(product.price)}</strong>
          <span>{off}% off</span>
        </p>

        <div className="wish-card__actions">
          <button type="button" className="btn btn-solid" onClick={onChoose} disabled={outOfStock}>
            {outOfStock ? "Coming soon" : "Choose size"}
          </button>
          <Link className="btn btn-line" href={`/product/${product.id}`}>
            View details
          </Link>
          <button type="button" className="wish-card__remove" onClick={onRemove}>
            Remove
          </button>
        </div>
      </div>
    </article>
  );
}
