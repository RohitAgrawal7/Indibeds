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

export type NavTagKind = "new" | "bestseller" | "fast" | "fomo";

export type NavIconId =
  | "solid-sheet"
  | "ethnic-sheet"
  | "print-sheet"
  | "single-dohar"
  | "double-dohar"
  | "bedspread"
  | "pillow"
  | "cushion"
  | "comforter";

export type NavLink = {
  href: string;
  label: string;
  icon?: NavIconId;
  tag?: NavTagKind;
};

export type NavGroup = {
  title: string;
  items: NavLink[];
};

/** Explore Collections mega-menu groups */
export const collectionGroups: NavGroup[] = [
  {
    title: "Bedsheets",
    items: [
      {
        href: "/solid-bedsheets",
        label: "Solid Bedsheets",
        icon: "solid-sheet",
        tag: "bestseller",
      },
      {
        href: "/ethnic-bedsheets",
        label: "Ethnic Bedsheets",
        icon: "ethnic-sheet",
        tag: "new",
      },
      {
        href: "/trendy-prints",
        label: "Trendy Prints",
        icon: "print-sheet",
        tag: "fast",
      },
    ],
  },
  {
    title: "Dohars & Bedspreads",
    items: [
      {
        href: "/single-dohars",
        label: "Single Bed Dohars",
        icon: "single-dohar",
        tag: "new",
      },
      {
        href: "/double-dohars",
        label: "Double Bed Dohars",
        icon: "double-dohar",
        tag: "bestseller",
      },
      {
        href: "/bedspreads",
        label: "Bedspreads",
        icon: "bedspread",
      },
    ],
  },
  {
    title: "Cushions & Comforters",
    items: [
      {
        href: "/pillows-cushions",
        label: "Pillows & Cushions",
        icon: "pillow",
        tag: "new",
      },
      {
        href: "/cushion-covers",
        label: "Cushion Covers",
        icon: "cushion",
      },
      {
        href: "/comforters",
        label: "Comforters",
        icon: "comforter",
        tag: "fomo",
      },
    ],
  },
];

/** Flat list of collection links (mobile / footer helpers) */
export const exploreCollections: NavLink[] = collectionGroups.flatMap((group) => group.items);

/** Primary navbar: product lines (legacy flat list) */
export const exploreCategories = PRODUCT_LINES.map((line) => ({
  href: line.href,
  label: line.label,
}));

/** Flat links beside Explore Collections */
export const simpleNav: NavLink[] = [
  // { href: "/wedding-specials", label: "Wedding Special" },
  { href: "/the-1500-store", label: "1500 Store" },
  { href: "/new-arrivals", label: "New Arrivals" },
  { href: "/sale", label: "FOMO Sale" },
  { href: "/about", label: "About Us" },
];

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
  { href: "/wedding-specials", label: "Wedding Special" },
  { href: "/sale", label: "FOMO Sale" },
  { href: "/new-arrivals", label: "New Arrivals" },
  { href: "/size-guide", label: "Size guide" },
  { href: "/care", label: "Fabric care" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
] as const;

export const helpNav = [
  { href: "/faq", label: "Questions" },
  { href: "/shipping", label: "Shipping & returns" },
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
  { href: "/checkout", label: "Checkout" },
] as const;

export const navTagLabel: Record<NavTagKind, string> = {
  new: "New",
  bestseller: "Bestseller",
  fast: "Selling fast",
  fomo: "FOMO",
};

/** Footer — Quick links */
export const footerQuickLinks: NavLink[] = [
  { href: "/solid-bedsheets", label: "Explore Collections" },
  { href: "/wedding-specials", label: "Wedding Special" },
  { href: "/the-1500-store", label: "1500 Store" },
  { href: "/new-arrivals", label: "New Arrivals" },
  { href: "/sale", label: "FOMO Sale" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact Us" },
  { href: "/faq", label: "FAQs" },
];

/** Footer — Policies */
export const footerPolicyLinks: NavLink[] = [
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms & Conditions" },
  { href: "/shipping", label: "Shipping & Returns" },
  { href: "/size-guide", label: "Size Guide" },
  { href: "/care", label: "Fabric Care" },
  { href: "/checkout", label: "Checkout" },
];

/** Footer — popular search chips */
export const popularSearches: NavLink[] = [
  { href: "/solid-bedsheets", label: "Solid Bedsheets" },
  { href: "/ethnic-bedsheets", label: "Ethnic Bedsheets" },
  { href: "/trendy-prints", label: "Trendy Prints" },
  { href: "/single-dohars", label: "Single Bed Dohars" },
  { href: "/double-dohars", label: "Double Bed Dohars" },
  { href: "/bedspreads", label: "Bedspreads" },
  { href: "/comforters", label: "Comforters" },
  { href: "/pillows-cushions", label: "Pillow Covers" },
  { href: "/cushion-covers", label: "Cushion Covers" },
  { href: "/the-1500-store", label: "1500 Store" },
  { href: "/wedding-specials", label: "Wedding Special" },
  { href: "/sale", label: "FOMO Sale" },
  { href: "/new-arrivals", label: "New Arrivals" },
  { href: "/search?q=cotton", label: "Cotton Bed Sheets" },
  { href: "/search?q=king", label: "King Size Bedsheets" },
  { href: "/search?q=satin", label: "Satin Sheets" },
];

export const socialLinks = [
  {
    href: "https://www.instagram.com/",
    label: "Instagram",
    id: "instagram" as const,
  },
  {
    href: "https://www.facebook.com/",
    label: "Facebook",
    id: "facebook" as const,
  },
  {
    href: site.whatsapp,
    label: "WhatsApp",
    id: "whatsapp" as const,
  },
];
