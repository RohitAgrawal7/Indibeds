import type { Metadata } from "next";
import { getPageBanner } from "@/backend/banners";
import { AboutPage } from "@/components/about-page";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Indibeds, established in 2019 in Chhatrapati Sambhajinagar, makes solid and ethnic bedsheets, prints, dohars, bedspreads, pillows, cushion covers, and comforters.",
};

export default async function AboutRoute() {
  const banner = await getPageBanner("about");
  return <AboutPage banner={banner} />;
}
