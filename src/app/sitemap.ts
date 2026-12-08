import type { MetadataRoute } from "next";
import { products } from "@/lib/catalog";
import { PRODUCT_LINES } from "@/lib/product-lines";
import { site } from "@/lib/site";

const paths = [
  "",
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

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...paths.map((path) => ({ url: `${site.domain}${path || "/"}` })),
    ...products.map((product) => ({ url: `${site.domain}/product/${product.id}` })),
  ];
}
