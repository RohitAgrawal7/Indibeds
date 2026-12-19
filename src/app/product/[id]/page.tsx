import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { getShopProduct, listShopProducts, relatedShopProducts } from "@/backend/products";
import { listProductReviews } from "@/backend/reviews";
import { Crumbs } from "@/components/blocks";
import { ProductDetails } from "@/components/product-details";
import { ProductPicker } from "@/components/product-picker";
import { categoryInfo } from "@/lib/catalog";

export async function generateStaticParams() {
  const list = await listShopProducts();
  return list.map((product) => ({ id: product.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const product = await getShopProduct(id);
  if (!product) return { title: "Not found" };
  return {
    title: product.name,
    description: product.summary,
  };
}

export default function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense fallback={<div className="wrap section">Opening this cloth…</div>}>
      <ProductDetail params={params} />
    </Suspense>
  );
}

async function ProductDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = await getShopProduct(id);
  if (!product) notFound();
  const category = categoryInfo(product.category);
  const [related, reviews] = await Promise.all([
    relatedShopProducts(product),
    listProductReviews(product.id),
  ]);

  return (
    <article className="page-stack pdp-page">
      <Crumbs items={[{ href: category.href, label: category.label }, { label: product.name }]} />
      <div className="wrap section pdp-page__stage">
        <ProductPicker
          product={product}
          layout="page"
          rating={{ average: reviews.summary.average, count: reviews.summary.count }}
        />
      </div>
      <ProductDetails
        product={product}
        categoryLabel={category.label}
        related={related}
        reviews={reviews}
      />
    </article>
  );
}
