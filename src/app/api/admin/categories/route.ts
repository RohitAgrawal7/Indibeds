import { revalidateTag } from "next/cache";
import { NextRequest } from "next/server";
import { isAdminAuthed } from "@/backend/auth";
import { createCategory, getCategoryTree, listCategories } from "@/backend/categories";
import { CATEGORIES_TAG } from "@/backend/tags";
import type { CategoryInput } from "@/backend/types";

export async function GET(request: NextRequest) {
  const ok = await isAdminAuthed();
  if (!ok) return Response.json({ error: "Sign in required." }, { status: 401 });
  const tree = request.nextUrl.searchParams.get("tree") === "1";
  const data = tree ? await getCategoryTree() : await listCategories();
  return Response.json({ data });
}

export async function POST(request: NextRequest) {
  const ok = await isAdminAuthed();
  if (!ok) return Response.json({ error: "Sign in required." }, { status: 401 });
  const body = (await request.json().catch(() => null)) as CategoryInput | null;
  if (!body) return Response.json({ error: "Invalid body." }, { status: 400 });
  try {
    const data = await createCategory(body);
    revalidateTag(CATEGORIES_TAG, { expire: 0 });
    return Response.json({ data }, { status: 201 });
  } catch (error) {
    return Response.json(
      { error: error instanceof Error ? error.message : "Could not save." },
      { status: 400 },
    );
  }
}
