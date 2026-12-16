import type { CategoryId } from "@/lib/types";
import { productLine } from "@/lib/product-lines";

/**
 * Named Indibeds varieties — print families and edits shown in Shop by Collection.
 */
export type Variety = {
  id: string;
  name: string;
  tagline: string;
  href: `/${string}`;
  lineId: CategoryId;
  image: string;
  alt: string;
};

export const VARIETIES: Variety[] = [
  {
    id: "milky-white",
    name: "Milky White",
    tagline: "Inspired by nature",
    lineId: "trendy-prints",
    href: "/trendy-prints",
    image: "/varieties/milky-white.jpg",
    alt: "Milky White floral bedsheet with yellow and red pillows",
  },
  {
    id: "dobby",
    name: "Dobby",
    tagline: "Ethnic block print",
    lineId: "ethnic-bedsheets",
    href: "/ethnic-bedsheets",
    image: "/varieties/dobby.jpg",
    alt: "Dobby sage ethnic block-print bedsheet set",
  },
  {
    id: "epic-xl",
    name: "EPIC XL",
    tagline: "Premium king size",
    lineId: "ethnic-bedsheets",
    href: "/ethnic-bedsheets",
    image: "/varieties/epic-xl.jpg",
    alt: "EPIC XL premium king bedsheet with geometric border",
  },
  {
    id: "magnum",
    name: "Magnum",
    tagline: "Premium pure cotton",
    lineId: "trendy-prints",
    href: "/trendy-prints",
    image: "/varieties/magnum.jpg",
    alt: "Magnum pure cotton floral vine bedsheet",
  },
  {
    id: "regal-rest",
    name: "Regal Rest",
    tagline: "Soft patchwork print",
    lineId: "trendy-prints",
    href: "/trendy-prints",
    image: "/varieties/regal-rest.jpg",
    alt: "Regal Rest muted patchwork print bedding",
  },
  {
    id: "saffron",
    name: "Saffron",
    tagline: "Delicate floral clusters",
    lineId: "bedspreads",
    href: "/bedspreads",
    image: "/varieties/saffron.jpg",
    alt: "Saffron light pink floral bedspread set",
  },
  {
    id: "divine-casa-dohar",
    name: "Divine Casa Dohar",
    tagline: "Queen dohar for kids & play",
    lineId: "double-dohars",
    href: "/double-dohars",
    image: "/varieties/divine-casa-dohar.jpg",
    alt: "Divine Casa queen dohar with dinosaur print",
  },
  {
    id: "kalakriti",
    name: "Kalakriti",
    tagline: "Blue ethnic medallions",
    lineId: "ethnic-bedsheets",
    href: "/ethnic-bedsheets",
    image: "/varieties/kalakriti.jpg",
    alt: "Kalakriti blue and white ethnic print bedsheet",
  },
];

export function varietyLineLabel(lineId: CategoryId) {
  return productLine(lineId).label;
}
