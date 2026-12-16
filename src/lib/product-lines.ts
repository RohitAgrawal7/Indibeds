import type { CategoryId } from "@/lib/types";

/**
 * Indibeds shoppable product lines — the house catalogue, in store order.
 */
export type ProductLine = {
  id: CategoryId;
  label: string;
  href: `/${string}`;
  noun: string;
  eyebrow: string;
  blurb: string;
  lede: string;
  image: string;
  /** Alternate lifestyle image revealed on hover */
  hoverImage: string;
};

export const PRODUCT_LINES: ProductLine[] = [
  {
    id: "solid-bedsheets",
    label: "Solid Bedsheets",
    href: "/solid-bedsheets",
    noun: "solid bedsheet",
    eyebrow: "Calm grounds",
    blurb: "Plain colours for everyday beds",
    lede: "Solid cotton, satin, linen, microfiber, and flannel sets — one flat sheet and two pillow covers in quiet colourways.",
    image: "/collections/bedsheets.jpg",
    hoverImage: "/collections/satin.jpg",
  },
  {
    id: "ethnic-bedsheets",
    label: "Ethnic Bedsheets",
    href: "/ethnic-bedsheets",
    noun: "ethnic bedsheet",
    eyebrow: "Ceremony & tradition",
    blurb: "Floral, maroon, and wedding-ready sets",
    lede: "Ethnic and ceremony bedsheets with richer colour — florals, maroon and gold, ivory, and blush for festive and wedding rooms.",
    image: "/collections/wedding.jpg",
    hoverImage: "/varieties/kalakriti.jpg",
  },
  {
    id: "trendy-prints",
    label: "Trendy Prints",
    href: "/trendy-prints",
    noun: "print set",
    eyebrow: "Pattern first",
    blurb: "Stripes, stars, and playful prints",
    lede: "Printed sheets and covers with clear pattern — verandah stripes, stars, checks, and nursery-friendly grounds.",
    image: "/collections/bestsellers.jpg",
    hoverImage: "/varieties/milky-white.jpg",
  },
  {
    id: "single-dohars",
    label: "Single Bed Dohars",
    href: "/single-dohars",
    noun: "single dohar",
    eyebrow: "Light AC layer",
    blurb: "Single-size light quilts",
    lede: "Single bed dohars for AC nights and lighter rooms — warmer than a sheet, lighter than a comforter.",
    image: "/collections/dohars.jpg",
    hoverImage: "/varieties/divine-casa-dohar.jpg",
  },
  {
    id: "double-dohars",
    label: "Double Bed Dohars",
    href: "/double-dohars",
    noun: "double dohar",
    eyebrow: "Shared beds",
    blurb: "Double and larger dohars",
    lede: "Double bed dohars and quilted winter weights for the main bed — print or plain, sized for shared sleep.",
    image: "/collections/dohars.jpg",
    hoverImage: "/collections/bedcovers.jpg",
  },
  {
    id: "bedspreads",
    label: "Bedspreads",
    href: "/bedspreads",
    noun: "bedspread",
    eyebrow: "The day layer",
    blurb: "Covers that stay on view",
    lede: "Bedspreads and bedcovers for the dressed day bed — block print, satin quilt, linen coverlet, and easy microfiber.",
    image: "/collections/bedcovers.jpg",
    hoverImage: "/varieties/saffron.jpg",
  },
  {
    id: "pillows-cushions",
    label: "Pillows & Cushions",
    href: "/pillows-cushions",
    noun: "pillow & cushion",
    eyebrow: "Finish the bed",
    blurb: "Pillow covers and soft finish",
    lede: "Pillow cover pairs in cotton, satin, and print — the finishing pieces once the sheet is set, ready for the bed or a guest cushion.",
    image: "/collections/pillows.jpg",
    hoverImage: "/collections/cushions.jpg",
  },
  {
    id: "cushion-covers",
    label: "Cushion covers",
    href: "/cushion-covers",
    noun: "cushion cover",
    eyebrow: "Sofa colour",
    blurb: "Square and lumbar covers",
    lede: "Cushion covers for the living room and ceremony sofa — square and lumbar shapes in house colours. Covers only; pads are sold separately.",
    image: "/collections/cushions.jpg",
    hoverImage: "/collections/living.jpg",
  },
  {
    id: "comforters",
    label: "Comforters",
    href: "/comforters",
    noun: "comforter",
    eyebrow: "The warm layer",
    blurb: "All-season to winter loft",
    lede: "Comforters from all-season weight to heavy winter loft — choose by how cold the room actually gets.",
    image: "/collections/comforters.jpg",
    hoverImage: "/collections/studio.jpg",
  },
];

export function productLine(id: CategoryId): ProductLine {
  const line = PRODUCT_LINES.find((item) => item.id === id);
  if (!line) throw new Error(`Unknown product line: ${id}`);
  return line;
}
