import { Suspense } from "react";
import { redirect } from "next/navigation";
import { isAdminAuthed } from "@/backend/auth";
import { AdminLoginForm } from "@/components/admin-login-form";

export default function AdminLoginPage() {
  return (
    <Suspense fallback={<p className="admin-lead">Opening sign in…</p>}>
      <AdminLogin />
    </Suspense>
  );
}

async function AdminLogin() {
  if (await isAdminAuthed()) redirect("/admin");
  return <AdminLoginForm />;
}
