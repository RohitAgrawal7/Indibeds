import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { io } from "next/cache";

export const CUSTOMER_COOKIE = "indibeds_customer";
const DAY = 60 * 60 * 24;

export type CustomerUser = {
  id: string;
  email: string;
  name: string;
  userCode: number | null;
};

function secret() {
  return process.env.CUSTOMER_SECRET || process.env.ADMIN_SECRET || "indibeds-dev-secret-change-me";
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

function encode(user: CustomerUser, exp: number) {
  const payload = Buffer.from(JSON.stringify({ ...user, exp })).toString("base64url");
  return `${payload}.${sign(payload)}`;
}

function decode(token: string): (CustomerUser & { exp: number }) | null {
  const [payload, sig] = token.split(".");
  if (!payload || !sig) return null;
  if (!safeEqual(sign(payload), sig)) return null;
  try {
    const data = JSON.parse(Buffer.from(payload, "base64url").toString("utf8")) as {
      id?: string;
      email?: string;
      name?: string;
      userCode?: number | null;
      exp?: number;
    };
    if (!data.id || !data.email || !data.exp || data.exp <= Date.now()) return null;
    return {
      id: data.id,
      email: data.email,
      name: data.name ?? "",
      userCode: typeof data.userCode === "number" ? data.userCode : null,
      exp: data.exp,
    };
  } catch {
    return null;
  }
}

export async function createCustomerSession(user: CustomerUser) {
  await io();
  const exp = Date.now() + 7 * DAY * 1000;
  const jar = await cookies();
  jar.set(CUSTOMER_COOKIE, encode(user, exp), {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    secure: process.env.NODE_ENV === "production",
    maxAge: 7 * DAY,
  });
}

export async function clearCustomerSession() {
  const jar = await cookies();
  jar.delete(CUSTOMER_COOKIE);
}

export async function getCustomer(): Promise<CustomerUser | null> {
  await io();
  const jar = await cookies();
  const token = jar.get(CUSTOMER_COOKIE)?.value;
  if (!token) return null;
  const user = decode(token);
  if (!user) return null;
  return { id: user.id, email: user.email, name: user.name, userCode: user.userCode };
}
