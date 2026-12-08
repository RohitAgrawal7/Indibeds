import { PRODUCT_LINES } from "@/lib/product-lines";

export const site = {
  name: "Indibeds",
  tagline: "Contemporary · Eclectic · Classic",
  ring: "Contemporary. Eclectic. Classic.",
  established: 2019,
  city: "Chhatrapati Sambhajinagar",
  region: "Maharashtra",
  country: "India",
  phoneDisplay: "+91 78880 72220",
  phoneTel: "+917888072220",
  whatsapp: "https://wa.me/917888072220",
  email: "hello@indibeds.com",
  hours: "10:00–18:00 IST",
  freeShippingAt: 1499,
  shippingFee: 79,
  /** Struck-through price = selling price × (1 + markup). */
  markup: 0.35,
  domain: "http://indibeds.com",
} as const;

export const shopNav = [
  { href: "/the-1500-store", label: "The 1500 Store" },
  ...PRODUCT_LINES.slice(0, 6).map((line) => ({
    href: line.href,
    label: line.label,
  })),
] as const;

export const moreNav = [
  ...PRODUCT_LINES.slice(6).map((line) => ({
    href: line.href,
    label: line.label,
  })),
  { href: "/size-guide", label: "Size guide" },
  { href: "/care", label: "Fabric care" },
  { href: "/about", label: "About the house" },
  { href: "/contact", label: "Contact" },
] as const;

/** Primary navbar: product lines */
export const exploreCategories = PRODUCT_LINES.map((line) => ({
  href: line.href,
  label: line.label,
}));

/** Collections / house links */
export const exploreCollections = [
  { href: "/the-1500-store", label: "The 1500 Store" },
  ...PRODUCT_LINES.map((line) => ({
    href: line.href,
    label: line.label,
  })),
  { href: "/size-guide", label: "Size guide" },
  { href: "/care", label: "Fabric care" },
  { href: "/about", label: "About the house" },
] as const;

/** Flat links in the center nav */
export const simpleNav = [
  { href: "/solid-bedsheets", label: "Solid Bedsheets" },
  { href: "/ethnic-bedsheets", label: "Ethnic Bedsheets" },
  { href: "/the-1500-store", label: "The 1500 Store" },
] as const;

export const helpNav = [
  { href: "/faq", label: "Questions" },
  { href: "/shipping", label: "Shipping & returns" },
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
  { href: "/checkout", label: "Checkout" },
] as const;
