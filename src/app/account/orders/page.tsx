import type { Metadata } from "next";
import { Suspense } from "react";
import { redirect } from "next/navigation";
import { getPageBanner } from "@/backend/banners";
import { AccountHero } from "@/components/account-hero";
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

  const banner = await getPageBanner("orders");

  return (
    <article className="page-stack account-page">
      <AccountHero banner={banner} current="orders" />
      <div className="wrap account-page__body">
        <OrderHistory />
      </div>
    </article>
  );
}
