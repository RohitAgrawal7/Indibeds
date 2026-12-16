import { createHmac, timingSafeEqual } from "node:crypto";

export function razorpayKeyId() {
  return process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID?.trim() || "";
}

export function razorpayKeySecret() {
  return process.env.RAZORPAY_KEY_SECRET?.trim() || "";
}

export function razorpayConfigured() {
  return Boolean(razorpayKeyId() && razorpayKeySecret());
}

function authHeader() {
  const id = razorpayKeyId();
  const secret = razorpayKeySecret();
  if (!id || !secret) throw new Error("missing_razorpay_credentials");
  return `Basic ${Buffer.from(`${id}:${secret}`).toString("base64")}`;
}

export type RazorpayOrder = {
  id: string;
  amount: number;
  currency: string;
  receipt: string | null;
  status: string;
};

/** Amount in INR rupees → paise for Razorpay. */
export function toPaise(rupees: number) {
  return Math.max(100, Math.round(rupees * 100));
}

export async function createRazorpayOrder(input: {
  amountRupees: number;
  receipt: string;
  notes?: Record<string, string>;
}): Promise<RazorpayOrder> {
  const response = await fetch("https://api.razorpay.com/v1/orders", {
    method: "POST",
    headers: {
      Authorization: authHeader(),
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      amount: toPaise(input.amountRupees),
      currency: "INR",
      receipt: input.receipt.slice(0, 40),
      notes: input.notes ?? {},
    }),
  });

  const payload = (await response.json().catch(() => null)) as
    | RazorpayOrder
    | { error?: { description?: string } }
    | null;

  if (!response.ok) {
    const message =
      payload && "error" in payload
        ? payload.error?.description || "Razorpay order failed."
        : "Razorpay order failed.";
    throw new Error(message);
  }

  return payload as RazorpayOrder;
}

export function verifyRazorpaySignature(input: {
  razorpayOrderId: string;
  razorpayPaymentId: string;
  razorpaySignature: string;
}) {
  const secret = razorpayKeySecret();
  if (!secret) return false;
  const body = `${input.razorpayOrderId}|${input.razorpayPaymentId}`;
  const expected = createHmac("sha256", secret).update(body).digest("hex");
  try {
    return timingSafeEqual(
      Buffer.from(expected, "utf8"),
      Buffer.from(input.razorpaySignature, "utf8"),
    );
  } catch {
    return false;
  }
}
