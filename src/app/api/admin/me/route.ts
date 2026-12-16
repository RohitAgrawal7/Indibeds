import { adminEmail, isAdminAuthed } from "@/backend/auth";

export async function GET() {
  const ok = await isAdminAuthed();
  if (!ok) return Response.json({ authed: false }, { status: 401 });
  return Response.json({ authed: true, email: adminEmail() });
}
