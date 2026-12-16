"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { ProductCard } from "@/components/product-card";
import { useCatalog } from "@/components/catalog-provider";
import { searchProducts } from "@/lib/catalog";

export function SearchScreen() {
  const params = useSearchParams();
  const router = useRouter();
  const initial = params.get("q") ?? "";
  const [value, setValue] = useState(initial);
  const [tracked, setTracked] = useState(initial);
  if (initial !== tracked) {
    setTracked(initial);
    setValue(initial);
  }
  const catalog = useCatalog();
  const results = searchProducts(initial, catalog);

  return (
    <div className="stack">
      <form
        className="search-form"
        onSubmit={(event) => {
          event.preventDefault();
          router.push(`/search?q=${encodeURIComponent(value.trim())}`);
        }}
      >
        <label className="sr-only" htmlFor="page-search">
          Search
        </label>
        <input id="page-search" className="search-field" value={value} onChange={(event) => setValue(event.target.value)} />
        <button className="btn btn-solid" type="submit">
          Search
        </button>
      </form>
      {initial.trim().length < 2 ? (
        <p className="empty">Type at least two letters. Try “linen”, “maroon”, or “dohar”.</p>
      ) : results.length === 0 ? (
        <p className="empty">Nothing matches “{initial}”. Try a cloth name or a colour.</p>
      ) : (
        <>
          <p className="meta">
            {results.length} {results.length === 1 ? "piece" : "pieces"}
          </p>
          <div className="product-grid">
            {results.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
