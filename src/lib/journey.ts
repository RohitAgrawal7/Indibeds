import type { CartLine, FabricId, Product, SizeId, ToastMessage } from "@/lib/types";
import { fabricMeta, productSizes } from "@/lib/catalog";
import { inr, sizedPrice } from "@/lib/pricing";

export type AddToBagInput = {
  productId: string;
  size: SizeId;
  colorId: string;
  qty: number;
};

export function cartLineId(productId: string, size: SizeId, colorId: string): string {
  return `${productId}__${size}__${colorId}`;
}

export function mergeCartLine(lines: CartLine[], input: AddToBagInput, maxQty = 8): CartLine[] {
  const id = cartLineId(input.productId, input.size, input.colorId);
  const qty = Math.min(maxQty, Math.max(1, input.qty));
  const found = lines.find((line) => line.id === id);
  if (found) {
    return lines.map((line) =>
      line.id === id ? { ...line, qty: Math.min(maxQty, line.qty + qty) } : line,
    );
  }
  return [
    ...lines,
    {
      id,
      productId: input.productId,
      size: input.size,
      colorId: input.colorId,
      qty,
    },
  ];
}

export function describeAdd(
  product: Product,
  size: SizeId,
  colorName: string,
  qty: number,
): ToastMessage {
  const price = sizedPrice(product.price, size);
  return {
    id: `toast-${product.id}-${Date.now()}`,
    tone: "success",
    title: "Added to bag",
    detail: `${product.name} · ${colorName} × ${qty} · ${inr(price * qty)}`,
  };
}

export function fabricLabel(id: FabricId | "all"): string {
  return id === "all" ? "All fabrics" : fabricMeta[id].label;
}

export function defaultSizeFor(product: Product): SizeId {
  return productSizes(product)[0];
}

/** Scroll to shop grid after choosing a fabric on the hero. */
export function scrollToShop(reduceMotion = false): void {
  const node = document.getElementById("shop");
  node?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
}
