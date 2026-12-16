import type { MetadataRoute } from "next";
import { listShopProducts } from "@/backend/products";
import { PRODUCT_LINES } from "@/lib/product-lines";
import { site } from "@/lib/site";

const paths = [
  "",
  "/sale",
  "/wedding-specials",
  "/new-arrivals",
  "/the-1500-store",
  ...PRODUCT_LINES.map((line) => line.href),
  "/about",
  "/contact",
  "/faq",
  "/shipping",
  "/care",
  "/size-guide",
  "/privacy",
  "/terms",
  "/checkout",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const products = await listShopProducts();
  return [
    ...paths.map((path) => ({ url: `${site.domain}${path || "/"}` })),
    ...products.map((product) => ({ url: `${site.domain}/product/${product.id}` })),
  ];
}
