import type { Metadata } from "next";
import { Suspense } from "react";
import { CheckoutForm } from "@/components/checkout-form";

export const metadata: Metadata = {
  title: "Checkout",
  description: "Review your Indibeds bag, shipping address, and payment choice.",
};

export default function CheckoutPage() {
  return (
    <Suspense fallback={<div className="wrap section">Opening checkout…</div>}>
      <article className="checkout-shell">
        <header className="checkout-shell__hero wrap">
          <p className="checkout-shell__eyebrow">Secure checkout</p>
          <h1>Checkout</h1>
          <p className="checkout-shell__lede">
            Confirm contact and delivery details. Pay online with Razorpay or choose cash on delivery.
          </p>
        </header>
        <div className="wrap checkout-shell__body">
          <CheckoutForm layout="page" />
        </div>
      </article>
    </Suspense>
  );
}
