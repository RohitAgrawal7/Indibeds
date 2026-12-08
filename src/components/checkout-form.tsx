"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { bagSummary } from "@/lib/bag";
import { sizeMeta } from "@/lib/catalog";
import { ClothStudy } from "@/components/cloth";
import { IconCheck, IconClose } from "@/components/icons";
import { inr } from "@/lib/pricing";
import { nextOrderId } from "@/lib/order-id";
import { site } from "@/lib/site";
import { useStore } from "@/components/store";
import { drawerSlide, scrimFade } from "@/lib/motion";
import { firstErrorKey, validateDraft } from "@/lib/validators";
import type { Draft, Receipt } from "@/lib/types";

function paymentLabel(draft: Draft) {
  if (draft.payment === "cod") return "Cash on delivery";
  const channel =
    draft.channel === "upi" ? "UPI" : draft.channel === "card" ? "Card" : "Netbanking";
  return `Online · ${channel} (not charged)`;
}

export function whatsappHref(text: string) {
  return `${site.whatsapp}?text=${encodeURIComponent(text)}`;
}

function receiptText(receipt: Receipt) {
  return [
    "Hello Indibeds, I would like to order:",
    ...receipt.items.map(
      (item) => `• ${item.name} — ${item.size} — ${item.color} × ${item.qty} — ${inr(item.line)}`,
    ),
    `Merchandise: ${inr(receipt.subtotal)}`,
    `Shipping: ${receipt.shipping === 0 ? "Free" : inr(receipt.shipping)}`,
    `Total: ${inr(receipt.total)}`,
    `Payment preference: ${receipt.paymentLabel}`,
    `Name: ${receipt.customer.name}`,
    `Phone: ${receipt.customer.phone}`,
    `Address: ${receipt.customer.address}, ${receipt.customer.city} ${receipt.customer.pincode}`,
    `Reference: ${receipt.id}`,
    "Sent from the Indibeds website. This checkout is a demonstration and has not taken payment.",
  ].join("\n");
}

export function CheckoutForm({ layout }: { layout: "drawer" | "page" }) {
  const { lines, draft, patchDraft, clear, setQty, remove, setCartOpen } = useStore();
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [receipt, setReceipt] = useState<Receipt | null>(null);
  const summary = bagSummary(lines);
  const formRef = useRef<HTMLFormElement>(null);

  function place(event: React.FormEvent) {
    event.preventDefault();
    const nextErrors = validateDraft(draft);
    setErrors(nextErrors as Record<string, string>);
    const firstInvalid = firstErrorKey(nextErrors);
    if (firstInvalid && firstInvalid !== "form") {
      document.getElementById(`${layout}-${firstInvalid}`)?.focus();
      return;
    }
    const items = summary.detailed.map((item) => ({
      name: item.product.name,
      size: sizeMeta[item.line.size].label,
      color: item.color.name,
      qty: item.line.qty,
      line: item.total,
    }));
    const next: Receipt = {
      id: nextOrderId(),
      items,
      subtotal: summary.subtotal,
      shipping: summary.shipping,
      total: summary.total,
      paymentLabel: paymentLabel(draft),
      customer: draft,
    };
    clear();
    setReceipt(next);
  }

  if (receipt) {
    return (
      <div className="receipt">
        <IconCheck />
        <h2>Order placed</h2>
        <p>
          This is a demonstration. Nothing was charged, and Indibeds has not received the order. The
          receipt lives only in this browser. Send the list on WhatsApp if you want the studio to see it.
        </p>
        <p className="order-id">{receipt.id}</p>
        <ul className="receipt-lines">
          {receipt.items.map((item) => (
            <li key={`${item.name}-${item.size}-${item.color}`}>
              <span>
                {item.name} · {item.size} · {item.color} × {item.qty}
              </span>
              <strong>{inr(item.line)}</strong>
            </li>
          ))}
        </ul>
        <p>
          {receipt.paymentLabel}
          <br />
          Shipping {receipt.shipping === 0 ? "free" : inr(receipt.shipping)} · Total {inr(receipt.total)}
        </p>
        <div className="hero-actions">
          <a className="btn btn-solid" href={whatsappHref(receiptText(receipt))} target="_blank" rel="noopener noreferrer">
            Send this list on WhatsApp
          </a>
          <button
            type="button"
            className="btn btn-line"
            onClick={() => {
              setReceipt(null);
              if (layout === "drawer") setCartOpen(false);
            }}
          >
            Continue shopping
          </button>
        </div>
      </div>
    );
  }

  if (summary.detailed.length === 0) {
    return (
      <div className="empty">
        <h2>Your bag is empty</h2>
        <p>Choose a cloth, a size, and a colour. The bag will keep it on this device.</p>
        {layout === "drawer" && (
          <button type="button" className="btn btn-solid" onClick={() => setCartOpen(false)}>
            Continue shopping
          </button>
        )}
        {layout === "page" && (
          <Link className="btn btn-solid" href="/solid-bedsheets">
            Shop bedsheets
          </Link>
        )}
      </div>
    );
  }

  const progress = Math.min(100, (summary.subtotal / site.freeShippingAt) * 100);

  return (
    <form ref={formRef} className={layout === "page" ? "checkout-page" : "checkout-drawer"} onSubmit={place} noValidate>
      <div className="checkout-main">
        <ul className="bag-lines">
          {summary.detailed.map((item) => (
            <li key={item.line.id} className="bag-line">
              <div className="line-swatch">
                <ClothStudy color={item.color.hex} pattern={item.color.pattern} />
              </div>
              <div className="line-copy">
                <strong>{item.product.name}</strong>
                <p>
                  {sizeMeta[item.line.size].label} · {item.color.name}
                </p>
                <div className="qty">
                  <button type="button" aria-label="Decrease quantity" onClick={() => setQty(item.line.id, item.line.qty - 1)}>
                    −
                  </button>
                  <span>{item.line.qty}</span>
                  <button type="button" aria-label="Increase quantity" onClick={() => setQty(item.line.id, item.line.qty + 1)}>
                    +
                  </button>
                </div>
                <button type="button" className="text-link" onClick={() => remove(item.line.id)}>
                  Remove
                </button>
              </div>
              <strong className="line-price">{inr(item.total)}</strong>
            </li>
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

        <fieldset className="choice-set">
          <legend>Payment</legend>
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
                <small>UPI, card, or netbanking.</small>
              </span>
            </label>
          </div>
          {draft.payment === "online" && (
            <div className="channel-row">
              {(
                [
                  ["upi", "UPI"],
                  ["card", "Card"],
                  ["netbanking", "Netbanking"],
                ] as const
              ).map(([id, label]) => (
                <label key={id} className="chip">
                  <input
                    type="radio"
                    name={`${layout}-channel`}
                    checked={draft.channel === id}
                    onChange={() => patchDraft({ channel: id })}
                  />
                  {label}
                </label>
              ))}
              <p className="note">
                No card number or UPI id is collected. This demonstration does not open a payment gateway
                and does not charge you.
              </p>
            </div>
          )}
        </fieldset>

        <div className="fields">
          <Field layout={layout} name="name" label="Full name" error={errors.name} value={draft.name} autoComplete="name" onChange={(name) => patchDraft({ name })} />
          <Field layout={layout} name="phone" label="Mobile" error={errors.phone} value={draft.phone} autoComplete="tel" inputMode="numeric" onChange={(phone) => patchDraft({ phone })} />
          <Field layout={layout} name="address" label="Address" error={errors.address} value={draft.address} autoComplete="street-address" multiline onChange={(address) => patchDraft({ address })} />
          <Field layout={layout} name="city" label="City" error={errors.city} value={draft.city} autoComplete="address-level2" onChange={(city) => patchDraft({ city })} />
          <Field layout={layout} name="pincode" label="Pincode" error={errors.pincode} value={draft.pincode} autoComplete="postal-code" inputMode="numeric" onChange={(pincode) => patchDraft({ pincode })} />
        </div>
        {layout === "drawer" && (
          <p>
            <Link className="text-link" href="/checkout">
              Open checkout as a page
            </Link>
          </p>
        )}
      </div>

      <aside className="checkout-side">
        <h2>Summary</h2>
        <p>
          <span>Merchandise</span>
          <strong>{inr(summary.subtotal)}</strong>
        </p>
        <p>
          <span>Shipping</span>
          <strong>{summary.shipping === 0 ? "Free" : inr(summary.shipping)}</strong>
        </p>
        <p className="total-row">
          <span>Total</span>
          <strong>{inr(summary.total)}</strong>
        </p>
        <p className="note">
          Shipping is {inr(site.shippingFee)} below {inr(site.freeShippingAt)}, and free from{" "}
          {inr(site.freeShippingAt)}. Placing this order does not take payment.
        </p>
        <button className="btn btn-solid" type="submit">
          Place order
        </button>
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
}: {
  layout: "drawer" | "page";
  name: string;
  label: string;
  value: string;
  error?: string;
  onChange: (value: string) => void;
  autoComplete: string;
  inputMode?: "numeric" | "text";
  multiline?: boolean;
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
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy}
          rows={3}
          onChange={(event) => onChange(event.target.value)}
        />
      ) : (
        <input
          id={id}
          value={value}
          autoComplete={autoComplete}
          inputMode={inputMode}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy}
          onChange={(event) => onChange(event.target.value)}
        />
      )}
      {error && (
        <small id={`${id}-error`} className="field-error">
          {error}
        </small>
      )}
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
              <CheckoutForm layout="drawer" />
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
