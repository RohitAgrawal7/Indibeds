"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useCatalog } from "@/components/catalog-provider";
import { bagSummary } from "@/lib/bag";
import { sizeMeta } from "@/lib/catalog";
import { IconCheck, IconClose } from "@/components/icons";
import { INDIA_STATES } from "@/lib/india-locations";
import { inr } from "@/lib/pricing";
import { site } from "@/lib/site";
import { useStore } from "@/components/store";
import { drawerSlide, scrimFade } from "@/lib/motion";
import { draftDisplayName } from "@/lib/types";
import { firstErrorKey, normalizePhone, validateDraft } from "@/lib/validators";
import type { Draft, Receipt } from "@/lib/types";

function paymentLabel(draft: Draft) {
  if (draft.payment === "cod") return "Cash on delivery";
  return "Online · Razorpay";
}

type RazorpayCheckoutResponse = {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
};

type RazorpayConstructor = new (options: {
  key: string;
  amount: number;
  currency: string;
  name: string;
  description: string;
  order_id: string;
  prefill?: { name?: string; email?: string; contact?: string };
  theme?: { color?: string };
  handler: (response: RazorpayCheckoutResponse) => void;
  modal?: { ondismiss?: () => void };
}) => { open: () => void };

declare global {
  interface Window {
    Razorpay?: RazorpayConstructor;
  }
}

function loadRazorpayScript() {
  return new Promise<void>((resolve, reject) => {
    if (typeof window === "undefined") {
      reject(new Error("Razorpay needs a browser."));
      return;
    }
    if (window.Razorpay) {
      resolve();
      return;
    }
    const existing = document.querySelector<HTMLScriptElement>('script[data-razorpay="checkout"]');
    if (existing) {
      existing.addEventListener("load", () => resolve(), { once: true });
      existing.addEventListener("error", () => reject(new Error("Razorpay script failed.")), {
        once: true,
      });
      return;
    }
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    script.dataset.razorpay = "checkout";
    script.onload = () => resolve();
    script.onerror = () => reject(new Error("Razorpay script failed to load."));
    document.body.appendChild(script);
  });
}

function openRazorpayCheckout(input: {
  keyId: string;
  razorpayOrderId: string;
  amount: number;
  currency: string;
  name: string;
  email: string;
  phone: string;
  orderCode: string;
}) {
  return new Promise<RazorpayCheckoutResponse>((resolve, reject) => {
    if (!window.Razorpay) {
      reject(new Error("Razorpay Checkout is not available."));
      return;
    }
    const rzp = new window.Razorpay({
      key: input.keyId,
      amount: input.amount,
      currency: input.currency,
      name: site.name,
      description: `Order ${input.orderCode}`,
      order_id: input.razorpayOrderId,
      prefill: {
        name: input.name,
        email: input.email,
        contact: input.phone,
      },
      theme: { color: "#1a1a1a" },
      handler: (response) => resolve(response),
      modal: {
        ondismiss: () => reject(new Error("Payment cancelled. Your order is saved as unpaid.")),
      },
    });
    rzp.open();
  });
}

export function whatsappHref(text: string) {
  return `${site.whatsapp}?text=${encodeURIComponent(text)}`;
}

function receiptText(receipt: Receipt) {
  const name = draftDisplayName(receipt.customer);
  return [
    `Hello Indibeds — order confirmation ${receipt.id}`,
    `Customer: ${name}`,
    `Phone: ${receipt.customer.phone}`,
    `Email: ${receipt.customer.email || "—"}`,
    "",
    "Items:",
    ...receipt.items.map(
      (item) => `• ${item.name} — ${item.size} — ${item.color} × ${item.qty} — ${inr(item.line)}`,
    ),
    "",
    `Subtotal: ${inr(receipt.subtotal)}`,
    `Shipping: ${receipt.shipping === 0 ? "Free" : inr(receipt.shipping)}`,
    `Total: ${inr(receipt.total)}`,
    `Payment: ${receipt.paymentLabel}`,
    `Ship to: ${receipt.customer.address}${receipt.customer.landmark ? `, ${receipt.customer.landmark}` : ""}, ${receipt.customer.city}, ${receipt.customer.state} ${receipt.customer.pincode}, ${receipt.customer.country}`,
  ].join("\n");
}

function OrderReceipt({
  receipt,
  layout,
  onContinue,
}: {
  receipt: Receipt;
  layout: "drawer" | "page";
  onContinue: () => void;
}) {
  const paid = /paid/i.test(receipt.paymentLabel);
  const name = draftDisplayName(receipt.customer);
  const firstName = receipt.customer.firstName.trim() || name.split(" ")[0] || "there";
  const placedOn = new Date().toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
  const shipLine = [
    receipt.customer.address,
    receipt.customer.landmark,
    [receipt.customer.city, receipt.customer.state, receipt.customer.pincode].filter(Boolean).join(", "),
    receipt.customer.country || "India",
  ]
    .filter(Boolean)
    .join("\n");

  return (
    <div className={`receipt receipt--thanks${layout === "page" ? " receipt--page" : ""}`}>
      <header className="receipt__thanks">
        <span className="receipt__badge" aria-hidden="true">
          <IconCheck />
        </span>
        <p className="receipt__eyebrow">{paid ? "Payment confirmed" : "Order confirmed"}</p>
        <h2>Thank you, {firstName}</h2>
        <p className="receipt__lede">
          {paid
            ? "Your payment was received successfully. We’ve saved your order and will prepare it for dispatch."
            : "Your order is confirmed for cash on delivery. We’ll prepare it for dispatch and collect payment when it arrives."}
        </p>
      </header>

      <article className="receipt__ticket" aria-label="Order receipt">
        <div className="receipt__ticket-head">
          <div>
            <p className="receipt__label">Order ID</p>
            <p className="order-id">{receipt.id}</p>
          </div>
          <div className="receipt__ticket-meta">
            <p>
              <span>Date</span>
              <strong>{placedOn}</strong>
            </p>
            <p>
              <span>Status</span>
              <strong className={paid ? "receipt__status is-paid" : "receipt__status"}>
                {paid ? "Paid" : "COD · Pending"}
              </strong>
            </p>
          </div>
        </div>

        <div className="receipt__grid">
          <section>
            <h3>Ship to</h3>
            <p>
              <strong>{name}</strong>
              <br />
              {shipLine.split("\n").map((line) => (
                <span key={line}>
                  {line}
                  <br />
                </span>
              ))}
            </p>
          </section>
          <section>
            <h3>Contact</h3>
            <p>
              {receipt.customer.phone}
              <br />
              {receipt.customer.email || "—"}
            </p>
            <h3 className="receipt__subhead">Payment</h3>
            <p>{receipt.paymentLabel}</p>
          </section>
        </div>

        <div className="receipt__items">
          <div className="receipt__items-head">
            <span>Item</span>
            <span>Amount</span>
          </div>
          <ul className="receipt-lines">
            {receipt.items.map((item) => (
              <li key={`${item.name}-${item.size}-${item.color}`}>
                <div className="receipt-line__copy">
                  <strong>{item.name}</strong>
                  <small>
                    {item.size} · {item.color} · Qty {item.qty}
                  </small>
                </div>
                <strong className="receipt-line__price">{inr(item.line)}</strong>
              </li>
            ))}
          </ul>
        </div>

        <dl className="receipt__totals">
          <div>
            <dt>Subtotal</dt>
            <dd>{inr(receipt.subtotal)}</dd>
          </div>
          <div>
            <dt>Shipping</dt>
            <dd className={receipt.shipping === 0 ? "is-free" : undefined}>
              {receipt.shipping === 0 ? "Free" : inr(receipt.shipping)}
            </dd>
          </div>
          <div className="receipt__grand">
            <dt>{paid ? "Total paid" : "Order total"}</dt>
            <dd>{inr(receipt.total)}</dd>
          </div>
        </dl>

        <p className="receipt__note">
          Keep this order ID for tracking. Delivery usually takes 4–6 business days. Need help? Message
          us on WhatsApp with your order ID.
        </p>
      </article>

      <div className="receipt__actions hero-actions">
        <a
          className="btn btn-solid"
          href={whatsappHref(receiptText(receipt))}
          target="_blank"
          rel="noopener noreferrer"
        >
          Share on WhatsApp
        </a>
        <button type="button" className="btn btn-line" onClick={onContinue}>
          {layout === "drawer" ? "Continue shopping" : "Back to shop"}
        </button>
      </div>
    </div>
  );
}

function BagLineRow({
  item,
  onQty,
  onRemove,
}: {
  item: ReturnType<typeof bagSummary>["detailed"][number];
  onQty: (id: string, qty: number) => void;
  onRemove: (id: string) => void;
}) {
  return (
    <li className="bag-line">
      <div className="line-swatch">
        <Image
          src={item.image}
          alt={item.product.name}
          width={72}
          height={72}
          className="line-photo"
        />
      </div>
      <div className="line-copy">
        <strong>{item.product.name}</strong>
        <p>
          {sizeMeta[item.line.size].label} · {item.color.name}
        </p>
        <p className="line-unit">{inr(item.unit)} each</p>
        <div className="qty">
          <button
            type="button"
            aria-label="Decrease quantity"
            onClick={() => onQty(item.line.id, item.line.qty - 1)}
          >
            −
          </button>
          <span>{item.line.qty}</span>
          <button
            type="button"
            aria-label="Increase quantity"
            onClick={() => onQty(item.line.id, item.line.qty + 1)}
          >
            +
          </button>
        </div>
        <button type="button" className="text-link" onClick={() => onRemove(item.line.id)}>
          Remove
        </button>
      </div>
      <strong className="line-price">{inr(item.total)}</strong>
    </li>
  );
}

/** Compact bag drawer: lines + totals + go to checkout page. */
export function BagDrawerForm() {
  const catalog = useCatalog();
  const { lines, setQty, remove, setCartOpen } = useStore();
  const summary = bagSummary(lines, catalog);
  const progress = Math.min(100, (summary.subtotal / site.freeShippingAt) * 100);

  if (summary.detailed.length === 0) {
    return (
      <div className="empty">
        <h2>Your bag is empty</h2>
        <p>Choose a cloth, a size, and a colour. The bag keeps it on this device.</p>
        <button type="button" className="btn btn-solid" onClick={() => setCartOpen(false)}>
          Continue shopping
        </button>
      </div>
    );
  }

  return (
    <div className="checkout-drawer bag-drawer">
      <ul className="bag-lines">
        {summary.detailed.map((item) => (
          <BagLineRow
            key={item.line.id}
            item={item}
            onQty={setQty}
            onRemove={remove}
          />
        ))}
      </ul>

      <div className="ship">
        <div className="ship-bar" aria-hidden="true">
          <span className="ship-fill" style={{ width: `${progress}%` }} />
        </div>
        <p>
          {summary.gap > 0
            ? `Add ${inr(summary.gap)} more for free shipping.`
            : "Free shipping is unlocked on this order."}
        </p>
      </div>

      <aside className="checkout-side bag-drawer__summary">
        <p>
          <span>Subtotal</span>
          <strong>{inr(summary.subtotal)}</strong>
        </p>
        <p>
          <span>Delivery</span>
          <strong className={summary.shipping === 0 ? "is-free" : undefined}>
            {summary.shipping === 0 ? "Free" : inr(summary.shipping)}
          </strong>
        </p>
        <p className="total-row">
          <span>Total</span>
          <strong>{inr(summary.total)}</strong>
        </p>
        <Link
          className="btn btn-solid"
          href="/checkout"
          onClick={() => setCartOpen(false)}
        >
          Checkout · {inr(summary.total)}
        </Link>
        <button type="button" className="btn btn-line" onClick={() => setCartOpen(false)}>
          Continue shopping
        </button>
      </aside>
    </div>
  );
}

/** Full checkout page — contact, shipping, payment, order summary. */
export function CheckoutForm({ layout }: { layout: "drawer" | "page" }) {
  const catalog = useCatalog();
  const { lines, draft, patchDraft, clear, setQty, remove, setCartOpen } = useStore();
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [receipt, setReceipt] = useState<Receipt | null>(null);
  const [promoNote, setPromoNote] = useState<string | null>(null);
  const [placing, setPlacing] = useState(false);
  const [placeError, setPlaceError] = useState<string | null>(null);
  const summary = bagSummary(lines, catalog);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (layout !== "page") return;
    let cancelled = false;
    (async () => {
      try {
        const response = await fetch("/api/account/profile");
        if (!response.ok || cancelled) return;
        const payload = (await response.json()) as {
          user?: { name?: string; email?: string; mobile?: string };
        };
        const user = payload.user;
        if (!user) return;
        const parts = (user.name ?? "").trim().split(/\s+/);
        patchDraft({
          firstName: draft.firstName || parts[0] || "",
          lastName: draft.lastName || parts.slice(1).join(" ") || "",
          email: draft.email || user.email || "",
          phone: draft.phone || normalizePhone(user.mobile ?? ""),
        });
      } catch {
        /* Guest checkout stays blank. */
      }
    })();
    return () => {
      cancelled = true;
    };
    // Prefill once when opening checkout.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [layout]);

  async function place(event: React.FormEvent) {
    event.preventDefault();
    setPlaceError(null);
    const nextErrors = validateDraft(draft);
    setErrors(nextErrors as Record<string, string>);
    const firstInvalid = firstErrorKey(nextErrors);
    if (firstInvalid && firstInvalid !== "form") {
      document.getElementById(`${layout}-${firstInvalid}`)?.focus();
      return;
    }

    setPlacing(true);
    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          draft,
          subtotal: summary.subtotal,
          shipping: summary.shipping,
          total: summary.total,
          items: summary.detailed.map((item) => ({
            productId: item.product.id,
            productName: item.product.name,
            sizeLabel: sizeMeta[item.line.size].label,
            colorName: item.color.name,
            qty: item.line.qty,
            unitPrice: item.unit,
            lineTotal: item.total,
            image: item.image,
          })),
        }),
      });
      const payload = (await response.json().catch(() => null)) as {
        error?: string;
        order?: {
          id: string;
          orderCode: string;
          paymentLabel: string;
          subtotal: number;
          shipping: number;
          total: number;
          items: Array<{
            productName: string;
            sizeLabel: string;
            colorName: string;
            qty: number;
            lineTotal: number;
            image?: string;
          }>;
        };
      } | null;

      if (!response.ok || !payload?.order) {
        setPlaceError(payload?.error ?? "Could not place the order.");
        return;
      }

      let finalPaymentLabel = payload.order.paymentLabel || paymentLabel(draft);

      if (draft.payment === "online") {
        const createPay = await fetch("/api/payments/razorpay/create", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ orderId: payload.order.id }),
        });
        const payPayload = (await createPay.json().catch(() => null)) as {
          error?: string;
          keyId?: string;
          razorpayOrderId?: string;
          amount?: number;
          currency?: string;
          order?: { orderCode: string; name: string; email: string; phone: string };
        } | null;

        if (!createPay.ok || !payPayload?.keyId || !payPayload.razorpayOrderId) {
          setPlaceError(
            payPayload?.error ??
              `Order ${payload.order.orderCode} was saved, but Razorpay could not start. Add keys in .env.local.`,
          );
          return;
        }

        await loadRazorpayScript();
        const checkout = await openRazorpayCheckout({
          keyId: payPayload.keyId,
          razorpayOrderId: payPayload.razorpayOrderId,
          amount: payPayload.amount ?? Math.round(payload.order.total * 100),
          currency: payPayload.currency ?? "INR",
          name: payPayload.order?.name || draftDisplayName(draft),
          email: payPayload.order?.email || draft.email,
          phone: payPayload.order?.phone || draft.phone,
          orderCode: payload.order.orderCode,
        });

        const verify = await fetch("/api/payments/razorpay/verify", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(checkout),
        });
        const verifyPayload = (await verify.json().catch(() => null)) as {
          error?: string;
          order?: { paymentLabel?: string; orderCode?: string };
        } | null;

        if (!verify.ok || !verifyPayload?.order) {
          setPlaceError(
            verifyPayload?.error ??
              `Payment done but verify failed for ${payload.order.orderCode}. Contact support with the payment id.`,
          );
          return;
        }
        finalPaymentLabel = verifyPayload.order.paymentLabel || "Online · Razorpay (paid)";
      }

      const next: Receipt = {
        id: payload.order.orderCode,
        items: payload.order.items.map((item) => ({
          name: item.productName,
          size: item.sizeLabel,
          color: item.colorName,
          qty: item.qty,
          line: item.lineTotal,
          image: item.image,
        })),
        subtotal: payload.order.subtotal,
        shipping: payload.order.shipping,
        total: payload.order.total,
        paymentLabel: finalPaymentLabel,
        customer: draft,
      };
      clear();
      setReceipt(next);
    } catch (error) {
      setPlaceError(
        error instanceof Error
          ? error.message
          : "Could not place the order. Check your connection and try again.",
      );
    } finally {
      setPlacing(false);
    }
  }

  if (receipt) {
    return (
      <OrderReceipt
        receipt={receipt}
        layout={layout}
        onContinue={() => {
          setReceipt(null);
          if (layout === "drawer") setCartOpen(false);
        }}
      />
    );
  }

  if (summary.detailed.length === 0) {
    return (
      <div className="empty">
        <h2>Your bag is empty</h2>
        <p>Add a piece from the shop, then return here to check out.</p>
        <Link className="btn btn-solid" href="/solid-bedsheets">
          Shop bedsheets
        </Link>
      </div>
    );
  }

  if (layout === "drawer") {
    return <BagDrawerForm />;
  }

  const progress = Math.min(100, (summary.subtotal / site.freeShippingAt) * 100);

  return (
    <form ref={formRef} className="checkout-page checkout-page--pro" onSubmit={place} noValidate>
      <div className="checkout-main">
        <section className="checkout-card">
          <h2>Contact information</h2>
          <p className="checkout-card__note">
            Linked to your Indibeds account when you are signed in, so the order details stay with you.
          </p>
          <div className="checkout-grid-2">
            <Field
              layout={layout}
              name="firstName"
              label="First name"
              error={errors.firstName}
              value={draft.firstName}
              autoComplete="given-name"
              onChange={(firstName) => patchDraft({ firstName })}
            />
            <Field
              layout={layout}
              name="lastName"
              label="Last name"
              error={errors.lastName}
              value={draft.lastName}
              autoComplete="family-name"
              onChange={(lastName) => patchDraft({ lastName })}
            />
          </div>
          <Field
            layout={layout}
            name="email"
            label="Email address"
            error={errors.email}
            value={draft.email}
            autoComplete="email"
            type="email"
            onChange={(email) => patchDraft({ email })}
          />
          <Field
            layout={layout}
            name="phone"
            label="Phone number"
            error={errors.phone}
            value={draft.phone}
            autoComplete="tel"
            inputMode="numeric"
            onChange={(phone) => patchDraft({ phone })}
          />
        </section>

        <section className="checkout-card">
          <h2>Shipping address</h2>
          <p className="checkout-card__note">All address fields are required for delivery.</p>
          <Field
            layout={layout}
            name="address"
            label="Address"
            error={errors.address}
            value={draft.address}
            autoComplete="street-address"
            multiline
            onChange={(address) => patchDraft({ address })}
          />
          <Field
            layout={layout}
            name="landmark"
            label="Landmark"
            error={errors.landmark}
            value={draft.landmark}
            autoComplete="address-line2"
            placeholder="Near metro, mall, school…"
            onChange={(landmark) => patchDraft({ landmark })}
          />
          <label className="field" htmlFor={`${layout}-country`}>
            <span>Country</span>
            <select
              id={`${layout}-country`}
              value={draft.country}
              onChange={(event) => patchDraft({ country: event.target.value })}
            >
              <option value="India">India</option>
            </select>
          </label>
          <div className="checkout-grid-2">
            <label className="field" htmlFor={`${layout}-state`}>
              <span>State</span>
              <select
                id={`${layout}-state`}
                value={draft.state}
                aria-invalid={Boolean(errors.state)}
                onChange={(event) => patchDraft({ state: event.target.value })}
              >
                <option value="">Select state</option>
                {INDIA_STATES.map((state) => (
                  <option key={state} value={state}>
                    {state}
                  </option>
                ))}
              </select>
              {errors.state ? (
                <small id={`${layout}-state-error`} className="field-error">
                  {errors.state}
                </small>
              ) : null}
            </label>
            <Field
              layout={layout}
              name="city"
              label="City"
              error={errors.city}
              value={draft.city}
              autoComplete="address-level2"
              placeholder={draft.state ? "City" : "Select state first"}
              onChange={(city) => patchDraft({ city })}
            />
          </div>
          <Field
            layout={layout}
            name="pincode"
            label="PIN code"
            error={errors.pincode}
            value={draft.pincode}
            autoComplete="postal-code"
            inputMode="numeric"
            onChange={(pincode) => patchDraft({ pincode })}
          />
          <label className="checkout-check">
            <input
              type="checkbox"
              checked={draft.billingSame}
              onChange={(event) => patchDraft({ billingSame: event.target.checked })}
            />
            <span>Billing address same as shipping</span>
          </label>
        </section>

        <section className="checkout-card">
          <h2>Payment</h2>
          <div className="pay-grid">
            <label className="pay">
              <input
                type="radio"
                name={`${layout}-pay`}
                checked={draft.payment === "cod"}
                onChange={() => patchDraft({ payment: "cod" })}
              />
              <span>
                <strong>Cash on delivery</strong>
                <small>Pay when the parcel arrives.</small>
              </span>
            </label>
            <label className="pay">
              <input
                type="radio"
                name={`${layout}-pay`}
                checked={draft.payment === "online"}
                onChange={() => patchDraft({ payment: "online" })}
              />
              <span>
                <strong>Online payment</strong>
                <small>Pay securely with Razorpay (UPI, card, or netbanking).</small>
              </span>
            </label>
          </div>
        </section>
      </div>

      <aside className="checkout-side checkout-summary">
        <h2>Order summary</h2>
        <ul className="bag-lines checkout-summary__lines">
          {summary.detailed.map((item) => (
            <BagLineRow
              key={item.line.id}
              item={item}
              onQty={setQty}
              onRemove={remove}
            />
          ))}
        </ul>

        <div className="ship">
          <div className="ship-bar" aria-hidden="true">
            <span className="ship-fill" style={{ width: `${progress}%` }} />
          </div>
          <p>
            {summary.gap > 0
              ? `Add ${inr(summary.gap)} more for free shipping.`
              : "Free delivery · 4–6 business days"}
          </p>
        </div>

        <p>
          <span>Subtotal</span>
          <strong>{inr(summary.subtotal)}</strong>
        </p>
        <p>
          <span>Delivery</span>
          <strong className={summary.shipping === 0 ? "is-free" : undefined}>
            {summary.shipping === 0 ? "Free" : inr(summary.shipping)}
          </strong>
        </p>
        <p className="total-row">
          <span>Total</span>
          <strong>{inr(summary.total)}</strong>
        </p>

        <div className="checkout-promo">
          <input
            value={draft.promo}
            placeholder="Promo code"
            aria-label="Promo code"
            onChange={(event) => {
              setPromoNote(null);
              patchDraft({ promo: event.target.value });
            }}
          />
          <button
            type="button"
            className="btn btn-line"
            onClick={() =>
              setPromoNote(
                draft.promo.trim()
                  ? "Promo codes will apply when offers go live."
                  : "Enter a promo code first.",
              )
            }
          >
            Apply
          </button>
        </div>
        {promoNote ? <p className="note">{promoNote}</p> : null}

        <label className="checkout-check">
          <input
            type="checkbox"
            checked={draft.agreeTerms}
            onChange={(event) => patchDraft({ agreeTerms: event.target.checked })}
          />
          <span>
            I agree to the{" "}
            <Link href="/terms">terms of sale</Link> and <Link href="/privacy">privacy policy</Link>
            .
          </span>
        </label>
        {errors.agreeTerms ? <p className="field-error">{errors.agreeTerms}</p> : null}

        {placeError ? <p className="field-error">{placeError}</p> : null}
        <button className="btn btn-solid" type="submit" disabled={placing}>
          {placing
            ? draft.payment === "online"
              ? "Opening Razorpay…"
              : "Placing order…"
            : draft.payment === "online"
              ? `Pay with Razorpay · ${inr(summary.total)}`
              : `Place order · ${inr(summary.total)}`}
        </button>
        <p className="checkout-secure">Secure checkout · {site.name}</p>
      </aside>
    </form>
  );
}

function Field({
  layout,
  name,
  label,
  value,
  error,
  onChange,
  autoComplete,
  inputMode,
  multiline,
  type = "text",
  placeholder,
}: {
  layout: "drawer" | "page";
  name: string;
  label: string;
  value: string;
  error?: string;
  onChange: (value: string) => void;
  autoComplete: string;
  inputMode?: "numeric" | "text" | "email" | "tel";
  multiline?: boolean;
  type?: string;
  placeholder?: string;
}) {
  const id = `${layout}-${name}`;
  const describedBy = error ? `${id}-error` : undefined;
  return (
    <label className="field" htmlFor={id}>
      <span>{label}</span>
      {multiline ? (
        <textarea
          id={id}
          value={value}
          autoComplete={autoComplete}
          placeholder={placeholder}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy}
          rows={3}
          onChange={(event) => onChange(event.target.value)}
        />
      ) : (
        <input
          id={id}
          type={type}
          value={value}
          autoComplete={autoComplete}
          inputMode={inputMode}
          placeholder={placeholder}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy}
          onChange={(event) => onChange(event.target.value)}
        />
      )}
      {error ? (
        <small id={`${id}-error`} className="field-error">
          {error}
        </small>
      ) : null}
    </label>
  );
}

export function CartDrawer() {
  const { cartOpen, setCartOpen, count } = useStore();
  const closeRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!cartOpen) return;
    const previous = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setCartOpen(false);
      if (event.key !== "Tab" || !panelRef.current) return;
      const nodes = [
        ...panelRef.current.querySelectorAll<HTMLElement>("button, a, input, select, textarea"),
      ].filter((node) => !node.hasAttribute("disabled"));
      if (nodes.length === 0) return;
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      previous?.focus?.();
    };
  }, [cartOpen, setCartOpen]);

  return (
    <AnimatePresence>
      {cartOpen && (
        <motion.div
          className="scrim"
          variants={reduce ? undefined : scrimFade}
          initial="hidden"
          animate="show"
          exit="exit"
          onMouseDown={() => setCartOpen(false)}
        >
          <motion.aside
            className="drawer"
            role="dialog"
            aria-modal="true"
            aria-label={`Your bag, ${count} ${count === 1 ? "piece" : "pieces"}`}
            ref={panelRef}
            variants={reduce ? undefined : drawerSlide}
            initial="hidden"
            animate="show"
            exit="exit"
            onMouseDown={(event) => event.stopPropagation()}
          >
            <div className="drawer-head">
              <h2>Your bag</h2>
              <button
                ref={closeRef}
                className="icon-btn"
                type="button"
                aria-label="Close bag"
                onClick={() => setCartOpen(false)}
              >
                <IconClose />
              </button>
            </div>
            <div className="drawer-scroll">
              <BagDrawerForm />
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
