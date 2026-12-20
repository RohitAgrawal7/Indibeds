import { NextRequest } from "next/server";
import { revalidateTag } from "next/cache";
import { isAdminAuthed } from "@/backend/auth";
import { getOrder, updateOrderStatus } from "@/backend/orders";
import { PRODUCTS_TAG } from "@/backend/tags";

type Ctx = { params: Promise<{ id: string }> };

export async function GET(_request: NextRequest, context: Ctx) {
  const { id } = await context.params;
  try {
    const order = await getOrder(id);
    if (!order) return Response.json({ error: "Order not found." }, { status: 404 });
    return Response.json({ order });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Could not load order.";
    return Response.json({ error: message }, { status: 500 });
  }
}

export async function PATCH(request: NextRequest, context: Ctx) {
  if (!(await isAdminAuthed())) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  const body = (await request.json().catch(() => null)) as { status?: string } | null;
  const status = body?.status?.trim() ?? "";
  if (!status) {
    return Response.json({ error: "status is required." }, { status: 400 });
  }

  try {
    const order = await updateOrderStatus(id, status);
    revalidateTag(PRODUCTS_TAG, { expire: 0 });
    return Response.json({ ok: true, order });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Could not update order.";
    const lower = message.toLowerCase();
    if (lower.includes("order_not_found")) {
      return Response.json({ error: "Order not found." }, { status: 404 });
    }
    if (lower.includes("invalid_status")) {
      return Response.json({ error: "Invalid status." }, { status: 400 });
    }
    return Response.json({ error: message }, { status: 500 });
  }
}
