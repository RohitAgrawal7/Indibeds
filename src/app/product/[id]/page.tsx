import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Crumbs } from "@/components/blocks";
import { ProductPicker } from "@/components/product-picker";
import { ProductGrid } from "@/components/product-grid";
import { categoryMeta, fabricMeta, getProduct, productSizes, products, relatedProducts } from "@/lib/catalog";

export function generateStaticParams() {
  return products.map((product) => ({ id: product.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const product = getProduct(id);
  if (!product) return { title: "Not found" };
  return {
    title: product.name,
    description: product.summary,
  };
}

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = getProduct(id);
  if (!product) notFound();
  const category = categoryMeta[product.category];
  const sizes = productSizes(product);
  const related = relatedProducts(product);

  return (
    <article className="page-stack">
      <Crumbs items={[{ href: category.href, label: category.label }, { label: product.name }]} />
      <div className="wrap section">
        <ProductPicker product={product} layout="page" />
      </div>
      <div className="wrap prose wide-prose">
        <h2>About this cloth</h2>
        <p>{product.description}</p>
        <p>Includes {product.includes}.</p>
        <ul className="detail-list">
          <li>
            <strong>Fabric</strong>
            <span>
              {fabricMeta[product.fabric].label} — {fabricMeta[product.fabric].line}
            </span>
          </li>
          <li>
            <strong>Room</strong>
            <span>
              Listed under {category.label}. Browse the full room on the{" "}
              <Link href={category.href}>{category.label}</Link> page.
            </span>
          </li>
          <li>
            <strong>Colours</strong>
            <span>
              {product.colors.map((c) => c.name).join(", ")}. Colour does not change the price; size and quantity
              do.
            </span>
          </li>
        </ul>
        <h2>Care</h2>
        <p>{product.care ?? fabricMeta[product.fabric].care}</p>
        <p>
          More washing notes are on the <Link href="/care">care page</Link>.
        </p>
        {sizes.length > 1 && (
          <>
            <h2>Size and price</h2>
            <p>
              The price above follows the size you select. Measurements for single, double, and king are on the{" "}
              <Link href="/size-guide">size guide</Link>. If you are between sizes, take the larger one. The
              crossed figure is the comparison price; the green line is what you save on this selection.
            </p>
          </>
        )}
        {product.sizeDetail && (
          <>
            <h2>Size note</h2>
            <p>{product.sizeDetail}</p>
          </>
        )}
        <h2>Ordering</h2>
        <p>
          Add to cart or Buy now opens the bag with quantity controls, free-shipping progress, and cash on
          delivery or online payment. Place order on this website is a demonstration — nothing is charged until
          you confirm with the studio on WhatsApp or by phone.
        </p>
        <p className="study-note">
          The picture is a cloth study of this colour and pattern, not a studio photograph. Real photos will
          sell the cloth more clearly when they are supplied.
        </p>
      </div>
      {related.length > 0 && (
        <div className="wrap section">
          <div className="section-head">
            <h2>Also in {category.label}</h2>
          </div>
          <ProductGrid products={related} />
        </div>
      )}
    </article>
  );
}
