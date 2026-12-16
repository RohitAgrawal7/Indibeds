import { site } from "@/lib/site";
import type { SizeId } from "@/lib/types";

/**
 * Sample catalogue pricing.
 * The selling price is the number on the product.
 * The struck-through "was" price is that number plus a 35% markup.
 * Replace `price` on each product in catalog.ts with the real selling price.
 * Shipping is ₹79 when merchandise is below ₹1,499, and free at ₹1,499 and above.
 */

export function sizedPrice(base: number, size: SizeId) {
  if (size === "single" || size === "standard") return base;
  const factor = size === "double" ? 1.2 : 1.42;
  return Math.round((base * factor) / 10) * 10;
}

export function wasPrice(price: number, compareAt?: number) {
  if (compareAt && compareAt > price) return compareAt;
  return Math.round(price * (1 + site.markup));
}

export function offPercent(price: number, compareAt?: number) {
  const was = wasPrice(price, compareAt);
  if (was <= 0) return 0;
  return Math.round(((was - price) / was) * 100);
}

export function savedAmount(price: number, compareAt?: number) {
  return wasPrice(price, compareAt) - price;
}

export function shippingFor(subtotal: number) {
  if (subtotal <= 0) return 0;
  return subtotal < site.freeShippingAt ? site.shippingFee : 0;
}

export function shippingGap(subtotal: number) {
  return Math.max(0, site.freeShippingAt - subtotal);
}

export function inr(value: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);
}
