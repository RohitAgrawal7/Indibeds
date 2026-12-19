"use client";

import { useMemo, useState } from "react";
import { fabricMeta, fabricOrder } from "@/lib/catalog";
import { ProductCard } from "@/components/product-card";
import { useStore } from "@/components/store";
import { Stagger, StaggerItem } from "@/components/ui/reveal";
import { cn } from "@/lib/cn";
import type { FabricFilter, Product, SortOption } from "@/lib/types";

type PriceBand = "all" | "under-1500" | "1500-2500" | "above-2500";

const PRICE_BANDS: { id: PriceBand; label: string }[] = [
  { id: "all", label: "All prices" },
  { id: "under-1500", label: "Under ₹1,500" },
  { id: "1500-2500", label: "₹1,500 – ₹2,500" },
  { id: "above-2500", label: "Above ₹2,500" },
];

export function ProductGrid({
  products,
  anchorId,
  controlledFabric,
  onFabric,
  tabStyle = false,
  sidebar = false,
}: {
  products: Product[];
  anchorId?: string;
  controlledFabric?: FabricFilter;
  onFabric?: (fabric: FabricFilter) => void;
  tabStyle?: boolean;
  sidebar?: boolean;
}) {
  const [localFabric, setLocalFabric] = useState<FabricFilter>("all");
  const [priceBand, setPriceBand] = useState<PriceBand>("all");
  const [inStockOnly, setInStockOnly] = useState(false);
  const [sort, setSort] = useState<SortOption>("featured");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const fabric = controlledFabric ?? localFabric;
  const setFabric = onFabric ?? setLocalFabric;
  const present = fabricOrder.filter((id) => products.some((product) => product.fabric === id));

  const visible = useMemo(() => {
    let list = products;
    if (fabric !== "all") list = list.filter((p) => p.fabric === fabric);
    if (priceBand === "under-1500") list = list.filter((p) => p.price <= 1500);
    if (priceBand === "1500-2500") list = list.filter((p) => p.price > 1500 && p.price <= 2500);
    if (priceBand === "above-2500") list = list.filter((p) => p.price > 2500);
    if (inStockOnly) list = list.filter((p) => (p.stock ?? 1) > 0);

    const copy = [...list];
    if (sort === "low") copy.sort((a, b) => a.price - b.price);
    if (sort === "high") copy.sort((a, b) => b.price - a.price);
    if (sort === "name") copy.sort((a, b) => a.name.localeCompare(b.name));
    return copy;
  }, [fabric, inStockOnly, priceBand, products, sort]);

  const hasFilters = fabric !== "all" || priceBand !== "all" || inStockOnly;

  function resetFilters() {
    setFabric("all");
    setPriceBand("all");
    setInStockOnly(false);
  }

  if (sidebar) {
    return (
      <div className="shop-layout" id={anchorId}>
        <div className="shop-mobile-bar">
          <button
            type="button"
            className="shop-filter-toggle"
            aria-expanded={mobileFiltersOpen}
            onClick={() => setMobileFiltersOpen((v) => !v)}
          >
            {mobileFiltersOpen ? "Hide filters" : "Filters"}
            {hasFilters ? " •" : ""}
          </button>
          <span className="shop-count">
            {visible.length} of {products.length} pieces
          </span>
        </div>

        <aside className={cn("shop-sidebar", mobileFiltersOpen && "is-open")} aria-label="Product filters">
          <div className="shop-sidebar__head">
            <h2>Filters</h2>
            {hasFilters ? (
              <button type="button" className="shop-sidebar__clear" onClick={resetFilters}>
                Clear all
              </button>
            ) : null}
          </div>

          <div className="shop-filter-group">
            <h3>Fabric</h3>
            <div className="shop-filter-list">
              <button
                type="button"
                className={cn("shop-filter-opt", fabric === "all" && "is-active")}
                onClick={() => setFabric("all")}
              >
                <span>All fabrics</span>
                <em>{products.length}</em>
              </button>
              {present.map((id) => {
                const count = products.filter((p) => p.fabric === id).length;
                return (
                  <button
                    key={id}
                    type="button"
                    className={cn("shop-filter-opt", fabric === id && "is-active")}
                    onClick={() => setFabric(id)}
                  >
                    <span>{fabricMeta[id].label}</span>
                    <em>{count}</em>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="shop-filter-group">
            <h3>Price</h3>
            <div className="shop-filter-list">
              {PRICE_BANDS.map((band) => (
                <button
                  key={band.id}
                  type="button"
                  className={cn("shop-filter-opt", priceBand === band.id && "is-active")}
                  onClick={() => setPriceBand(band.id)}
                >
                  <span>{band.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="shop-filter-group">
            <h3>Availability</h3>
            <label className="shop-filter-check">
              <input
                type="checkbox"
                checked={inStockOnly}
                onChange={(event) => setInStockOnly(event.target.checked)}
              />
              <span>In stock only</span>
            </label>
          </div>
        </aside>

        <div className="shop-main">
          <div className="shop-main__bar">
            <p className="shop-count">
              Showing <strong>{visible.length}</strong> of {products.length}{" "}
              {products.length === 1 ? "piece" : "pieces"}
            </p>
            <label className="sort">
              <span>Sort</span>
              <select
                value={sort}
                onChange={(event) => setSort(event.target.value as SortOption)}
              >
                <option value="featured">Featured</option>
                <option value="low">Price: Low to High</option>
                <option value="high">Price: High to Low</option>
                <option value="name">Name: A to Z</option>
              </select>
            </label>
          </div>

          {visible.length === 0 ? (
            <div className="shop-empty">
              <p>No products match these filters.</p>
              {hasFilters ? (
                <button type="button" className="btn btn-line" onClick={resetFilters}>
                  Reset filters
                </button>
              ) : null}
            </div>
          ) : (
            <Stagger
              className="product-grid"
              premium
              key={`${fabric}-${priceBand}-${inStockOnly}-${sort}`}
            >
              {visible.map((product) => (
                <StaggerItem key={product.id} className="product-grid__item" premium>
                  <ProductCard product={product} />
                </StaggerItem>
              ))}
            </Stagger>
          )}
        </div>
      </div>
    );
  }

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
