import type { Metadata } from "next";
import { CheckoutForm } from "@/components/checkout-form";

export const metadata: Metadata = {
  title: "Checkout",
  description: "Review your Indibeds bag, shipping, and payment choice. This checkout is a demonstration and does not charge you.",
};

export default function CheckoutPage() {
  return (
    <article className="page-stack">
      <header className="page-hero wrap">
        <p className="eyebrow">Your bag</p>
        <h1>Checkout</h1>
        <p className="lede">
          Check the size, the colour, and the shipping. Choose cash on delivery or an online method. Place order shows the receipt on this device. It does not take payment.
        </p>
      </header>
      <div className="wrap section">
        <CheckoutForm layout="page" />
      </div>
    </article>
  );
}
