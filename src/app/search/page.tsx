import { Suspense } from "react";
import type { Metadata } from "next";
import { SearchScreen } from "@/components/search-screen";

export const metadata: Metadata = {
  title: "Search",
  description: "Search the Indibeds catalogue by cloth, colour, or product name.",
};

export default function SearchPage() {
  return (
    <article className="page-stack">
      <header className="page-hero wrap">
        <p className="eyebrow">Find a cloth</p>
        <h1>Search</h1>
        <p className="lede">Look by name, cloth, colour, or a word from the description. Two letters are enough to start.</p>
      </header>
      <div className="wrap section">
        <Suspense fallback={<p className="empty">Opening search…</p>}>
          <SearchScreen />
        </Suspense>
      </div>
    </article>
  );
}
