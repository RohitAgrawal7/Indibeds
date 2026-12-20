"use client";

import { createContext, useContext, useEffect, useState } from "react";
import type { Product } from "@/lib/types";

const CatalogContext = createContext<Product[]>([]);

export function CatalogProvider({
  products,
  children,
}: {
  products: Product[];
  children: React.ReactNode;
}) {
  const [catalog, setCatalog] = useState(products);

  useEffect(() => {
    setCatalog(products);
  }, [products]);

  useEffect(() => {
    let alive = true;
    fetch("/api/products", { cache: "no-store" })
      .then((response) => (response.ok ? response.json() : null))
      .then((payload: { products?: Product[] } | null) => {
        if (alive && Array.isArray(payload?.products)) setCatalog(payload.products);
      })
      .catch(() => undefined);
    return () => {
      alive = false;
    };
  }, []);

  return <CatalogContext.Provider value={catalog}>{children}</CatalogContext.Provider>;
}

export function useCatalog() {
  return useContext(CatalogContext);
}

export function useShopProduct(id: string | null | undefined) {
  const catalog = useCatalog();
  if (!id) return undefined;
  return catalog.find((product) => product.id === id);
}
