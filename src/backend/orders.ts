import { createAdminClient } from "@/lib/supabase/admin";
import { reserveProductStock, restoreProductStock } from "@/backend/products";
import type { Draft } from "@/lib/types";

export type OrderItemInput = {
  productId: string;
  productName: string;
  sizeLabel: string;
  colorName: string;
  qty: number;
  unitPrice: number;
  lineTotal: number;
  image?: string;
};

export type CreateOrderInput = {
  customerId?: string | null;
  draft: Draft;
  paymentLabel: string;
  subtotal: number;
  shipping: number;
  total: number;
  items: OrderItemInput[];
};

export type ShopOrder = {
  id: string;
  orderCode: string;
  status: string;
  paymentMethod: string;
  paymentChannel: string;
  paymentLabel: string;
  paymentStatus: string;
  razorpayOrderId: string | null;
  razorpayPaymentId: string | null;
  subtotal: number;
  shipping: number;
  total: number;
  promo: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  landmark: string;
  country: string;
  state: string;
  city: string;
  pincode: string;
  createdAt: string;
  items: Array<{
    id: string;
    productId: string;
    productName: string;
    sizeLabel: string;
    colorName: string;
    qty: number;
    unitPrice: number;
    lineTotal: number;
    image: string;
  }>;
};

type OrderRow = {
  id: string;
  order_code: string;
  status: string;
  payment_method: string;
  payment_channel: string;
  payment_label: string;
  payment_status?: string | null;
  razorpay_order_id?: string | null;
  razorpay_payment_id?: string | null;
  razorpay_signature?: string | null;
  subtotal: number | string;
  shipping: number | string;
  total: number | string;
  promo: string | null;
  first_name: string | null;
  last_name: string | null;
  email: string | null;
  phone: string | null;
  address: string | null;
  landmark: string | null;
  country: string | null;
  state: string | null;
  city: string | null;
  pincode: string | null;
  created_at: string;
};

type ItemRow = {
  id: string;
  product_id: string | null;
  product_name: string;
  size_label: string | null;
  color_name: string | null;
  qty: number;
  unit_price: number | string;
  line_total: number | string;
  image: string | null;
};

function mapOrder(order: OrderRow, items: ItemRow[] = []): ShopOrder {
  return {
    id: order.id,
    orderCode: order.order_code,
    status: order.status,
    paymentMethod: order.payment_method,
    paymentChannel: order.payment_channel,
    paymentLabel: order.payment_label,
    paymentStatus: order.payment_status ?? "unpaid",
    razorpayOrderId: order.razorpay_order_id ?? null,
    razorpayPaymentId: order.razorpay_payment_id ?? null,
    subtotal: Number(order.subtotal),
    shipping: Number(order.shipping),
    total: Number(order.total),
    promo: order.promo ?? "",
    firstName: order.first_name ?? "",
    lastName: order.last_name ?? "",
    email: order.email ?? "",
    phone: order.phone ?? "",
    address: order.address ?? "",
    landmark: order.landmark ?? "",
    country: order.country ?? "India",
    state: order.state ?? "",
    city: order.city ?? "",
    pincode: order.pincode ?? "",
    createdAt: order.created_at,
    items: items.map((item) => ({
      id: item.id,
      productId: item.product_id ?? "",
      productName: item.product_name,
      sizeLabel: item.size_label ?? "",
      colorName: item.color_name ?? "",
      qty: item.qty,
      unitPrice: Number(item.unit_price),
      lineTotal: Number(item.line_total),
      image: item.image ?? "",
    })),
  };
}

export async function createOrder(input: CreateOrderInput): Promise<ShopOrder> {
  if (!input.items.length) throw new Error("Bag is empty.");

  const admin = createAdminClient();
  const stockItems = input.items.map((item) => ({
    productId: item.productId,
    qty: item.qty,
  }));
  const payload = {
    customer_id: input.customerId ?? null,
    status: "pending",
    payment_method: input.draft.payment,
    payment_channel: input.draft.channel,
    payment_label: input.paymentLabel,
    subtotal: input.subtotal,
    shipping: input.shipping,
    total: input.total,
    promo: input.draft.promo ?? "",
    first_name: input.draft.firstName,
    last_name: input.draft.lastName,
    email: input.draft.email,
    phone: input.draft.phone,
    address: input.draft.address,
    landmark: input.draft.landmark,
    country: input.draft.country || "India",
    state: input.draft.state,
    city: input.draft.city,
    pincode: input.draft.pincode,
    billing_same: input.draft.billingSame,
    items: input.items.map((item) => ({
      product_id: item.productId,
      product_name: item.productName,
      size_label: item.sizeLabel,
      color_name: item.colorName,
      qty: item.qty,
      unit_price: item.unitPrice,
      line_total: item.lineTotal,
      image: item.image ?? "",
    })),
  };

  await reserveProductStock(stockItems);
  const { data, error } = await admin.rpc("create_shop_order", { payload });
  if (error) {
    try {
      await restoreProductStock(stockItems);
    } catch (restoreError) {
      throw new Error(
        `Order failed (${error.message}) and inventory rollback failed: ${restoreError instanceof Error ? restoreError.message : "unknown error"}`,
      );
    }
    throw new Error(error.message);
  }

  const body = data as { order?: OrderRow; items?: ItemRow[] };
  if (!body?.order) throw new Error("Could not create order.");
  return mapOrder(body.order, body.items ?? []);
}

export async function listOrders(limit = 50): Promise<ShopOrder[]> {
  const admin = createAdminClient();
  const { data, error } = await admin
    .from("orders")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(limit);
  if (error) throw new Error(error.message);

  const orders = (data as OrderRow[] | null) ?? [];
  if (!orders.length) return [];

  const ids = orders.map((row) => row.id);
  const { data: items, error: itemsError } = await admin
    .from("order_items")
    .select("*")
    .in("order_id", ids);
  if (itemsError) throw new Error(itemsError.message);

  const byOrder = new Map<string, ItemRow[]>();
  for (const item of (items as Array<ItemRow & { order_id: string }>) ?? []) {
    const list = byOrder.get(item.order_id) ?? [];
    list.push(item);
    byOrder.set(item.order_id, list);
  }

  return orders.map((order) => mapOrder(order, byOrder.get(order.id) ?? []));
}

export async function listCustomerOrders(input: {
  customerId: string;
  email?: string;
}): Promise<ShopOrder[]> {
  const admin = createAdminClient();
  const email = input.email?.trim().toLowerCase() ?? "";

  const byCustomer = await admin
    .from("orders")
    .select("*")
    .eq("customer_id", input.customerId)
    .order("created_at", { ascending: false })
    .limit(50);
  if (byCustomer.error) throw new Error(byCustomer.error.message);

  let rows = (byCustomer.data as OrderRow[] | null) ?? [];

  if (email) {
    const byEmail = await admin
      .from("orders")
      .select("*")
      .ilike("email", email)
      .order("created_at", { ascending: false })
      .limit(50);
    if (byEmail.error) throw new Error(byEmail.error.message);
    const seen = new Set(rows.map((row) => row.id));
    for (const row of (byEmail.data as OrderRow[] | null) ?? []) {
      if (!seen.has(row.id)) rows.push(row);
    }
    rows.sort((a, b) => b.created_at.localeCompare(a.created_at));
  }

  if (!rows.length) return [];

  const ids = rows.map((row) => row.id);
  const { data: items, error: itemsError } = await admin
    .from("order_items")
    .select("*")
    .in("order_id", ids);
  if (itemsError) throw new Error(itemsError.message);

  const byOrder = new Map<string, ItemRow[]>();
  for (const item of (items as Array<ItemRow & { order_id: string }>) ?? []) {
    const list = byOrder.get(item.order_id) ?? [];
    list.push(item);
    byOrder.set(item.order_id, list);
  }

  return rows.map((order) => mapOrder(order, byOrder.get(order.id) ?? []));
}

export async function getOrder(idOrCode: string): Promise<ShopOrder | null> {
  const admin = createAdminClient();
  const byId = await admin.from("orders").select("*").eq("id", idOrCode).maybeSingle();
  let order = byId.data as OrderRow | null;
  if (!order) {
    const byCode = await admin.from("orders").select("*").eq("order_code", idOrCode).maybeSingle();
    if (byCode.error) throw new Error(byCode.error.message);
    order = byCode.data as OrderRow | null;
  } else if (byId.error) {
    throw new Error(byId.error.message);
  }
  if (!order) return null;

  const { data: items, error } = await admin
    .from("order_items")
    .select("*")
    .eq("order_id", order.id);
  if (error) throw new Error(error.message);
  return mapOrder(order, (items as ItemRow[]) ?? []);
}

export async function updateOrderStatus(id: string, status: string): Promise<ShopOrder> {
  const existing = await getOrder(id);
  const restoreItems = Boolean(
    existing && status === "cancelled" && existing.status !== "cancelled",
  );
  const reserveItems = Boolean(
    existing && existing.status === "cancelled" && status !== "cancelled",
  );
  const stockItems = (existing?.items ?? []).map((item) => ({
    productId: item.productId,
    qty: item.qty,
  }));
  if (restoreItems) await restoreProductStock(stockItems);
  if (reserveItems) await reserveProductStock(stockItems);

  const admin = createAdminClient();
  const { data, error } = await admin.rpc("update_order_status", {
    p_order_id: id,
    p_status: status,
  });
  if (error) {
    try {
      if (restoreItems) await reserveProductStock(stockItems);
      if (reserveItems) await restoreProductStock(stockItems);
    } catch (rollbackError) {
      throw new Error(
        `Order status update failed (${error.message}) and inventory rollback failed: ${rollbackError instanceof Error ? rollbackError.message : "unknown error"}`,
      );
    }
    throw new Error(error.message);
  }
  const order = data as OrderRow;
  return (await getOrder(order.id)) ?? mapOrder(order, []);
}

export async function attachRazorpayOrderId(
  orderId: string,
  razorpayOrderId: string,
  amount: number,
) {
  const admin = createAdminClient();
  const { data, error } = await admin
    .from("orders")
    .update({
      razorpay_order_id: razorpayOrderId,
      payment_status: "unpaid",
      payment_method: "online",
      payment_label: "Online · Razorpay (awaiting payment)",
    })
    .eq("id", orderId)
    .select("*")
    .single();
  if (error || !data) throw new Error(error?.message ?? "Could not attach Razorpay order.");

  const { error: payError } = await admin.from("payments").upsert(
    {
      order_id: orderId,
      provider: "razorpay",
      razorpay_order_id: razorpayOrderId,
      amount,
      currency: "INR",
      status: "created",
    },
    { onConflict: "razorpay_order_id" },
  );
  if (payError) {
    throw new Error(
      payError.message.includes("schema cache") || payError.message.includes("Could not find")
        ? "Payments table missing. Run supabase/migrations/20261214000010_razorpay.sql in SQL Editor."
        : payError.message,
    );
  }

  return mapOrder(data as OrderRow, []);
}

export async function getOrderByRazorpayOrderId(razorpayOrderId: string) {
  const admin = createAdminClient();
  const { data, error } = await admin
    .from("orders")
    .select("*")
    .eq("razorpay_order_id", razorpayOrderId)
    .maybeSingle();
  if (error) throw new Error(error.message);
  if (!data) return null;
  return getOrder((data as OrderRow).id);
}

export async function markOrderPaid(input: {
  orderId: string;
  razorpayOrderId: string;
  razorpayPaymentId: string;
  razorpaySignature: string;
}) {
  const admin = createAdminClient();
  const { data, error } = await admin
    .from("orders")
    .update({
      razorpay_order_id: input.razorpayOrderId,
      razorpay_payment_id: input.razorpayPaymentId,
      razorpay_signature: input.razorpaySignature,
      payment_status: "paid",
      status: "confirmed",
      payment_label: "Online · Razorpay (paid)",
    })
    .eq("id", input.orderId)
    .select("*")
    .single();
  if (error || !data) throw new Error(error?.message ?? "Could not mark order paid.");

  const { error: payError } = await admin
    .from("payments")
    .update({
      razorpay_payment_id: input.razorpayPaymentId,
      razorpay_signature: input.razorpaySignature,
      status: "paid",
    })
    .eq("razorpay_order_id", input.razorpayOrderId);
  if (payError) {
    throw new Error(
      payError.message.includes("schema cache") || payError.message.includes("Could not find")
        ? "Payments table missing. Run supabase/migrations/20261214000010_razorpay.sql in SQL Editor."
        : payError.message,
    );
  }

  return getOrder(input.orderId);
}
