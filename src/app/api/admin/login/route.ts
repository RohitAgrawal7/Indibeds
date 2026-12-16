import { NextRequest } from "next/server";
import { createAdminSession, verifyAdminLogin } from "@/backend/auth";

export async function POST(request: NextRequest) {
  const body = (await request.json().catch(() => null)) as {
    email?: string;
    password?: string;
  } | null;
  const email = body?.email?.trim() ?? "";
  const password = body?.password ?? "";

  if (!email || !password) {
    return Response.json({ error: "Email and password are required." }, { status: 400 });
  }

  if (!verifyAdminLogin(email, password)) {
    return Response.json({ error: "Wrong email or password." }, { status: 401 });
  }

  await createAdminSession();
  return Response.json({ ok: true });
}
