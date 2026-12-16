import { Suspense } from "react";
import { listCustomers } from "@/backend/customers";
import { requireAdmin } from "@/backend/guard";
import { UsersManager } from "@/components/users-manager";

export default function AdminUsersPage() {
  return (
    <Suspense fallback={<p className="admin-lead">Loading users…</p>}>
      <AdminUsers />
    </Suspense>
  );
}

async function AdminUsers() {
  await requireAdmin();

  let users: Awaited<ReturnType<typeof listCustomers>> = [];
  let loadError: string | null = null;
  try {
    users = await listCustomers();
  } catch (error) {
    loadError =
      error instanceof Error
        ? error.message
        : "Could not load users from Supabase.";
  }

  return (
    <>
      <p className="admin-kicker">Users</p>
      <h1>Users</h1>
      <p className="admin-lead">
        Registered shop customers. They appear here as soon as they create an account.
      </p>
      {loadError ? (
        <div className="admin-panel">
          <p className="admin-error">{loadError}</p>
          <p className="admin-lead">
            Confirm <code>SUPABASE_SERVICE_ROLE_KEY</code> is set and the customers SQL has
            been run.
          </p>
        </div>
      ) : (
        <UsersManager users={users} />
      )}
    </>
  );
}
