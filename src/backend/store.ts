import { promises as fs } from "node:fs";
import path from "node:path";
import { DEFAULT_COLOR, isFabric, normalizeColor, normalizeSizes } from "@/backend/map";
import { GROUP_CATEGORY_IDS, seedCategories, seedProducts } from "@/backend/seed";
import { PRODUCT_LINES } from "@/lib/product-lines";
import type { CatalogProduct, Category } from "@/backend/types";

const DATA = path.join(process.cwd(), "data");
const CATEGORIES_FILE = path.join(DATA, "categories.json");
const PRODUCTS_FILE = path.join(DATA, "products.json");

async function ensureFile(file: string, seed: () => unknown) {
  try {
    await fs.access(file);
  } catch {
    await fs.mkdir(DATA, { recursive: true });
    await fs.writeFile(file, JSON.stringify(seed(), null, 2), "utf8");
  }
}

const MAIN_LINE_IDS = new Set<string>(PRODUCT_LINES.map((line) => line.id));

function normalizeCategory(row: Partial<Category> & { id?: string; name?: string }): Category {
  const fallback = seedCategories().find((item) => item.id === row.id || item.slug === row.slug);
  const isMainLine = MAIN_LINE_IDS.has(row.id ?? "") || MAIN_LINE_IDS.has(row.slug ?? "");
  return {
    id: row.id ?? `cat-unknown`,
    name: row.name ?? fallback?.name ?? "Category",
    slug: row.slug ?? fallback?.slug ?? "category",
    parentId: isMainLine ? null : (row.parentId ?? fallback?.parentId ?? null),
    description: row.description ?? fallback?.description ?? "",
    image: row.image ?? fallback?.image ?? "",
    hoverImage: row.hoverImage ?? fallback?.hoverImage ?? row.image ?? "",
    eyebrow: row.eyebrow ?? fallback?.eyebrow ?? "",
    blurb: row.blurb ?? fallback?.blurb ?? row.description ?? "",
    lede: row.lede ?? fallback?.lede ?? row.description ?? "",
    sortOrder: Number.isFinite(row.sortOrder) ? Number(row.sortOrder) : (fallback?.sortOrder ?? 1),
    published: row.published ?? true,
    createdAt: row.createdAt ?? fallback?.createdAt ?? "2026-01-01T00:00:00.000Z",
    updatedAt: row.updatedAt ?? fallback?.updatedAt ?? "2026-01-01T00:00:00.000Z",
  };
}

function normalizeProduct(row: Record<string, unknown>): CatalogProduct {
  const seed = seedProducts().find((item) => item.id === row.id);
  const rawColors = Array.isArray(row.colors) ? row.colors : seed?.colors ?? [DEFAULT_COLOR];
  const features = Array.isArray(row.features)
    ? row.features.map(String)
    : seed?.features ?? [];
  const fabricValue = String(row.fabric ?? seed?.fabric ?? "cotton");
  const images = (
    Array.isArray(row.images)
      ? row.images.map(String)
      : [row.image, seed?.images?.[1], seed?.image]
  )
    .map((src) => String(src ?? "").trim())
    .filter(Boolean);
  return {
    id: String(row.id ?? seed?.id ?? "product"),
    name: String(row.name ?? seed?.name ?? "Product"),
    slug: String(row.slug ?? seed?.slug ?? row.id ?? "product"),
    categoryId: String(row.categoryId ?? row.category ?? seed?.categoryId ?? "solid-bedsheets"),
    fabric: isFabric(fabricValue) ? fabricValue : "cotton",
    tag: String(row.tag ?? seed?.tag ?? ""),
    price: Number(row.price ?? seed?.price ?? 0),
    compareAt: Number(row.compareAt ?? seed?.compareAt ?? 0),
    stock:
      row.stock !== undefined && row.stock !== null && Number.isFinite(Number(row.stock))
        ? Math.max(0, Math.floor(Number(row.stock)))
        : 10,
    image: images[0] || String(row.image ?? seed?.image ?? ""),
    images: images.length ? [...new Set(images)] : seed?.images ?? [],
    summary: String(row.summary ?? seed?.summary ?? ""),
    description: String(row.description ?? seed?.description ?? ""),
    includes: String(row.includes ?? seed?.includes ?? "1 flat bedsheet and 2 pillow covers"),
    features,
    colors: rawColors.length ? rawColors.map(normalizeColor) : [DEFAULT_COLOR],
    sizes: normalizeSizes(row.sizes ?? seed?.sizes),
    sizeDetail: String(row.sizeDetail ?? seed?.sizeDetail ?? ""),
    care: String(row.care ?? seed?.care ?? ""),
    published: row.published !== false,
    createdAt: String(row.createdAt ?? seed?.createdAt ?? "2026-01-01T00:00:00.000Z"),
    updatedAt: String(row.updatedAt ?? seed?.updatedAt ?? "2026-01-01T00:00:00.000Z"),
  };
}

export async function readCategories(): Promise<Category[]> {
  await ensureFile(CATEGORIES_FILE, seedCategories);
  const parsed = JSON.parse(await fs.readFile(CATEGORIES_FILE, "utf8")) as Partial<Category>[];
  const normalized = (Array.isArray(parsed) ? parsed : [])
    .filter((row) => !GROUP_CATEGORY_IDS.includes(row.id ?? ""))
    .map(normalizeCategory);
  const changed =
    !Array.isArray(parsed) ||
    parsed.length !== normalized.length ||
    parsed.some((row, index) => row.parentId !== normalized[index]?.parentId);
  if (changed) await writeCategories(normalized);
  return normalized;
}

export async function writeCategories(categories: Category[]) {
  await fs.mkdir(DATA, { recursive: true });
  await fs.writeFile(CATEGORIES_FILE, JSON.stringify(categories, null, 2), "utf8");
}

export async function readProducts(): Promise<CatalogProduct[]> {
  await ensureFile(PRODUCTS_FILE, seedProducts);
  const parsed = JSON.parse(await fs.readFile(PRODUCTS_FILE, "utf8")) as Record<string, unknown>[];
  return Array.isArray(parsed) ? parsed.map(normalizeProduct) : [];
}

export async function writeProducts(products: CatalogProduct[]) {
  await fs.mkdir(DATA, { recursive: true });
  await fs.writeFile(PRODUCTS_FILE, JSON.stringify(products, null, 2), "utf8");
}
