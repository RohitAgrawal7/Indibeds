import { getCategory } from "@/backend/categories";
import { categoryHref } from "@/backend/map";
import {
  getLiveShopProduct,
  listLiveShopProducts,
  relatedShopProducts,
} from "@/backend/products";
import { listProductReviews } from "@/backend/reviews";
import { sizedPrice } from "@/lib/pricing";
import { site } from "@/lib/site";
import type { Product, SizeId } from "@/lib/types";

const SIZE_LABEL: Record<SizeId, string> = {
  single: "Single",
  double: "Double",
  king: "King",
  standard: "Standard",
};

function fabricLabel(fabric: string) {
  return fabric ? fabric.charAt(0).toUpperCase() + fabric.slice(1) : "";
}

export async function productDetailPayload(id: string) {
  const product = await getLiveShopProduct(id);
  if (!product) return null;

  const [category, related, reviews] = await Promise.all([
    getCategory(product.category),
    relatedShopProducts(product),
    listProductReviews(product.id),
  ]);

  const sizes = (product.sizes ?? []).map((size) => ({
    id: size,
    label: SIZE_LABEL[size],
    detail: product.sizeDetail ?? "",
    price: sizedPrice(product.price, size),
    compareAt: product.compareAt ? sizedPrice(product.compareAt, size) : null,
  }));

  return {
    product: {
      ...product,
      fabricLabel: fabricLabel(product.fabric),
      categoryLabel: category?.name ?? product.category,
      categoryHref: category ? categoryHref(category) : `/${product.category}`,
    },
    sizes,
    related,
    reviews,
    shipping: {
      fee: site.shippingFee,
      freeAt: site.freeShippingAt,
    },
  };
}

export async function productListPayload() {
  const products = await listLiveShopProducts();
  return { products, count: products.length };
}

export type ProductDetailPayload = NonNullable<Awaited<ReturnType<typeof productDetailPayload>>>;
export type ApiProduct = ProductDetailPayload["product"];
