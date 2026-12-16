import { clearAdminSession } from "@/backend/auth";

export async function POST() {
  await clearAdminSession();
  return Response.json({ ok: true });
}
