import { NextRequest } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createCustomerSession } from "@/lib/customer-session";
import { hashPassword, publicUser, validateRegisterInput } from "@/lib/user-auth";

export async function POST(request: NextRequest) {
  const body = (await request.json().catch(() => null)) as {
    name?: string;
    email?: string;
    password?: string;
    mobile?: string;
  } | null;

  const parsed = validateRegisterInput(body ?? {});
  if ("error" in parsed) {
    return Response.json({ error: parsed.error }, { status: 400 });
  }

  const supabase = await createClient();
  const passwordHash = await hashPassword(parsed.password);
  const { data, error } = await supabase.rpc("register_customer", {
    p_name: parsed.name,
    p_email: parsed.email,
    p_password_hash: passwordHash,
    p_mobile: parsed.mobile,
  });

  if (error) {
    const exists =
      error.message.toLowerCase().includes("email_exists") ||
      error.message.toLowerCase().includes("unique");
    return Response.json(
      {
        error: exists
          ? "That email already has an account. Sign in instead."
          : "Could not create the account. Run the customers SQL in Supabase if this is the first register.",
        code: exists ? "email_exists" : "register_failed",
      },
      { status: exists ? 409 : 400 },
    );
  }

  const row = Array.isArray(data) ? data[0] : data;
  if (!row?.id) {
    return Response.json({ error: "Could not create the account." }, { status: 400 });
  }

  const user = publicUser({
    id: row.id,
    email: row.email,
    name: row.name,
    user_code: row.user_code,
  });
  await createCustomerSession(user);

  return Response.json({ ok: true, needsConfirmation: false, user }, { status: 201 });
}
