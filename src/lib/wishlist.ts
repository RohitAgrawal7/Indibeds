"use client";

import { useCallback, useEffect, useSyncExternalStore } from "react";
import {
  hasWishlistId,
  mergeWishlistIds,
  readServerWishlistIds,
  readWishlistIds,
  setWishlistId,
  subscribeWishlist,
  toggleWishlistId,
  writeWishlistIds,
} from "@/lib/wishlist-store";

async function syncRemote(productId: string, liked: boolean) {
  try {
    const me = await fetch("/api/auth/me");
    if (!me.ok) return;
    await fetch("/api/wishlist", {
      method: liked ? "POST" : "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ productId }),
    });
  } catch {
    /* Local wishlist still updated. */
  }
}

let pullPromise: Promise<string[]> | null = null;

export function pullWishlistFromServer() {
  pullPromise ??= pullOnce().finally(() => {
    window.setTimeout(() => {
      pullPromise = null;
    }, 30_000);
  });
  return pullPromise;
}

async function pullOnce() {
  try {
    const me = await fetch("/api/auth/me");
    if (!me.ok) return readWishlistIds();
    const response = await fetch("/api/wishlist");
    if (!response.ok) return readWishlistIds();
    const payload = (await response.json()) as { productIds?: string[] };
    const remote = Array.isArray(payload.productIds) ? payload.productIds : [];
    const local = readWishlistIds();
    const merged = mergeWishlistIds(remote);
    // Push any local-only ids to the server
    const missing = local.filter((id) => !remote.includes(id));
    await Promise.all(
      missing.map((productId) =>
        fetch("/api/wishlist", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ productId }),
        }).catch(() => null),
      ),
    );
    return merged;
  } catch {
    return readWishlistIds();
  }
}

export function useWishlist() {
  const ids = useSyncExternalStore(
    subscribeWishlist,
    readWishlistIds,
    readServerWishlistIds,
  );

  useEffect(() => {
    void pullWishlistFromServer();
  }, []);

  const toggle = useCallback((productId: string) => {
    const nextLiked = toggleWishlistId(productId);
    void syncRemote(productId, nextLiked);
    return nextLiked;
  }, []);

  const setLiked = useCallback((productId: string, liked: boolean) => {
    setWishlistId(productId, liked);
    void syncRemote(productId, liked);
  }, []);

  const clear = useCallback(() => {
    const current = readWishlistIds();
    writeWishlistIds([]);
    current.forEach((productId) => {
      void syncRemote(productId, false);
    });
  }, []);

  return {
    ids,
    count: ids.length,
    has: hasWishlistId,
    toggle,
    setLiked,
    clear,
  };
}
