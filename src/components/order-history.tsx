"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { inr } from "@/lib/pricing";

type OrderItem = {
  id: string;
  productId: string;
  productName: string;
  sizeLabel: string;
  colorName: string;
  qty: number;
  lineTotal: number;
  image: string;
};

type Order = {
  id: string;
  orderCode: string;
  status: string;
  paymentLabel: string;
  paymentStatus: string;
  subtotal: number;
  shipping: number;
  total: number;
  firstName: string;
  lastName: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  createdAt: string;
  items: OrderItem[];
};

function formatDate(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function statusLabel(status: string) {
  const value = status.trim().toLowerCase();
  if (value === "pending") return "Order placed";
  if (value === "paid" || value === "confirmed") return "Confirmed";
  if (value === "shipped") return "Shipped";
  if (value === "delivered") return "Delivered";
  if (value === "cancelled") return "Cancelled";
  return status || "Order placed";
}

function paymentText(order: Order) {
  if (order.paymentStatus === "paid" || /paid/i.test(order.paymentLabel)) {
    return order.paymentLabel || "Paid";
  }
  if (/cash on delivery/i.test(order.paymentLabel)) return "Cash on delivery";
  return order.paymentLabel || "Awaiting payment";
}

export function OrderHistory() {
  const [orders, setOrders] = useState<Order[] | null>(null);
  const [name, setName] = useState("");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let alive = true;
    fetch("/api/account/orders", { cache: "no-store" })
      .then(async (res) => {
        const data = (await res.json().catch(() => null)) as
          | { orders?: Order[]; user?: { name?: string }; error?: string }
          | null;
        if (!alive) return;
        if (!res.ok) {
          setError(data?.error ?? "Could not load your orders.");
          setOrders([]);
          return;
        }
        setName(data?.user?.name ?? "");
        setOrders(data?.orders ?? []);
      })
      .catch(() => {
        if (!alive) return;
        setError("Could not load your orders.");
        setOrders([]);
      });
    return () => {
      alive = false;
    };
  }, []);

  if (orders === null) {
    return <p className="empty">Loading your orders…</p>;
  }

  if (error) {
    return <p className="empty">{error}</p>;
  }

  return (
    <div className="order-history">
      <div className="order-history__bar">
        {name ? <p className="order-history__hello">Orders for {name}</p> : <p className="order-history__hello">Your saved orders</p>}
        <p className="order-history__count">
          {orders.length} {orders.length === 1 ? "order" : "orders"}
        </p>
      </div>

      {orders.length === 0 ? (
        <div className="order-history__empty">
          <p>No orders yet. After you pay or place a cash-on-delivery order, it will show here.</p>
          <Link className="btn btn-solid" href="/solid-bedsheets">
            Shop bedsheets
          </Link>
        </div>
      ) : (
        orders.map((order) => (
          <article key={order.id} className="order-card">
            <header className="order-card__head">
              <div>
                <p className="order-card__code">{order.orderCode}</p>
                <p className="order-card__meta">{formatDate(order.createdAt)}</p>
              </div>
              <div className="order-card__pay">
                <span className="order-card__status">{statusLabel(order.status)}</span>
                <strong>{inr(order.total)}</strong>
                <span>{paymentText(order)}</span>
              </div>
            </header>

            <ul className="order-card__items">
              {order.items.map((item) => (
                <li key={item.id}>
                  {item.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={item.image} alt="" />
                  ) : (
                    <span className="order-card__ph" aria-hidden />
                  )}
                  <div>
                    <strong>{item.productName}</strong>
                    <span>
                      {[item.sizeLabel, item.colorName].filter(Boolean).join(" · ")} · Qty {item.qty}
                    </span>
                  </div>
                  <em>{inr(item.lineTotal)}</em>
                </li>
              ))}
            </ul>

            <div className="order-card__foot">
              <p>
                <strong>Deliver to</strong>
                <span>
                  {[order.firstName, order.lastName].filter(Boolean).join(" ")}
                  <br />
                  {order.address}
                  <br />
                  {[order.city, order.state, order.pincode].filter(Boolean).join(", ")}
                  {order.phone ? (
                    <>
                      <br />
                      {order.phone}
                    </>
                  ) : null}
                </span>
              </p>
              <dl>
                <div>
                  <dt>Subtotal</dt>
                  <dd>{inr(order.subtotal)}</dd>
                </div>
                <div>
                  <dt>Shipping</dt>
                  <dd>{order.shipping > 0 ? inr(order.shipping) : "Free"}</dd>
                </div>
                <div>
                  <dt>Total</dt>
                  <dd>{inr(order.total)}</dd>
                </div>
              </dl>
            </div>
          </article>
        ))
      )}
    </div>
  );
}
