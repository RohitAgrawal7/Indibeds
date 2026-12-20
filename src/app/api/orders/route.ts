import { NextRequest } from "next/server";
import { revalidateTag } from "next/cache";
import { isAdminAuthed } from "@/backend/auth";
import { createOrder, listOrders } from "@/backend/orders";
import { PRODUCTS_TAG } from "@/backend/tags";
import { getCustomer } from "@/lib/customer-session";
import { draftDisplayName, emptyDraft, type Draft } from "@/lib/types";
import { normalizePhone, validateDraft } from "@/lib/validators";

function paymentLabel(draft: Draft) {
  if (draft.payment === "cod") return "Cash on delivery";
  return "Online · Razorpay (awaiting payment)";
}

export async function GET() {
  if (!(await isAdminAuthed())) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const data = await listOrders();
    return Response.json({ data });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Could not load orders.";
    return Response.json({ error: message }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  const body = (await request.json().catch(() => null)) as {
    draft?: Partial<Draft>;
    subtotal?: number;
    shipping?: number;
    total?: number;
    items?: Array<{
      productId?: string;
      productName?: string;
      sizeLabel?: string;
      colorName?: string;
      qty?: number;
      unitPrice?: number;
      lineTotal?: number;
      image?: string;
    }>;
  } | null;

  const draft: Draft = { ...emptyDraft, ...(body?.draft ?? {}) };
  draft.phone = normalizePhone(draft.phone);
  draft.name = draftDisplayName(draft);

  const errors = validateDraft(draft);
  if (Object.keys(errors).length) {
    return Response.json({ error: "Fix the checkout details.", fields: errors }, { status: 400 });
  }

  const items = (body?.items ?? [])
    .map((item) => ({
      productId: String(item.productId ?? "").trim(),
      productName: String(item.productName ?? "").trim() || "Item",
      sizeLabel: String(item.sizeLabel ?? "").trim(),
      colorName: String(item.colorName ?? "").trim(),
      qty: Math.max(1, Math.floor(Number(item.qty) || 1)),
      unitPrice: Math.max(0, Number(item.unitPrice) || 0),
      lineTotal: Math.max(0, Number(item.lineTotal) || 0),
      image: String(item.image ?? "").trim(),
    }))
    .filter((item) => item.productName);

  if (!items.length) {
    return Response.json({ error: "Bag is empty." }, { status: 400 });
  }

  const customer = await getCustomer();

  try {
    const order = await createOrder({
      customerId: customer?.id ?? null,
      draft,
      paymentLabel: paymentLabel(draft),
      subtotal: Math.max(0, Number(body?.subtotal) || 0),
      shipping: Math.max(0, Number(body?.shipping) || 0),
      total: Math.max(0, Number(body?.total) || 0),
      items,
    });
    revalidateTag(PRODUCTS_TAG, { expire: 0 });
    return Response.json({ ok: true, order }, { status: 201 });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Could not place order.";
    return Response.json(
      {
        error:
          message.includes("Could not find the function") || message.includes("schema cache")
            ? "Orders table missing. Run supabase/migrations/20261214000009_orders.sql in SQL Editor."
            : message,
      },
      { status: 500 },
    );
  }
}
