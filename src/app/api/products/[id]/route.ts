import { connection } from "next/server";
import { productDetailPayload } from "@/backend/product-api";

export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> },
) {
  await connection();
  const { id } = await context.params;
  const data = await productDetailPayload(id);
  if (!data) {
    return Response.json({ error: "Product not found." }, { status: 404 });
  }
  return Response.json(data, {
    headers: { "Cache-Control": "no-store" },
  });
}
