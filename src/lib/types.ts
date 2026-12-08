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
  category: CategoryId;
  fabric: FabricId;
  tag?: string;
  price: number;
  summary: string;
  description: string;
  includes: string;
  features: string[];
  colors: Colorway[];
  sizes?: SizeId[];
  sizeDetail?: string;
  care?: string;
};

export type CartLine = {
  id: string;
  productId: string;
  size: SizeId;
  colorId: string;
  qty: number;
};

export type Draft = {
  name: string;
  phone: string;
  address: string;
  city: string;
  pincode: string;
  payment: "cod" | "online";
  channel: "upi" | "card" | "netbanking";
};

export type ReceiptLine = {
  name: string;
  size: string;
  color: string;
  qty: number;
  line: number;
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
  name: "",
  phone: "",
  address: "",
  city: "",
  pincode: "",
  payment: "cod",
  channel: "upi",
};
