import { promises as fs } from "node:fs";
import path from "node:path";
import { cacheTag, io } from "next/cache";
import { slugify } from "@/backend/slug";
import { BANNERS_TAG } from "@/backend/tags";

export type HomeBanner = {
  id: string;
  eyebrow: string;
  title: string;
  line: string;
  ctaLabel: string;
  ctaHref: string;
  image: string;
  imageAlt: string;
  sortOrder: number;
  published: boolean;
  createdAt: string;
  updatedAt: string;
};

export type HomeBannerInput = {
  eyebrow?: string;
  title: string;
  line?: string;
  ctaLabel?: string;
  ctaHref?: string;
  image: string;
  imageAlt?: string;
  sortOrder?: number;
  published?: boolean;
};

const DATA = path.join(process.cwd(), "data");
const BANNERS_FILE = path.join(DATA, "banners.json");
const SEEDED_AT = "2026-01-01T00:00:00.000Z";

function seedBanners(): HomeBanner[] {
  return [
    {
      id: "wedding",
      eyebrow: "Indibeds",
      title: "Wedding Special",
      line: "Royal ceremony rooms — every piece listed for the bridal bed.",
      ctaLabel: "Shop wedding",
      ctaHref: "/wedding-specials",
      image: "/banners/hero-wedding-royal.jpg",
      imageAlt: "Royal wedding bedroom with elegant ivory and gold bedding",
      sortOrder: 1,
      published: true,
      createdAt: SEEDED_AT,
      updatedAt: SEEDED_AT,
    },
    {
      id: "comfort",
      eyebrow: "Indibeds",
      title: "Family Comfort",
      line: "Soft nights for the whole house — cloth chosen for real sleep.",
      ctaLabel: "Shop bedsheets",
      ctaHref: "/solid-bedsheets",
      image: "/banners/hero-family-emotion.jpg",
      imageAlt: "Happy family sharing an emotional moment on premium bedsheets",
      sortOrder: 2,
      published: true,
      createdAt: SEEDED_AT,
      updatedAt: SEEDED_AT,
    },
    {
      id: "festive",
      eyebrow: "Indibeds",
      title: "The Festive Edit",
      line: "Season beds, clear sizes, cloth you can see.",
      ctaLabel: "Shop solids",
      ctaHref: "/solid-bedsheets",
      image: "/banners/hero-festive-pattern.jpg",
      imageAlt: "Woman seated on a premium festive bed with geometric block-print bedsheets",
      sortOrder: 3,
      published: true,
      createdAt: SEEDED_AT,
      updatedAt: SEEDED_AT,
    },
  ];
}

async function ensureBannersFile() {
  try {
    await fs.access(BANNERS_FILE);
  } catch {
    await fs.mkdir(DATA, { recursive: true });
    await fs.writeFile(BANNERS_FILE, JSON.stringify(seedBanners(), null, 2), "utf8");
  }
}

function sortBanners(a: HomeBanner, b: HomeBanner) {
  return a.sortOrder - b.sortOrder || a.title.localeCompare(b.title);
}

async function readBanners(): Promise<HomeBanner[]> {
  await ensureBannersFile();
  const parsed = JSON.parse(await fs.readFile(BANNERS_FILE, "utf8")) as Partial<HomeBanner>[];
  const rows = Array.isArray(parsed) ? parsed : seedBanners();
  return rows.map((row, idx) => ({
    id: String(row.id ?? `banner-${idx + 1}`),
    eyebrow: String(row.eyebrow ?? "Indibeds"),
    title: String(row.title ?? "Banner"),
    line: String(row.line ?? ""),
    ctaLabel: String(row.ctaLabel ?? "Explore"),
    ctaHref: String(row.ctaHref ?? "/solid-bedsheets"),
    image: String(row.image ?? ""),
    imageAlt: String(row.imageAlt ?? row.title ?? "Homepage banner"),
    sortOrder: Number.isFinite(row.sortOrder) ? Number(row.sortOrder) : idx + 1,
    published: row.published !== false,
    createdAt: String(row.createdAt ?? SEEDED_AT),
    updatedAt: String(row.updatedAt ?? SEEDED_AT),
  }));
}

async function writeBanners(banners: HomeBanner[]) {
  await fs.mkdir(DATA, { recursive: true });
  await fs.writeFile(BANNERS_FILE, JSON.stringify(banners, null, 2), "utf8");
}

export async function listBanners() {
  const rows = await readBanners();
  return [...rows].sort(sortBanners);
}

export async function listPublishedBanners() {
  "use cache";
  cacheTag(BANNERS_TAG);
  const rows = await listBanners();
  return rows.filter((row) => row.published && row.image.trim().length > 0);
}

export async function createBanner(input: HomeBannerInput) {
  const title = input.title?.trim();
  if (!title) throw new Error("Banner name is required.");
  const image = input.image?.trim();
  if (!image) throw new Error("Banner image is required.");

  const rows = await readBanners();
  await io();
  const base = slugify(title) || "banner";
  let id = base;
  let counter = 2;
  while (rows.some((row) => row.id === id)) {
    id = `${base}-${counter++}`;
  }
  const now = new Date().toISOString();
  const banner: HomeBanner = {
    id,
    eyebrow: input.eyebrow?.trim() || "Indibeds",
    title,
    line: input.line?.trim() ?? "",
    ctaLabel: input.ctaLabel?.trim() || "Shop now",
    ctaHref: input.ctaHref?.trim() || "/solid-bedsheets",
    image,
    imageAlt: input.imageAlt?.trim() || title,
    sortOrder: Number.isFinite(input.sortOrder) ? Number(input.sortOrder) : rows.length + 1,
    published: input.published ?? true,
    createdAt: now,
    updatedAt: now,
  };
  await writeBanners([...rows, banner]);
  return banner;
}

export async function updateBanner(id: string, input: HomeBannerInput) {
  const rows = await readBanners();
  const index = rows.findIndex((row) => row.id === id);
  if (index === -1) throw new Error("Banner not found.");
  const current = rows[index];
  const title = input.title?.trim() || current.title;
  const image = input.image?.trim() || current.image;
  if (!title) throw new Error("Banner name is required.");
  if (!image) throw new Error("Banner image is required.");

  await io();
  const next: HomeBanner = {
    ...current,
    eyebrow: input.eyebrow !== undefined ? input.eyebrow.trim() || "Indibeds" : current.eyebrow,
    title,
    line: input.line !== undefined ? input.line.trim() : current.line,
    ctaLabel: input.ctaLabel !== undefined ? input.ctaLabel.trim() || "Shop now" : current.ctaLabel,
    ctaHref: input.ctaHref !== undefined ? input.ctaHref.trim() || "/solid-bedsheets" : current.ctaHref,
    image,
    imageAlt: input.imageAlt !== undefined ? input.imageAlt.trim() || title : current.imageAlt,
    sortOrder:
      input.sortOrder !== undefined && Number.isFinite(input.sortOrder)
        ? Number(input.sortOrder)
        : current.sortOrder,
    published: input.published ?? current.published,
    updatedAt: new Date().toISOString(),
  };
  rows[index] = next;
  await writeBanners(rows);
  return next;
}

export async function setBannerPublished(id: string, published: boolean) {
  const rows = await readBanners();
  const index = rows.findIndex((row) => row.id === id);
  if (index === -1) throw new Error("Banner not found.");
  await io();
  const next: HomeBanner = {
    ...rows[index],
    published,
    updatedAt: new Date().toISOString(),
  };
  rows[index] = next;
  await writeBanners(rows);
  return next;
}

export async function reorderBanners(orderedIds: string[]) {
  const rows = await readBanners();
  const known = new Set(rows.map((row) => row.id));
  if (orderedIds.some((id) => !known.has(id))) {
    throw new Error("A banner in that sequence was not found.");
  }
  await io();
  const now = new Date().toISOString();
  const next = rows.map((row) => {
    const index = orderedIds.indexOf(row.id);
    if (index === -1) return row;
    return { ...row, sortOrder: index + 1, updatedAt: now };
  });
  await writeBanners(next);
}

export async function deleteBanner(id: string) {
  const rows = await readBanners();
  const next = rows.filter((row) => row.id !== id);
  if (next.length === rows.length) throw new Error("Banner not found.");
  await writeBanners(next);
}

/* ---------- Page-specific hero banners ---------- */

export type PageBannerKey =
  | "wedding"
  | "store-1500"
  | "new-arrivals"
  | "fomo-sale"
  | "about"
  | "account"
  | "orders"
  | "wishlist";

export type PageBanner = {
  key: PageBannerKey;
  label: string;
  href: string;
  eyebrow: string;
  title: string;
  lede: string;
  image: string;
  imageAlt: string;
  updatedAt: string;
};

export type PageBannerInput = {
  eyebrow?: string;
  title?: string;
  lede?: string;
  image: string;
  imageAlt?: string;
};

const PAGE_BANNERS_FILE = path.join(DATA, "page-banners.json");

function seedPageBanners(): PageBanner[] {
  return [
    {
      key: "wedding",
      label: "Wedding Special",
      href: "/wedding-specials",
      eyebrow: "Ceremony edit",
      title: "Wedding Special",
      lede: "Sets for the wedding bed and festive rooms — maroon, blush, ivory, and matching finishes, with every piece named before you open the bag.",
      image: "/banners/hero-wedding-royal.jpg",
      imageAlt: "Royal wedding bedroom with ivory and gold bedding",
      updatedAt: SEEDED_AT,
    },
    {
      key: "store-1500",
      label: "The 1500 Store",
      href: "/the-1500-store",
      eyebrow: "The house price",
      title: "The 1500 Store",
      lede: "Every piece here starts at ₹1,500 or below on the single size, or on its one house size.",
      image: "/banners/store-v2.jpg",
      imageAlt: "The 1500 Store — Indibeds value bedding collection",
      updatedAt: SEEDED_AT,
    },
    {
      key: "new-arrivals",
      label: "New Arrivals",
      href: "/new-arrivals",
      eyebrow: "Just in",
      title: "New Arrivals",
      lede: "Fresh edits from across the house — bestsellers, wedding sets, winter layers, and print families worth opening first.",
      image: "/banners/hero-festive-bedsheets.jpg",
      imageAlt: "Indibeds New Arrivals bedding collection",
      updatedAt: SEEDED_AT,
    },
    {
      key: "fomo-sale",
      label: "FOMO Sale",
      href: "/sale",
      eyebrow: "Limited picks",
      title: "FOMO Sale",
      lede: "Bestsellers and value-priced pieces from across the house — grab them while the edit is open.",
      image: "/banners/hero-festive-royal.jpg",
      imageAlt: "Indibeds FOMO Sale — limited picks",
      updatedAt: SEEDED_AT,
    },
    {
      key: "about",
      label: "About Us",
      href: "/about",
      eyebrow: "Established 2019",
      title: "A bedding house, not a catalogue of slogans",
      lede: "Indibeds began in 2019 in Chhatrapati Sambhajinagar. Comfort, design, elegance, quality.",
      image: "/collections/studio.jpg",
      imageAlt: "Indibeds studio and bedding craftsmanship",
      updatedAt: SEEDED_AT,
    },
    {
      key: "account",
      label: "User profile",
      href: "/account",
      eyebrow: "Your account",
      title: "User profile",
      lede: "Keep your name, email, and mobile current so orders and wishlist stay with the right account.",
      image: "/collections/studio.jpg",
      imageAlt: "Indibeds studio for account and profile",
      updatedAt: SEEDED_AT,
    },
    {
      key: "orders",
      label: "Order history",
      href: "/account/orders",
      eyebrow: "Your orders",
      title: "Order history",
      lede: "Every paid and cash-on-delivery order stays here with items, delivery address, and totals.",
      image: "/collections/bedsheets.jpg",
      imageAlt: "Indibeds bedding for order history",
      updatedAt: SEEDED_AT,
    },
    {
      key: "wishlist",
      label: "Wishlist",
      href: "/wishlist",
      eyebrow: "Saved pieces",
      title: "Wishlist",
      lede: "Keep the sheets, dohars, and covers you love here, then open a piece to choose size and colour.",
      image: "/collections/pillows.jpg",
      imageAlt: "Indibeds pillows and saved bedding",
      updatedAt: SEEDED_AT,
    },
  ];
}

async function readPageBanners(): Promise<PageBanner[]> {
  try {
    await fs.access(PAGE_BANNERS_FILE);
  } catch {
    await fs.mkdir(DATA, { recursive: true });
    await fs.writeFile(PAGE_BANNERS_FILE, JSON.stringify(seedPageBanners(), null, 2), "utf8");
  }
  const parsed = JSON.parse(await fs.readFile(PAGE_BANNERS_FILE, "utf8")) as Partial<PageBanner>[];
  const seeds = seedPageBanners();
  const byKey = new Map((Array.isArray(parsed) ? parsed : []).map((row) => [row.key, row]));
  return seeds.map((seed) => {
    const saved = byKey.get(seed.key);
    return {
      ...seed,
      eyebrow: saved?.eyebrow ?? seed.eyebrow,
      title: saved?.title ?? seed.title,
      lede: saved?.lede ?? seed.lede,
      image: saved?.image ?? seed.image,
      imageAlt: saved?.imageAlt ?? seed.imageAlt,
      updatedAt: saved?.updatedAt ?? seed.updatedAt,
    };
  });
}

export async function listPageBanners() {
  return readPageBanners();
}

export async function getPageBanner(key: PageBannerKey): Promise<PageBanner> {
  "use cache";
  cacheTag(BANNERS_TAG);
  const rows = await readPageBanners();
  return rows.find((row) => row.key === key) ?? seedPageBanners().find((row) => row.key === key) ?? seedPageBanners()[0];
}

export async function updatePageBanner(key: PageBannerKey, input: PageBannerInput) {
  const rows = await readPageBanners();
  const index = rows.findIndex((row) => row.key === key);
  if (index === -1) throw new Error("Page banner not found.");
  const image = input.image?.trim();
  if (!image) throw new Error("Banner image is required.");
  await io();
  const current = rows[index];
  const next: PageBanner = {
    ...current,
    eyebrow: input.eyebrow !== undefined ? input.eyebrow.trim() || current.eyebrow : current.eyebrow,
    title: input.title !== undefined ? input.title.trim() || current.title : current.title,
    lede: input.lede !== undefined ? input.lede.trim() : current.lede,
    image,
    imageAlt: input.imageAlt !== undefined ? input.imageAlt.trim() || current.title : current.imageAlt,
    updatedAt: new Date().toISOString(),
  };
  rows[index] = next;
  await fs.mkdir(DATA, { recursive: true });
  await fs.writeFile(PAGE_BANNERS_FILE, JSON.stringify(rows, null, 2), "utf8");
  return next;
}
