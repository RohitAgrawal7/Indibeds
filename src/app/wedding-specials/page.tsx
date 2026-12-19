import type { Metadata } from "next";
import Link from "next/link";
import { getPageBanner } from "@/backend/banners";
import { listShopProducts } from "@/backend/products";
import { CategoryScreen } from "@/components/category-screen";

export const metadata: Metadata = {
  title: "Wedding Special",
  description:
    "Indibeds wedding special — ceremony bedsheets and matching pieces with contents listed before you choose a king.",
};

export default async function WeddingSpecialsPage() {
  const [products, banner] = await Promise.all([
    listShopProducts(),
    getPageBanner("wedding"),
  ]);
  const wedding = products.filter(
    (product) =>
      product.tag === "Wedding edit" ||
      product.category === "ethnic-bedsheets" ||
      product.id.includes("ceremony") ||
      product.name.toLowerCase().includes("wedding"),
  );

  return (
    <CategoryScreen
      eyebrow={banner.eyebrow}
      title={banner.title}
      lede={banner.lede}
      image={banner.image}
      imageAlt={banner.imageAlt}
      products={wedding}
      after={
        <div className="prose">
          <h2>Need a name or a colour?</h2>
          <p>
            Custom lettering and colours that are not on the card are arranged with the studio on WhatsApp — not as a
            silent checkout button.{" "}
            <Link href="/contact">Contact the house</Link>
            {" · "}
            <Link href="/ethnic-bedsheets">Ethnic Bedsheets</Link>
            {" · "}
            <Link href="/sale">FOMO Sale</Link>
          </p>
        </div>
      }
    >
    
    </CategoryScreen>
  );
}
