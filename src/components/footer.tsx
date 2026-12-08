"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { helpNav, moreNav, shopNav, site } from "@/lib/site";
import { IconWhatsApp } from "@/components/icons";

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
    <>
      <section className="newsletter" aria-label="Studio updates">
        <div className="wrap newsletter-inner">
          <h2>Stay with the house</h2>
          <p>
            New cloth, wedding seasons, and The 1500 Store drops. No fake reviews — just word from{" "}
            {site.city} when there is something to say.
          </p>
          <form className="newsletter-form" onSubmit={onNewsletter}>
            <label className="sr-only" htmlFor="newsletter-email">
              Email
            </label>
            <input
              id="newsletter-email"
              type="email"
              name="email"
              autoComplete="email"
              placeholder="Your email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
            <button className="btn" type="submit">
              Subscribe
            </button>
          </form>
          {note && <p className="note">{note}</p>}
        </div>
      </section>
      <footer className="footer">
        <div className="wrap foot-grid">
          <div className="foot-brand">
            <Image
              src="/brand/logo.png"
              alt="Indibeds"
              width={160}
              height={160}
              className="h-auto w-[132px] bg-paper object-contain"
            />
            <p>{site.ring}</p>
            <p>
              {site.city}
              <br />
              {site.region}, {site.country}
            </p>
            <p>
              <a href={`tel:${site.phoneTel}`}>{site.phoneDisplay}</a>
              <br />
              <a href={`mailto:${site.email}`}>{site.email}</a>
              <br />
              {site.hours}
            </p>
          </div>
          <div>
            <p className="foot-title">Shop</p>
            <ul>
              {shopNav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="foot-title">House</p>
            <ul>
              {moreNav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="foot-title">Help</p>
            <ul>
              {helpNav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="wrap legal">
          <p>
            © {site.established}–2026 Indibeds. {site.tagline}.
          </p>
          <p>A street address is not published. The studio is in {site.city}. Call before visiting.</p>
        </div>
      </footer>
    </>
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
