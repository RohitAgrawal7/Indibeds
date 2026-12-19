import type { CatalogProduct, Category } from "@/backend/types";
import { PRODUCT_LINES } from "@/lib/product-lines";
import type { Colorway, FabricId, Product, SizeId } from "@/lib/types";

const FABRICS: FabricId[] = ["cotton", "satin", "linen", "microfiber", "flannel", "kids"];
const SIZES: SizeId[] = ["single", "double", "king", "standard"];

export function isFabric(value: string): value is FabricId {
  return FABRICS.includes(value as FabricId);
}

export function toShopProduct(row: CatalogProduct): Product {
  const gallery = (row.images?.length ? row.images : [row.image]).map((src) => src.trim()).filter(Boolean);
  const colors = (row.colors?.length ? row.colors : [DEFAULT_COLOR]).map((color, index) =>
    normalizeColor(color, index),
  );
  return {
    id: row.id,
    name: row.name,
    category: row.categoryId,
    fabric: isFabric(row.fabric) ? row.fabric : "cotton",
    tag: row.tag || undefined,
    price: row.price,
    compareAt: row.compareAt || undefined,
    stock: row.stock,
    image: gallery[0] || row.image || undefined,
    gallery,
    summary: row.summary,
    description: row.description,
    includes: row.includes,
    features: row.features,
    colors,
    sizes: row.sizes.length ? row.sizes : ["single", "double", "king"],
    sizeDetail: row.sizeDetail || undefined,
    care: row.care || undefined,
  };
}

export function categoryHref(category: Pick<Category, "id" | "slug" | "parentId">) {
  if (PRODUCT_LINES.some((line) => line.id === category.id || line.id === category.slug)) {
    return `/${category.slug}` as const;
  }
  return `/collection/${category.slug}` as const;
}

export function categoryInfo(id: string, categories: Category[] = []) {
  const line = PRODUCT_LINES.find((item) => item.id === id);
  if (line) return { label: line.label, href: line.href, noun: line.noun };
  const match = categories.find((item) => item.id === id || item.slug === id);
  if (match) {
    return {
      label: match.name,
      href: categoryHref(match),
      noun: match.name.toLowerCase(),
    };
  }
  return { label: id, href: `/${id}`, noun: "piece" };
}

const DEFAULT_COLOR: Colorway = {
  id: "ivory",
  name: "Ivory",
  hex: "#e7dcc8",
  pattern: "weave",
};

export function normalizeColor(value: unknown, index: number): Colorway {
  const row = value as Partial<Colorway> | null;
  const name = String(row?.name ?? `Colour ${index + 1}`).trim() || `Colour ${index + 1}`;
  return {
    id: String(row?.id ?? name).toLowerCase().replace(/[^a-z0-9]+/g, "-") || `c${index}`,
    name,
    hex: String(row?.hex ?? "#e7dcc8"),
    pattern: (row?.pattern as Colorway["pattern"]) ?? "weave",
  };
}

export function normalizeSizes(value: unknown): SizeId[] {
  if (!Array.isArray(value)) return ["single", "double", "king"];
  const sizes = value.filter((item): item is SizeId => SIZES.includes(item as SizeId));
  return sizes.length ? sizes : ["single", "double", "king"];
}

export { DEFAULT_COLOR, FABRICS, SIZES };
