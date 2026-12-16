import type { Metadata } from "next";
import { Suspense } from "react";
import { redirect } from "next/navigation";
import { getProfile } from "@/backend/profile";
import { Crumbs } from "@/components/blocks";
import { AccountPanel } from "@/components/account-panel";
import { clearCustomerSession, getCustomer } from "@/lib/customer-session";

export const metadata: Metadata = {
  title: "Account",
  description: "Your Indibeds account.",
};

export default function AccountPage() {
  return (
    <Suspense fallback={<div className="wrap section">Opening account…</div>}>
      <AccountScreen />
    </Suspense>
  );
}

async function AccountScreen() {
  const session = await getCustomer();
  if (!session) redirect("/login");

  let profile = null;
  try {
    profile = await getProfile(session.id);
  } catch {
    profile = null;
  }

  if (!profile) {
    await clearCustomerSession();
    redirect("/login");
  }

  return (
    <article className="page-stack">
      <Crumbs items={[{ label: "Account" }]} />
      <AccountPanel
        user={{
          id: profile.id,
          name: profile.name,
          email: profile.email,
          mobile: profile.mobile,
          userCode: profile.userCode,
          createdAt: profile.createdAt,
        }}
      />
    </article>
  );
}
