"use server";

import { updateTag } from "next/cache";
import { requireAdmin } from "@/backend/guard";
import {
  createCategory,
  deleteCategory,
  reorderCategories,
  updateCategory,
} from "@/backend/categories";
import { createProduct, deleteProduct, updateProduct } from "@/backend/products";
import { CATEGORIES_TAG, PRODUCTS_TAG } from "@/backend/tags";
import type { CatalogProductInput, CategoryInput } from "@/backend/types";

export async function saveCategoryAction(id: string | null, input: CategoryInput) {
  await requireAdmin();
  try {
    const data = id ? await updateCategory(id, input) : await createCategory(input);
    updateTag(CATEGORIES_TAG);
    return { ok: true as const, data };
  } catch (error) {
    return {
      ok: false as const,
      error: error instanceof Error ? error.message : "Could not save.",
    };
  }
}

export async function reorderCategoriesAction(orderedIds: string[]) {
  await requireAdmin();
  try {
    await reorderCategories(orderedIds);
    updateTag(CATEGORIES_TAG);
    return { ok: true as const };
  } catch (error) {
    return {
      ok: false as const,
      error: error instanceof Error ? error.message : "Could not reorder.",
    };
  }
}

export async function deleteCategoryAction(id: string) {
  await requireAdmin();
  try {
    await deleteCategory(id);
    updateTag(CATEGORIES_TAG);
    return { ok: true as const };
  } catch (error) {
    return {
      ok: false as const,
      error: error instanceof Error ? error.message : "Could not delete.",
    };
  }
}

export async function saveProductAction(id: string | null, input: CatalogProductInput) {
  await requireAdmin();
  try {
    const data = id ? await updateProduct(id, input) : await createProduct(input);
    updateTag(PRODUCTS_TAG);
    return { ok: true as const, data };
  } catch (error) {
    return {
      ok: false as const,
      error: error instanceof Error ? error.message : "Could not save.",
    };
  }
}

export async function deleteProductAction(id: string) {
  await requireAdmin();
  try {
    await deleteProduct(id);
    updateTag(PRODUCTS_TAG);
    return { ok: true as const };
  } catch (error) {
    return {
      ok: false as const,
      error: error instanceof Error ? error.message : "Could not delete.",
    };
  }
}
