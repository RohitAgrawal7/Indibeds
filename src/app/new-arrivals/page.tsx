import type { Metadata } from "next";
import Link from "next/link";
import { getPageBanner } from "@/backend/banners";
import { listShopProducts } from "@/backend/products";
import { CategoryScreen } from "@/components/category-screen";

export const metadata: Metadata = {
  title: "New Arrivals",
  description:
    "New and featured Indibeds bedsheets, prints, dohars, bedspreads, pillows, cushion covers, and comforters.",
};

export default async function NewArrivalsPage() {
  const [products, banner] = await Promise.all([
    listShopProducts(),
    getPageBanner("new-arrivals"),
  ]);
  const arrivals = products.filter((product) => Boolean(product.tag)).slice(0, 12);

  return (
    <CategoryScreen
      eyebrow={banner.eyebrow}
      title={banner.title}
      lede={banner.lede}
      image={banner.image}
      imageAlt={banner.imageAlt}
      products={arrivals.length > 0 ? arrivals : products.slice(0, 12)}
      
    >
      
    </CategoryScreen>
  );
}
