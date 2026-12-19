export type AdminNavItem = {
  href: string;
  label: string;
  icon: string;
  exact?: boolean;
  countKey?: string;
};

export const ADMIN_NAV: AdminNavItem[] = [
  { href: "/admin", label: "Overview", icon: "overview", exact: true },
  { href: "/admin/orders", label: "Orders", icon: "orders", countKey: "orders" },
  { href: "/admin/products", label: "Products", icon: "products", countKey: "products" },
  { href: "/admin/categories", label: "Categories", icon: "categories", countKey: "categories" },
  { href: "/admin/banners", label: "Banners", icon: "banners" },
  { href: "/admin/users", label: "Users", icon: "users", countKey: "users" },
  { href: "/admin/coupons", label: "Coupons", icon: "coupons" },
  { href: "/admin/offers", label: "Offers", icon: "offers" },
  { href: "/admin/payments", label: "Payment logs", icon: "payments" },
  { href: "/admin/ready-to-ship", label: "Ready to ship", icon: "ship", countKey: "ship" },
];
