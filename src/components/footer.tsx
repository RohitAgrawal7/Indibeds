"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  footerPolicyLinks,
  footerQuickLinks,
  popularSearches,
  site,
  socialLinks,
} from "@/lib/site";
import {
  IconArrowRight,
  IconFacebook,
  IconInstagram,
  IconWhatsApp,
} from "@/components/icons";

const socialIcon = {
  instagram: IconInstagram,
  facebook: IconFacebook,
  whatsapp: IconWhatsApp,
} as const;

export function Footer() {
  const [email, setEmail] = useState("");
  const [note, setNote] = useState<string | null>(null);

  function onNewsletter(event: React.FormEvent) {
    event.preventDefault();
    const value = email.trim();
    if (!value || !value.includes("@")) {
      setNote("Enter a valid email to stay on the list.");
      return;
    }
    setNote("Saved on this device for now — the studio list is not connected yet.");
    setEmail("");
  }

  return (
    <footer className="footer">
      <div className="wrap foot-top">
        <div className="foot-col">
          <p className="foot-title">Quick links</p>
          <ul>
            {footerQuickLinks.map((item) => (
              <li key={item.href + item.label}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="foot-col">
          <p className="foot-title">Policies</p>
          <ul>
            {footerPolicyLinks.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="foot-newsletter">
          <div className="foot-brand-row">
            <Image
              src="/brand/logo-header.png"
              alt="Indibeds — beauty in every thread"
              width={440}
              height={163}
              sizes="240px"
              className="site-logo site-logo--foot"
            />
          </div>
          <h2 className="foot-news-title">Unlock exclusive updates and offers</h2>
          <p className="foot-news-copy">
            Subscribe for wedding edits, FOMO Sale drops, and The 1500 Store news from {site.city}. No
            fake reviews — only word when there is something to say.
          </p>
          <form className="foot-news-form" onSubmit={onNewsletter}>
            <label className="sr-only" htmlFor="newsletter-email">
              Email
            </label>
            <input
              id="newsletter-email"
              type="email"
              name="email"
              autoComplete="email"
              placeholder="Enter your email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
            <button type="submit" aria-label="Subscribe">
              <IconArrowRight className="icon" />
            </button>
          </form>
          {note ? <p className="foot-note">{note}</p> : null}
          <div className="foot-social" aria-label="Social">
            {socialLinks.map((item) => {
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
          <p className="foot-contact">
            <a href={`tel:${site.phoneTel}`}>{site.phoneDisplay}</a>
            {" · "}
            <a href={`mailto:${site.email}`}>{site.email}</a>
            <br />
            {site.city}, {site.region} · {site.hours}
          </p>
        </div>
      </div>

      <div className="wrap foot-searches">
        <p className="foot-title">Popular searches</p>
        <p className="foot-search-list">
          {popularSearches.map((item, index) => (
            <span key={item.href + item.label}>
              {index > 0 ? <span className="foot-search-sep" aria-hidden="true"> | </span> : null}
              <Link href={item.href}>{item.label}</Link>
            </span>
          ))}
        </p>
      </div>

      <div className="foot-legal">
        <div className="wrap foot-legal-inner">
          <p>
            © {site.established}–2026 Indibeds. {site.tagline}. Studio in {site.city}, {site.region}.
          </p>
          <p>A street address is not published. Call or WhatsApp before you plan a visit.</p>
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
