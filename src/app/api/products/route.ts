import { connection } from "next/server";
import { productListPayload } from "@/backend/product-api";

export async function GET() {
  await connection();
  const data = await productListPayload();
  return Response.json(data, {
    headers: { "Cache-Control": "no-store" },
  });
}
