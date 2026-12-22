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

  const joined = user.createdAt
    ? new Date(user.createdAt).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    : null;

  return (
    <section className="account-shell wrap">
      <aside className="account-identity">
        <span className="account-identity__avatar" aria-hidden>
          {(name || "I").charAt(0).toUpperCase()}
        </span>
        <p className="eyebrow">Signed in</p>
        <h2>{name || "Your account"}</h2>
        {userCode ? <p className="account-identity__id">User ID {userCode}</p> : null}
        <p className="account-identity__mail">{email}</p>
        <p className="account-identity__meta">
          {mobile ? `Mobile ${mobile}` : "Add a mobile number for order updates"}
        </p>
        {joined ? <p className="account-identity__meta">Member since {joined}</p> : null}
        <div className="account-identity__links">
          <Link href="/account/orders">Order history</Link>
          <Link href="/wishlist">Wishlist</Link>
        </div>
      </aside>

      <div className="account-form-card">
        <p className="eyebrow">Profile details</p>
        <h2>Edit your account</h2>
        <p className="lede">Update name, email, mobile number, or password. Leave password blank to keep the current one.</p>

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
          Mobile number
          <input
            type="tel"
            name="mobile"
            autoComplete="tel"
            inputMode="numeric"
            value={mobile}
            onChange={(event) => setMobile(event.target.value)}
            placeholder="10-digit Indian mobile"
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
      </div>
    </section>
  );
}
