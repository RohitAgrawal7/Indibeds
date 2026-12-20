import type { Metadata } from "next";
import { Suspense } from "react";
import { WishlistScreen } from "@/components/wishlist-screen";

export const metadata: Metadata = {
  title: "Wishlist",
  description:
    "Saved Indibeds pieces — check cloth, size, colour, and stock, then add to bag when you are ready.",
};

export default function WishlistPage() {
  return (
    <Suspense fallback={<div className="wrap section">Opening wishlist…</div>}>
      <WishlistScreen />
    </Suspense>
  );
}
