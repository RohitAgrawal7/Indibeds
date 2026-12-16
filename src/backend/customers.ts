import { createAdminClient } from "@/lib/supabase/admin";

export type AdminCustomer = {
  id: string;
  userCode: number;
  name: string;
  email: string;
  mobile: string;
  isActive: boolean;
  createdAt: string;
};

type CustomerRow = {
  id: string;
  user_code: number | null;
  name: string | null;
  email: string | null;
  mobile: string | null;
  is_active: boolean | null;
  created_at: string;
};

function mapRow(row: CustomerRow): AdminCustomer {
  return {
    id: row.id,
    userCode: Number(row.user_code ?? 0),
    name: row.name?.trim() || "User",
    email: row.email ?? "",
    mobile: row.mobile ?? "",
    isActive: row.is_active !== false,
    createdAt: row.created_at,
  };
}

export async function listCustomers(): Promise<AdminCustomer[]> {
  const admin = createAdminClient();
  const { data, error } = await admin.rpc("admin_list_customers");

  if (error) {
    // Fallback if RPC not installed yet: direct table read (needs service_role grant)
    const fallback = await admin
      .from("customers")
      .select("id, user_code, name, email, mobile, is_active, created_at")
      .order("user_code", { ascending: false });
    if (fallback.error) throw new Error(error.message);
    return (fallback.data as CustomerRow[] | null)?.map(mapRow) ?? [];
  }

  return (data as CustomerRow[] | null)?.map(mapRow) ?? [];
}

export async function setCustomerActive(id: string, isActive: boolean) {
  const admin = createAdminClient();
  const { data, error } = await admin.rpc("admin_set_customer_active", {
    p_id: id,
    p_is_active: isActive,
  });

  if (error) {
    const fallback = await admin
      .from("customers")
      .update({ is_active: isActive })
      .eq("id", id)
      .select("id, user_code, name, email, mobile, is_active, created_at")
      .single();
    if (fallback.error || !fallback.data) {
      throw new Error(error.message);
    }
    return mapRow(fallback.data as CustomerRow);
  }

  const row = Array.isArray(data) ? data[0] : data;
  if (!row) throw new Error("Could not update user.");
  return mapRow(row as CustomerRow);
}
