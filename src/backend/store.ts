import { promises as fs } from "node:fs";
import path from "node:path";
import { isFabric, normalizeColor, normalizeSizes } from "@/backend/map";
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
  const rawColors = Array.isArray(row.colors) ? row.colors : [];
  const features = Array.isArray(row.features) ? row.features.map(String) : [];
  const fabricValue = String(row.fabric ?? "");
  const images = (Array.isArray(row.images) ? row.images.map(String) : [row.image])
    .map((src) => String(src ?? "").trim())
    .filter(Boolean);
  return {
    id: String(row.id ?? ""),
    name: String(row.name ?? ""),
    slug: String(row.slug ?? row.id ?? ""),
    categoryId: String(row.categoryId ?? row.category ?? ""),
    fabric: isFabric(fabricValue) ? fabricValue : "cotton",
    tag: String(row.tag ?? ""),
    price: Number(row.price ?? 0),
    compareAt: Number(row.compareAt ?? 0),
    stock:
      row.stock !== undefined && row.stock !== null && Number.isFinite(Number(row.stock))
        ? Math.max(0, Math.floor(Number(row.stock)))
        : 0,
    image: images[0] || String(row.image ?? ""),
    images: images.length ? [...new Set(images)] : [],
    summary: String(row.summary ?? ""),
    description: String(row.description ?? ""),
    includes: String(row.includes ?? ""),
    features,
    colors: rawColors.map(normalizeColor),
    sizes: normalizeSizes(row.sizes),
    sizeDetail: String(row.sizeDetail ?? ""),
    care: String(row.care ?? ""),
    published: row.published !== false,
    createdAt: String(row.createdAt ?? ""),
    updatedAt: String(row.updatedAt ?? ""),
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
