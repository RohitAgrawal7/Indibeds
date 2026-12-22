"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useId, useRef, useState, type ComponentType } from "react";
import { usePathname, useRouter } from "next/navigation";
import type { Product } from "@/lib/types";
import {
  collectionGroups,
  exploreCollections,
  moreNav,
  navTagLabel,
  shopNav,
  simpleNav,
  type NavIconId,
  type NavLink,
  type NavTagKind,
} from "@/lib/site";
import {
  IconBag,
  IconBedspread,
  IconChevron,
  IconClose,
  IconComforter,
  IconCushion,
  IconDoubleDohar,
  IconEthnicSheet,
  IconHeart,
  IconMenu,
  IconMoon,
  IconPillow,
  IconPrintSheet,
  IconSearch,
  IconSingleDohar,
  IconSolidSheet,
  IconSun,
  IconUser,
} from "@/components/icons";
import { PRODUCT_LINES } from "@/lib/product-lines";
import { toggleTheme, useStore } from "@/components/store";
import { useWishlist } from "@/lib/wishlist";
import { cn } from "@/lib/cn";

const collectionIcons: Record<NavIconId, ComponentType<{ className?: string }>> = {
  "solid-sheet": IconSolidSheet,
  "ethnic-sheet": IconEthnicSheet,
  "print-sheet": IconPrintSheet,
  "single-dohar": IconSingleDohar,
  "double-dohar": IconDoubleDohar,
  bedspread: IconBedspread,
  pillow: IconPillow,
  cushion: IconCushion,
  comforter: IconComforter,
};

function NavTag({ kind }: { kind: NavTagKind }) {
  return (
    <span className={cn("nav-tag", `nav-tag--${kind}`)} aria-label={navTagLabel[kind]}>
      {navTagLabel[kind]}
    </span>
  );
}

function CollectionItem({
  item,
  onNavigate,
  className,
  detail,
}: {
  item: NavLink;
  onNavigate?: () => void;
  className?: string;
  detail?: string;
}) {
  const Icon = item.icon ? collectionIcons[item.icon] : null;
  return (
    <Link
      href={item.href}
      role="menuitem"
      className={cn("nav-mega__link", className)}
      onClick={onNavigate}
    >
      <span className="nav-mega__item">
        {Icon ? (
          <span className="nav-mega__icon" aria-hidden="true">
            <Icon className="nav-mega__glyph" />
          </span>
        ) : null}
        <span className="nav-mega__copy">
          <span className="nav-mega__label">{item.label}</span>
          {detail ? <span className="nav-mega__detail">{detail}</span> : null}
        </span>
        {item.tag ? <NavTag kind={item.tag} /> : null}
      </span>
    </Link>
  );
}

function CollectionsDropdown({
  open,
  onOpen,
  onClose,
  clear = false,
}: {
  open: boolean;
  onOpen: () => void;
  onClose: () => void;
  clear?: boolean;
}) {
  const panelId = useId();
  const wrapRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<number | null>(null);

  function cancelClose() {
    if (closeTimer.current !== null) {
      window.clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  }

  function scheduleClose() {
    cancelClose();
    closeTimer.current = window.setTimeout(() => {
      onClose();
    }, 160);
  }

  useEffect(() => () => cancelClose(), []);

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
      className="flex h-full items-center"
      onMouseEnter={() => {
        cancelClose();
        onOpen();
      }}
      onMouseLeave={scheduleClose}
    >
      <button
        type="button"
        className={cn("site-nav-link inline-flex items-center gap-1", open && "is-open")}
        aria-expanded={open}
        aria-controls={panelId}
        aria-haspopup="true"
        onClick={() => (open ? onClose() : onOpen())}
      >
        Explore Collections
        <IconChevron />
      </button>
      {open && (
        <div
          id={panelId}
          role="menu"
          className="nav-mega"
          onMouseEnter={cancelClose}
          onMouseLeave={scheduleClose}
        >
          <div className="nav-mega__grid">
            {collectionGroups.map((group) => (
              <div key={group.title} className="nav-mega__col">
                <p className="nav-mega__heading">{group.title}</p>
                <ul className="nav-mega__list">
                  {group.items.map((item) => (
                    <li key={item.href}>
                      <CollectionItem item={item} onNavigate={onClose} />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const { count, setCartOpen, menuOpen, setMenuOpen, setProductId } = useStore();
  const { count: wishCount } = useWishlist();
  const [openMenu, setOpenMenu] = useState<"collections" | null>(null);
  const [accountOpen, setAccountOpen] = useState(false);
  const [signedIn, setSignedIn] = useState(false);
  const [accountName, setAccountName] = useState("");
  const [accountEmail, setAccountEmail] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Product[]>([]);
  const [searching, setSearching] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [navHidden, setNavHidden] = useState(false);
  const [overBanner, setOverBanner] = useState(false);
  const [pathSeen, setPathSeen] = useState(pathname);
  const lastScrollY = useRef(0);

  if (pathname !== pathSeen) {
    setPathSeen(pathname);
    setOpenMenu(null);
    setSearchOpen(false);
    setAccountOpen(false);
    setNavHidden(false);
  }

  useEffect(() => {
    lastScrollY.current = window.scrollY;
    function onScroll() {
      const y = window.scrollY;
      const delta = y - lastScrollY.current;
      setScrolled(y > 24);
      if (y < 60) {
        setNavHidden(false);
      } else if (delta > 6 && y > 96) {
        setNavHidden(true);
        setOpenMenu(null);
      } else if (delta < -6) {
        setNavHidden(false);
      }
      lastScrollY.current = y;
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const check = () =>
      setOverBanner(Boolean(document.querySelector(".hero-banner")));
    check();
    const timer = window.setTimeout(check, 50);
    return () => window.clearTimeout(timer);
  }, [pathname]);

  useEffect(() => {
    let alive = true;
    fetch("/api/auth/me")
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { user?: { name?: string; email?: string } } | null) => {
        if (!alive) return;
        setSignedIn(Boolean(data?.user));
        setAccountName(data?.user?.name?.trim() ?? "");
        setAccountEmail(data?.user?.email ?? "");
      })
      .catch(() => {
        if (alive) setSignedIn(false);
      });
    return () => {
      alive = false;
    };
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen && !searchOpen && !openMenu && !accountOpen) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
        setSearchOpen(false);
        setOpenMenu(null);
        setAccountOpen(false);
      }
    }
    function onPointer(event: MouseEvent) {
      const target = event.target as Node | null;
      if (target && !(target as Element).closest?.(".account-menu")) {
        setAccountOpen(false);
      }
    }
    window.addEventListener("keydown", onKey);
    window.addEventListener("mousedown", onPointer);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("mousedown", onPointer);
    };
  }, [accountOpen, menuOpen, openMenu, searchOpen, setMenuOpen]);

  async function signOut() {
    setAccountOpen(false);
    setMenuOpen(false);
    await fetch("/api/auth/logout", { method: "POST" });
    setSignedIn(false);
    setAccountName("");
    setAccountEmail("");
    router.push("/login");
    router.refresh();
  }

  useEffect(() => {
    const q = query.trim();
    if (!searchOpen || q.length < 2) {
      setResults([]);
      setSearching(false);
      return;
    }
    const controller = new AbortController();
    setSearching(true);
    const timer = window.setTimeout(() => {
      fetch(`/api/search?q=${encodeURIComponent(q)}&limit=6`, { signal: controller.signal })
        .then((res) => (res.ok ? res.json() : null))
        .then((data: { products?: Product[] } | null) => {
          setResults(data?.products ?? []);
          setSearching(false);
        })
        .catch(() => {
          if (!controller.signal.aborted) {
            setResults([]);
            setSearching(false);
          }
        });
    }, 180);
    return () => {
      controller.abort();
      window.clearTimeout(timer);
    };
  }, [query, searchOpen]);
  const isHome = pathname === "/";
  const bannerMode = isHome || overBanner;
  const solid = !bannerMode || scrolled || searchOpen || menuOpen || openMenu !== null;
  const clear = bannerMode && !solid;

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

  const iconBtn = "icon-btn site-icon-btn";

  const mobileExtras: NavLink[] = [
    ...simpleNav,
    ...shopNav.filter(
      (item) =>
        !simpleNav.some((nav) => nav.href === item.href) &&
        !exploreCollections.some((nav) => nav.href === item.href),
    ),
    ...moreNav.filter(
      (item) =>
        !simpleNav.some((nav) => nav.href === item.href) &&
        !exploreCollections.some((nav) => nav.href === item.href) &&
        !shopNav.some((nav) => nav.href === item.href),
    ),
  ];

  return (
    <>
      <header
        className={cn(
          "site-header sticky top-0 z-40 transition-[transform,border-color,box-shadow,color] duration-300 ease-out",
          solid ? "site-header--solid" : "site-header--clear",
          bannerMode && "site-header--home",
          overBanner && "site-header--banner",
          navHidden && !searchOpen && !menuOpen && openMenu === null && "site-header--hidden",
        )}
      >
        <div className="mx-auto grid h-[var(--header)] w-[min(1240px,calc(100%-28px))] grid-cols-[1fr_auto] items-center gap-3 xl:grid-cols-[auto_1fr_auto]">
          <Link
            href="/"
            className="site-logo-link flex shrink-0 items-center justify-self-start"
            aria-label="Indibeds, home"
          >
            <Image
              src="/brand/logo-header.png"
              alt="Indibeds — beauty in every thread"
              width={440}
              height={163}
              sizes="(max-width: 719px) 160px, 220px"
              priority
              className="site-logo"
            />
          </Link>

          <nav
            className="hidden items-center justify-center gap-1 xl:flex"
            aria-label="Primary"
          >
            <CollectionsDropdown
              open={openMenu === "collections"}
              onOpen={() => setOpenMenu("collections")}
              onClose={() => setOpenMenu(null)}
              clear={clear}
            />
            {simpleNav.map((item) => {
              const isFomo = item.href === "/sale";
              return (
                <Link
                  key={item.href + item.label}
                  href={item.href}
                  className={cn(
                    "site-nav-link whitespace-nowrap",
                    isFomo && "site-nav-link--accent",
                    pathname === item.href && "is-current",
                  )}
                  aria-current={pathname === item.href ? "page" : undefined}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="site-header-tools flex items-center justify-self-end gap-0.5">
            <button
              className={iconBtn}
              type="button"
              aria-expanded={searchOpen}
              aria-label="Search the shop"
              onClick={() => setSearchOpen((open) => !open)}
            >
              <IconSearch />
            </button>
            <div className="account-menu">
              <button
                className={iconBtn}
                type="button"
                aria-label="Account"
                aria-expanded={accountOpen}
                aria-haspopup="menu"
                onClick={() => {
                  setSearchOpen(false);
                  setAccountOpen((open) => !open);
                }}
              >
                <IconUser />
              </button>
              {accountOpen ? (
                <div className="account-menu__panel" role="menu">
                  {signedIn ? (
                    <>
                      <div className="account-menu__who">
                        <span className="account-menu__avatar" aria-hidden>
                          {(accountName || "U").slice(0, 1).toUpperCase()}
                        </span>
                        <div>
                          <strong>{accountName || "Your account"}</strong>
                          {accountEmail ? <span>{accountEmail}</span> : null}
                        </div>
                      </div>
                      <Link
                        role="menuitem"
                        href="/account/orders"
                        onClick={() => setAccountOpen(false)}
                      >
                        Order history
                      </Link>
                      <Link role="menuitem" href="/account" onClick={() => setAccountOpen(false)}>
                        User profile
                      </Link>
                      <button role="menuitem" type="button" onClick={signOut}>
                        Sign out
                      </button>
                    </>
                  ) : (
                    <>
                      <Link role="menuitem" href="/login" onClick={() => setAccountOpen(false)}>
                        Sign in
                      </Link>
                      <Link role="menuitem" href="/register" onClick={() => setAccountOpen(false)}>
                        Create account
                      </Link>
                    </>
                  )}
                </div>
              ) : null}
            </div>
            <Link
              href="/wishlist"
              className={cn("relative", iconBtn, "site-icon-btn--narrow-hidden")}
              aria-label={
                wishCount > 0
                  ? `Wishlist, ${wishCount} ${wishCount === 1 ? "piece" : "pieces"}`
                  : "Wishlist"
              }
            >
              <IconHeart filled={wishCount > 0} />
              {wishCount > 0 ? <span className="site-bag-count">{wishCount}</span> : null}
            </Link>
            <button
              className={cn("theme-btn", iconBtn, "site-icon-btn--narrow-hidden")}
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
                <span className="site-bag-count">
                  {count}
                </span>
              )}
            </button>
            <button
              className={cn(iconBtn, "xl:hidden")}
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
          <div className="site-search-bar">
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
                {searching && <li className="text-muted">Searching…</li>}
                {!searching && results.length === 0 && (
                  <li className="text-muted">Nothing matches that yet.</li>
                )}
                {!searching &&
                  results.map((product) => (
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
                {!searching && results.length > 0 && (
                  <li>
                    <Link
                      href={`/search?q=${encodeURIComponent(query.trim())}`}
                      className="text-link"
                      onClick={() => setSearchOpen(false)}
                    >
                      See all results
                    </Link>
                  </li>
                )}
              </ul>
            )}
          </div>
        )}
      </header>

      {menuOpen && (
        <nav
          className="mobile-shop fixed inset-0 z-60 grid content-start overflow-auto bg-paper px-5 pb-12 pt-2 xl:hidden"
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
            Explore Collections
          </p>
          {collectionGroups.map((group) => (
            <div key={group.title} className="mt-3">
              <p className="mb-1 text-[11px] uppercase tracking-[0.12em] text-muted">
                {group.title}
              </p>
              {group.items.map((item) => (
                <CollectionItem
                  key={item.href}
                  item={item}
                  className="nav-mega__link--mobile"
                  detail={PRODUCT_LINES.find((line) => line.href === item.href)?.blurb}
                  onNavigate={() => setMenuOpen(false)}
                />
              ))}
            </div>
          ))}

          <p className="mt-5 text-[12px] uppercase tracking-[0.14em] text-gold">More</p>
          {mobileExtras.map((item) => (
            <Link
              key={item.href + item.label}
              href={item.href}
              className="border-b border-[color:var(--line)] py-3.5 font-display text-[1.1rem]"
              onClick={(event) => {
                event.preventDefault();
                setMenuOpen(false);
                router.push(item.href);
              }}
            >
              {item.label}
            </Link>
          ))}
          <p className="mt-5 text-[12px] uppercase tracking-[0.14em] text-gold">
            Your account
          </p>
          {signedIn ? (
            <>
              <Link
                href="/account/orders"
                className="border-b border-[color:var(--line)] py-3.5 font-display text-[1.1rem]"
                onClick={() => setMenuOpen(false)}
              >
                Order history
              </Link>
              <Link
                href="/account"
                className="border-b border-[color:var(--line)] py-3.5 font-display text-[1.1rem]"
                onClick={() => setMenuOpen(false)}
              >
                User profile
              </Link>
              <button
                type="button"
                className="border-b border-[color:var(--line)] py-3.5 text-left font-display text-[1.1rem]"
                onClick={signOut}
              >
                Sign out
              </button>
            </>
          ) : (
            <Link
              href="/login"
              className="border-b border-[color:var(--line)] py-3.5 font-display text-[1.1rem]"
              onClick={() => setMenuOpen(false)}
            >
              Sign in
            </Link>
          )}
          <Link
            href="/wishlist"
            className="border-b border-[color:var(--line)] py-3.5 font-display text-[1.1rem]"
            onClick={() => setMenuOpen(false)}
          >
            Wishlist{wishCount > 0 ? ` (${wishCount})` : ""}
          </Link>
          <button
            type="button"
            className="border-b border-[color:var(--line)] py-3.5 text-left font-display text-[1.1rem]"
            onClick={toggleTheme}
          >
            Switch colour theme
          </button>
        </nav>
      )}
    </>
  );
}
