import Link from "next/link";
import { CategoryScreen } from "@/components/category-screen";
import { productsFor } from "@/lib/catalog";
import { PRODUCT_LINES, productLine } from "@/lib/product-lines";
import type { CategoryId } from "@/lib/types";

export function ProductLinePage({ id }: { id: CategoryId }) {
  const line = productLine(id);
  const products = productsFor(id);
  const others = PRODUCT_LINES.filter((item) => item.id !== id);

  return (
    <CategoryScreen
      eyebrow={line.eyebrow}
      title={line.label}
      lede={line.lede}
      products={products}
      after={
        <div className="prose">
          <h2>More from the house</h2>
          <p>
            {others.map((item, index) => (
              <span key={item.id}>
                {index > 0 ? " · " : null}
                <Link href={item.href}>{item.label}</Link>
              </span>
            ))}
          </p>
        </div>
      }
    >
      <div className="prose">
        <p>
          Card prices are the single size unless noted. Open a piece for colour, size, quantity, and the
          live saving before you add to the bag.
        </p>
      </div>
    </CategoryScreen>
  );
}
