"use client";

import { Crumbs } from "@/components/blocks";
import { ProductGrid } from "@/components/product-grid";
import type { Product } from "@/lib/types";

export function CategoryScreen({
  eyebrow,
  title,
  lede,
  products,
  crumb,
  children,
  after,
}: {
  eyebrow: string;
  title: string;
  lede: string;
  products: Product[];
  crumb?: string;
  children?: React.ReactNode;
  after?: React.ReactNode;
}) {
  return (
    <div className="page-stack">
      <Crumbs items={[{ label: crumb ?? title }]} />
      <header className="page-hero wrap">
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p className="lede">{lede}</p>
        <p className="page-count">
          {products.length} {products.length === 1 ? "piece" : "pieces"} in this room · card price is the
          single size unless noted
        </p>
      </header>
      {children ? <div className="wrap editorial">{children}</div> : null}
      <div className="wrap section">
        <ProductGrid products={products} />
        <p className="study-note">
          Pictures are cloth studies for colour and pattern. Open a card for size, colour, quantity,
          features, live price and saving, Add to cart, and Buy now. Shipping is calculated in the bag.
        </p>
      </div>
      {after ? <div className="wrap editorial">{after}</div> : null}
    </div>
  );
}
