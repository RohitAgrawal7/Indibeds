import { listShopProducts } from "@/backend/products";
import { searchProducts } from "@/lib/catalog";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const query = url.searchParams.get("q")?.trim() ?? "";
  const limitRaw = Number(url.searchParams.get("limit") ?? "24");
  const limit = Number.isFinite(limitRaw) ? Math.min(48, Math.max(1, Math.floor(limitRaw))) : 24;

  if (query.length < 2) {
    return Response.json({ query, count: 0, products: [] });
  }

  const products = searchProducts(query, await listShopProducts()).slice(0, limit);
  return Response.json({
    query,
    count: products.length,
    products,
  });
}
