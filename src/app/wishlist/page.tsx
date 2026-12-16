import type { Metadata } from "next";
import { Suspense } from "react";
import { WishlistScreen } from "@/components/wishlist-screen";

export const metadata: Metadata = {
  title: "Wishlist",
  description: "Pieces you saved with the heart on Indibeds.",
};

export default function WishlistPage() {
  return (
    <Suspense fallback={<div className="wrap section">Opening wishlist…</div>}>
      <WishlistScreen />
    </Suspense>
  );
}
