"use client";

import { useState } from "react";
import { site } from "@/lib/site";
import { whatsappHref } from "@/components/checkout-form";

export function ContactForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [note, setNote] = useState("");
  const [error, setError] = useState("");

  function message() {
    return [`Hello Indibeds, this is ${name || "a visitor"}.`, phone ? `Phone: ${phone}` : "", note]
      .filter(Boolean)
      .join("\n");
  }

  function ready() {
    if (note.trim().length < 8) {
      setError("Write a short note so the studio knows what you need.");
      return false;
    }
    setError("");
    return true;
  }

  return (
    <form
      className="fields contact-form"
      onSubmit={(event) => {
        event.preventDefault();
        if (!ready()) return;
        window.open(whatsappHref(message()), "_blank", "noopener,noreferrer");
      }}
    >
      <label className="field">
        <span>Name</span>
        <input value={name} autoComplete="name" onChange={(event) => setName(event.target.value)} />
      </label>
      <label className="field">
        <span>Mobile</span>
        <input value={phone} autoComplete="tel" inputMode="numeric" onChange={(event) => setPhone(event.target.value)} />
      </label>
      <label className="field">
        <span>What do you need?</span>
        <textarea rows={5} value={note} onChange={(event) => setNote(event.target.value)} />
      </label>
      {error && <p className="field-error">{error}</p>}
      <div className="hero-actions">
        <button className="btn btn-solid" type="submit">
          Send on WhatsApp
        </button>
        <a
          className="btn btn-line"
          href={`mailto:${site.email}?subject=${encodeURIComponent("Note for Indibeds")}&body=${encodeURIComponent(message())}`}
          onClick={(event) => {
            if (!ready()) event.preventDefault();
          }}
        >
          Open an email
        </a>
      </div>
      <p className="note">
        Nothing on this form is stored by the website. WhatsApp and email open on your phone or computer, and you send the message yourself.
      </p>
    </form>
  );
}
