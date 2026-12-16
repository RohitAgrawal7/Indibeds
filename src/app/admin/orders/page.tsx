import { Suspense } from "react";
import { listOrders } from "@/backend/orders";
import { requireAdmin } from "@/backend/guard";
import { OrdersManager } from "@/components/orders-manager";

export default function AdminOrdersPage() {
  return (
    <Suspense fallback={<p className="admin-lead">Loading orders…</p>}>
      <AdminOrders />
    </Suspense>
  );
}

async function AdminOrders() {
  await requireAdmin();

  let orders: Awaited<ReturnType<typeof listOrders>> = [];
  let loadError: string | null = null;
  try {
    orders = await listOrders();
  } catch (error) {
    loadError =
      error instanceof Error
        ? error.message
        : "Could not load orders. Run the orders SQL migration if needed.";
  }

  return (
    <>
      <p className="admin-kicker">Commerce</p>
      <h1>Orders</h1>
      <p className="admin-lead">
        Checkout orders with Indibeds IDs (IND-#####), payment status, Razorpay refs, and fulfilment
        status.
      </p>
      {loadError ? (
        <div className="admin-panel">
          <p className="admin-error">{loadError}</p>
          <p className="admin-lead">
            Run <code>supabase/migrations/20261214000009_orders.sql</code> in the SQL Editor.
          </p>
        </div>
      ) : (
        <OrdersManager orders={orders} />
      )}
    </>
  );
}
