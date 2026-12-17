import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { getPublishedCategoryBySlug, getPublishedCategoryTree } from "@/backend/categories";
import { shopProductsFor } from "@/backend/products";
import { CategoryScreen } from "@/components/category-screen";

const EMPTY_CATALOG_SLUG = "__empty_catalog__";

export async function generateStaticParams() {
  const tree = await getPublishedCategoryTree();
  const params = tree.flatMap((parent) =>
    [parent, ...parent.children].map((category) => ({ slug: category.slug })),
  );

  // Cache Components requires at least one param for build-time validation.
  // Keep real catalog routes when available and use a not-found path only when
  // the catalog has no published categories at build time.
  return params.length > 0 ? params : [{ slug: EMPTY_CATALOG_SLUG }];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  if (slug === EMPTY_CATALOG_SLUG) return { title: "Collection" };
  const category = await getPublishedCategoryBySlug(slug);
  if (!category) return { title: "Collection" };
  return { title: category.name, description: category.lede || category.description };
}

export default function CollectionPage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <Suspense fallback={<div className="wrap section">Opening this collection…</div>}>
      <CollectionDetail params={params} />
    </Suspense>
  );
}

async function CollectionDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (slug === EMPTY_CATALOG_SLUG) notFound();
  const category = await getPublishedCategoryBySlug(slug);
  if (!category) notFound();
  const products = await shopProductsFor(category.id);

  return (
    <CategoryScreen
      eyebrow={category.eyebrow || "Collection"}
      title={category.name}
      lede={category.lede || category.description}
      products={products}
      image={category.image}
      imageAlt={category.name}
      after={
        <div className="category-more">
          <p className="eyebrow">The house</p>
          <h2 className="category-more__title">Other rooms</h2>
          <p>
            <Link href="/solid-bedsheets">Solid Bedsheets</Link>
            {" · "}
            <Link href="/the-1500-store">1500 Store</Link>
          </p>
        </div>
      }
    >
      <p className="category-page__blurb">
        {category.blurb || category.description}. Card prices are the single size unless noted.
      </p>
    </CategoryScreen>
  );
}
