import { getPublishedCategoryTree } from "@/backend/categories";

export async function GET() {
  const data = await getPublishedCategoryTree();
  return Response.json({ data });
}
