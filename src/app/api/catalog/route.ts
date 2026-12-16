import { getPublishedCategoryTree } from "@/backend/categories";
import { listShopProducts } from "@/backend/products";

export async function GET() {
  const [products, categories] = await Promise.all([
    listShopProducts(),
    getPublishedCategoryTree(),
  ]);
  return Response.json({ products, categories });
}
