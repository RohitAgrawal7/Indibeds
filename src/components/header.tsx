"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { searchProducts } from "@/lib/catalog";
import {
  exploreCategories,
  exploreCollections,
  moreNav,
  shopNav,
  simpleNav,
} from "@/lib/site";
import {
  IconBag,
  IconChevron,
  IconClose,
  IconMenu,
  IconMoon,
  IconSearch,
  IconSun,
  IconUser,
} from "@/components/icons";
import { toggleTheme, useStore } from "@/components/store";
import { cn } from "@/lib/cn";

type NavLink = { href: string; label: string };

function NavDropdown({
  label,
  items,
  open,
  onOpen,
  onClose,
  light = false,
}: {
  label: string;
  items: readonly NavLink[];
  open: boolean;
  onOpen: () => void;
  onClose: () => void;
  light?: boolean;
}) {
  const panelId = useId();
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    function onPointer(event: MouseEvent) {
      if (!wrapRef.current?.contains(event.target as Node)) onClose();
    }
    window.addEventListener("mousedown", onPointer);
    return () => window.removeEventListener("mousedown", onPointer);
  }, [open, onClose]);

  return (
    <div
      ref={wrapRef}
      className="relative"
      onMouseEnter={onOpen}
      onMouseLeave={onClose}
    >
      <button
        type="button"
        className={cn(
          "inline-flex items-center gap-1 px-2 py-2 text-[14px] font-medium tracking-[0.01em] transition-colors hover:opacity-70",
          light ? "text-white" : "text-ink",
          open && "opacity-70",
        )}
        aria-expanded={open}
        aria-controls={panelId}
        aria-haspopup="true"
        onClick={() => (open ? onClose() : onOpen())}
      >
        {label}
        <IconChevron />
      </button>
      {open && (
        <div
          id={panelId}
          role="menu"
          className="absolute top-full left-0 z-30 min-w-[240px] border border-[color:var(--line)] bg-white py-2 shadow-[var(--shadow)]"
        >
          {items.map((item) => (
            <Link
              key={item.href + item.label}
              href={item.href}
              role="menuitem"
              className="block px-4 py-2.5 text-[14px] text-ink transition-colors hover:bg-surface"
              onClick={onClose}
            >
              {item.label}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const { count, setCartOpen, menuOpen, setMenuOpen, setProductId } = useStore();
  const [openMenu, setOpenMenu] = useState<"categories" | "collections" | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const [pathSeen, setPathSeen] = useState(pathname);

  if (pathname !== pathSeen) {
    setPathSeen(pathname);
    setOpenMenu(null);
    setSearchOpen(false);
  }

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 24);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen && !searchOpen && !openMenu) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
        setSearchOpen(false);
        setOpenMenu(null);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen, openMenu, searchOpen, setMenuOpen]);

  const results = searchProducts(query).slice(0, 6);
  const isHome = pathname === "/";
  const solid =
    !isHome || scrolled || searchOpen || menuOpen || openMenu !== null;
  const light = isHome && !solid;

  function submitSearch(event: React.FormEvent) {
    event.preventDefault();
    const q = query.trim();
    if (q.length < 2) return;
    setSearchOpen(false);
    setMenuOpen(false);
    router.push(`/search?q=${encodeURIComponent(q)}`);
  }

  function openBag() {
    setMenuOpen(false);
    setProductId(null);
    setCartOpen(true);
  }

  const iconBtn = cn(
    "inline-flex size-11 items-center justify-center rounded-full transition-colors",
    light
      ? "text-white hover:bg-white/15"
      : "text-ink hover:bg-[color-mix(in_srgb,var(--ink)_6%,transparent)]",
  );

  return (
    <>
      <header
        className={cn(
          "site-header sticky top-0 z-40 transition-[background-color,border-color,box-shadow,backdrop-filter] duration-300 ease-out",
          solid
            ? "border-b border-[color:var(--line)] bg-white/95 shadow-[0_8px_24px_rgba(31,28,26,0.06)] backdrop-blur-md"
            : "border-b border-transparent bg-transparent shadow-none",
          isHome && "site-header--home",
          light && "site-header--light",
        )}
      >
        <div className="mx-auto grid h-[72px] w-[min(1240px,calc(100%-28px))] grid-cols-[1fr_auto] items-center gap-3 lg:grid-cols-[auto_1fr_auto]">
          {/* Logo */}
          <Link
            href="/"
            className="flex shrink-0 items-center gap-2.5 justify-self-start"
            aria-label="Indibeds, home"
          >
            <Image
              src="/brand/logo-mark.png"
              alt=""
              width={48}
              height={48}
              priority
              className={cn(
                "size-12 rounded-full object-contain transition-colors",
                light ? "bg-white/95" : "bg-paper",
              )}
            />
            <span className="flex flex-col leading-none">
              <span
                className={cn(
                  "text-[1.05rem] font-bold uppercase tracking-[0.22em] transition-colors",
                  light ? "text-white" : "text-gold",
                )}
              >
                Indibeds
              </span>
              <span
                className={cn(
                  "mt-1.5 text-[9px] uppercase tracking-[0.14em] transition-colors",
                  light ? "text-white/75" : "text-muted",
                )}
              >
                Contemporary · Eclectic · Classic
              </span>
            </span>
          </Link>

          {/* Center nav — desktop */}
          <nav
            className="hidden items-center justify-center gap-1 lg:flex"
            aria-label="Primary"
          >
            <NavDropdown
              label="Explore Categories"
              items={exploreCategories}
              open={openMenu === "categories"}
              onOpen={() => setOpenMenu("categories")}
              onClose={() => setOpenMenu(null)}
              light={light}
            />
            <NavDropdown
              label="Explore Collections"
              items={exploreCollections}
              open={openMenu === "collections"}
              onOpen={() => setOpenMenu("collections")}
              onClose={() => setOpenMenu(null)}
              light={light}
            />
            {simpleNav.map((item) => (
              <Link
                key={item.href + item.label}
                href={item.href}
                className={cn(
                  "px-2 py-2 text-[14px] font-medium tracking-[0.01em] transition-colors hover:opacity-70",
                  light ? "text-white" : "text-ink",
                  pathname === item.href && "underline underline-offset-8",
                )}
                aria-current={pathname === item.href ? "page" : undefined}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Icons */}
          <div className="flex items-center justify-self-end gap-0.5">
            <button
              className={iconBtn}
              type="button"
              aria-expanded={searchOpen}
              aria-label="Search the shop"
              onClick={() => setSearchOpen((open) => !open)}
            >
              <IconSearch />
            </button>
            <Link
              href="/contact"
              className={cn(iconBtn, "hidden sm:inline-flex")}
              aria-label="Contact / account"
            >
              <IconUser />
            </Link>
            <button
              className={cn("theme-btn", iconBtn)}
              type="button"
              onClick={toggleTheme}
              aria-label="Switch colour theme"
            >
              <IconSun />
              <IconMoon />
            </button>
            <button
              className={cn("relative", iconBtn)}
              type="button"
              aria-label={`Open bag, ${count} ${count === 1 ? "piece" : "pieces"}`}
              onClick={openBag}
            >
              <IconBag />
              {count > 0 && (
                <span
                  className={cn(
                    "absolute top-1 right-0.5 grid h-[18px] min-w-[18px] place-items-center rounded-full px-1 text-[11px]",
                    light ? "bg-white text-ink" : "bg-ink text-paper",
                  )}
                >
                  {count}
                </span>
              )}
            </button>
            <button
              className={cn(iconBtn, "lg:hidden")}
              type="button"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <IconClose /> : <IconMenu />}
            </button>
          </div>
        </div>

        {searchOpen && (
          <div className="border-t border-[color:var(--line)] bg-white py-3.5">
            <form
              className="mx-auto flex w-[min(1240px,calc(100%-28px))] items-center gap-2"
              onSubmit={submitSearch}
            >
              <label className="sr-only" htmlFor="site-search">
                Search cloth, colour, or product
              </label>
              <input
                id="site-search"
                className="search-field flex-1"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search cotton, dohar, maroon…"
                autoFocus
              />
              <button className="btn btn-solid" type="submit">
                Search
              </button>
            </form>
            {query.trim().length >= 2 && (
              <ul className="mx-auto mt-3 grid w-[min(1240px,calc(100%-28px))] list-none gap-1.5">
                {results.length === 0 && (
                  <li className="text-muted">Nothing matches that yet.</li>
                )}
                {results.map((product) => (
                  <li key={product.id}>
                    <Link
                      href={`/product/${product.id}`}
                      className="grid border-b border-[color:var(--line)] py-2.5"
                      onClick={() => setSearchOpen(false)}
                    >
                      <strong>{product.name}</strong>
                      <span className="text-sm text-muted">{product.summary}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </header>

      {menuOpen && (
        <nav
          className="fixed inset-0 z-60 grid content-start overflow-auto bg-paper px-5 pb-12 pt-2 lg:hidden"
          aria-label="Mobile"
        >
          <div className="flex min-h-14 items-center justify-between font-display text-[1.35rem]">
            <span>Shop</span>
            <button
              className="inline-flex size-11 items-center justify-center rounded-full"
              type="button"
              aria-label="Close menu"
              onClick={() => setMenuOpen(false)}
            >
              <IconClose />
            </button>
          </div>

          <p className="mt-4 text-[12px] uppercase tracking-[0.14em] text-gold">
            Explore Categories
          </p>
          {exploreCategories.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="border-b border-[color:var(--line)] py-3.5 font-display text-[1.1rem]"
              onClick={(event) => {
                event.preventDefault();
                router.push(item.href);
              }}
            >
              {item.label}
            </Link>
          ))}

          <p className="mt-5 text-[12px] uppercase tracking-[0.14em] text-gold">
            Explore Collections
          </p>
          {exploreCollections.map((item) => (
            <Link
              key={item.href + item.label}
              href={item.href}
              className="border-b border-[color:var(--line)] py-3.5 font-display text-[1.1rem]"
              onClick={(event) => {
                event.preventDefault();
                router.push(item.href);
              }}
            >
              {item.label}
            </Link>
          ))}

          <p className="mt-5 text-[12px] uppercase tracking-[0.14em] text-gold">More</p>
          {[...simpleNav, ...shopNav.filter((s) => !simpleNav.some((n) => n.href === s.href)), ...moreNav.filter((m) => !exploreCategories.some((c) => c.href === m.href) && !exploreCollections.some((c) => c.href === m.href))].map(
            (item) => (
              <Link
                key={item.href + item.label}
                href={item.href}
                className="border-b border-[color:var(--line)] py-3.5 font-display text-[1.1rem]"
                onClick={(event) => {
                  event.preventDefault();
                  router.push(item.href);
                }}
              >
                {item.label}
              </Link>
            ),
          )}
        </nav>
      )}
    </>
  );
}
