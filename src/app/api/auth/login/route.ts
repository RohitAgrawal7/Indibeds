import { NextRequest } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createCustomerSession } from "@/lib/customer-session";
import { publicUser, validateLoginInput, verifyPasswordHash } from "@/lib/user-auth";

export async function POST(request: NextRequest) {
  const body = (await request.json().catch(() => null)) as {
    email?: string;
    password?: string;
  } | null;

  const parsed = validateLoginInput(body ?? {});
  if ("error" in parsed) {
    return Response.json({ error: parsed.error }, { status: 400 });
  }

  const supabase = await createClient();
  const { data, error } = await supabase.rpc("lookup_customer", {
    p_email: parsed.email,
  });

  const row = Array.isArray(data) ? data[0] : data;
  if (error || !row?.password_hash) {
    return Response.json({ error: "Wrong email or password." }, { status: 401 });
  }

  const ok = await verifyPasswordHash(parsed.password, row.password_hash);
  if (!ok) {
    return Response.json({ error: "Wrong email or password." }, { status: 401 });
  }

  const user = publicUser({
    id: row.id,
    email: row.email,
    name: row.name,
    user_code: row.user_code,
  });
  await createCustomerSession(user);

  return Response.json({ ok: true, user });
}
