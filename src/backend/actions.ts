"use server";

import { updateTag } from "next/cache";
import { requireAdmin } from "@/backend/guard";
import {
  createCategory,
  deleteCategory,
  reorderCategories,
  setCategoryPublished,
  updateCategory,
} from "@/backend/categories";
import {
  createProduct,
  deleteProduct,
  setProductPublished,
  updateProduct,
} from "@/backend/products";
import {
  createBanner,
  deleteBanner,
  reorderBanners,
  setBannerPublished,
  updateBanner,
  updatePageBanner,
  type HomeBannerInput,
  type PageBannerInput,
  type PageBannerKey,
} from "@/backend/banners";
import { BANNERS_TAG, CATEGORIES_TAG, PRODUCTS_TAG } from "@/backend/tags";
import type { CatalogProductInput, CategoryInput } from "@/backend/types";

export async function saveCategoryAction(id: string | null, input: CategoryInput) {
  await requireAdmin();
  try {
    const data = id ? await updateCategory(id, input) : await createCategory(input);
    updateTag(CATEGORIES_TAG);
    updateTag(PRODUCTS_TAG);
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

export async function toggleCategoryPublishedAction(id: string, published: boolean) {
  await requireAdmin();
  try {
    const data = await setCategoryPublished(id, published);
    updateTag(CATEGORIES_TAG);
    updateTag(PRODUCTS_TAG);
    return { ok: true as const, data };
  } catch (error) {
    return {
      ok: false as const,
      error: error instanceof Error ? error.message : "Could not update status.",
    };
  }
}

export async function toggleProductPublishedAction(id: string, published: boolean) {
  await requireAdmin();
  try {
    const data = await setProductPublished(id, published);
    updateTag(PRODUCTS_TAG);
    return { ok: true as const, data };
  } catch (error) {
    return {
      ok: false as const,
      error: error instanceof Error ? error.message : "Could not update status.",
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

export async function saveBannerAction(id: string | null, input: HomeBannerInput) {
  await requireAdmin();
  try {
    const data = id ? await updateBanner(id, input) : await createBanner(input);
    updateTag(BANNERS_TAG);
    return { ok: true as const, data };
  } catch (error) {
    return {
      ok: false as const,
      error: error instanceof Error ? error.message : "Could not save banner.",
    };
  }
}

export async function toggleBannerPublishedAction(id: string, published: boolean) {
  await requireAdmin();
  try {
    const data = await setBannerPublished(id, published);
    updateTag(BANNERS_TAG);
    return { ok: true as const, data };
  } catch (error) {
    return {
      ok: false as const,
      error: error instanceof Error ? error.message : "Could not update banner status.",
    };
  }
}

export async function reorderBannersAction(orderedIds: string[]) {
  await requireAdmin();
  try {
    await reorderBanners(orderedIds);
    updateTag(BANNERS_TAG);
    return { ok: true as const };
  } catch (error) {
    return {
      ok: false as const,
      error: error instanceof Error ? error.message : "Could not reorder banners.",
    };
  }
}

export async function deleteBannerAction(id: string) {
  await requireAdmin();
  try {
    await deleteBanner(id);
    updateTag(BANNERS_TAG);
    return { ok: true as const };
  } catch (error) {
    return {
      ok: false as const,
      error: error instanceof Error ? error.message : "Could not delete banner.",
    };
  }
}

export async function savePageBannerAction(key: PageBannerKey, input: PageBannerInput) {
  await requireAdmin();
  try {
    const data = await updatePageBanner(key, input);
    updateTag(BANNERS_TAG);
    return { ok: true as const, data };
  } catch (error) {
    return {
      ok: false as const,
      error: error instanceof Error ? error.message : "Could not save page banner.",
    };
  }
}
