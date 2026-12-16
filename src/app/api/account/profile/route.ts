import { NextRequest } from "next/server";
import { deleteProfile, getProfile, updateProfile } from "@/backend/profile";
import {
  clearCustomerSession,
  createCustomerSession,
  getCustomer,
} from "@/lib/customer-session";
import {
  hashPassword,
  publicUser,
  validateProfileUpdateInput,
} from "@/lib/user-auth";

export async function GET() {
  const session = await getCustomer();
  if (!session) {
    return Response.json({ error: "Sign in required." }, { status: 401 });
  }

  try {
    const profile = await getProfile(session.id);
    if (!profile) {
      await clearCustomerSession();
      return Response.json({ error: "Account not found." }, { status: 404 });
    }
    return Response.json({
      user: {
        id: profile.id,
        userCode: profile.userCode,
        name: profile.name,
        email: profile.email,
        mobile: profile.mobile,
        createdAt: profile.createdAt,
      },
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Could not load profile.";
    return Response.json({ error: message }, { status: 500 });
  }
}

export async function PATCH(request: NextRequest) {
  const session = await getCustomer();
  if (!session) {
    return Response.json({ error: "Sign in required." }, { status: 401 });
  }

  const body = (await request.json().catch(() => null)) as {
    name?: string;
    email?: string;
    mobile?: string;
    password?: string;
  } | null;

  const parsed = validateProfileUpdateInput(body ?? {});
  if ("error" in parsed) {
    return Response.json({ error: parsed.error }, { status: 400 });
  }

  try {
    const passwordHash = parsed.password ? await hashPassword(parsed.password) : null;
    const profile = await updateProfile(session.id, {
      name: parsed.name,
      email: parsed.email,
      mobile: parsed.mobile,
      passwordHash,
    });

    const user = publicUser({
      id: profile.id,
      email: profile.email,
      name: profile.name,
      userCode: profile.userCode,
    });
    await createCustomerSession(user);

    return Response.json({
      ok: true,
      user: {
        ...user,
        mobile: profile.mobile,
        createdAt: profile.createdAt,
      },
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Could not update profile.";
    const lower = message.toLowerCase();
    if (lower.includes("email_exists")) {
      return Response.json(
        { error: "That email already has an account.", code: "email_exists" },
        { status: 409 },
      );
    }
    if (lower.includes("invalid_name")) {
      return Response.json({ error: "Enter your name." }, { status: 400 });
    }
    if (lower.includes("invalid_email")) {
      return Response.json({ error: "Enter a valid email." }, { status: 400 });
    }
    return Response.json({ error: message }, { status: 500 });
  }
}

export async function DELETE() {
  const session = await getCustomer();
  if (!session) {
    return Response.json({ error: "Sign in required." }, { status: 401 });
  }

  try {
    await deleteProfile(session.id);
    await clearCustomerSession();
    return Response.json({ ok: true });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Could not delete account.";
    return Response.json({ error: message }, { status: 500 });
  }
}
