import { createAdminClient } from "@/lib/supabase/admin";

export type CustomerProfile = {
  id: string;
  userCode: number;
  name: string;
  email: string;
  mobile: string;
  isActive: boolean;
  createdAt: string;
};

type ProfileRow = {
  id: string;
  user_code: number | null;
  name: string | null;
  email: string | null;
  mobile: string | null;
  is_active: boolean | null;
  created_at: string;
};

function mapRow(row: ProfileRow): CustomerProfile {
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

function firstRow(data: unknown): ProfileRow | null {
  if (Array.isArray(data)) return (data[0] as ProfileRow) ?? null;
  return (data as ProfileRow) ?? null;
}

export async function getProfile(customerId: string): Promise<CustomerProfile | null> {
  const admin = createAdminClient();
  const { data, error } = await admin.rpc("profile_get", {
    p_customer_id: customerId,
  });

  if (error) {
    const fallback = await admin
      .from("customers")
      .select("id, user_code, name, email, mobile, is_active, created_at")
      .eq("id", customerId)
      .maybeSingle();
    if (fallback.error) throw new Error(error.message);
    return fallback.data ? mapRow(fallback.data as ProfileRow) : null;
  }

  const row = firstRow(data);
  return row ? mapRow(row) : null;
}

export async function updateProfile(
  customerId: string,
  input: {
    name: string;
    email: string;
    mobile?: string;
    passwordHash?: string | null;
  },
): Promise<CustomerProfile> {
  const admin = createAdminClient();
  const { data, error } = await admin.rpc("profile_update", {
    p_customer_id: customerId,
    p_name: input.name,
    p_email: input.email,
    p_mobile: input.mobile ?? null,
    p_password_hash: input.passwordHash ?? null,
  });

  if (error) throw new Error(error.message);

  const row = firstRow(data);
  if (!row) throw new Error("Could not update profile.");
  return mapRow(row);
}

export async function deleteProfile(customerId: string) {
  const admin = createAdminClient();
  const { error } = await admin.rpc("profile_delete", {
    p_customer_id: customerId,
  });

  if (error) {
    const fallback = await admin.from("customers").delete().eq("id", customerId);
    if (fallback.error) throw new Error(error.message);
  }
}
