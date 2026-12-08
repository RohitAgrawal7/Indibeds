import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy",
  description: "What the Indibeds website stores on your device, and what it does not collect.",
};

export default function PrivacyPage() {
  return (
    <article className="page-stack">
      <header className="page-hero wrap">
        <p className="eyebrow">Your information</p>
        <h1>Privacy</h1>
        <p className="lede">
          This shop runs in the browser. The bag, the colour theme, and the checkout draft stay on your device. The site does not take payment details.
        </p>
      </header>
      <div className="wrap prose wide-prose">
        <h2>Stored on this device</h2>
        <p>
          The bag is saved in local storage so a refresh does not empty it. The checkout draft — name, mobile, address, city, pincode, and the payment choice — is saved the same way, so the drawer and the checkout page agree. The light or dark theme is saved too. You can clear all of this by clearing site data for this website in your browser.
        </p>
        <h2>Not collected</h2>
        <p>
          Place order does not send the form to a server. Card numbers and UPI ids are not requested. The contact form does not store a message here. It opens WhatsApp or your email app, and you send it. There is no account, and no review is stored because no reviews are shown.
        </p>
        <h2>When you contact the studio</h2>
        <p>
          If you call, WhatsApp, or email {site.email}, that conversation is with Indibeds, not with this page. Use those channels for a real order. Do not send card numbers, OTPs, or passwords in a chat.
        </p>
        <h2>Contact</h2>
        <p>
          {site.name}, {site.city}, {site.region}. {site.phoneDisplay}. {site.email}.
        </p>
      </div>
    </article>
  );
}
