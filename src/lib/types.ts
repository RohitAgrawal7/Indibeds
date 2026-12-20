export type FabricId =
  | "cotton"
  | "satin"
  | "linen"
  | "microfiber"
  | "flannel"
  | "kids";

export type PatternId =
  | "weave"
  | "sheen"
  | "linen"
  | "smooth"
  | "flannel"
  | "stars"
  | "stripe"
  | "floral"
  | "ikat"
  | "check"
  | "dots"
  | "paisley";

export type CategoryId =
  | "solid-bedsheets"
  | "ethnic-bedsheets"
  | "trendy-prints"
  | "single-dohars"
  | "double-dohars"
  | "bedspreads"
  | "pillows-cushions"
  | "cushion-covers"
  | "comforters";

export type ShopView = CategoryId | "store";

export type SizeId = "single" | "double" | "king" | "standard";

export type Colorway = {
  id: string;
  name: string;
  hex: string;
  pattern: PatternId;
};

export type Product = {
  id: string;
  name: string;
  category: string;
  fabric: FabricId;
  tag?: string;
  price: number;
  compareAt?: number;
  stock?: number;
  image?: string;
  gallery?: string[];
  summary: string;
  description: string;
  includes: string;
  features: string[];
  colors: Colorway[];
  sizes?: SizeId[];
  sizeDetail?: string;
  care?: string;
  fabricLabel?: string;
  categoryLabel?: string;
  categoryHref?: string;
};

export type CartLine = {
  id: string;
  productId: string;
  size: SizeId;
  colorId: string;
  qty: number;
};

export type Draft = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  landmark: string;
  country: string;
  state: string;
  city: string;
  pincode: string;
  billingSame: boolean;
  agreeTerms: boolean;
  promo: string;
  payment: "cod" | "online";
  channel: "upi" | "card" | "netbanking";
  /** Legacy full name kept in sync for receipts. */
  name: string;
};

export type ReceiptLine = {
  name: string;
  size: string;
  color: string;
  qty: number;
  line: number;
  image?: string;
};

export type Receipt = {
  id: string;
  items: ReceiptLine[];
  subtotal: number;
  shipping: number;
  total: number;
  paymentLabel: string;
  customer: Draft;
};

export type ThemeMode = "light" | "dark";

export type FabricFilter = FabricId | "all";

export type SortOption = "featured" | "low" | "high" | "name";

export type ToastTone = "success" | "info" | "warn";

export type ToastMessage = {
  id: string;
  title: string;
  detail?: string;
  tone: ToastTone;
};

/** How the picker should finish after adding a line. */
export type AddIntent = "bag" | "checkout";

export const emptyDraft: Draft = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  address: "",
  landmark: "",
  country: "India",
  state: "Maharashtra",
  city: "",
  pincode: "",
  billingSame: true,
  agreeTerms: true,
  promo: "",
  payment: "cod",
  channel: "upi",
  name: "",
};

export function draftDisplayName(draft: Draft) {
  const joined = `${draft.firstName} ${draft.lastName}`.trim();
  return joined || draft.name.trim();
}

export function syncDraftName(draft: Draft): Draft {
  const name = draftDisplayName(draft);
  return name === draft.name ? draft : { ...draft, name };
}
