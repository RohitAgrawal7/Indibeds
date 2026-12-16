import { NextRequest } from "next/server";
import { attachRazorpayOrderId, getOrder } from "@/backend/orders";
import {
  createRazorpayOrder,
  razorpayConfigured,
  razorpayKeyId,
  toPaise,
} from "@/lib/razorpay";

export async function POST(request: NextRequest) {
  if (!razorpayConfigured()) {
    return Response.json(
      {
        error:
          "Razorpay keys missing. Add NEXT_PUBLIC_RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET in .env.local.",
        code: "missing_razorpay_credentials",
      },
      { status: 500 },
    );
  }

  const body = (await request.json().catch(() => null)) as {
    orderId?: string;
    orderCode?: string;
  } | null;

  const idOrCode = body?.orderId?.trim() || body?.orderCode?.trim() || "";
  if (!idOrCode) {
    return Response.json({ error: "orderId is required." }, { status: 400 });
  }

  try {
    const order = await getOrder(idOrCode);
    if (!order) return Response.json({ error: "Order not found." }, { status: 404 });
    if (order.paymentStatus === "paid") {
      return Response.json({ error: "Order is already paid." }, { status: 409 });
    }

    const razorpayOrder = await createRazorpayOrder({
      amountRupees: order.total,
      receipt: order.orderCode,
      notes: {
        order_id: order.id,
        order_code: order.orderCode,
      },
    });

    await attachRazorpayOrderId(order.id, razorpayOrder.id, order.total);

    return Response.json({
      ok: true,
      keyId: razorpayKeyId(),
      razorpayOrderId: razorpayOrder.id,
      amount: toPaise(order.total),
      currency: "INR",
      order: {
        id: order.id,
        orderCode: order.orderCode,
        total: order.total,
        name: `${order.firstName} ${order.lastName}`.trim(),
        email: order.email,
        phone: order.phone,
      },
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Could not start Razorpay.";
    return Response.json({ error: message }, { status: 500 });
  }
}
