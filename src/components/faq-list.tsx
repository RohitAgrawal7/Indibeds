import Link from "next/link";

export const faqs = [
  {
    q: "What is in a bedsheet set?",
    a: (
      <>
        <p>
          A bedsheet set is 1 flat sheet and 2 pillow covers. It is not a fitted sheet, a duvet, and a bedcover unless the product says so. Wedding sets and the nursery set list a longer contents line. Read “Includes” on the product before you add it.
        </p>
      </>
    ),
  },
  {
    q: "How do single, double, and king change the price?",
    a: (
      <p>
        The price on the card is the single size, except for cushion covers and pillow covers, which have one house size. Double is higher. King is higher again. The popup and the product page show the price for the size you have selected, and the amount saved updates with it. Measurements are on the{" "}
        <Link href="/size-guide">size guide</Link>.
      </p>
    ),
  },
  {
    q: "How much is shipping?",
    a: (
      <p>
        Shipping is ₹79 when the merchandise total is below ₹1,499. At ₹1,499 and above, shipping is free. The bag shows a bar so you can see how far you are from the free line. The fee is calculated on merchandise, before shipping itself.
      </p>
    ),
  },
  {
    q: "Can I pay on delivery?",
    a: (
      <p>
        Yes. Cash on delivery is one of the two choices in the bag. The other is online payment, shown as UPI, card, or netbanking. This website is a front-end demonstration: choosing online does not open a gateway, and no card or UPI details are taken.
      </p>
    ),
  },
  {
    q: "Does Place order charge me?",
    a: (
      <p>
        No. Place order builds a receipt on this device so you can see the flow. Nothing is charged, and the studio does not receive the order unless you send the list on WhatsApp or call. The receipt says this in plain words.
      </p>
    ),
  },
  {
    q: "How should I wash the cloth?",
    a: (
      <p>
        Each fabric has its own note on the <Link href="/care">care page</Link> and on the product. In short: cold water, no harsh bleach, and shade for cotton and linen. Flannel feels softer after the first wash. Kids cloth should be washed before the first night.
      </p>
    ),
  },
  {
    q: "Do you take wedding colours and lettering?",
    a: (
      <p>
        The wedding edit has ready colours. A name, a date, or a colour that is not on the card can be discussed with the studio on WhatsApp. It is not a button in checkout, because it needs a person to confirm the cloth and the time.
      </p>
    ),
  },
  {
    q: "Where is Indibeds?",
    a: (
      <p>
        The studio is in Chhatrapati Sambhajinagar, Maharashtra. The house was established in 2019. A street address is not published. Call or WhatsApp +91 78880 72220 between 10:00 and 18:00 IST, or write to hello@indibeds.com, before you plan a visit.
      </p>
    ),
  },
  {
    q: "Why are there no reviews?",
    a: (
      <p>
        Reviews are left out on purpose. A rating that no customer wrote would be a fiction. When people have bought and chosen to speak, real reviews can be added. Until then, the product has to stand on the cloth, the size, the contents, and the price.
      </p>
    ),
  },
  {
    q: "Why do the pictures look drawn?",
    a: (
      <p>
        They are cloth studies: colour and pattern, drawn so you can judge the palette. Studio photographs are not on the site yet. They will sell the cloth more clearly, and they need to be supplied. The studies stay honest about what you are looking at.
      </p>
    ),
  },
  {
    q: "What if a parcel arrives damaged?",
    a: (
      <p>
        Photograph the parcel and the cloth, and write to hello@indibeds.com or WhatsApp the studio within 48 hours of delivery. Unused, unwashed goods with tags on can be discussed for return within 7 days. Made-to-order lettering is only replaced if the fault is ours. This is the house policy written for this shop — confirm the current window when you order for real.
      </p>
    ),
  },
];

export function FaqList({ count }: { count?: number }) {
  const list = count ? faqs.slice(0, count) : faqs;
  return (
    <div className="faq-list">
      {list.map((item) => (
        <details key={item.q} className="faq">
          <summary>{item.q}</summary>
          <div>{item.a}</div>
        </details>
      ))}
    </div>
  );
}
