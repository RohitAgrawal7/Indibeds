import Image from "next/image";
import Link from "next/link";
import type { PageBanner } from "@/backend/banners";

export function AccountHero({
  banner,
  current,
}: {
  banner: PageBanner;
  current: "account" | "orders" | "wishlist";
}) {
  return (
    <header className="category-hero category-hero--media account-hero">
      <Image
        src={banner.image}
        alt={banner.imageAlt}
        fill
        priority
        sizes="100vw"
        className="category-hero__bg"
      />
      <span className="category-hero__veil" aria-hidden />
      <div className="category-hero__copy wrap">
        <p className="eyebrow">{banner.eyebrow}</p>
        <h1 className="category-hero__title">{banner.title}</h1>
        <p className="category-hero__lede">{banner.lede}</p>
        <nav className="account-hero__tabs" aria-label="Account">
          <Link href="/account" className={current === "account" ? "is-current" : undefined}>
            User profile
          </Link>
          <Link href="/account/orders" className={current === "orders" ? "is-current" : undefined}>
            Order history
          </Link>
          <Link href="/wishlist" className={current === "wishlist" ? "is-current" : undefined}>
            Wishlist
          </Link>
        </nav>
      </div>
    </header>
  );
}
