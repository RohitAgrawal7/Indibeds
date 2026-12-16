import { Suspense } from "react";
import { listCategories } from "@/backend/categories";
import { requireAdmin } from "@/backend/guard";
import { ProductEditor } from "@/components/product-editor";

export default function NewProductPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  return (
    <Suspense fallback={<p className="admin-lead">Opening product form…</p>}>
      <NewProduct searchParams={searchParams} />
    </Suspense>
  );
}

async function NewProduct({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  await requireAdmin();
  const [{ category }, categories] = await Promise.all([searchParams, listCategories()]);

  return (
    <>
      <p className="admin-kicker">Products</p>
      <h1>Add product</h1>
      <p className="admin-lead">
        This form is the product details page: photos, price, sizes, colours, includes, and cloth
        notes. Saving here updates the shop.
      </p>
      <ProductEditor categories={categories} defaultCategoryId={category} />
    </>
  );
}
