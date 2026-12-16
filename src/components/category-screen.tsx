"use client";

import Image from "next/image";
import { Crumbs } from "@/components/blocks";
import { ProductGrid } from "@/components/product-grid";
import type { Product } from "@/lib/types";

export function CategoryScreen({
  eyebrow,
  title,
  lede,
  products,
  crumb,
  image,
  imageAlt,
  children,
  after,
}: {
  eyebrow: string;
  title: string;
  lede: string;
  products: Product[];
  crumb?: string;
  image?: string;
  imageAlt?: string;
  children?: React.ReactNode;
  after?: React.ReactNode;
}) {
  return (
    <div className="page-stack category-page">
      <header className={`category-hero${image ? " category-hero--media" : ""}`}>
        {image ? (
          <>
            <Image
              src={image}
              alt={imageAlt ?? title}
              fill
              priority
              sizes="100vw"
              className="category-hero__bg"
            />
            <span className="category-hero__veil" aria-hidden />
          </>
        ) : null}

        <div className="category-hero__copy wrap">
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="category-hero__title">{title}</h1>
          <p className="category-hero__lede">{lede}</p>
          <p className="category-hero__count">
            {products.length} {products.length === 1 ? "piece" : "pieces"} in this room · card price is
            the single size unless noted
          </p>
        </div>
      </header>

      <div className="category-page__crumbs">
        <Crumbs items={[{ label: crumb ?? title }]} />
      </div>

      {children ? <div className="wrap category-page__intro">{children}</div> : null}

      <div className="wrap category-page__shop">
        <ProductGrid products={products} />
        <p className="category-page__note">
          Pictures are cloth studies for colour and pattern. Open a card for size, colour, quantity,
          features, live price and saving, Add to cart, and Buy now. Shipping is calculated in the bag.
        </p>
      </div>

      {after ? <div className="wrap category-page__after">{after}</div> : null}
    </div>
  );
}
