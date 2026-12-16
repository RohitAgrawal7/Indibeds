import type { Metadata } from "next";
import { Suspense } from "react";
import { redirect } from "next/navigation";
import { Crumbs } from "@/components/blocks";
import { UserAuthForm } from "@/components/user-auth-form";
import { getCustomer } from "@/lib/customer-session";

export const metadata: Metadata = {
  title: "Sign in",
  description: "Sign in to your Indibeds account.",
};

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="wrap section">Opening sign in…</div>}>
      <LoginScreen />
    </Suspense>
  );
}

async function LoginScreen() {
  if (await getCustomer()) redirect("/account");

  return (
    <article className="page-stack">
      <Crumbs items={[{ label: "Sign in" }]} />
      <UserAuthForm mode="login" />
    </article>
  );
}
