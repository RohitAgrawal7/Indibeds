"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion, useAnimate, useReducedMotion } from "motion/react";
import { cn } from "@/lib/cn";

type Mode = "login" | "register";

const SLIDES = [
  {
    src: "/banners/hero-wedding-royal.jpg",
    title: "Beauty in every thread",
    line: "Ivory and gold bedding, cut for ceremony rooms and everyday beds alike.",
  },
  {
    src: "/collections/bedsheets.jpg",
    title: "Cloth you can feel",
    line: "Cotton, satin, and linen sheets with clear sizes and honest pricing.",
  },
  {
    src: "/banners/hero-festive-bedsheets.jpg",
    title: "Made for real sleep",
    line: "Block prints and festive weaves from Chhatrapati Sambhajinagar.",
  },
];

const PERKS = ["Saved wishlist across devices", "Faster checkout", "Order tracking"];

const SLIDE_MS = 5200;

const fieldParent = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06, delayChildren: 0.08 } },
};

const fieldItem = {
  hidden: { opacity: 0, y: 14 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] as const },
  },
};

function passwordScore(value: string) {
  let score = 0;
  if (value.length >= 8) score++;
  if (/[A-Z]/.test(value) && /[a-z]/.test(value)) score++;
  if (/\d/.test(value)) score++;
  if (/[^A-Za-z0-9]/.test(value) || value.length >= 12) score++;
  return score;
}

const STRENGTH = ["Too short", "Weak", "Fair", "Good", "Strong"];

function EyeIcon({ open }: { open: boolean }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" />
      <circle cx="12" cy="12" r="3" />
      {open ? null : <path d="M4 4l16 16" />}
    </svg>
  );
}

function FloatField({
  label,
  type = "text",
  value,
  onChange,
  autoComplete,
  minLength,
  name,
  trailing,
  inputMode,
}: {
  label: string;
  type?: string;
  value: string;
  onChange: (value: string) => void;
  autoComplete?: string;
  minLength?: number;
  name: string;
  trailing?: React.ReactNode;
  inputMode?: "numeric" | "tel" | "email" | "text";
}) {
  return (
    <motion.label className={cn("signin-field", value && "has-value")} variants={fieldItem}>
      <input
        name={name}
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        autoComplete={autoComplete}
        minLength={minLength}
        inputMode={inputMode}
        placeholder=" "
        required
      />
      <span className="signin-field__label">{label}</span>
      {trailing ? <span className="signin-field__trail">{trailing}</span> : null}
    </motion.label>
  );
}

export function UserAuthForm({
  mode,
  nextPath,
}: {
  mode: Mode;
  nextPath?: string;
}) {
  const router = useRouter();
  const reduce = useReducedMotion();
  const [activeMode, setActiveMode] = useState<Mode>(mode);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [slide, setSlide] = useState(0);
  const [cardRef, animateCard] = useAnimate<HTMLFormElement>();

  const isRegister = activeMode === "register";
  const score = useMemo(() => passwordScore(password), [password]);
  const mismatch = isRegister && confirm.length > 0 && confirm !== password;

  function switchMode(next: Mode) {
    if (next === activeMode) return;
    setActiveMode(next);
    setError(null);
    setNotice(null);
    if (typeof window !== "undefined") {
      window.history.replaceState(null, "", next === "login" ? "/login" : "/register");
    }
  }

  useEffect(() => {
    if (reduce) return;
    const timer = window.setInterval(() => setSlide((i) => (i + 1) % SLIDES.length), SLIDE_MS);
    return () => window.clearInterval(timer);
  }, [reduce]);

  function fail(message: string) {
    setError(message);
    if (!reduce && cardRef.current) {
      void animateCard(cardRef.current, { x: [0, -10, 10, -6, 6, 0] }, { duration: 0.42 });
    }
  }

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setError(null);
    setNotice(null);

    if (isRegister && password !== confirm) {
      fail("Passwords do not match.");
      return;
    }

    setBusy(true);
    const path = isRegister ? "/api/auth/register" : "/api/auth/login";
    const body = isRegister ? { name, email, mobile, password } : { email, password };

    try {
      const response = await fetch(path, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const payload = (await response.json().catch(() => null)) as {
        error?: string;
        needsConfirmation?: boolean;
      } | null;

      if (!response.ok) {
        fail(payload?.error ?? "Could not continue.");
        return;
      }

      if (payload?.needsConfirmation) {
        setNotice("Account saved. Sign in with the same email and password.");
        return;
      }

      const fallback = isRegister ? "/account" : "/";
      const destination =
        nextPath && nextPath.startsWith("/") && !nextPath.startsWith("//") ? nextPath : fallback;
      router.replace(destination);
      router.refresh();
    } catch {
      fail("Network error. Check your connection and try again.");
    } finally {
      setBusy(false);
    }
  }

  const current = SLIDES[slide];

  return (
    <section className="signin">
      <aside className="signin-visual" aria-hidden>
        <AnimatePresence initial={false}>
          <motion.div
            key={current.src}
            className="signin-visual__media"
            initial={reduce ? false : { opacity: 0, scale: 1.06 }}
            animate={{ opacity: 1, scale: 1, transition: { duration: 1.1, ease: [0.22, 1, 0.36, 1] } }}
            exit={reduce ? undefined : { opacity: 0, transition: { duration: 0.9 } }}
          >
            <Image src={current.src} alt="" fill sizes="(max-width: 899px) 100vw, 50vw" loading="eager" className="signin-visual__img" />
          </motion.div>
        </AnimatePresence>
        <div className="signin-visual__veil" />

        <div className="signin-visual__copy">
          <p className="signin-visual__brand">Indibeds</p>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={current.title}
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } }}
              exit={reduce ? undefined : { opacity: 0, y: -10, transition: { duration: 0.3 } }}
            >
              <h2>{current.title}</h2>
              <p>{current.line}</p>
            </motion.div>
          </AnimatePresence>
          <ul className="signin-visual__perks">
            {PERKS.map((perk) => (
              <li key={perk}>{perk}</li>
            ))}
          </ul>
          <div className="signin-visual__dots">
            {SLIDES.map((item, i) => (
              <span key={item.src} className={cn(i === slide && "is-on")} />
            ))}
          </div>
        </div>
      </aside>

      <div className="signin-panel">
        <motion.form
          ref={cardRef}
          className="signin-card"
          onSubmit={onSubmit}
          initial={reduce ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } }}
        >
          <div className="signin-tabs" role="tablist" aria-label="Account">
            {(["login", "register"] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={activeMode === tab}
                className={cn("signin-tab", activeMode === tab && "is-on")}
                onClick={() => switchMode(tab)}
              >
                {activeMode === tab ? (
                  <motion.span
                    layoutId="signin-tab-pill"
                    className="signin-tab__pill"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  />
                ) : null}
                <span className="signin-tab__text">{tab === "login" ? "Sign in" : "Register"}</span>
              </button>
            ))}
          </div>

          <motion.div className="signin-head" variants={fieldParent} initial={reduce ? false : "hidden"} animate="show">
            <motion.p className="signin-eyebrow" variants={fieldItem}>
              {isRegister ? "New to Indibeds" : "Welcome back"}
            </motion.p>
            <motion.h1 variants={fieldItem}>{isRegister ? "Create your account" : "Sign in to Indibeds"}</motion.h1>
            <motion.p className="signin-lede" variants={fieldItem}>
              {isRegister
                ? "Save your wishlist, check out faster, and follow every order."
                : "Pick up where you left off — your bag, wishlist, and orders."}
            </motion.p>
          </motion.div>

          <AnimatePresence initial={false}>
            {error ? (
              <motion.p
                key="error"
                className="signin-alert signin-alert--error"
                role="alert"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
              >
                {error}
              </motion.p>
            ) : null}
            {notice ? (
              <motion.p
                key="notice"
                className="signin-alert signin-alert--ok"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
              >
                {notice}
              </motion.p>
            ) : null}
          </AnimatePresence>

          <motion.div className="signin-fields" variants={fieldParent} initial={reduce ? false : "hidden"} animate="show">
            {isRegister ? (
              <FloatField label="Full name" name="name" autoComplete="name" value={name} onChange={setName} />
            ) : null}
            <FloatField label="Email address" name="email" type="email" autoComplete="email" value={email} onChange={setEmail} />
            {isRegister ? (
              <FloatField
                label="Mobile number"
                name="mobile"
                type="tel"
                autoComplete="tel"
                inputMode="numeric"
                value={mobile}
                onChange={setMobile}
              />
            ) : null}
            <FloatField
              label="Password"
              name="password"
              type={showPassword ? "text" : "password"}
              autoComplete={isRegister ? "new-password" : "current-password"}
              minLength={8}
              value={password}
              onChange={setPassword}
              trailing={
                <button
                  type="button"
                  className="signin-eye"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  onClick={() => setShowPassword((v) => !v)}
                >
                  <EyeIcon open={showPassword} />
                </button>
              }
            />

            {isRegister ? (
              <motion.div className="signin-strength" variants={fieldItem} aria-live="polite">
                <div className="signin-strength__bars">
                  {[0, 1, 2, 3].map((i) => (
                    <span key={i} className={cn(i < score && `is-on s${score}`)} />
                  ))}
                </div>
                <small>{password ? STRENGTH[score] : "Use 8+ characters with a number and a symbol"}</small>
              </motion.div>
            ) : null}

            {isRegister ? (
              <FloatField
                label="Confirm password"
                name="confirm"
                type={showPassword ? "text" : "password"}
                autoComplete="new-password"
                minLength={8}
                value={confirm}
                onChange={setConfirm}
              />
            ) : null}
            {mismatch ? <p className="signin-hint">Passwords do not match yet.</p> : null}
          </motion.div>

          <motion.button
            className="signin-submit"
            type="submit"
            disabled={busy}
            whileHover={reduce || busy ? undefined : { y: -1 }}
            whileTap={reduce || busy ? undefined : { scale: 0.985 }}
          >
            {busy ? <span className="signin-spinner" aria-hidden /> : null}
            <span>
              {busy
                ? isRegister
                  ? "Creating account…"
                  : "Signing in…"
                : isRegister
                  ? "Create account"
                  : "Sign in"}
            </span>
          </motion.button>

          <p className="signin-switch">
            {isRegister ? (
              <>
                Already have an account?{" "}
                <button type="button" className="signin-switch__btn" onClick={() => switchMode("login")}>
                  Sign in
                </button>
              </>
            ) : (
              <>
                New to Indibeds?{" "}
                <button type="button" className="signin-switch__btn" onClick={() => switchMode("register")}>
                  Create an account
                </button>
              </>
            )}
          </p>
          <p className="signin-legal">
            By continuing you agree to our <Link href="/terms">Terms</Link> and{" "}
            <Link href="/privacy">Privacy policy</Link>.
          </p>
        </motion.form>
      </div>
    </section>
  );
}
