import type { Draft } from "@/lib/types";
import { draftDisplayName } from "@/lib/types";

export type FieldErrors = Partial<Record<keyof Draft | "form", string>>;

const PHONE_RE = /^[6-9]\d{9}$/;
const PIN_RE = /^\d{6}$/;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function normalizePhone(value: string): string {
  return value.replace(/\s+/g, "").replace(/^\+91/, "").replace(/\D/g, "").slice(-10);
}

/** Validate checkout draft. Returns field → message map (empty when valid). */
export function validateDraft(draft: Draft): FieldErrors {
  const errors: FieldErrors = {};
  if (draft.firstName.trim().length < 1 && draftDisplayName(draft).length < 2) {
    errors.firstName = "Enter your first name.";
  }
  if (draft.lastName.trim().length < 1 && draft.firstName.trim().length < 1) {
    errors.lastName = "Enter your last name.";
  }
  if (draft.email.trim() && !EMAIL_RE.test(draft.email.trim())) {
    errors.email = "Enter a valid email.";
  }
  const phone = normalizePhone(draft.phone);
  if (!PHONE_RE.test(phone)) {
    errors.phone = "Enter a 10-digit Indian mobile number.";
  }
  if (draft.address.trim().length < 6) {
    errors.address = "Enter the house, street, and area.";
  }
  if (!draft.state.trim()) {
    errors.state = "Select a state.";
  }
  if (draft.city.trim().length < 2) {
    errors.city = "Enter the city.";
  }
  if (!PIN_RE.test(draft.pincode.trim())) {
    errors.pincode = "Enter a 6-digit pincode.";
  }
  if (!draft.agreeTerms) {
    errors.agreeTerms = "Agree to the terms to place the order.";
  }
  return errors;
}

export function firstErrorKey(errors: FieldErrors): keyof FieldErrors | undefined {
  return (Object.keys(errors) as (keyof FieldErrors)[])[0];
}
