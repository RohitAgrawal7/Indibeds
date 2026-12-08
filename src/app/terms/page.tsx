import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms",
  description: "Terms for using the Indibeds website, including sample prices and the demonstration checkout.",
};

export default function TermsPage() {
  return (
    <article className="page-stack">
      <header className="page-hero wrap">
        <p className="eyebrow">The shop rules</p>
        <h1>Terms</h1>
        <p className="lede">
          These terms describe this website. A real purchase is confirmed with the studio by phone, WhatsApp, or email, not by the demonstration checkout alone.
        </p>
      </header>
      <div className="wrap prose wide-prose">
        <h2>The catalogue</h2>
        <p>
          Product names, descriptions, colours, and prices are sample content so the shop can be used and judged. The crossed price is the selling price plus a 35% markup. Replace the selling prices in the catalogue when the real prices are ready. Size steps — single, then double, then king — are part of the sample pricing too.
        </p>
        <h2>Checkout</h2>
        <p>
          Place order does not create a contract, does not take payment, and does not reserve stock. The receipt is a demonstration on your device. Sending the list on WhatsApp is a message to the studio, which the studio may accept, change, or decline.
        </p>
        <h2>Shipping and returns</h2>
        <p>
          The shipping rule shown in the bag is {site.shippingFee === 79 ? "₹79 below ₹1,499, free at ₹1,499 and above" : "the rule on the shipping page"}. Returns are described on the <Link href="/shipping">shipping page</Link>. Confirm both when you place a real order.
        </p>
        <h2>Cloth studies</h2>
        <p>
          Pictures are generated from colour and pattern. They are not photographs of the finished cloth. Colour on a screen also varies by device. If a colour match is critical, especially for a wedding, confirm it with the studio.
        </p>
        <h2>The name</h2>
        <p>
          Indibeds, the rose mark, and the words comfort, design, elegance, and quality belong to the house. Please do not copy the mark.
        </p>
        <p>
          Questions: {site.email} · {site.phoneDisplay} · {site.city}, {site.region}.
        </p>
      </div>
    </article>
  );
}
