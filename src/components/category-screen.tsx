"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Crumbs } from "@/components/blocks";
import { ProductGrid } from "@/components/product-grid";
import type { Product } from "@/lib/types";

const QUICK_TABS = [
  { href: "/wedding-specials", label: "Wedding Special" },
  { href: "/the-1500-store", label: "The 1500 Store" },
  { href: "/new-arrivals", label: "New Arrivals" },
  { href: "/sale", label: "FOMO Sale" },
  { href: "/solid-bedsheets", label: "Solid Bedsheets" },
  { href: "/ethnic-bedsheets", label: "Ethnic Bedsheets" },
  { href: "/comforters", label: "Comforters" },
];

export function CategoryScreen({
  eyebrow,
  title,
  lede,
  products = [],
  crumb,
  image,
  imageAlt,
  children,
  after,
}: {
  eyebrow: string;
  title: string;
  lede: string;
  products?: Product[];
  crumb?: string;
  image?: string;
  imageAlt?: string;
  children?: React.ReactNode;
  after?: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <div className="page-stack category-page">
      <header className={`category-hero${image ? " category-hero--media" : ""}`}>
        {image ? (
          <>
            <Image
              src={image}
              alt={imageAlt ?? title}
              fill
              priority
              sizes="100vw"
              className="category-hero__bg"
            />
            <span className="category-hero__veil" aria-hidden />
          </>
        ) : null}

        <div className="category-hero__copy wrap">
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="category-hero__title">{title}</h1>
          <p className="category-hero__lede">{lede}</p>
          <p className="category-hero__count">
            {products.length} {products.length === 1 ? "piece" : "pieces"} · INDIBEDS
          </p>
        </div>
      </header>

      <nav className="category-quick-tabs" aria-label="Collections">
        <div className="category-quick-tabs__inner">
          {QUICK_TABS.map((tab) => (
            <Link
              key={tab.href}
              href={tab.href}
              className={`category-quick-tab${pathname === tab.href ? " is-active" : ""}`}
            >
              {tab.label}
            </Link>
          ))}
        </div>
      </nav>

      <div className="category-page__crumbs">
        <Crumbs items={[{ label: crumb ?? title }]} />
      </div>

      {children ? <div className="wrap category-page__intro">{children}</div> : null}

      <div className="wrap category-page__shop">
        <ProductGrid products={products} sidebar />
       
      </div>

      {after ? <div className="wrap category-page__after">{after}</div> : null}
    </div>
  );
}
