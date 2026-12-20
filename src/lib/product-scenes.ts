import type { Product } from "@/lib/types";

export function sceneFor(product: Product): string {
  return product.image || product.gallery?.[0] || "";
}

export function hoverSceneFor(product: Product, base: string): string {
  return product.gallery?.find((src) => src && src !== base) || base;
}

export function productScenes(product: Product): string[] {
  const gallery = product.gallery?.map((src) => src.trim()).filter(Boolean) ?? [];
  if (gallery.length) return [...new Set(gallery)];
  return product.image ? [product.image] : [];
}
