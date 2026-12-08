import Link from "next/link";
import { fabricMeta, fabricOrder, heroLook } from "@/lib/catalog";
import { ClothStudy } from "@/components/cloth";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/reveal";
import { site } from "@/lib/site";
import { inr } from "@/lib/pricing";

const rooms = [
  {
    href: "/the-1500-store",
    kicker: "Value",
    title: "The 1500 Store",
    text: "Pieces whose single size starts at ₹1,500 or below. Double and king still cost more — and the page says so.",
  },
  {
    href: "/solid-bedsheets",
    kicker: "Calm grounds",
    title: "Solid Bedsheets",
    text: "Plain colour sets in cotton, satin, linen, microfiber, and flannel — one flat sheet and two pillow covers.",
  },
  {
    href: "/ethnic-bedsheets",
    kicker: "Ceremony",
    title: "Ethnic Bedsheets",
    text: "Floral, maroon, ivory, and blush sets for festive and wedding rooms.",
  },
  {
    href: "/trendy-prints",
    kicker: "Pattern",
    title: "Trendy Prints",
    text: "Stripes, stars, checks, and nursery prints for beds that want a clearer pattern.",
  },
  {
    href: "/single-dohars",
    kicker: "Single bed",
    title: "Single Bed Dohars",
    text: "Light single-size dohars for AC nights — warmer than a sheet, lighter than a comforter.",
  },
  {
    href: "/double-dohars",
    kicker: "Double bed",
    title: "Double Bed Dohars",
    text: "Double and quilted winter dohars for the main bed.",
  },
  {
    href: "/bedspreads",
    kicker: "Day layer",
    title: "Bedspreads",
    text: "Covers and coverlets that stay on view when the room is seen.",
  },
  {
    href: "/pillows-cushions",
    kicker: "Finish",
    title: "Pillows & Cushions",
    text: "Pillow cover pairs in cotton, satin, and print — the soft finish once the sheet is set.",
  },
  {
    href: "/cushion-covers",
    kicker: "Sofa",
    title: "Cushion covers",
    text: "Square and lumbar covers for living-room and ceremony colour. Pads sold separately.",
  },
  {
    href: "/comforters",
    kicker: "Warm layer",
    title: "Comforters",
    text: "All-season to heavy winter loft — choose by how cold the room gets.",
  },
];

export function TrustBar() {
  return (
    <ul className="trust wrap">
      <li>
        <strong>Try the cloth</strong>
        <span>Fabric chips update the bed at once</span>
      </li>
      <li>
        <strong>Priced by size</strong>
        <span>Single, double, and king — each clear</span>
      </li>
      <li>
        <strong>COD &amp; online</strong>
        <span>Cash on delivery, UPI, card, or netbanking</span>
      </li>
      <li>
        <strong>Ships India-wide</strong>
        <span>
          Free from ₹{site.freeShippingAt.toLocaleString("en-IN")} · ₹{site.shippingFee} below
        </span>
      </li>
    </ul>
  );
}

export function OrderFacts() {
  return (
    <section className="section section-band">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">Before you buy</p>
          <h2>What every order makes clear</h2>
          <p>
            Indibeds shows the cloth, the set contents, the size price, and the shipping number on the same path —
            so you are not guessing in a chat thread.
          </p>
        </div>
        <div className="fact-grid">
          <article className="fact-card">
            <p className="fact-kicker">Contents</p>
            <h3>What is in the set</h3>
            <p>
              A bedsheet set is 1 flat sheet and 2 pillow covers unless the product says otherwise. Wedding sets and
              nursery sets list a longer line.
            </p>
          </article>
          <article className="fact-card">
            <p className="fact-kicker">Sizing</p>
            <h3>Single · Double · King</h3>
            <p>
              Card prices are the single size. Double is about 20% more. King is about 42% more. The popup updates
              the price and the amount you save as you choose.
            </p>
          </article>
          <article className="fact-card">
            <p className="fact-kicker">Shipping</p>
            <h3>₹{site.shippingFee} or free</h3>
            <p>
              Merchandise below ₹{site.freeShippingAt.toLocaleString("en-IN")} adds ₹{site.shippingFee}. At that line
              and above, shipping is free. The bag shows a progress bar so you can see the gap.
            </p>
          </article>
          <article className="fact-card">
            <p className="fact-kicker">Studio hours</p>
            <h3>{site.hours}</h3>
            <p>
              Call {site.phoneDisplay} or write {site.email}. WhatsApp is answered in the same window. Custom
              lettering is arranged with a person, not a silent button.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}

export function CategoryMosaic() {
  return (
    <section className="section wrap">
      <div className="section-head">
        <p className="eyebrow">Our products</p>
        <h2>Shop Indibeds by product line</h2>
        <p>
          Solid and ethnic bedsheets, trendy prints, single and double dohars, bedspreads, pillows, cushion
          covers, and comforters — each line shows contents, sizes, and price before you open the bag.
        </p>
      </div>
      <Stagger className="mosaic">
        {rooms.map((room) => (
          <StaggerItem key={room.href}>
            <Link href={room.href} className="tile h-full">
              <span className="tile-kicker">{room.kicker}</span>
              <strong>{room.title}</strong>
              <span>{room.text}</span>
            </Link>
          </StaggerItem>
        ))}
      </Stagger>
      <ul className="detail-list" style={{ marginTop: 18 }}>
        <li>
          <strong>Size guide and fabric care</strong>
          <span>
            Flat-sheet measurements, mattress notes, and washing advice live on their own pages so you can check
            them before you choose a king.
          </span>
        </li>
        <li>
          <strong>The 1500 Store</strong>
          <span>
            Value pieces whose single size starts at ₹1,500 or below — still priced clearly for double and king.
          </span>
        </li>
      </ul>
    </section>
  );
}

const shopColors = [
  { name: "Ivory", hex: "#e7dcc8", query: "ivory" },
  { name: "Sand", hex: "#d7b58a", query: "sand" },
  { name: "Maroon", hex: "#6e3040", query: "maroon" },
  { name: "Navy", hex: "#1f2a44", query: "navy" },
  { name: "Sage", hex: "#7d8f72", query: "sage" },
  { name: "Blush", hex: "#e8c4c0", query: "blush" },
  { name: "Charcoal", hex: "#3a3532", query: "charcoal" },
  { name: "Gold", hex: "#b8893c", query: "gold" },
];

export function ColorShop() {
  return (
    <section className="section wrap">
      <Reveal>
        <div className="section-head">
          <p className="eyebrow">Explore by colour</p>
          <h2>Shop the palette</h2>
          <p>
            Start with a colour you already live with. Search opens matching cloth names across the
            house.
          </p>
        </div>
      </Reveal>
      <Stagger className="color-grid">
        {shopColors.map((swatch) => (
          <StaggerItem key={swatch.query}>
            <Link
              href={`/search?q=${encodeURIComponent(swatch.query)}`}
              className="color-swatch"
              style={{ ["--swatch" as string]: swatch.hex }}
            >
              <span className="swatch" aria-hidden="true" />
              <strong>{swatch.name}</strong>
            </Link>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
}

export function WhyIndibeds() {
  const pillars = [
    {
      title: "Comfort",
      text: "Cloth chosen for the night you sleep in — cotton that stays dry, flannel for cold, dohars for the AC — named clearly so you match the room you have.",
    },
    {
      title: "Design",
      text: "Colour is decided on a bed, not a thumbnail. Fabric chips and card dots change the study so the palette is not a surprise when the parcel arrives.",
    },
    {
      title: "Elegance",
      text: "The seal still reads comfort, design, elegance, quality. Wedding sets can be deep maroon or quiet ivory. Neither has to shout.",
    },
    {
      title: "Quality",
      text: "Every piece lists set contents, the size the price belongs to, and how to wash it. Reviews are not invented — they arrive when customers have bought.",
    },
  ];
  return (
    <section className="section section-band">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">See the Indibeds difference</p>
          <h2>Four words on the seal</h2>
          <p>
            On the mark since {site.established} in {site.city}. This shop turns them into a clear size, price, and
            shipping line — without invented ratings.
          </p>
        </div>
        <Stagger className="diff-grid">
          {pillars.map((pillar) => (
            <StaggerItem key={pillar.title}>
              <article className="diff-card h-full">
                <h3>{pillar.title}</h3>
                <p>{pillar.text}</p>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

export function WhyTheSite() {
  return (
    <section className="section section-band">
      <div className="wrap">
        <div className="section-head">
          <p className="eyebrow">How shopping works</p>
          <h2>See the cloth, know the number, leave with a clear order</h2>
          <p>
            The site is a front-end shop demonstration: Place order does not charge a card and does not notify a
            warehouse. You can still send the exact list to the studio on WhatsApp from the receipt.
          </p>
        </div>
        <ol className="steps">
          <li>
            <strong>See the cloth.</strong>
            <span>
              The bed on the home page changes when you tap Cotton, Satin, Linen, Microfiber, Flannel, or Kids.
              Sheet, pillows, and the fold at the foot follow. You are judging colour and pattern, not a stock
              photograph. Studio photographs can replace these studies when they are supplied.
            </span>
          </li>
          <li>
            <strong>Know the number.</strong>
            <span>
              Single, double, and king change the price in the popup. The crossed figure is the comparison price
              (selling price plus {Math.round(site.markup * 100)}%). Shipping shows itself: ₹{site.shippingFee} below
              ₹{site.freeShippingAt.toLocaleString("en-IN")}, free at that line and above.
            </span>
          </li>
          <li>
            <strong>Leave with a clear order.</strong>
            <span>
              The bag holds quantity controls, a free-shipping bar, and a choice of cash on delivery or online
              payment. Place the demonstration order, then send that exact list to {site.phoneDisplay} on WhatsApp
              if you want the studio to fulfil it.
            </span>
          </li>
        </ol>
      </div>
    </section>
  );
}

export function StoreBand() {
  return (
    <section className="section wrap">
      <div className="band">
        <div>
          <p className="eyebrow">The 1500 Store</p>
          <h2>A considered bed, starting at an honest number.</h2>
          <p>
            The single size of every piece in this room is {inr(1500)} or below. A double or a king costs more, and
            the page says so. It is the part of the house for a first set, a guest bed, or a Friday when the old
            sheet has given up.
          </p>
          <p className="note">
            Filter by cloth inside the room. Open a card for size and colour. Shipping still follows the same rule
            as the rest of the shop.
          </p>
          <Link className="btn btn-solid" href="/the-1500-store">
            Enter The 1500 Store
          </Link>
        </div>
        <p className="band-num">
          <span>From</span>
          1500
        </p>
      </div>
    </section>
  );
}

export function FabricGuide() {
  return (
    <section className="section wrap">
      <div className="section-head">
        <p className="eyebrow">Cloth guide</p>
        <h2>Six fabrics, in plain language</h2>
        <p>
          Each cloth has a starting product, a care note on the product page, and a place in the season. Tap a
          colour study below, then open the matching bedsheet if you want to choose a size.
        </p>
      </div>
      <div className="guide-grid">
        {fabricOrder.map((id) => {
          const look = heroLook(id);
          return (
            <article key={id} className="guide-card">
              <ClothStudy color={look.color.hex} pattern={look.color.pattern} />
              <h3>{fabricMeta[id].label}</h3>
              <p>{fabricMeta[id].guide}</p>
              <p className="meta">
                Starts at {inr(look.product.price)} · {look.product.name}
              </p>
              <p className="meta">{fabricMeta[id].care}</p>
              <Link className="text-link" href={`/product/${look.product.id}`}>
                Open {look.product.name}
              </Link>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export function VisitStrip() {
  return (
    <section className="section wrap visit">
      <div>
        <p className="eyebrow">The studio</p>
        <h2>{site.city}</h2>
        <p>
          Indibeds is a bedding house established in {site.established}. Calls and WhatsApp are answered from{" "}
          {site.hours}. A street address is not published — write or call before you plan a visit.
        </p>
        <ul className="detail-list">
          <li>
            <strong>Phone / WhatsApp</strong>
            <span>{site.phoneDisplay}</span>
          </li>
          <li>
            <strong>Email</strong>
            <span>{site.email}</span>
          </li>
          <li>
            <strong>Region</strong>
            <span>
              {site.city}, {site.region}, {site.country}
            </span>
          </li>
        </ul>
      </div>
      <div className="hero-actions">
        <Link className="btn btn-solid" href="/contact">
          Contact
        </Link>
        <Link className="btn btn-line" href="/about">
          About the house
        </Link>
        <Link className="btn btn-line" href="/faq">
          Questions
        </Link>
        <Link className="btn btn-line" href="/shipping">
          Shipping & returns
        </Link>
      </div>
    </section>
  );
}
