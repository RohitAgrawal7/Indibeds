import type { Colorway, FabricId, SizeId } from "@/lib/types";

export type Category = {
  id: string;
  name: string;
  slug: string;
  parentId: string | null;
  description: string;
  image: string;
  hoverImage: string;
  eyebrow: string;
  blurb: string;
  lede: string;
  sortOrder: number;
  published: boolean;
  createdAt: string;
  updatedAt: string;
};

export type CategoryInput = {
  name: string;
  slug?: string;
  parentId?: string | null;
  description?: string;
  image?: string;
  hoverImage?: string;
  eyebrow?: string;
  blurb?: string;
  lede?: string;
  sortOrder?: number;
  published?: boolean;
};

export type CategoryTreeNode = Category & {
  children: Category[];
};

export type CatalogProduct = {
  id: string;
  name: string;
  slug: string;
  categoryId: string;
  fabric: FabricId;
  tag: string;
  price: number;
  compareAt: number;
  stock: number;
  image: string;
  images: string[];
  summary: string;
  description: string;
  includes: string;
  features: string[];
  colors: Colorway[];
  sizes: SizeId[];
  sizeDetail: string;
  care: string;
  published: boolean;
  createdAt: string;
  updatedAt: string;
};

export type CatalogProductInput = {
  name: string;
  slug?: string;
  categoryId: string;
  fabric?: FabricId;
  tag?: string;
  price: number;
  compareAt?: number;
  stock?: number;
  image?: string;
  images?: string[];
  summary?: string;
  description?: string;
  includes?: string;
  features?: string[];
  colors?: Colorway[];
  sizes?: SizeId[];
  sizeDetail?: string;
  care?: string;
  published?: boolean;
};
