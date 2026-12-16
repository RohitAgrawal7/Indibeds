import type { Metadata } from "next";
import Link from "next/link";
import { listShopProducts } from "@/backend/products";
import { CategoryScreen } from "@/components/category-screen";

export const metadata: Metadata = {
  title: "New Arrivals",
  description:
    "New and featured Indibeds bedsheets, prints, dohars, bedspreads, pillows, cushion covers, and comforters.",
};

export default async function NewArrivalsPage() {
  const products = await listShopProducts();
  const arrivals = products.filter((product) => Boolean(product.tag)).slice(0, 12);

  return (
    <CategoryScreen
      eyebrow="Just in"
      title="New Arrivals"
      lede="Fresh edits from across the house — bestsellers, wedding sets, winter layers, and print families worth opening first."
      products={arrivals.length > 0 ? arrivals : products.slice(0, 12)}
      after={
        <div className="prose">
          <h2>Shop by line</h2>
          <p>
            Prefer a clear room?{" "}
            <Link href="/solid-bedsheets">Solid Bedsheets</Link>
            {" · "}
            <Link href="/ethnic-bedsheets">Ethnic Bedsheets</Link>
            {" · "}
            <Link href="/trendy-prints">Trendy Prints</Link>
            {" · "}
            <Link href="/the-1500-store">1500 Store</Link>
          </p>
        </div>
      }
    >
      <div className="prose">
        <p>
          Card prices are the single size unless noted. Open a piece for colour, size, quantity, and the live saving
          before you add to the bag.
        </p>
      </div>
    </CategoryScreen>
  );
}
