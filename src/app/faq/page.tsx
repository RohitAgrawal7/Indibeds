import type { Metadata } from "next";
import { FaqList } from "@/components/faq-list";

export const metadata: Metadata = {
  title: "Questions",
  description: "Sizes, shipping, cash on delivery, washing, wedding orders, and how this Indibeds checkout works.",
};

export default function FaqPage() {
  return (
    <article className="page-stack">
      <header className="page-hero wrap">
        <p className="eyebrow">Help</p>
        <h1>Questions, answered in full</h1>
        <p className="lede">
          Sizes, shipping, payment, washing, wedding lettering, and what this website does and does not do. If the answer is not here, the studio is on the contact page.
        </p>
      </header>
      <div className="wrap section">
        <FaqList />
      </div>
    </article>
  );
}
