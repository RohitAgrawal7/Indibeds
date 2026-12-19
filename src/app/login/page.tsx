import type { Metadata } from "next";
import { Suspense } from "react";
import { redirect } from "next/navigation";
import { UserAuthForm } from "@/components/user-auth-form";
import { getCustomer } from "@/lib/customer-session";

export const metadata: Metadata = {
  title: "Sign in",
  description: "Sign in to your Indibeds account.",
};

export default function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  return (
    <Suspense fallback={<div className="wrap section">Opening sign in…</div>}>
      <LoginScreen searchParams={searchParams} />
    </Suspense>
  );
}

async function LoginScreen({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const next = (await searchParams).next;
  const safeNext = next && next.startsWith("/") && !next.startsWith("//") ? next : "/account";
  if (await getCustomer()) redirect(safeNext);

  return <UserAuthForm mode="login" nextPath={safeNext} />;
}
