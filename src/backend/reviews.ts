import { promises as fs } from "node:fs";
import path from "node:path";
import { randomUUID } from "node:crypto";

export type Review = {
  id: string;
  productId: string;
  customerId: string;
  name: string;
  rating: number;
  title: string;
  body: string;
  createdAt: string;
};

export type ReviewSummary = {
  count: number;
  average: number;
  breakdown: Record<1 | 2 | 3 | 4 | 5, number>;
};

export type PublicReview = Omit<Review, "customerId">;

const DATA = path.join(process.cwd(), "data");
const REVIEWS_FILE = path.join(DATA, "reviews.json");

async function readReviews(): Promise<Review[]> {
  try {
    const parsed = JSON.parse(await fs.readFile(REVIEWS_FILE, "utf8")) as Review[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

async function writeReviews(rows: Review[]) {
  await fs.mkdir(DATA, { recursive: true });
  await fs.writeFile(REVIEWS_FILE, JSON.stringify(rows, null, 2), "utf8");
}

function summarize(rows: Review[]): ReviewSummary {
  const breakdown = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 } as ReviewSummary["breakdown"];
  let total = 0;
  for (const row of rows) {
    breakdown[row.rating as 1 | 2 | 3 | 4 | 5] += 1;
    total += row.rating;
  }
  return {
    count: rows.length,
    average: rows.length ? Math.round((total / rows.length) * 10) / 10 : 0,
    breakdown,
  };
}

function toPublic({ customerId: _customerId, ...rest }: Review): PublicReview {
  return rest;
}

export async function listProductReviews(productId: string) {
  const rows = (await readReviews())
    .filter((row) => row.productId === productId)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  return { reviews: rows.map(toPublic), summary: summarize(rows) };
}

export async function saveReview(input: {
  productId: string;
  customerId: string;
  name: string;
  rating: number;
  title: string;
  body: string;
}) {
  const rating = Math.round(Number(input.rating));
  if (!Number.isFinite(rating) || rating < 1 || rating > 5) {
    throw new Error("Choose a rating from 1 to 5 stars.");
  }
  const title = input.title.trim().slice(0, 120);
  const body = input.body.trim().slice(0, 2000);
  const name = input.name.trim().slice(0, 60) || "Indibeds customer";
  if (body.length < 10) throw new Error("Write at least a sentence about the product.");

  const rows = await readReviews();
  const existing = rows.findIndex(
    (row) => row.productId === input.productId && row.customerId === input.customerId,
  );
  const review: Review = {
    id: existing >= 0 ? rows[existing].id : randomUUID(),
    productId: input.productId,
    customerId: input.customerId,
    name,
    rating,
    title,
    body,
    createdAt: new Date().toISOString(),
  };
  if (existing >= 0) rows[existing] = review;
  else rows.push(review);
  await writeReviews(rows);
  return toPublic(review);
}
