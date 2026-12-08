"use client";

import { useMemo, useState } from "react";
import { fabricMeta, fabricOrder } from "@/lib/catalog";
import { ProductCard } from "@/components/product-card";
import { useStore } from "@/components/store";
import { Stagger, StaggerItem } from "@/components/ui/reveal";
import { cn } from "@/lib/cn";
import type { FabricFilter, Product, SortOption } from "@/lib/types";

export function ProductGrid({
  products,
  anchorId,
  controlledFabric,
  onFabric,
  tabStyle = false,
}: {
  products: Product[];
  anchorId?: string;
  controlledFabric?: FabricFilter;
  onFabric?: (fabric: FabricFilter) => void;
  tabStyle?: boolean;
}) {
  const [localFabric, setLocalFabric] = useState<FabricFilter>("all");
  const [sort, setSort] = useState<SortOption>("featured");
  const fabric = controlledFabric ?? localFabric;
  const setFabric = onFabric ?? setLocalFabric;
  const present = fabricOrder.filter((id) => products.some((product) => product.fabric === id));

  const visible = useMemo(() => {
    const filtered =
      fabric === "all" ? products : products.filter((product) => product.fabric === fabric);
    const copy = [...filtered];
    if (sort === "low") copy.sort((a, b) => a.price - b.price);
    if (sort === "high") copy.sort((a, b) => b.price - a.price);
    if (sort === "name") copy.sort((a, b) => a.name.localeCompare(b.name));
    return copy;
  }, [fabric, products, sort]);

  return (
    <div className="shop-block" id={anchorId}>
      <div className={cn("toolbar", tabStyle && "toolbar-tabs")}>
        <div
          className={tabStyle ? "fabric-tabs" : "chip-row"}
          role="group"
          aria-label="Filter by fabric"
        >
          <button
            type="button"
            className={tabStyle ? "fabric-tab" : "chip"}
            aria-pressed={fabric === "all"}
            onClick={() => setFabric("all")}
          >
            All
          </button>
          {present.map((id) => (
            <button
              key={id}
              type="button"
              className={tabStyle ? "fabric-tab" : "chip"}
              aria-pressed={fabric === id}
              onClick={() => setFabric(id)}
            >
              {fabricMeta[id].label}
            </button>
          ))}
        </div>
        <label className="sort">
          <span>Sort</span>
          <select
            value={sort}
            onChange={(event) => setSort(event.target.value as SortOption)}
          >
            <option value="featured">Featured</option>
            <option value="low">Price, low to high</option>
            <option value="high">Price, high to low</option>
            <option value="name">Name</option>
          </select>
        </label>
      </div>

      {visible.length === 0 ? (
        <p className="empty">Nothing in this fabric. Clear the filter to see the rest.</p>
      ) : (
        <Stagger className="product-grid" key={`${fabric}-${sort}`}>
          {visible.map((product) => (
            <StaggerItem key={product.id}>
              <ProductCard product={product} />
            </StaggerItem>
          ))}
        </Stagger>
      )}
    </div>
  );
}

export function HomeGrid({ products }: { products: Product[] }) {
  const { gridFabric, setGridFabric } = useStore();
  return (
    <ProductGrid
      products={products}
      anchorId="shop"
      controlledFabric={gridFabric}
      onFabric={setGridFabric}
      tabStyle
    />
  );
}
