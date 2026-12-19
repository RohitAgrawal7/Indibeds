import type { CatalogProduct, Category } from "@/backend/types";
import { products } from "@/lib/catalog";
import { PRODUCT_LINES } from "@/lib/product-lines";
import { hoverSceneFor, sceneFor } from "@/lib/product-scenes";

const SEEDED_AT = "2026-01-01T00:00:00.000Z";

export const GROUP_CATEGORY_IDS = ["cat-bedsheets", "cat-dohars", "cat-cushions"];

export function seedCategories(): Category[] {
  const now = SEEDED_AT;
  return PRODUCT_LINES.map((line, index) => ({
    id: line.id,
    name: line.label,
    slug: line.id,
    parentId: null,
    description: line.blurb,
    image: line.image,
    hoverImage: line.hoverImage,
    eyebrow: line.eyebrow,
    blurb: line.blurb,
    lede: line.lede,
    sortOrder: index + 1,
    published: true,
    createdAt: now,
    updatedAt: now,
  }));
}

export function seedProducts(): CatalogProduct[] {
  const now = SEEDED_AT;
  return products.map((product) => ({
    id: product.id,
    name: product.name,
    slug: product.id,
    categoryId: product.category,
    fabric: product.fabric,
    tag: product.tag ?? "",
    price: product.price,
    compareAt: Math.round((product.price * 1.4) / 50) * 50,
    stock: 10,
    image: sceneFor(product),
    images: [sceneFor(product), hoverSceneFor(product, sceneFor(product))],
    summary: product.summary,
    description: product.description,
    includes: product.includes,
    features: product.features,
    colors: product.colors,
    sizes: product.sizes ?? ["single", "double", "king"],
    sizeDetail: product.sizeDetail ?? "",
    care: product.care ?? "",
    published: true,
    createdAt: now,
    updatedAt: now,
  }));
}
