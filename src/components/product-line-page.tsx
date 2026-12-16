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
      after={
        <div className="category-more">
          <p className="eyebrow">More from the house</p>
          <h2 className="category-more__title">Other product lines</h2>
          <ul className="category-more__list">
            {others.map((item) => (
              <li key={item.id}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </div>
      }
    >
      <p className="category-page__blurb">
        {line.blurb}. Card prices are the single size unless noted. Open a piece for colour, size,
        quantity, and the live saving before you add to the bag.
      </p>
    </CategoryScreen>
  );
}
