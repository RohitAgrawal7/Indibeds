import { connection } from "next/server";
import { getPublishedCategoryTree } from "@/backend/categories";
import { listLiveShopProducts } from "@/backend/products";

export async function GET() {
  await connection();
  const [products, categories] = await Promise.all([
    listLiveShopProducts(),
    getPublishedCategoryTree(),
  ]);
  return Response.json(
    { products, categories },
    { headers: { "Cache-Control": "no-store" } },
  );
}
