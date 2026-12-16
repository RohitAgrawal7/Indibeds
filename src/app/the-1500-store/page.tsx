import type { Metadata } from "next";
import Link from "next/link";
import { CategoryScreen } from "@/components/category-screen";
import { shopProductsFor } from "@/backend/products";
import { inr, shippingFor } from "@/lib/pricing";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "The 1500 Store",
  description:
    "Indibeds pieces whose single size is ₹1,500 or below: bedsheets, dohars, bedspreads, pillow covers, and cushion covers.",
};

export default async function StorePage() {
  const products = await shopProductsFor("store");
  return (
    <CategoryScreen
      eyebrow="The house price"
      title="The 1500 Store"
      lede="Every piece here starts at ₹1,500 or below on the single size, or on its one house size. It is the room for a first good set, a guest bed, and the extras that finish a room without a long discussion."
      products={products}
      after={
        <div className="prose">
          <h2>What “starting at” means</h2>
          <p>
            The card price is the single size for bed sets, and the only size for cushion covers and pillow covers. A double is about a fifth more. A king is more again. The popup shows the figure for the size in your hand, so the 1500 line is a door, not a ceiling.
          </p>
          <h2>Shipping still applies</h2>
          <p>
            A single Everyday Cotton Percale is {inr(1499)}, so that one piece ships free. An Easy Microfiber set at {inr(999)} is {inr(site.shippingFee)} to ship unless you add enough to reach {inr(site.freeShippingAt)}. The bag does this arithmetic while you change quantities. Below the line, shipping is {inr(shippingFor(1))}.
          </p>
          <p>
            <Link href="/solid-bedsheets">See Solid Bedsheets</Link>
            {" · "}
            <Link href="/ethnic-bedsheets">Ethnic Bedsheets</Link>
            {" · "}
            <Link href="/trendy-prints">Trendy Prints</Link>
            {" "}if you already know you want linen, ceremony cloth, or a print set. Those begin above this room when their single size sits higher.
          </p>
        </div>
      }
    >
      <div className="prose">
        <h2>Why the room exists</h2>
        <p>
          A well-made bed is often shown only at a price that assumes a guest room budget. The 1500 Store is the other door: cotton percale, a light dohar, a microfiber cover, and a pair of pillow covers. The cloth is named. The set contents are named. The comparison price is the selling price plus 35%, so the crossed figure and the “% off” are consistent across the shop until real prices replace these samples.
        </p>
        <p>
          Nothing in this room is a leftover bin. If a cloth is here, the single size was priced to belong here. Winter flannel, washed linen, and the wedding edit live in their own rooms because their single sizes sit higher.
        </p>
      </div>
    </CategoryScreen>
  );
}
