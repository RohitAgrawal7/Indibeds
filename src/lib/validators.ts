import type { Draft } from "@/lib/types";

export type FieldErrors = Partial<Record<keyof Draft | "form", string>>;

const PHONE_RE = /^[6-9]\d{9}$/;
const PIN_RE = /^\d{6}$/;

export function normalizePhone(value: string): string {
  return value.replace(/\s+/g, "").replace(/^\+91/, "").slice(0, 10);
}

/** Validate checkout draft. Returns field → message map (empty when valid). */
export function validateDraft(draft: Draft): FieldErrors {
  const errors: FieldErrors = {};
  if (draft.name.trim().length < 2) {
    errors.name = "Enter the name for the delivery.";
  }
  const phone = normalizePhone(draft.phone);
  if (!PHONE_RE.test(phone)) {
    errors.phone = "Enter a 10-digit Indian mobile number.";
  }
  if (draft.address.trim().length < 6) {
    errors.address = "Enter the house, street, and area.";
  }
  if (draft.city.trim().length < 2) {
    errors.city = "Enter the city.";
  }
  if (!PIN_RE.test(draft.pincode.trim())) {
    errors.pincode = "Enter a 6-digit pincode.";
  }
  return errors;
}

export function firstErrorKey(errors: FieldErrors): keyof FieldErrors | undefined {
  return (Object.keys(errors) as (keyof FieldErrors)[])[0];
}
