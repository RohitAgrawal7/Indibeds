import type { Metadata } from "next";
import { Suspense } from "react";
import { redirect } from "next/navigation";
import { Crumbs } from "@/components/blocks";
import { OrderHistory } from "@/components/order-history";
import { getCustomer } from "@/lib/customer-session";

export const metadata: Metadata = {
  title: "Order history",
  description: "Your Indibeds orders after payment.",
};

export default function OrderHistoryPage() {
  return (
    <Suspense fallback={<div className="wrap section">Opening orders…</div>}>
      <OrdersScreen />
    </Suspense>
  );
}

async function OrdersScreen() {
  const session = await getCustomer();
  if (!session) redirect("/login?next=/account/orders");

  return (
    <article className="page-stack">
      <Crumbs items={[{ href: "/account", label: "Account" }, { label: "Order history" }]} />
      <header className="page-hero wrap">
        <p className="eyebrow">Account</p>
        <h1>Order history</h1>
        <p className="lede">Orders saved after checkout and payment.</p>
      </header>
      <div className="wrap section">
        <OrderHistory />
      </div>
    </article>
  );
}
