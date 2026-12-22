import { randomBytes, scrypt, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const scryptAsync = promisify(scrypt);

export function normalizeEmail(email: string) {
  return email.trim().toLowerCase();
}

export function normalizeMobile(value: string) {
  return value.replace(/\s+/g, "").replace(/^\+91/, "").replace(/\D/g, "").slice(-10);
}

export function validateRegisterInput(input: {
  name?: string;
  email?: string;
  password?: string;
  mobile?: string;
}) {
  const name = input.name?.trim() ?? "";
  const email = normalizeEmail(input.email ?? "");
  const password = input.password ?? "";
  const mobile = normalizeMobile(input.mobile ?? "");

  if (name.length < 2) return { error: "Enter your name." };
  if (!EMAIL_RE.test(email)) return { error: "Enter a valid email." };
  if (!/^[6-9]\d{9}$/.test(mobile)) return { error: "Enter a 10-digit Indian mobile number." };
  if (password.length < 8) return { error: "Password must be at least 8 characters." };
  if (password.length > 72) return { error: "Password is too long." };
  return { name, email, password, mobile };
}

export function validateLoginInput(input: { email?: string; password?: string }) {
  const email = normalizeEmail(input.email ?? "");
  const password = input.password ?? "";
  if (!EMAIL_RE.test(email) || !password) {
    return { error: "Email and password are required." };
  }
  return { email, password };
}

export function validateProfileUpdateInput(input: {
  name?: string;
  email?: string;
  mobile?: string;
  password?: string;
}) {
  const name = input.name?.trim() ?? "";
  const email = normalizeEmail(input.email ?? "");
  const mobile = normalizeMobile(input.mobile ?? "");
  const password = input.password ?? "";

  if (name.length < 2) return { error: "Enter your name." };
  if (!EMAIL_RE.test(email)) return { error: "Enter a valid email." };
  if (mobile && !/^[6-9]\d{9}$/.test(mobile)) {
    return { error: "Enter a 10-digit Indian mobile number." };
  }
  if (password && password.length < 8) {
    return { error: "Password must be at least 8 characters." };
  }
  if (password.length > 72) return { error: "Password is too long." };

  return {
    name,
    email,
    mobile: mobile || "",
    password: password || null,
  };
}

export function authApiError(error: { message?: string; code?: string; status?: number }) {
  const message = (error.message ?? "").toLowerCase();
  const code = (error.code ?? "").toLowerCase();
  const rateLimited =
    code.includes("over_email_send_rate_limit") ||
    message.includes("email rate limit") ||
    message.includes("rate limit exceeded");

  if (rateLimited) {
    return {
      error:
        "Email wait: confirmation emails are paused. Supabase allows only a few sign-up emails per hour on the free plan. Wait about 1 hour, then register again.",
      code: "email_rate_limit",
      retryAfterMinutes: 60,
      status: 429,
    };
  }

  if (message.includes("already") || code.includes("user_already_exists")) {
    return {
      error: "That email already has an account. Sign in instead.",
      code: "email_exists",
      status: 409,
    };
  }

  if (message.includes("invalid login") || code.includes("invalid_credentials")) {
    return {
      error: "Wrong email or password.",
      code: "invalid_credentials",
      status: 401,
    };
  }

  return {
    error: error.message || "Could not continue.",
    code: code || "auth_error",
    status: error.status && error.status >= 400 ? error.status : 400,
  };
}

export async function hashPassword(password: string) {
  const salt = randomBytes(16).toString("hex");
  const derived = (await scryptAsync(password, salt, 64)) as Buffer;
  return `${salt}:${derived.toString("hex")}`;
}

export async function verifyPasswordHash(password: string, stored: string) {
  const [salt, hash] = stored.split(":");
  if (!salt || !hash) return false;
  const derived = (await scryptAsync(password, salt, 64)) as Buffer;
  const expected = Buffer.from(hash, "hex");
  if (derived.length !== expected.length) return false;
  return timingSafeEqual(derived, expected);
}

export function publicUser(user: {
  id: string;
  email?: string | null;
  name?: string | null;
  userCode?: number | null;
  user_code?: number | string | null;
  user_metadata?: Record<string, unknown>;
}) {
  const raw = user.userCode ?? user.user_code;
  const userCode = raw == null || raw === "" ? null : Number(raw);
  return {
    id: user.id,
    email: user.email ?? "",
    name:
      typeof user.name === "string"
        ? user.name
        : typeof user.user_metadata?.name === "string"
          ? user.user_metadata.name
          : "",
    userCode: Number.isFinite(userCode) ? userCode : null,
  };
}
