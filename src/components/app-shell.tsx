"use client";

import { usePathname } from "next/navigation";
import { CartDrawer } from "@/components/checkout-form";
import { Footer, WhatsAppFloat } from "@/components/footer";
import { Header } from "@/components/header";
import { ProductModal } from "@/components/product-modal";
import { site } from "@/lib/site";

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAdmin = pathname.startsWith("/admin");

  if (isAdmin) {
    return <main id="content">{children}</main>;
  }

  return (
    <>
      <a className="skip" href="#content">
        Skip to content
      </a>
      <p className="announce">
        <span>
          Free shipping on orders of ₹{site.freeShippingAt.toLocaleString("en-IN")} and above
        </span>
        <span className="announce-sep" aria-hidden="true">
          |
        </span>
        <span>Cash on delivery available</span>
        <span className="announce-sep" aria-hidden="true">
          |
        </span>
        <span>Studio hours {site.hours}</span>
      </p>
      <Header />
      <main id="content">{children}</main>
      <Footer />
      <ProductModal />
      <CartDrawer />
      <WhatsAppFloat />
    </>
  );
}
