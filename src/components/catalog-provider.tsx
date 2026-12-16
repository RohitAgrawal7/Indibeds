"use client";

import { createContext, useContext } from "react";
import { products as seedProducts } from "@/lib/catalog";
import type { Product } from "@/lib/types";

const CatalogContext = createContext<Product[]>(seedProducts);

export function CatalogProvider({
  products,
  children,
}: {
  products: Product[];
  children: React.ReactNode;
}) {
  return <CatalogContext.Provider value={products}>{children}</CatalogContext.Provider>;
}

export function useCatalog() {
  return useContext(CatalogContext);
}

export function useShopProduct(id: string | null | undefined) {
  const catalog = useCatalog();
  if (!id) return undefined;
  return catalog.find((product) => product.id === id);
}
