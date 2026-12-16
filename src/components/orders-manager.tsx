"use client";

import { useMemo, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import type { ShopOrder } from "@/backend/orders";
import { inr } from "@/lib/pricing";

const STATUSES = ["pending", "confirmed", "packed", "shipped", "delivered", "cancelled"] as const;

export function OrdersManager({ orders }: { orders: ShopOrder[] }) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [rows, setRows] = useState(orders);
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return rows;
    return rows.filter((order) =>
      [
        order.orderCode,
        order.firstName,
        order.lastName,
        order.email,
        order.phone,
        order.status,
      ]
        .join(" ")
        .toLowerCase()
        .includes(q),
    );
  }, [query, rows]);

  async function setStatus(order: ShopOrder, status: string) {
    setError(null);
    const response = await fetch(`/api/orders/${order.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    const payload = (await response.json().catch(() => null)) as {
      order?: ShopOrder;
      error?: string;
    } | null;
    if (!response.ok || !payload?.order) {
      setError(payload?.error ?? "Could not update order.");
      return;
    }
    setRows((current) =>
      current.map((row) => (row.id === order.id ? payload.order! : row)),
    );
    startTransition(() => router.refresh());
  }

  return (
    <div className="users-board">
      <div className="users-stats">
        <article>
          <p>Total orders</p>
          <strong>{rows.length}</strong>
        </article>
        <article>
          <p>Pending</p>
          <strong>{rows.filter((order) => order.status === "pending").length}</strong>
        </article>
        <article>
          <p>Shipped</p>
          <strong>{rows.filter((order) => order.status === "shipped").length}</strong>
        </article>
      </div>

      <div className="admin-toolbar users-toolbar">
        <label className="users-search">
          <span className="sr-only">Search orders</span>
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search order ID, name, email, phone"
          />
        </label>
      </div>

      {error ? <p className="admin-error">{error}</p> : null}

      <div className="admin-panel">
        <table className="admin-table users-table">
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Customer</th>
              <th>Items</th>
              <th>Total</th>
              <th>Payment</th>
              <th>Status</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={7}>
                  <small>No orders yet. Place one from checkout to see it here.</small>
                </td>
              </tr>
            ) : (
              filtered.map((order) => (
                <tr key={order.id}>
                  <td>
                    <strong>{order.orderCode}</strong>
                  </td>
                  <td>
                    <strong>
                      {order.firstName} {order.lastName}
                    </strong>
                    <small>
                      {order.email || "—"}
                      <br />
                      {order.phone || "—"}
                    </small>
                  </td>
                  <td>
                    <small>
                      {order.items
                        .map((item) => `${item.productName} × ${item.qty}`)
                        .join(", ") || "—"}
                    </small>
                  </td>
                  <td>{inr(order.total)}</td>
                  <td>
                    <small>
                      {order.paymentLabel || order.paymentMethod}
                      <br />
                      {order.paymentStatus}
                      {order.razorpayPaymentId ? (
                        <>
                          <br />
                          RZP {order.razorpayPaymentId}
                        </>
                      ) : null}
                    </small>
                  </td>
                  <td>
                    <select
                      value={order.status}
                      disabled={pending}
                      onChange={(event) => void setStatus(order, event.target.value)}
                    >
                      {STATUSES.map((status) => (
                        <option key={status} value={status}>
                          {status}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td>
                    <small>
                      {new Date(order.createdAt).toLocaleDateString("en-GB", {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                      })}
                    </small>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
