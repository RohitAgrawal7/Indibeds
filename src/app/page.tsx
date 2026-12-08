import type { Metadata } from "next";
import HeroBanner from "@/components/hero-banner";
import { FaqList } from "@/components/faq-list";
/** Files were swapped by content; imports match the default export in each file. */
import ShopByCollection from "@/components/category-row";
import ExploreCollection from "@/components/explore-collection";
import ExploreByColor from "@/components/explore-by-color";
import ShopTheLook from "@/components/shop-the-look";
import {
  CategoryMosaic,
  FabricGuide,
  OrderFacts,
  StoreBand,
  TrustBar,
  VisitStrip,
  WhyIndibeds,
  WhyTheSite,
} from "@/components/home-sections";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Indibeds · Contemporary · Eclectic · Classic",
  description:
    "Shop Indibeds solid and ethnic bedsheets, trendy prints, single and double dohars, bedspreads, pillows, cushion covers, and comforters from Chhatrapati Sambhajinagar.",
};

export default function HomePage() {
  return (
    <>
      <HeroBanner />
      <ShopByCollection />
      <ExploreCollection title="Explore The Collection" />
      <ExploreByColor />
      <TrustBar />
      <ShopTheLook title="Shop the look" allLooksHref="/solid-bedsheets" />
      <CategoryMosaic />
      <WhyIndibeds />
      <OrderFacts />
      <WhyTheSite />
      <StoreBand />
      <FabricGuide />
      <section className="section section-band">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">Questions</p>
            <h2>Before you order</h2>
            <p>
              Set contents, size pricing, shipping, cash on delivery, care, and what this checkout does — and does
              not — do.
            </p>
          </div>
          <FaqList count={6} />
          <p className="more-link">
            <Link href="/faq">All questions</Link>
            {" · "}
            <Link href="/shipping">Shipping & returns</Link>
            {" · "}
            <Link href="/care">Fabric care</Link>
          </p>
        </div>
      </section>
      <VisitStrip />
    </>
  );
}
