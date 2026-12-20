import type { Metadata } from "next";
import { Suspense } from "react";
import { getShopProduct, listShopProducts } from "@/backend/products";
import { ProductDetailScreen } from "@/components/product-detail-screen";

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
      <ProductDetailLoader params={params} />
    </Suspense>
  );
}

async function ProductDetailLoader({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <ProductDetailScreen productId={id} />;
}
