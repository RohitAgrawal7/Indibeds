import { cacheTag, io } from "next/cache";
import {
  DEFAULT_COLOR,
  isFabric,
  normalizeColor,
  normalizeSizes,
  toShopProduct,
} from "@/backend/map";
import { readCategories, readProducts, writeProducts } from "@/backend/store";
import { PRODUCTS_TAG } from "@/backend/tags";
import { slugify } from "@/backend/slug";
import type { CatalogProduct, CatalogProductInput } from "@/backend/types";
import type { Product } from "@/lib/types";

function sortProducts(a: CatalogProduct, b: CatalogProduct) {
  return a.name.localeCompare(b.name);
}

export async function listProducts() {
  const rows = await readProducts();
  return [...rows].sort(sortProducts);
}

export async function listPublishedProducts() {
  "use cache";
  cacheTag(PRODUCTS_TAG);
  const rows = await listProducts();
  return rows.filter((row) => row.published);
}

export async function listShopProducts(): Promise<Product[]> {
  const rows = await listPublishedProducts();
  return rows.map(toShopProduct);
}

export async function getStoredProduct(id: string) {
  const rows = await readProducts();
  return rows.find((row) => row.id === id || row.slug === id) ?? null;
}

export async function getShopProduct(id: string) {
  const row = await getStoredProduct(id);
  if (!row || !row.published) return null;
  return toShopProduct(row);
}

export async function shopProductsFor(view: string) {
  const rows = await listShopProducts();
  if (view === "store") return rows.filter((product) => product.price <= 1500);
  return rows.filter((product) => product.category === view);
}

export async function relatedShopProducts(product: Product) {
  const rows = await listShopProducts();
  return rows
    .filter((item) => item.category === product.category && item.id !== product.id)
    .slice(0, 3);
}

export async function countProducts() {
  const rows = await readProducts();
  return rows.length;
}

function buildProduct(
  input: CatalogProductInput,
  current?: CatalogProduct,
  now?: string,
): Omit<CatalogProduct, "id" | "createdAt"> & { slug: string } {
  const name = input.name?.trim() || current?.name || "";
  if (!name) throw new Error("Name is required.");
  const slug = slugify(input.slug || name);
  if (!slug) throw new Error("Slug is required.");
  const categoryId = input.categoryId?.trim() || current?.categoryId || "";
  if (!categoryId) throw new Error("Choose a category.");
  if (!Number.isFinite(input.price) || input.price < 0) {
    throw new Error("Price is required.");
  }
  const fabricValue = input.fabric ?? current?.fabric ?? "cotton";
  const colors = (input.colors ?? current?.colors ?? [DEFAULT_COLOR]).map(normalizeColor);
  const images = (input.images ?? current?.images ?? [input.image ?? current?.image ?? ""])
    .map((src) => src.trim())
    .filter(Boolean);
  return {
    name,
    slug,
    categoryId,
    fabric: isFabric(fabricValue) ? fabricValue : "cotton",
    tag: (input.tag ?? current?.tag ?? "").trim(),
    price: Number(input.price),
    compareAt:
      input.compareAt !== undefined && Number.isFinite(input.compareAt)
        ? Number(input.compareAt)
        : (current?.compareAt ?? 0),
    image: images[0] ?? (input.image ?? current?.image ?? "").trim(),
    images,
    summary: (input.summary ?? current?.summary ?? "").trim(),
    description: (input.description ?? current?.description ?? "").trim(),
    includes:
      (input.includes ?? current?.includes ?? "1 flat bedsheet and 2 pillow covers").trim(),
    features: (input.features ?? current?.features ?? []).map((item) => item.trim()).filter(Boolean),
    colors: colors.length ? colors : [DEFAULT_COLOR],
    sizes: normalizeSizes(input.sizes ?? current?.sizes),
    sizeDetail: (input.sizeDetail ?? current?.sizeDetail ?? "").trim(),
    care: (input.care ?? current?.care ?? "").trim(),
    published: input.published ?? current?.published ?? true,
    updatedAt: now ?? current?.updatedAt ?? new Date().toISOString(),
  };
}

export async function createProduct(input: CatalogProductInput) {
  const categories = await readCategories();
  const draft = buildProduct(input);
  if (!categories.some((row) => row.id === draft.categoryId || row.slug === draft.categoryId)) {
    throw new Error("Category was not found.");
  }
  const rows = await readProducts();
  if (rows.some((row) => row.id === draft.slug || row.slug === draft.slug)) {
    throw new Error("That slug is already in use.");
  }
  await io();
  const now = new Date().toISOString();
  const product: CatalogProduct = {
    id: draft.slug,
    ...draft,
    createdAt: now,
    updatedAt: now,
  };
  await writeProducts([...rows, product]);
  return product;
}

export async function updateProduct(id: string, input: CatalogProductInput) {
  const rows = await readProducts();
  const index = rows.findIndex((row) => row.id === id);
  if (index === -1) throw new Error("Product not found.");
  const current = rows[index];
  const draft = buildProduct(input, current);
  if (rows.some((row) => row.slug === draft.slug && row.id !== id)) {
    throw new Error("That slug is already in use.");
  }
  const categories = await readCategories();
  if (!categories.some((row) => row.id === draft.categoryId || row.slug === draft.categoryId)) {
    throw new Error("Category was not found.");
  }
  await io();
  const next: CatalogProduct = {
    ...current,
    ...draft,
    id: current.id,
    createdAt: current.createdAt,
    updatedAt: new Date().toISOString(),
  };
  rows[index] = next;
  await writeProducts(rows);
  return next;
}

export async function deleteProduct(id: string) {
  const rows = await readProducts();
  const next = rows.filter((row) => row.id !== id);
  if (next.length === rows.length) throw new Error("Product not found.");
  await writeProducts(next);
}
