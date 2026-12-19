export const WISHLIST_KEY = "indibeds-likes";

const emptyIds: string[] = [];
let idsCache: string[] = emptyIds;
let idsReady = false;
const listeners = new Set<() => void>();

function emit() {
  listeners.forEach((listener) => listener());
}

function normalize(ids: unknown): string[] {
  if (!Array.isArray(ids)) return [];
  return [...new Set(ids.map(String).map((id) => id.trim()).filter(Boolean))];
}

export function readWishlistIds(): string[] {
  if (idsReady) return idsCache;
  if (typeof window === "undefined") return emptyIds;
  idsReady = true;
  try {
    const raw = localStorage.getItem(WISHLIST_KEY);
    idsCache = normalize(raw ? JSON.parse(raw) : []);
  } catch {
    idsCache = [];
  }
  return idsCache;
}

export function readServerWishlistIds(): string[] {
  return emptyIds;
}

export function writeWishlistIds(ids: string[]) {
  idsCache = normalize(ids);
  idsReady = true;
  try {
    localStorage.setItem(WISHLIST_KEY, JSON.stringify(idsCache));
  } catch {
    /* Wishlist still works for this visit if storage is blocked. */
  }
  emit();
}

export function subscribeWishlist(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function hasWishlistId(productId: string) {
  return readWishlistIds().includes(productId);
}

export function setWishlistId(productId: string, liked: boolean) {
  const id = productId.trim();
  if (!id) return readWishlistIds();
  const current = new Set(readWishlistIds());
  if (liked) current.add(id);
  else current.delete(id);
  const next = [...current];
  writeWishlistIds(next);
  return next;
}

export function toggleWishlistId(productId: string) {
  const nextLiked = !hasWishlistId(productId);
  setWishlistId(productId, nextLiked);
  return nextLiked;
}

export function mergeWishlistIds(remoteIds: string[]) {
  const merged = [...new Set([...readWishlistIds(), ...normalize(remoteIds)])];
  writeWishlistIds(merged);
  return merged;
}
