import type { Metadata } from "next";
import Link from "next/link";
import { listShopProducts } from "@/backend/products";
import { CategoryScreen } from "@/components/category-screen";

export const metadata: Metadata = {
  title: "FOMO Sale",
  description:
    "Indibeds FOMO Sale — bestsellers and value-priced bedsheets, dohars, covers, and pillow sets with clear size pricing.",
};

export default async function SalePage() {
  const products = await listShopProducts();
  const sale = products.filter(
    (product) => product.tag === "Bestseller" || product.price <= 1500,
  );

  return (
    <CategoryScreen
      eyebrow="Limited picks"
      title="FOMO Sale"
      lede="Bestsellers and value-priced pieces from across the house — grab them while the edit is open. The card shows the single-size price; the crossed figure is the compare price from the catalogue."
      products={sale}
      after={
        <div className="prose">
          <h2>More rooms</h2>
          <p>
            <Link href="/the-1500-store">1500 Store</Link>
            {" · "}
            <Link href="/new-arrivals">New Arrivals</Link>
            {" · "}
            <Link href="/wedding-specials">Wedding Special</Link>
          </p>
        </div>
      }
    >
      <div className="prose">
        <p>
          Open a piece for colour, size, and the live saving before you add to the bag. Shipping is free from ₹1,499
          of merchandise.
        </p>
      </div>
    </CategoryScreen>
  );
}
