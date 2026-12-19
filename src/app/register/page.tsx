import type { Metadata } from "next";
import { Suspense } from "react";
import { redirect } from "next/navigation";
import { UserAuthForm } from "@/components/user-auth-form";
import { getCustomer } from "@/lib/customer-session";

export const metadata: Metadata = {
  title: "Register",
  description: "Create an Indibeds account with your email and password.",
};

export default function RegisterPage() {
  return (
    <Suspense fallback={<div className="wrap section">Opening register…</div>}>
      <RegisterScreen />
    </Suspense>
  );
}

async function RegisterScreen() {
  if (await getCustomer()) redirect("/account");

  return (
    <UserAuthForm mode="register" />
  );
}
