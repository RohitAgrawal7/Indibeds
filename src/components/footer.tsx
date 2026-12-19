"use client";

import Image from "next/image";
import Link from "next/link";
import { popularSearches, site, socialLinks } from "@/lib/site";
import { PRODUCT_LINES } from "@/lib/product-lines";
import { IconFacebook, IconInstagram, IconWhatsApp } from "@/components/icons";

const socialIcon = {
  instagram: IconInstagram,
  facebook: IconFacebook,
  whatsapp: IconWhatsApp,
} as const;

export function Footer() {
  return (
    <footer className="footer">
      <div className="foot-bar">
        <div className="wrap foot-bar__inner">
          <p>
            <strong>Free shipping</strong>
            <span>On orders of ₹{site.freeShippingAt.toLocaleString("en-IN")} and above</span>
          </p>
          <p>
            <strong>Cash on delivery</strong>
            <span>Pay when the order arrives</span>
          </p>
          <p>
            <strong>Studio hours</strong>
            <span>{site.hours}</span>
          </p>
        </div>
      </div>

      <div className="wrap foot-top">
        <div className="foot-brand">
          <Link href="/" className="foot-brand-row" aria-label="Indibeds home">
            <Image
              src="/brand/logo-header.png"
              alt="Indibeds — beauty in every thread"
              width={440}
              height={163}
              sizes="240px"
              className="site-logo site-logo--foot"
            />
          </Link>
          <p className="foot-brand-copy">
            Bedding for the feeling of home. Considered colours, prints, and comfort layers from
            Indibeds, established in {site.city} in {site.established}.
          </p>
        </div>

        <div className="foot-col foot-col--shop">
          <h2 className="foot-title">Shop bedding</h2>
          <ul>
            {PRODUCT_LINES.map((line) => (
              <li key={line.id}>
                <Link href={line.href}>{line.label}</Link>
              </li>
            ))}
            <li><Link href="/wedding-specials">Wedding Special</Link></li>
            <li><Link href="/the-1500-store">The 1500 Store</Link></li>
            <li><Link href="/new-arrivals">New Arrivals</Link></li>
            <li><Link href="/sale">FOMO Sale</Link></li>
          </ul>
        </div>

        <div className="foot-col">
          <h2 className="foot-title">Help & information</h2>
          <ul>
            <li><Link href="/about">About Indibeds</Link></li>
            <li><Link href="/contact">Contact us</Link></li>
            <li><Link href="/faq">Frequently asked questions</Link></li>
            <li><Link href="/shipping">Shipping & returns</Link></li>
            <li><Link href="/size-guide">Size guide</Link></li>
            <li><Link href="/care">Fabric care</Link></li>
            <li><Link href="/privacy">Privacy policy</Link></li>
            <li><Link href="/terms">Terms & conditions</Link></li>
          </ul>
        </div>

        <div className="foot-contact-card">
          <h2 className="foot-title">Talk to our team</h2>
          <p className="foot-contact-intro">
            Need help choosing a size, finding a product, or checking an order?
          </p>
          <a className="foot-contact-line" href={`tel:${site.phoneTel}`}>
            <span>Call</span><strong>{site.phoneDisplay}</strong>
          </a>
          <a className="foot-contact-line" href={`mailto:${site.email}`}>
            <span>Email</span><strong>{site.email}</strong>
          </a>
          <p className="foot-contact-location">
            {site.city}, {site.region}, {site.country}<br />
            {site.hours}
          </p>
          <a
            className="foot-whatsapp"
            href={site.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
          >
            <IconWhatsApp className="icon" />
            Chat on WhatsApp
          </a>
          <div className="foot-social" role="group" aria-label="Follow Indibeds">
            {socialLinks.map((item) => {
              if (item.id === "whatsapp") return null;
              const Icon = socialIcon[item.id];
              return (
                <a
                  key={item.id}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.label}
                  className="foot-social__btn"
                >
                  <Icon className="icon" />
                </a>
              );
            })}
          </div>
        </div>
      </div>

      <div className="wrap foot-searches">
        <h2 className="foot-title">Popular searches</h2>
        <p className="foot-search-list">
          {popularSearches.map((item, index) => (
            <span key={item.href + item.label}>
              {index > 0 ? (
                <span className="foot-search-sep" aria-hidden="true">
                  |
                </span>
              ) : null}
              <Link href={item.href}>{item.label}</Link>
            </span>
          ))}
        </p>
      </div>

      <div className="foot-legal">
        <div className="wrap foot-legal-inner">
          <p>
            © {site.established}–present Indibeds. {site.tagline}. Established in {site.city}, {site.region}.
          </p>
          <p>
            <Link href="/privacy">Privacy</Link>
            <span aria-hidden="true"> · </span>
            <Link href="/terms">Terms</Link>
            <span aria-hidden="true"> · </span>
            <Link href="/shipping">Shipping &amp; returns</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}

export function WhatsAppFloat() {
  return (
    <a className="wa-float" href={site.whatsapp} target="_blank" rel="noopener noreferrer">
      <IconWhatsApp />
      <span>WhatsApp</span>
    </a>
  );
}
