import { NextRequest } from "next/server";
import { getOrderByRazorpayOrderId, markOrderPaid } from "@/backend/orders";
import { razorpayConfigured, verifyRazorpaySignature } from "@/lib/razorpay";

export async function POST(request: NextRequest) {
  if (!razorpayConfigured()) {
    return Response.json(
      {
        error:
          "Razorpay keys missing. Add NEXT_PUBLIC_RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET in .env.local.",
      },
      { status: 500 },
    );
  }

  const body = (await request.json().catch(() => null)) as {
    razorpay_order_id?: string;
    razorpay_payment_id?: string;
    razorpay_signature?: string;
  } | null;

  const razorpayOrderId = body?.razorpay_order_id?.trim() ?? "";
  const razorpayPaymentId = body?.razorpay_payment_id?.trim() ?? "";
  const razorpaySignature = body?.razorpay_signature?.trim() ?? "";

  if (!razorpayOrderId || !razorpayPaymentId || !razorpaySignature) {
    return Response.json({ error: "Missing Razorpay payment fields." }, { status: 400 });
  }

  try {
    const order = await getOrderByRazorpayOrderId(razorpayOrderId);
    if (!order || !order.razorpayOrderId) {
      return Response.json({ error: "Order not found for this payment." }, { status: 404 });
    }

    const ok = verifyRazorpaySignature({
      razorpayOrderId: order.razorpayOrderId,
      razorpayPaymentId,
      razorpaySignature,
    });

    if (!ok) {
      return Response.json({ error: "Payment signature invalid." }, { status: 400 });
    }

    const paid = await markOrderPaid({
      orderId: order.id,
      razorpayOrderId: order.razorpayOrderId,
      razorpayPaymentId,
      razorpaySignature,
    });

    return Response.json({ ok: true, order: paid });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Could not verify payment.";
    return Response.json({ error: message }, { status: 500 });
  }
}
