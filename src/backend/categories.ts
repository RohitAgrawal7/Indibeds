import { cacheTag, io } from "next/cache";
import { readCategories, readProducts, writeCategories } from "@/backend/store";
import { CATEGORIES_TAG } from "@/backend/tags";
import { slugify } from "@/backend/slug";
import type { Category, CategoryInput, CategoryTreeNode } from "@/backend/types";

function sortCats(a: Category, b: Category) {
  return a.sortOrder - b.sortOrder || a.name.localeCompare(b.name);
}

export async function listCategories() {
  const rows = await readCategories();
  return [...rows].sort(sortCats);
}

export async function listPublishedMainCategories() {
  "use cache";
  cacheTag(CATEGORIES_TAG);
  const rows = await listCategories();
  return rows.filter((row) => row.parentId === null && row.published);
}

export async function getCategoryTree(): Promise<CategoryTreeNode[]> {
  const rows = await listCategories();
  const children = new Map<string, Category[]>();
  for (const row of rows) {
    if (!row.parentId) continue;
    const list = children.get(row.parentId) ?? [];
    list.push(row);
    children.set(row.parentId, list);
  }
  return rows
    .filter((row) => row.parentId === null)
    .map((parent) => ({
      ...parent,
      children: [...(children.get(parent.id) ?? [])].sort(sortCats),
    }));
}

export async function getPublishedCategoryTree(): Promise<CategoryTreeNode[]> {
  "use cache";
  cacheTag(CATEGORIES_TAG);
  const tree = await getCategoryTree();
  return tree
    .filter((parent) => parent.published)
    .map((parent) => ({
      ...parent,
      children: parent.children.filter((child) => child.published),
    }));
}

export async function getCategory(id: string) {
  const rows = await readCategories();
  return rows.find((row) => row.id === id || row.slug === id) ?? null;
}

export async function getPublishedCategoryBySlug(slug: string) {
  const tree = await getPublishedCategoryTree();
  for (const parent of tree) {
    if (parent.slug === slug || parent.id === slug) return parent;
    const child = parent.children.find((item) => item.slug === slug || item.id === slug);
    if (child) return child;
  }
  return null;
}

export async function createCategory(input: CategoryInput) {
  const name = input.name?.trim();
  if (!name) throw new Error("Name is required.");
  const slug = slugify(input.slug || name);
  if (!slug) throw new Error("Slug is required.");

  const rows = await readCategories();
  if (rows.some((row) => row.slug === slug)) {
    throw new Error("That slug is already in use.");
  }

  const parentId = input.parentId || null;
  if (parentId && !rows.some((row) => row.id === parentId && row.parentId === null)) {
    throw new Error("Parent category was not found.");
  }

  await io();
  const now = new Date().toISOString();
  const category: Category = {
    id: slug,
    name,
    slug,
    parentId,
    description: input.description?.trim() ?? "",
    image: input.image?.trim() ?? "",
    hoverImage: input.hoverImage?.trim() || input.image?.trim() || "",
    eyebrow: input.eyebrow?.trim() ?? "",
    blurb: input.blurb?.trim() || input.description?.trim() || "",
    lede: input.lede?.trim() || input.description?.trim() || "",
    sortOrder: Number.isFinite(input.sortOrder) ? Number(input.sortOrder) : rows.length + 1,
    published: input.published ?? true,
    createdAt: now,
    updatedAt: now,
  };

  await writeCategories([...rows, category]);
  return category;
}

export async function updateCategory(id: string, input: CategoryInput) {
  const rows = await readCategories();
  const index = rows.findIndex((row) => row.id === id);
  if (index === -1) throw new Error("Category not found.");

  const current = rows[index];
  const name = input.name?.trim() ?? current.name;
  const slug = slugify(input.slug || name);
  if (!name) throw new Error("Name is required.");
  if (!slug) throw new Error("Slug is required.");
  if (rows.some((row) => row.slug === slug && row.id !== id)) {
    throw new Error("That slug is already in use.");
  }

  const parentId =
    input.parentId === undefined ? current.parentId : input.parentId || null;
  if (parentId === id) throw new Error("A category cannot be its own parent.");
  if (parentId) {
    const parent = rows.find((row) => row.id === parentId);
    if (!parent || parent.parentId !== null) {
      throw new Error("Parent must be a top-level category.");
    }
    if (current.parentId === null && rows.some((row) => row.parentId === id)) {
      throw new Error("Move or remove children before nesting this category.");
    }
  }

  await io();
  const next: Category = {
    ...current,
    name,
    slug,
    parentId,
    description: input.description !== undefined ? input.description.trim() : current.description,
    image: input.image !== undefined ? input.image.trim() : current.image,
    hoverImage:
      input.hoverImage !== undefined ? input.hoverImage.trim() : current.hoverImage,
    eyebrow: input.eyebrow !== undefined ? input.eyebrow.trim() : current.eyebrow,
    blurb: input.blurb !== undefined ? input.blurb.trim() : current.blurb,
    lede: input.lede !== undefined ? input.lede.trim() : current.lede,
    sortOrder:
      input.sortOrder !== undefined && Number.isFinite(input.sortOrder)
        ? Number(input.sortOrder)
        : current.sortOrder,
    published: input.published ?? current.published,
    updatedAt: new Date().toISOString(),
  };

  rows[index] = next;
  await writeCategories(rows);
  return next;
}

export async function deleteCategory(id: string) {
  const rows = await readCategories();
  if (rows.some((row) => row.parentId === id)) {
    throw new Error("Remove child categories first.");
  }
  const products = await readProducts();
  if (products.some((row) => row.categoryId === id)) {
    throw new Error("Move or delete products in this category first.");
  }
  const next = rows.filter((row) => row.id !== id);
  if (next.length === rows.length) throw new Error("Category not found.");
  await writeCategories(next);
}

export async function setCategoryPublished(id: string, published: boolean) {
  const rows = await readCategories();
  const index = rows.findIndex((row) => row.id === id);
  if (index === -1) throw new Error("Category not found.");
  await io();
  const next: Category = {
    ...rows[index],
    published,
    updatedAt: new Date().toISOString(),
  };
  rows[index] = next;
  await writeCategories(rows);
  return next;
}

export async function reorderCategories(orderedIds: string[]) {
  const rows = await readCategories();
  const known = new Set(rows.map((row) => row.id));
  if (orderedIds.some((id) => !known.has(id))) {
    throw new Error("A category in that sequence was not found.");
  }
  await io();
  const now = new Date().toISOString();
  const next = rows.map((row) => {
    const index = orderedIds.indexOf(row.id);
    if (index === -1) return row;
    return { ...row, sortOrder: index + 1, updatedAt: now };
  });
  await writeCategories(next);
}
