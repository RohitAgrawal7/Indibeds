import type { Metadata } from "next";
import Link from "next/link";
import { SizeTable } from "@/components/blocks";

export const metadata: Metadata = {
  title: "Size guide",
  description:
    "Indibeds single, double, and king sheet sizes, plus pillow and cushion cover measurements.",
};

export default function SizeGuidePage() {
  return (
    <article className="page-stack">
      <header className="page-hero wrap">
        <p className="eyebrow">Measure once</p>
        <h1>Size guide</h1>
        <p className="lede">
          Bed sets on this website use three names. The number on the card is the single size. Double and king cost
          more, and the product popup shows the price for the one you pick.
        </p>
      </header>
      <div className="wrap stack">
        <SizeTable />
        <div className="prose wide-prose">
          <h2>How to measure</h2>
          <p>
            Measure the top of the mattress, not the wooden frame. Length and width are enough. These sheets are flat
            sheets: the cloth is larger than the mattress so it can tuck. A very thick mattress, over about 8 inches,
            leaves less to tuck. If you are between two sizes, choose the larger sheet.
          </p>
          <p>
            The dimensions above are the sheet sizes used for every bed set in this catalogue — solid and ethnic
            bedsheets, trendy prints, bedspreads, dohars, and comforters. They are the common Indian retail sizes. If
            your mattress is an unusual length, send the measurement on WhatsApp before you order.
          </p>
          <h2>Pillows &amp; cushion covers</h2>
          <ul>
            <li>Pillow covers: a pair, about 18 × 27 inches each.</li>
            <li>Square cushion cover: about 16 × 16 inches. The pad is not included.</li>
            <li>Lumbar cushion cover: about 12 × 22 inches. The pad is not included.</li>
          </ul>
          <p>
            Those pieces do not use Single, Double, and King. Their popup shows the one house size.
          </p>
          <p>
            <Link href="/solid-bedsheets">Solid Bedsheets</Link>
            {" · "}
            <Link href="/pillows-cushions">Pillows &amp; Cushions</Link>
            {" · "}
            <Link href="/cushion-covers">Cushion covers</Link>
            {" · "}
            <Link href="/care">Fabric care</Link>
          </p>
        </div>
      </div>
    </article>
  );
}
