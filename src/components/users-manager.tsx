"use client";

import { useMemo, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import type { AdminCustomer } from "@/backend/customers";

function formatRegDate(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";
  return date.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export function UsersManager({ users }: { users: AdminCustomer[] }) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [rows, setRows] = useState(users);
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return rows;
    return rows.filter((user) =>
      [String(user.userCode), user.name, user.email, user.mobile]
        .join(" ")
        .toLowerCase()
        .includes(q),
    );
  }, [query, rows]);

  const total = rows.length;
  const active = rows.filter((user) => user.isActive).length;
  const inactive = total - active;

  async function toggleActive(user: AdminCustomer) {
    setError(null);
    const next = !user.isActive;
    const response = await fetch("/api/admin/users", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: user.id, isActive: next }),
    });
    const payload = (await response.json().catch(() => null)) as {
      data?: AdminCustomer;
      error?: string;
    } | null;

    if (!response.ok || !payload?.data) {
      setError(payload?.error ?? "Could not update status.");
      return;
    }

    setRows((current) =>
      current.map((row) => (row.id === user.id ? payload.data! : row)),
    );
    startTransition(() => router.refresh());
  }

  return (
    <div className="users-board">
      <div className="users-stats">
        <article>
          <p>Total users</p>
          <strong>{total}</strong>
        </article>
        <article>
          <p>Active</p>
          <strong>{active}</strong>
        </article>
        <article>
          <p>Inactive</p>
          <strong>{inactive}</strong>
        </article>
      </div>

      <div className="admin-toolbar users-toolbar">
        <label className="users-search">
          <span className="sr-only">Search users</span>
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search user ID, name, email, mobile"
          />
        </label>
      </div>

      {error ? <p className="admin-error">{error}</p> : null}

      <div className="admin-panel">
        <table className="admin-table users-table">
          <thead>
            <tr>
              <th>User ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Mobile</th>
              <th>Reg date</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={6}>
                  <small>
                    No registered customers yet. When someone registers on the shop, they
                    appear here.
                  </small>
                </td>
              </tr>
            ) : (
              filtered.map((user) => (
                <tr key={user.id}>
                  <td>
                    <strong>{user.userCode || "—"}</strong>
                  </td>
                  <td>
                    <strong>{user.name}</strong>
                  </td>
                  <td>{user.email}</td>
                  <td>{user.mobile || "—"}</td>
                  <td>{formatRegDate(user.createdAt)}</td>
                  <td>
                    <button
                      type="button"
                      className={user.isActive ? "users-toggle is-on" : "users-toggle"}
                      onClick={() => toggleActive(user)}
                      disabled={pending}
                      aria-pressed={user.isActive}
                    >
                      {user.isActive ? "ON" : "OFF"}
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
