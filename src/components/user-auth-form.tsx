"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

type Mode = "login" | "register";

export function UserAuthForm({ mode }: { mode: Mode }) {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError(null);
    setNotice(null);

    if (mode === "register" && password !== confirm) {
      setBusy(false);
      setError("Passwords do not match.");
      return;
    }

    const path = mode === "register" ? "/api/auth/register" : "/api/auth/login";
    const body =
      mode === "register" ? { name, email, password } : { email, password };

    const response = await fetch(path, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const payload = (await response.json().catch(() => null)) as {
      error?: string;
      code?: string;
      retryAfterMinutes?: number;
      needsConfirmation?: boolean;
    } | null;
    setBusy(false);

    if (!response.ok) {
      setError(payload?.error ?? "Could not continue.");
      return;
    }

    if (payload?.needsConfirmation) {
      setNotice("Account saved. Sign in with the same email and password.");
      return;
    }

    router.replace("/account");
    router.refresh();
  }

  return (
    <form className="auth-card" onSubmit={onSubmit}>
      <p className="eyebrow">{mode === "register" ? "New account" : "Welcome back"}</p>
      <h1>{mode === "register" ? "Create an account" : "Sign in"}</h1>
      <p className="lede">
        {mode === "register"
          ? "Register with your name, email, and password. The account is stored in the Supabase customers table."
          : "Use the email and password from your Indibeds account."}
      </p>
      {error ? (
        <p className="field-error" role="alert">
          {error}
        </p>
      ) : null}
      {notice ? <p className="auth-note">{notice}</p> : null}

      {mode === "register" ? (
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
      ) : null}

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
        Password
        <input
          type="password"
          name="password"
          autoComplete={mode === "register" ? "new-password" : "current-password"}
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          minLength={8}
          required
        />
      </label>
      {mode === "register" ? (
        <label className="field">
          Confirm password
          <input
            type="password"
            name="confirm"
            autoComplete="new-password"
            value={confirm}
            onChange={(event) => setConfirm(event.target.value)}
            minLength={8}
            required
          />
        </label>
      ) : null}

      <button className="btn btn-solid" type="submit" disabled={busy}>
        {busy
          ? mode === "register"
            ? "Creating account…"
            : "Signing in…"
          : mode === "register"
            ? "Register"
            : "Sign in"}
      </button>

      <p className="auth-switch">
        {mode === "register" ? (
          <>
            Already have an account? <Link href="/login">Sign in</Link>
          </>
        ) : (
          <>
            New here? <Link href="/register">Create an account</Link>
          </>
        )}
      </p>
    </form>
  );
}
