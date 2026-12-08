import type { Metadata } from "next";
import { ProductLinePage } from "@/components/product-line-page";
import { productLine } from "@/lib/product-lines";

const line = productLine("pillows-cushions");

export const metadata: Metadata = {
  title: line.label,
  description: line.lede,
};

export default function Page() {
  return <ProductLinePage id="pillows-cushions" />;
}
