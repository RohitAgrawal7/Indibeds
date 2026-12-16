import { NextRequest } from "next/server";
import { isAdminAuthed } from "@/backend/auth";
import { listCustomers, setCustomerActive } from "@/backend/customers";

export async function GET() {
  if (!(await isAdminAuthed())) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const data = await listCustomers();
    return Response.json({ data });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Could not load users.";
    return Response.json({ error: message }, { status: 500 });
  }
}

export async function PATCH(request: NextRequest) {
  if (!(await isAdminAuthed())) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = (await request.json().catch(() => null)) as {
    id?: string;
    isActive?: boolean;
  } | null;

  if (!body?.id || typeof body.isActive !== "boolean") {
    return Response.json({ error: "id and isActive are required." }, { status: 400 });
  }

  try {
    const data = await setCustomerActive(body.id, body.isActive);
    return Response.json({ data });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Could not update user.";
    return Response.json({ error: message }, { status: 500 });
  }
}
