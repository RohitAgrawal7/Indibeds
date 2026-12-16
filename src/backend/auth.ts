import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { io } from "next/cache";

export const ADMIN_COOKIE = "indibeds_admin";
const DAY = 60 * 60 * 24;

function secret() {
  return process.env.ADMIN_SECRET || "indibeds-dev-secret-change-me";
}

export function adminPassword() {
  return process.env.ADMIN_PASSWORD || "indibeds-admin";
}

export function adminEmail() {
  return (process.env.ADMIN_EMAIL || "admin@indibeds.com").trim().toLowerCase();
}

function normalizeEmail(email: string) {
  return email.trim().toLowerCase();
}

function sign(value: string) {
  return createHmac("sha256", secret()).update(value).digest("hex");
}

function safeEqual(a: string, b: string) {
  const left = Buffer.from(a);
  const right = Buffer.from(b);
  if (left.length !== right.length) return false;
  return timingSafeEqual(left, right);
}

export async function createAdminSession() {
  await io();
  const exp = Date.now() + 7 * DAY * 1000;
  const payload = String(exp);
  const token = `${payload}.${sign(payload)}`;
  const jar = await cookies();
  jar.set(ADMIN_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    secure: process.env.NODE_ENV === "production",
    maxAge: 7 * DAY,
  });
}

export async function clearAdminSession() {
  const jar = await cookies();
  jar.delete(ADMIN_COOKIE);
}

export async function isAdminAuthed() {
  await io();
  const jar = await cookies();
  const token = jar.get(ADMIN_COOKIE)?.value;
  if (!token) return false;
  const [payload, sig] = token.split(".");
  if (!payload || !sig) return false;
  if (!safeEqual(sign(payload), sig)) return false;
  const exp = Number(payload);
  return Number.isFinite(exp) && exp > Date.now();
}

export function verifyPassword(password: string) {
  return safeEqual(sign(`pw:${password}`), sign(`pw:${adminPassword()}`));
}

export function verifyEmail(email: string) {
  return safeEqual(sign(`em:${normalizeEmail(email)}`), sign(`em:${adminEmail()}`));
}

export function verifyAdminLogin(email: string, password: string) {
  const emailOk = verifyEmail(email);
  const passwordOk = verifyPassword(password);
  return emailOk && passwordOk;
}
