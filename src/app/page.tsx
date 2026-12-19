import type { Metadata } from "next";
import { listPublishedBanners } from "@/backend/banners";
import { listPublishedMainCategories } from "@/backend/categories";
import { categoryHref } from "@/backend/map";
import HeroBanner from "@/components/hero-banner";
import { FaqList } from "@/components/faq-list";
/** Files were swapped by content; imports match the default export in each file. */
import ShopByCollection from "@/components/category-row";
import ExploreCollection from "@/components/explore-collection";
import ExploreByColor from "@/components/explore-by-color";
import ShopTheLook from "@/components/shop-the-look";
import {
  CategoryMosaic,
  StoreBand,
  TrustBar,
  WhyIndibeds,
} from "@/components/home-sections";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Indibeds · Contemporary · Eclectic · Classic",
  description:
    "Shop Indibeds solid and ethnic bedsheets, trendy prints, single and double dohars, bedspreads, pillows, cushion covers, and comforters from Chhatrapati Sambhajinagar.",
};

export default async function HomePage() {
  const [mains, banners] = await Promise.all([
    listPublishedMainCategories(),
    listPublishedBanners(),
  ]);
  const bannerSlides = banners.map((banner) => ({
    id: banner.id,
    eyebrow: banner.eyebrow,
    title: banner.title,
    line: banner.line,
    ctaLabel: banner.ctaLabel,
    ctaHref: banner.ctaHref,
    image: banner.image,
    imageAlt: banner.imageAlt || banner.title,
  }));
  const shopItems = mains.map((category) => ({
    title: category.name,
    description: category.blurb || category.description,
    detail: category.lede || category.description,
    href: categoryHref(category),
    desktopImage: category.image,
    mobileImage: category.image,
    hoverImage: category.hoverImage || category.image,
    buttonLabel: "Explore",
    alt: category.name,
  }));

  return (
    <>
      <HeroBanner slides={bannerSlides.length ? bannerSlides : undefined} />
      <ShopByCollection items={shopItems.length ? shopItems : undefined} />
      <ExploreCollection title="Explore The Collection" />
      {/* <ExploreByColor /> */}
      <TrustBar />
      {/* <ShopTheLook title="Shop the look" allLooksHref="/solid-bedsheets" /> */}
      <CategoryMosaic />
      <WhyIndibeds />
      <StoreBand />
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
    </>
  );
}
