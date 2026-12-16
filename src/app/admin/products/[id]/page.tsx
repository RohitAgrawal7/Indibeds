import { Suspense } from "react";
import { notFound } from "next/navigation";
import { listCategories } from "@/backend/categories";
import { requireAdmin } from "@/backend/guard";
import { getStoredProduct } from "@/backend/products";
import { ProductEditor } from "@/components/product-editor";

export default function EditProductPage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense fallback={<p className="admin-lead">Opening product details…</p>}>
      <EditProduct params={params} />
    </Suspense>
  );
}

async function EditProduct({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin();
  const { id } = await params;
  const [product, categories] = await Promise.all([getStoredProduct(id), listCategories()]);
  if (!product) notFound();

  return (
    <>
      <p className="admin-kicker">Products</p>
      <h1>Edit product page</h1>
      <p className="admin-lead">
        Change anything the shop shows on /product/{product.id} — gallery, price, sizes, colours,
        and the notes below the picker.
      </p>
      <ProductEditor categories={categories} product={product} />
    </>
  );
}
