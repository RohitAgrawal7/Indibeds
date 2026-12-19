import Link from "next/link";
import { shopProductsFor } from "@/backend/products";
import { CategoryScreen } from "@/components/category-screen";
import { PRODUCT_LINES, productLine } from "@/lib/product-lines";
import type { CategoryId } from "@/lib/types";

export async function ProductLinePage({ id }: { id: CategoryId }) {
  const line = productLine(id);
  const products = await shopProductsFor(id);
  const others = PRODUCT_LINES.filter((item) => item.id !== id);

  return (
    <CategoryScreen
      eyebrow={line.eyebrow}
      title={line.label}
      lede={line.lede}
      products={products}
      image={line.image}
      imageAlt={line.label}
     
    >
     
    </CategoryScreen>
  );
}
