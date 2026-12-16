import { revalidateTag } from "next/cache";
import { NextRequest } from "next/server";
import { isAdminAuthed } from "@/backend/auth";
import { createProduct, listProducts } from "@/backend/products";
import { PRODUCTS_TAG } from "@/backend/tags";
import type { CatalogProductInput } from "@/backend/types";

export async function GET() {
  const ok = await isAdminAuthed();
  if (!ok) return Response.json({ error: "Sign in required." }, { status: 401 });
  const data = await listProducts();
  return Response.json({ data });
}

export async function POST(request: NextRequest) {
  const ok = await isAdminAuthed();
  if (!ok) return Response.json({ error: "Sign in required." }, { status: 401 });
  const body = (await request.json().catch(() => null)) as CatalogProductInput | null;
  if (!body) return Response.json({ error: "Invalid body." }, { status: 400 });
  try {
    const data = await createProduct(body);
    revalidateTag(PRODUCTS_TAG, { expire: 0 });
    return Response.json({ data }, { status: 201 });
  } catch (error) {
    return Response.json(
      { error: error instanceof Error ? error.message : "Could not save." },
      { status: 400 },
    );
  }
}
