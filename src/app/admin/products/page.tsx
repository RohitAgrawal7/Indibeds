import { Suspense } from "react";
import { getCategoryTree } from "@/backend/categories";
import { requireAdmin } from "@/backend/guard";
import { listProducts } from "@/backend/products";
import { ProductCatalog } from "@/components/product-catalog";

export default function AdminProductsPage() {
  return (
    <Suspense fallback={<p className="admin-lead">Loading products…</p>}>
      <AdminProducts />
    </Suspense>
  );
}

async function AdminProducts() {
  await requireAdmin();
  const [tree, products] = await Promise.all([getCategoryTree(), listProducts()]);

  return (
    <>
      <p className="admin-kicker">Products</p>
      <h1>Products</h1>
      <p className="admin-lead">Manage categories and catalog products — add, edit, or delete.</p>
      <ProductCatalog tree={tree} products={products} />
    </>
  );
}
