"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export type AccountUser = {
  id: string;
  email: string;
  name: string;
  userCode?: number | null;
  mobile?: string;
  createdAt?: string;
};

export function AccountPanel({ user }: { user: AccountUser }) {
  const router = useRouter();
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [mobile, setMobile] = useState(user.mobile ?? "");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [userCode] = useState(user.userCode ?? null);

  async function logout() {
    setBusy(true);
    await fetch("/api/auth/logout", { method: "POST" });
    router.replace("/login");
    router.refresh();
  }

  async function onSave(event: FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError(null);
    setNotice(null);

    const response = await fetch("/api/account/profile", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name,
        email,
        mobile,
        password: password || undefined,
      }),
    });
    const payload = (await response.json().catch(() => null)) as {
      error?: string;
      user?: AccountUser;
    } | null;
    setBusy(false);

    if (!response.ok) {
      setError(payload?.error ?? "Could not update profile.");
      return;
    }

    if (payload?.user) {
      setName(payload.user.name);
      setEmail(payload.user.email);
      setMobile(payload.user.mobile ?? "");
    }
    setPassword("");
    setNotice("Profile updated.");
    router.refresh();
  }

  async function onDelete() {
    const ok = window.confirm(
      "Delete this account permanently? Wishlist and profile data will be removed.",
    );
    if (!ok) return;

    setBusy(true);
    setError(null);
    const response = await fetch("/api/account/profile", { method: "DELETE" });
    const payload = (await response.json().catch(() => null)) as { error?: string } | null;
    setBusy(false);

    if (!response.ok) {
      setError(payload?.error ?? "Could not delete account.");
      return;
    }

    router.replace("/register");
    router.refresh();
  }

  return (
    <section className="auth-card">
      <p className="eyebrow">Account</p>
      <h1>{name || "Your account"}</h1>
      {userCode ? <p className="eyebrow">User ID {userCode}</p> : null}
      <p className="lede">Edit your details, change password, or delete the account.</p>

      {error ? (
        <p className="field-error" role="alert">
          {error}
        </p>
      ) : null}
      {notice ? <p className="auth-note">{notice}</p> : null}

      <form className="auth-stack" onSubmit={onSave}>
        <label className="field">
          Name
          <input
            name="name"
            autoComplete="name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            required
          />
        </label>
        <label className="field">
          Email
          <input
            type="email"
            name="email"
            autoComplete="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />
        </label>
        <label className="field">
          Mobile
          <input
            type="tel"
            name="mobile"
            autoComplete="tel"
            value={mobile}
            onChange={(event) => setMobile(event.target.value)}
            placeholder="Optional"
          />
        </label>
        <label className="field">
          New password
          <input
            type="password"
            name="password"
            autoComplete="new-password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            minLength={8}
            placeholder="Leave blank to keep current"
          />
        </label>

        <button className="btn btn-solid" type="submit" disabled={busy}>
          {busy ? "Saving…" : "Save profile"}
        </button>
      </form>

      <div className="auth-actions">
        <Link className="btn btn-line" href="/account/orders">
          Order history
        </Link>
        <Link className="btn btn-line" href="/wishlist">
          Wishlist
        </Link>
        <button className="btn btn-line" type="button" onClick={logout} disabled={busy}>
          Sign out
        </button>
        <button
          className="btn btn-line auth-danger"
          type="button"
          onClick={onDelete}
          disabled={busy}
        >
          Delete account
        </button>
      </div>
    </section>
  );
}
