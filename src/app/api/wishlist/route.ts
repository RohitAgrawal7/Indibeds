import { NextRequest } from "next/server";
import {
  addWishlistItem,
  listWishlistProductIds,
  removeWishlistItem,
} from "@/backend/wishlist";
import { getCustomer } from "@/lib/customer-session";

export async function GET() {
  const customer = await getCustomer();
  if (!customer) {
    return Response.json({ error: "Sign in to sync wishlist.", productIds: [] }, { status: 401 });
  }

  try {
    const productIds = await listWishlistProductIds(customer.id);
    return Response.json({ productIds });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Could not load wishlist.";
    return Response.json({ error: message, productIds: [] }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  const customer = await getCustomer();
  if (!customer) {
    return Response.json({ error: "Sign in to save wishlist." }, { status: 401 });
  }

  const body = (await request.json().catch(() => null)) as { productId?: string } | null;
  const productId = body?.productId?.trim() ?? "";
  if (!productId) {
    return Response.json({ error: "productId is required." }, { status: 400 });
  }

  try {
    await addWishlistItem(customer.id, productId);
    return Response.json({ ok: true, productId });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Could not save wishlist.";
    return Response.json({ error: message }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  const customer = await getCustomer();
  if (!customer) {
    return Response.json({ error: "Sign in to update wishlist." }, { status: 401 });
  }

  const body = (await request.json().catch(() => null)) as { productId?: string } | null;
  const productId = body?.productId?.trim() ?? "";
  if (!productId) {
    return Response.json({ error: "productId is required." }, { status: 400 });
  }

  try {
    await removeWishlistItem(customer.id, productId);
    return Response.json({ ok: true, productId });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Could not update wishlist.";
    return Response.json({ error: message }, { status: 500 });
  }
}
