"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { ProductCard } from "@/components/product-card";
import type { Product } from "@/lib/types";

export function SearchScreen() {
  const params = useSearchParams();
  const router = useRouter();
  const initial = params.get("q") ?? "";
  const [value, setValue] = useState(initial);
  const [tracked, setTracked] = useState(initial);
  const [results, setResults] = useState<Product[]>([]);
  const [loading, setLoading] = useState(initial.trim().length >= 2);

  if (initial !== tracked) {
    setTracked(initial);
    setValue(initial);
  }

  useEffect(() => {
    const q = initial.trim();
    if (q.length < 2) {
      setResults([]);
      setLoading(false);
      return;
    }
    const controller = new AbortController();
    setLoading(true);
    fetch(`/api/search?q=${encodeURIComponent(q)}`, { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { products?: Product[] } | null) => {
        setResults(data?.products ?? []);
        setLoading(false);
      })
      .catch(() => {
        if (!controller.signal.aborted) {
          setResults([]);
          setLoading(false);
        }
      });
    return () => controller.abort();
  }, [initial]);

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
        <input
          id="page-search"
          className="search-field"
          value={value}
          onChange={(event) => setValue(event.target.value)}
        />
        <button className="btn btn-solid" type="submit">
          Search
        </button>
      </form>
      {initial.trim().length < 2 ? (
        <p className="empty">Type at least two letters. Try “linen”, “maroon”, or “dohar”.</p>
      ) : loading ? (
        <p className="empty">Searching the shop…</p>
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
