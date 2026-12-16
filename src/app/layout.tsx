import type { Metadata } from "next";
import { Figtree, Fraunces } from "next/font/google";
import { Suspense } from "react";
import { AppShell } from "@/components/app-shell";
import { CatalogProvider } from "@/components/catalog-provider";
import { StoreProvider, ThemeBoot } from "@/components/store";
import { ToastHost } from "@/components/ui/toast";
import { listShopProducts } from "@/backend/products";
import { site } from "@/lib/site";
import "./globals.css";

const display = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

const sans = Figtree({
  subsets: ["latin"],
  variable: "--font-figtree",
  display: "swap",
});

const themeBoot = `(function(){try{var k="indibeds-theme";var t=localStorage.getItem(k);if(t!=="light"&&t!=="dark"){t="light"}document.documentElement.dataset.theme=t;document.documentElement.style.colorScheme=t}catch(e){document.documentElement.dataset.theme="light";document.documentElement.style.colorScheme="light"}})();`;

export const metadata: Metadata = {
  metadataBase: new URL(site.domain),
  title: {
    default: "Indibeds · Contemporary · Eclectic · Classic",
    template: "%s · Indibeds",
  },
  description:
    "Indibeds is a bedding house in Chhatrapati Sambhajinagar. Shop bedsheets, bedcovers, wedding sets, dohars, and comforters, and try the cloth on the bed before you order.",
  openGraph: {
    title: "Indibeds · Contemporary · Eclectic · Classic",
    description:
      "Cotton, satin, linen, and the rest of the house. See the cloth, the size, and the price before you order.",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "HomeGoodsStore",
    name: "Indibeds",
    url: site.domain,
    email: site.email,
    telephone: site.phoneTel,
    foundingDate: String(site.established),
    address: {
      "@type": "PostalAddress",
      addressLocality: site.city,
      addressRegion: site.region,
      addressCountry: "IN",
    },
  };

  return (
    <html
      lang="en"
      data-theme="light"
      data-scroll-behavior="smooth"
      className={`${display.variable} ${sans.variable}`}
      suppressHydrationWarning
    >
      <body>
        <script dangerouslySetInnerHTML={{ __html: themeBoot }} />
        <ThemeBoot />
        <Suspense>
          <ShopRoot>{children}</ShopRoot>
        </Suspense>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}

async function ShopRoot({ children }: { children: React.ReactNode }) {
  const catalog = await listShopProducts();
  return (
    <CatalogProvider products={catalog}>
      <StoreProvider>
        <AppShell>{children}</AppShell>
        <ToastHost />
      </StoreProvider>
    </CatalogProvider>
  );
}
