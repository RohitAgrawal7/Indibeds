import { NextRequest } from "next/server";
import { getShopProduct } from "@/backend/products";
import { listProductReviews, saveReview } from "@/backend/reviews";
import { getCustomer } from "@/lib/customer-session";

export async function GET(request: NextRequest) {
  const productId = request.nextUrl.searchParams.get("productId")?.trim() ?? "";
  if (!productId) {
    return Response.json({ error: "productId is required." }, { status: 400 });
  }
  const data = await listProductReviews(productId);
  return Response.json(data);
}

export async function POST(request: NextRequest) {
  const customer = await getCustomer();
  if (!customer) {
    return Response.json({ error: "Sign in to write a review." }, { status: 401 });
  }

  const body = (await request.json().catch(() => null)) as {
    productId?: string;
    rating?: number;
    title?: string;
    body?: string;
  } | null;

  const productId = body?.productId?.trim() ?? "";
  if (!productId || !(await getShopProduct(productId))) {
    return Response.json({ error: "Product not found." }, { status: 404 });
  }

  try {
    const review = await saveReview({
      productId,
      customerId: customer.id,
      name: customer.name || customer.email.split("@")[0],
      rating: Number(body?.rating),
      title: body?.title ?? "",
      body: body?.body ?? "",
    });
    const data = await listProductReviews(productId);
    return Response.json({ ok: true, review, ...data });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Could not save review.";
    return Response.json({ error: message }, { status: 400 });
  }
}
