import type { Metadata } from "next";
import Link from "next/link";
import { Crumbs } from "@/components/blocks";
import { inr } from "@/lib/pricing";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Shipping and returns",
  description: "Indibeds shipping is ₹79 below ₹1,499 and free after that. Returns, damage, and delivery timing.",
};

export default function ShippingPage() {
  return (
    <article className="page-stack">
      <Crumbs items={[{ label: "Shipping & returns" }]} />
      <header className="page-hero wrap">
        <p className="eyebrow">Delivery</p>
        <h1>Shipping and returns</h1>
        <p className="lede">
          The bag calculates this for you. The rule is short: {inr(site.shippingFee)} when merchandise is below {inr(site.freeShippingAt)}, and free at {inr(site.freeShippingAt)} and above.
        </p>
      </header>
      <div className="wrap prose wide-prose">
        <ul className="detail-list">
          <li>
            <strong>Below {inr(site.freeShippingAt)}</strong>
            <span>Shipping {inr(site.shippingFee)} on the merchandise total</span>
          </li>
          <li>
            <strong>At {inr(site.freeShippingAt)} and above</strong>
            <span>Free shipping — the bag unlocks the bar when you cross the line</span>
          </li>
          <li>
            <strong>Packed from</strong>
            <span>
              {site.city}, {site.region}
            </span>
          </li>
          <li>
            <strong>Studio hours</strong>
            <span>{site.hours} · {site.phoneDisplay}</span>
          </li>
        </ul>
        <h2>The fee</h2>
        <p>
          Merchandise means the cloth in the bag, after size and quantity, before shipping. A single Everyday Cotton Percale at {inr(1499)} is already on the free line. Two pillow-cover pairs may not be. Add a piece, or increase a quantity, and the bar in the bag moves. Shipping is never added on top of itself when checking the line.
        </p>
        <h2>Where it goes</h2>
        <p>
          Orders are packed from {site.city}. The usual aim is dispatch in one to two working days, then about three to seven days inside India, depending on the pincode. Remote pincodes can take longer. This timing is the house aim for a live shop. The Place order button on this website does not dispatch anything — see the note below.
        </p>
        <h2>Payment on delivery</h2>
        <p>
          Cash on delivery is available as a choice in the bag. Online payment is the other choice. On this demonstration, online payment does not open a gateway and does not take a card number or a UPI id.
        </p>
        <h2>Damage and returns</h2>
        <p>
          If a parcel arrives damaged, photograph the parcel and the cloth and write to {site.email} or WhatsApp {site.phoneDisplay} within 48 hours. Unused, unwashed goods with tags on can be discussed for return within 7 days of delivery. Made-to-order lettering is replaced only when the fault is the studio’s. Shipping on a change-of-mind return is discussed at the time. Confirm the window when you place a real order — this page is the policy written for the shop, and the studio can update it.
        </p>
        <h2>This checkout</h2>
        <p>
          Place order on <Link href="/checkout">checkout</Link> creates a receipt in the browser. It does not charge you and it does not send the order to Indibeds. Use the WhatsApp button on the receipt if you want the studio to see the list.
        </p>
      </div>
    </article>
  );
}
