import { Suspense } from "react";
import { getCategoryTree } from "@/backend/categories";
import { requireAdmin } from "@/backend/guard";
import { CategoryManager } from "@/components/category-manager";

export default function AdminCategoriesPage() {
  return (
    <Suspense fallback={<p className="admin-lead">Loading categories…</p>}>
      <AdminCategories />
    </Suspense>
  );
}

async function AdminCategories() {
  await requireAdmin();
  const tree = await getCategoryTree();

  return (
    <>
      <p className="admin-kicker">Categories</p>
      <h1>Categories</h1>
      <p className="admin-lead">
        These are the main Shop by product tiles. Edit names, images, copy, and homepage sequence
        here.
      </p>
      <CategoryManager tree={tree} />
    </>
  );
}
