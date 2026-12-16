import { revalidateTag } from "next/cache";
import { NextRequest } from "next/server";
import { isAdminAuthed } from "@/backend/auth";
import { deleteProduct, getStoredProduct, updateProduct } from "@/backend/products";
import { PRODUCTS_TAG } from "@/backend/tags";
import type { CatalogProductInput } from "@/backend/types";

export async function GET(
  _request: NextRequest,
  ctx: { params: Promise<{ id: string }> },
) {
  const ok = await isAdminAuthed();
  if (!ok) return Response.json({ error: "Sign in required." }, { status: 401 });
  const { id } = await ctx.params;
  const data = await getStoredProduct(id);
  if (!data) return Response.json({ error: "Product not found." }, { status: 404 });
  return Response.json({ data });
}

export async function PATCH(
  request: NextRequest,
  ctx: { params: Promise<{ id: string }> },
) {
  const ok = await isAdminAuthed();
  if (!ok) return Response.json({ error: "Sign in required." }, { status: 401 });
  const { id } = await ctx.params;
  const body = (await request.json().catch(() => null)) as CatalogProductInput | null;
  if (!body) return Response.json({ error: "Invalid body." }, { status: 400 });
  try {
    const data = await updateProduct(id, body);
    revalidateTag(PRODUCTS_TAG, { expire: 0 });
    return Response.json({ data });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Could not update.";
    const status = message === "Product not found." ? 404 : 400;
    return Response.json({ error: message }, { status });
  }
}

export async function DELETE(
  _request: NextRequest,
  ctx: { params: Promise<{ id: string }> },
) {
  const ok = await isAdminAuthed();
  if (!ok) return Response.json({ error: "Sign in required." }, { status: 401 });
  const { id } = await ctx.params;
  try {
    await deleteProduct(id);
    revalidateTag(PRODUCTS_TAG, { expire: 0 });
    return Response.json({ ok: true });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Could not delete.";
    const status = message === "Product not found." ? 404 : 400;
    return Response.json({ error: message }, { status });
  }
}