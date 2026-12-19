"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { ADMIN_NAV } from "@/app/admin/admin-nav";
import type { CategoryTreeNode } from "@/backend/types";

function NavIcon({ name }: { name: string }) {
  const common = {
    width: 18,
    height: 18,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.7,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };
  switch (name) {
    case "overview":
      return (
        <svg {...common}>
          <rect x="3" y="3" width="7" height="7" rx="1.5" />
          <rect x="14" y="3" width="7" height="7" rx="1.5" />
          <rect x="3" y="14" width="7" height="7" rx="1.5" />
          <rect x="14" y="14" width="7" height="7" rx="1.5" />
        </svg>
      );
    case "orders":
      return (
        <svg {...common}>
          <path d="M4 7h16M4 12h16M4 17h10" />
        </svg>
      );
    case "products":
      return (
        <svg {...common}>
          <path d="M3 8l9-5 9 5v11l-9 5-9-5V8z" />
          <path d="M12 22V12l9-5" />
        </svg>
      );
    case "categories":
      return (
        <svg {...common}>
          <path d="M4 6h16M4 12h10M4 18h16" />
        </svg>
      );
    case "banners":
      return (
        <svg {...common}>
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <circle cx="8.5" cy="10" r="1.5" />
          <path d="M21 16l-5-5-4 4-2.5-2.5L3 19" />
        </svg>
      );
    case "users":
      return (
        <svg {...common}>
          <circle cx="12" cy="8" r="3.2" />
          <path d="M5 19c1.4-3 3.8-4.5 7-4.5S17.6 16 19 19" />
        </svg>
      );
    case "coupons":
      return (
        <svg {...common}>
          <path d="M4 9a3 3 0 0 0 0 6v3h16v-3a3 3 0 0 0 0-6V6H4v3z" />
        </svg>
      );
    case "offers":
      return (
        <svg {...common}>
          <path d="M12 3l2.2 6.4H21l-5.4 3.9 2.1 6.5L12 16.6 6.3 19.8l2.1-6.5L3 9.4h6.8L12 3z" />
        </svg>
      );
    case "payments":
      return (
        <svg {...common}>
          <rect x="3" y="6" width="18" height="13" rx="2" />
          <path d="M3 10h18" />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <path d="M4 17h16v3H4zM7 4h10l3 9H4l3-9z" />
        </svg>
      );
  }
}

const NAV_GROUPS = [
  {
    label: "Workspace",
    hrefs: ["/admin"],
  },
  {
    label: "Catalog",
    hrefs: ["/admin/products", "/admin/categories", "/admin/banners"],
  },
  {
    label: "Commerce",
    hrefs: ["/admin/orders", "/admin/users", "/admin/payments", "/admin/ready-to-ship"],
  },
  {
    label: "Marketing",
    hrefs: ["/admin/coupons", "/admin/offers"],
  },
] as const;

export function AdminChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [collapsed, setCollapsed] = useState(false);
  const [counts, setCounts] = useState<Partial<Record<string, number>>>({
    orders: 0,
    products: 0,
    ship: 0,
  });

  const activeLabel = useMemo(() => {
    const match = ADMIN_NAV.find((item) =>
      item.exact ? pathname === item.href : pathname.startsWith(item.href),
    );
    return match?.label ?? "Admin";
  }, [pathname]);

  useEffect(() => {
    if (pathname === "/admin/login") return;
    Promise.all([
      fetch("/api/admin/categories?tree=1").then((response) =>
        response.ok ? response.json() : null,
      ),
      fetch("/api/admin/products").then((response) => (response.ok ? response.json() : null)),
      fetch("/api/admin/users").then((response) => (response.ok ? response.json() : null)),
      fetch("/api/orders").then((response) => (response.ok ? response.json() : null)),
    ])
      .then(([categoryBody, productBody, usersBody, ordersBody]) => {
        const tree = (categoryBody?.data ?? []) as CategoryTreeNode[];
        const children = tree.reduce((sum, node) => sum + node.children.length, 0);
        const products = Array.isArray(productBody?.data) ? productBody.data.length : 0;
        const users = Array.isArray(usersBody?.data) ? usersBody.data.length : 0;
        const orders = Array.isArray(ordersBody?.data) ? ordersBody.data.length : 0;
        setCounts({
          orders,
          products,
          ship: 0,
          categories: tree.length + children,
          users,
        });
      })
      .catch(() => undefined);
  }, [pathname]);

  if (pathname === "/admin/login") return <>{children}</>;

  async function logout() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.replace("/admin/login");
    router.refresh();
  }

  return (
    <div className={collapsed ? "admin-frame is-collapsed" : "admin-frame"}>
      <aside className="admin-side" aria-label="Admin navigation">
        <div className="admin-brand">
          <div className="admin-brand__row">
            <Link href="/admin" className="admin-brand__link" title="Indibeds admin">
              <Image
                src="/brand/logo-header.png"
                alt="Indibeds"
                width={200}
                height={60}
                className="admin-brand__logo"
                priority
              />
            </Link>
            <button
              type="button"
              className="admin-collapse"
              aria-label={collapsed ? "Expand menu" : "Collapse menu"}
              aria-pressed={collapsed}
              onClick={() => setCollapsed((value) => !value)}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M4 6h16M4 12h10M4 18h16" />
              </svg>
            </button>
          </div>
          <p className="admin-brand__title">
            <span>Indibeds</span> Admin Panel
          </p>
        </div>

        <nav className="admin-nav">
          {NAV_GROUPS.map((group) => {
            const items = ADMIN_NAV.filter((item) =>
              group.hrefs.some((href) => item.href === href),
            );
            if (!items.length) return null;
            return (
              <div key={group.label} className="admin-nav__group">
                <p className="admin-nav__label">{group.label}</p>
                <div className="admin-nav__list">
                  {items.map((item) => {
                    const active = item.exact
                      ? pathname === item.href
                      : pathname.startsWith(item.href);
                    const count = item.countKey ? counts[item.countKey] : undefined;
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        className={active ? "is-active" : undefined}
                        aria-current={active ? "page" : undefined}
                        title={item.label}
                      >
                        <NavIcon name={item.icon} />
                        <span>{item.label}</span>
                        {typeof count === "number" ? <em>{count}</em> : null}
                      </Link>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </nav>

        <div className="admin-side-foot">
          <Link href="/" target="_blank" rel="noreferrer" className="admin-side-link">
            View shop
          </Link>
          <button type="button" className="admin-side-link" onClick={logout}>
            Sign out
          </button>
        </div>
      </aside>

      <div className="admin-workspace">
        <header className="admin-topbar">
          <div>
            <p className="admin-topbar__eyebrow">Indibeds admin</p>
            <p className="admin-topbar__page">{activeLabel}</p>
          </div>
          <div className="admin-topbar__actions">
            <Link href="/" target="_blank" rel="noreferrer" className="admin-btn-ghost">
              Open storefront
            </Link>
          </div>
        </header>
        <div className="admin-main">{children}</div>
      </div>
    </div>
  );
}
