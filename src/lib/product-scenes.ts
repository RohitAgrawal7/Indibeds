import type { Product } from "@/lib/types";

export const SCENE_POOL = [
  "/collections/bedsheets.jpg",
  "/collections/satin.jpg",
  "/collections/wedding.jpg",
  "/collections/bestsellers.jpg",
  "/collections/dohars.jpg",
  "/collections/bedcovers.jpg",
  "/collections/comforters.jpg",
  "/collections/pillows.jpg",
  "/collections/cushions.jpg",
  "/varieties/kalakriti.jpg",
  "/varieties/milky-white.jpg",
  "/varieties/saffron.jpg",
] as const;

const CATEGORY_SCENE: Record<string, string> = {
  "solid-bedsheets": "/collections/bedsheets.jpg",
  "ethnic-bedsheets": "/collections/wedding.jpg",
  "trendy-prints": "/collections/bestsellers.jpg",
  "single-dohars": "/collections/dohars.jpg",
  "double-dohars": "/collections/dohars.jpg",
  bedspreads: "/collections/bedcovers.jpg",
  "pillows-cushions": "/collections/pillows.jpg",
  "cushion-covers": "/collections/cushions.jpg",
  comforters: "/collections/comforters.jpg",
};

export function hashId(id: string) {
  let hash = 0;
  for (const ch of id) hash = (hash * 31 + ch.charCodeAt(0)) >>> 0;
  return hash;
}

export function sceneFor(product: Product): string {
  if (product.image) return product.image;
  const hash = hashId(product.id);
  if (hash % 3 === 0) return CATEGORY_SCENE[product.category] ?? SCENE_POOL[0];
  return SCENE_POOL[hash % SCENE_POOL.length];
}

export function hoverSceneFor(product: Product, base: string): string {
  if (product.gallery && product.gallery[1] && product.gallery[1] !== base) {
    return product.gallery[1];
  }
  const hash = hashId(`${product.id}-hover`);
  const next = SCENE_POOL[hash % SCENE_POOL.length];
  if (next !== base) return next;
  return SCENE_POOL[(hash + 3) % SCENE_POOL.length];
}

export function productScenes(product: Product): string[] {
  const gallery = product.gallery?.map((src) => src.trim()).filter(Boolean) ?? [];
  if (gallery.length >= 1) {
    if (gallery.length === 1) return [gallery[0], hoverSceneFor(product, gallery[0])];
    return [...new Set(gallery)];
  }
  const base = sceneFor(product);
  const hover = hoverSceneFor(product, base);
  return [base, hover];
}
