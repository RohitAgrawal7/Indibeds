import { createAdminClient } from "@/lib/supabase/admin";

export async function listWishlistProductIds(customerId: string) {
  const admin = createAdminClient();
  const { data, error } = await admin.rpc("wishlist_list", {
    p_customer_id: customerId,
  });

  if (error) {
    const fallback = await admin
      .from("wishlist_items")
      .select("product_id")
      .eq("customer_id", customerId)
      .order("created_at", { ascending: false });
    if (fallback.error) throw new Error(error.message);
    return (fallback.data ?? []).map((row) => String(row.product_id));
  }

  return (Array.isArray(data) ? data : []).map((row: { product_id: string }) =>
    String(row.product_id),
  );
}

export async function addWishlistItem(customerId: string, productId: string) {
  const admin = createAdminClient();
  const { error } = await admin.rpc("wishlist_add", {
    p_customer_id: customerId,
    p_product_id: productId,
  });

  if (error) {
    const fallback = await admin.from("wishlist_items").upsert(
      { customer_id: customerId, product_id: productId },
      { onConflict: "customer_id,product_id" },
    );
    if (fallback.error) throw new Error(error.message);
  }
}

export async function removeWishlistItem(customerId: string, productId: string) {
  const admin = createAdminClient();
  const { error } = await admin.rpc("wishlist_remove", {
    p_customer_id: customerId,
    p_product_id: productId,
  });

  if (error) {
    const fallback = await admin
      .from("wishlist_items")
      .delete()
      .eq("customer_id", customerId)
      .eq("product_id", productId);
    if (fallback.error) throw new Error(error.message);
  }
}
