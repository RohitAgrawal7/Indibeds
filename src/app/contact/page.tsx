import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { VisitStrip } from "@/components/home-sections";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Call, WhatsApp, or email Indibeds in Chhatrapati Sambhajinagar. Studio hours 10:00–18:00 IST.",
};

export default function ContactPage() {
  return (
    <article className="page-stack">
      <header className="page-hero wrap">
        <p className="eyebrow">The studio</p>
        <h1>Contact Indibeds</h1>
        <p className="lede">
          Calls and WhatsApp are answered {site.hours}. A street address is not published. The studio is in {site.city}, {site.region}. Write or call before you plan a visit.
        </p>
      </header>
      <div className="wrap contact-grid">
        <div className="prose">
          <h2>Talk to a person</h2>
          <p>
            <a href={`tel:${site.phoneTel}`}>{site.phoneDisplay}</a>
            <br />
            <a href={site.whatsapp} target="_blank" rel="noopener noreferrer">
              WhatsApp the same number
            </a>
            <br />
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </p>
          <p>
            {site.city}
            <br />
            {site.region}, {site.country}
          </p>
          <p>For a wedding colour, a size you are unsure of, or a cloth that is not on the card, WhatsApp is the useful route. Say the product name and the size.</p>
        </div>
        <ContactForm />
      </div>

      <VisitStrip showContactCta={false} />
    </article>
  );
}
