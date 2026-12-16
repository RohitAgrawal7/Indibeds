import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { getShopProduct, listShopProducts, relatedShopProducts } from "@/backend/products";
import { Crumbs } from "@/components/blocks";
import { ProductPicker } from "@/components/product-picker";
import { ProductGrid } from "@/components/product-grid";
import { categoryInfo, fabricMeta, productSizes } from "@/lib/catalog";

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
  const sizes = productSizes(product);
  const related = await relatedShopProducts(product);

  return (
    <article className="page-stack pdp-page">
      <Crumbs items={[{ href: category.href, label: category.label }, { label: product.name }]} />
      <div className="wrap section pdp-page__stage">
        <ProductPicker product={product} layout="page" />
      </div>

      <div className="wrap prose wide-prose pdp-page__notes">
        <h2>About this cloth</h2>
        {product.description ? <p>{product.description}</p> : product.summary ? <p>{product.summary}</p> : null}
        {product.includes ? <p>Includes {product.includes}.</p> : null}
        {product.features.length > 0 ? (
          <>
            <h3 className="pdp-notes__features-title">Features</h3>
            <ul className="pdp-notes__features">
              {product.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </>
        ) : null}
        <ul className="detail-list">
          <li>
            <strong>Fabric</strong>
            <span>
              {fabricMeta[product.fabric].label} — {fabricMeta[product.fabric].line}
            </span>
          </li>
          <li>
            <strong>Room</strong>
            <span>
              Listed under {category.label}. Browse the full room on the{" "}
              <Link href={category.href}>{category.label}</Link> page.
            </span>
          </li>
          <li>
            <strong>Colours</strong>
            <span>
              {product.colors.map((c) => c.name).join(", ")}. Colour does not change the price; size
              and quantity do.
            </span>
          </li>
        </ul>
        <h2>Care</h2>
        <p>{product.care ?? fabricMeta[product.fabric].care}</p>
        <p>
          More washing notes are on the <Link href="/care">care page</Link>.
        </p>
        {sizes.length > 1 && (
          <>
            <h2>Size and price</h2>
            <p>
              The price above follows the size you select. Measurements for single, double, and king
              are on the <Link href="/size-guide">size guide</Link>. If you are between sizes, take
              the larger one. The crossed figure is the comparison price; the green line is what you
              save on this selection.
            </p>
          </>
        )}
        {product.sizeDetail && (
          <>
            <h2>Size note</h2>
            <p>{product.sizeDetail}</p>
          </>
        )}
      </div>

      {related.length > 0 && (
        <div className="wrap section">
          <div className="section-head">
            <h2>Also in {category.label}</h2>
          </div>
          <ProductGrid products={related} />
        </div>
      )}
    </article>
  );
}
