import { getProduct, products as seedProducts } from "@/lib/catalog";
import { shippingFor, shippingGap, sizedPrice } from "@/lib/pricing";
import { sceneFor } from "@/lib/product-scenes";
import type { CartLine, Colorway, Product, SizeId } from "@/lib/types";

export type BagLineDetail = {
  line: CartLine;
  product: Product;
  color: Colorway;
  image: string;
  unit: number;
  total: number;
  size: SizeId;
};

export type BagSummary = {
  detailed: BagLineDetail[];
  subtotal: number;
  shipping: number;
  total: number;
  gap: number;
  itemCount: number;
  qualifiesFreeShipping: boolean;
};

export function bagSummary(lines: CartLine[], catalog: Product[] = seedProducts): BagSummary {
  const detailed = lines.flatMap((line) => {
    const product = getProduct(line.productId, catalog);
    if (!product) return [];
    const color = product.colors.find((item) => item.id === line.colorId) ?? product.colors[0];
    const unit = sizedPrice(product.price, line.size);
    return [
      {
        line,
        product,
        color,
        image: sceneFor(product),
        unit,
        total: unit * line.qty,
        size: line.size,
      } satisfies BagLineDetail,
    ];
  });

  const subtotal = detailed.reduce((sum, item) => sum + item.total, 0);
  const shipping = shippingFor(subtotal);
  const itemCount = detailed.reduce((sum, item) => sum + item.line.qty, 0);

  return {
    detailed,
    subtotal,
    shipping,
    total: subtotal + shipping,
    gap: shippingGap(subtotal),
    itemCount,
    qualifiesFreeShipping: shipping === 0 && subtotal > 0,
  };
}
