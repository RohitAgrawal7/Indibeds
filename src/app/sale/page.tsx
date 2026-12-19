import type { Metadata } from "next";
import Link from "next/link";
import { getPageBanner } from "@/backend/banners";
import { listShopProducts } from "@/backend/products";
import { CategoryScreen } from "@/components/category-screen";

export const metadata: Metadata = {
  title: "FOMO Sale",
  description:
    "Indibeds FOMO Sale — bestsellers and value-priced bedsheets, dohars, covers, and pillow sets with clear size pricing.",
};

export default async function SalePage() {
  const [products, banner] = await Promise.all([
    listShopProducts(),
    getPageBanner("fomo-sale"),
  ]);
  const sale = products.filter(
    (product) => product.tag === "Bestseller" || product.price <= 1500,
  );

  return (
    <CategoryScreen
      eyebrow={banner.eyebrow}
      title={banner.title}
      lede={banner.lede}
      image={banner.image}
      imageAlt={banner.imageAlt}
      products={sale}
      
    >
      
    </CategoryScreen>
  );
}
