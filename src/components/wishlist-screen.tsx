"use client";

import Link from "next/link";
import { useMemo } from "react";
import { Crumbs } from "@/components/blocks";
import { ProductGrid } from "@/components/product-grid";
import { useCatalog } from "@/components/catalog-provider";
import { useWishlist } from "@/lib/wishlist";

export function WishlistScreen() {
  const catalog = useCatalog();
  const { ids, count, clear } = useWishlist();

  const products = useMemo(() => {
    const map = new Map(catalog.map((product) => [product.id, product]));
    return ids.flatMap((id) => {
      const product = map.get(id);
      return product ? [product] : [];
    });
  }, [catalog, ids]);

  return (
    <div className="page-stack category-page">
      <Crumbs items={[{ label: "Wishlist" }]} />

      <header className="category-hero">
        <div className="category-hero__copy wrap">
          <p className="eyebrow">Saved pieces</p>
          <h1 className="category-hero__title">Wishlist</h1>
          <p className="category-hero__lede">
            {count === 0
              ? "Tap the heart on any product to save it here."
              : `${count} ${count === 1 ? "piece" : "pieces"} saved. Open a card to check size and colour, or remove it with the heart.`}
          </p>
          {count > 0 ? (
            <p className="category-hero__lede">
              <button type="button" className="btn btn-line" onClick={clear}>
                Clear wishlist
              </button>
            </p>
          ) : null}
        </div>
      </header>

      <div className="wrap">
        {products.length === 0 ? (
          <div className="prose">
            <p>Your wishlist is empty.</p>
            <p>
              Browse <Link href="/solid-bedsheets">Solid Bedsheets</Link>
              {" · "}
              <Link href="/sale">FOMO Sale</Link>
              {" · "}
              <Link href="/new-arrivals">New Arrivals</Link>
            </p>
            <p>
              Signed in? Hearts also sync to your account.{" "}
              <Link href="/login">Sign in</Link> to keep them across devices.
            </p>
          </div>
        ) : (
          <ProductGrid products={products} />
        )}
      </div>
    </div>
  );
}
