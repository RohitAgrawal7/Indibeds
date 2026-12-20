"use client";

import { useEffect, useState } from "react";
import { Crumbs } from "@/components/blocks";
import { ProductDetails } from "@/components/product-details";
import { ProductPicker } from "@/components/product-picker";
import type { ProductDetailPayload } from "@/backend/product-api";

export function ProductDetailScreen({ productId }: { productId: string }) {
  const [data, setData] = useState<ProductDetailPayload | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let alive = true;
    setData(null);
    setError(null);
    fetch(`/api/products/${encodeURIComponent(productId)}`, { cache: "no-store" })
      .then(async (response) => {
        const payload = (await response.json().catch(() => null)) as
          | (ProductDetailPayload & { error?: string })
          | null;
        if (!alive) return;
        if (!response.ok || !payload?.product) {
          setError(payload?.error ?? "This product is not available.");
          return;
        }
        setData(payload);
      })
      .catch(() => {
        if (alive) setError("Could not load this product.");
      });
    return () => {
      alive = false;
    };
  }, [productId]);

  if (error) {
    return (
      <div className="wrap section">
        <p>{error}</p>
      </div>
    );
  }

  if (!data) {
    return <div className="wrap section">Opening this cloth…</div>;
  }

  const { product, related, reviews } = data;

  return (
    <article className="page-stack pdp-page">
      <Crumbs
        items={[
          { href: product.categoryHref, label: product.categoryLabel },
          { label: product.name },
        ]}
      />
      <div className="wrap section pdp-page__stage">
        <ProductPicker
          product={product}
          layout="page"
          rating={{ average: reviews.summary.average, count: reviews.summary.count }}
        />
      </div>
      <ProductDetails
        product={product}
        categoryLabel={product.categoryLabel}
        related={related}
        reviews={reviews}
        shipping={data.shipping}
        sizes={data.sizes}
      />
    </article>
  );
}
