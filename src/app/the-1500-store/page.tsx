import type { Metadata } from "next";
import Link from "next/link";
import { CategoryScreen } from "@/components/category-screen";
import { getPageBanner } from "@/backend/banners";
import { shopProductsFor } from "@/backend/products";
import { inr, shippingFor } from "@/lib/pricing";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "The 1500 Store",
  description:
    "Indibeds pieces whose single size is ₹1,500 or below: bedsheets, dohars, bedspreads, pillow covers, and cushion covers.",
};

export default async function StorePage() {
  const [products, banner] = await Promise.all([
    shopProductsFor("store"),
    getPageBanner("store-1500"),
  ]);
  return (
    <CategoryScreen
      eyebrow={banner.eyebrow}
      title={banner.title}
      lede={banner.lede}
      image={banner.image}
      imageAlt={banner.imageAlt}
      products={products}
      
    >
     
    </CategoryScreen>
  );
}
