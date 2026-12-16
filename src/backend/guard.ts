import { redirect } from "next/navigation";
import { isAdminAuthed } from "@/backend/auth";

export async function requireAdmin() {
  if (!(await isAdminAuthed())) redirect("/admin/login");
}
