import type { Metadata } from "next";
import Link from "next/link";
import { Crumbs } from "@/components/blocks";
import { FabricGuide, OrderFacts, WhyTheSite } from "@/components/home-sections";
import { PRODUCT_LINES } from "@/lib/product-lines";
import { site } from "@/lib/site";
import { inr } from "@/lib/pricing";

export const metadata: Metadata = {
  title: "About the house",
  description:
    "Indibeds, established in 2019 in Chhatrapati Sambhajinagar, makes solid and ethnic bedsheets, prints, dohars, bedspreads, pillows, cushion covers, and comforters.",
};

export default function AboutPage() {
  return (
    <article className="page-stack">
      <Crumbs items={[{ label: "About the house" }]} />
      <header className="page-hero wrap">
        <p className="eyebrow">Established {site.established}</p>
        <h1>A bedding house, not a catalogue of slogans</h1>
        <p className="lede">
          Indibeds began in {site.established} in {site.city}. The seal carries a rose and four words: comfort,
          design, elegance, quality. The work is bed linen — sheets, dohars, bedspreads, comforters, and the
          finishing covers that complete a room.
        </p>
      </header>
      <div className="wrap prose wide-prose">
        <h2>What the house sells</h2>
        <p>
          Nine clear product lines. Each page names the cloth, the set contents, the sizes, and the price before
          you open the bag. Custom colour and lettering are talked through with the studio — they are not a
          silent button.
        </p>
        <ul className="detail-list">
          {PRODUCT_LINES.map((line) => (
            <li key={line.id}>
              <strong>
                <Link href={line.href}>{line.label}</Link>
              </strong>
              <span>{line.lede}</span>
            </li>
          ))}
          <li>
            <strong>
              <Link href="/the-1500-store">The 1500 Store</Link>
            </strong>
            <span>
              Single-size pieces at {inr(1500)} or below — a clear entry price for a first or guest bed.
            </span>
          </li>
        </ul>
        <h2>Why the website matters</h2>
        <p>
          A bedding shop that only lives in a chat still asks the buyer to imagine the colour, guess the size,
          and trust a price that changes when the size changes. This site is the other way. You tap a cloth and
          the bed changes. You open a card and the price, the saving, and the contents move with the size. You
          see shipping before you commit: {inr(site.shippingFee)} below {inr(site.freeShippingAt)}, and free once
          the merchandise reaches {inr(site.freeShippingAt)}.
        </p>
        <p>
          Visit the studio in {site.city}, call {site.phoneDisplay}, or write {site.email}. Hours are {site.hours}.
        </p>
        <p>
          <Link href="/solid-bedsheets">Shop Solid Bedsheets</Link>
          {" · "}
          <Link href="/contact">Contact</Link>
        </p>
      </div>

      <OrderFacts />
      <WhyTheSite />
      <FabricGuide />
    </article>
  );
}
