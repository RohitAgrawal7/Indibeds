import type { Metadata } from "next";
import { fabricMeta, fabricOrder } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Fabric care",
  description: "How to wash Indibeds cotton, satin, linen, microfiber, flannel, and kids cloth.",
};

export default function CarePage() {
  return (
    <article className="page-stack">
      <header className="page-hero wrap">
        <p className="eyebrow">Looking after it</p>
        <h1>Fabric care</h1>
        <p className="lede">
          Wash cold more often than you think you should, and keep bleach for cloth that is not trying to stay even in colour. The notes below are the house method for each cloth on this site.
        </p>
      </header>
      <div className="wrap care-grid">
        {fabricOrder.map((id) => (
          <article key={id} className="pillar">
            <h2>{fabricMeta[id].label}</h2>
            <p>{fabricMeta[id].care}</p>
          </article>
        ))}
      </div>
      <div className="wrap prose">
        <h2>For everything</h2>
        <p>
          Close fasteners. Wash dark colours and light colours apart the first few times. Line dry in the shade when you can. Heat is what flattens satin and tires elastic, and these sheets are flat sheets, so the risk is shine and colour rather than elastic. Do not dry-clean unless a future label on the real cloth says to. These care notes describe the sample catalogue. Follow the label on the cloth you receive if it differs.
        </p>
        <p>
          Comforters and dohars need room to dry. A damp quilt in a closed cupboard will not smell like a new one for long. Air it. Flannel may shed a little at first. That is the nap, and it settles.
        </p>
      </div>
    </article>
  );
}
