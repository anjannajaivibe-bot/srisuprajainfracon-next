export const LEAD_NAME_PATTERN = /^[\p{L}\p{M}][\p{L}\p{M}\s.'-]*$/u;
export const MIN_LEAD_FORM_COMPLETION_MS = 1500;
const VALID_400_CODES = new Set([
  "invalid_json",
  "invalid_input",
  "invalid_form_timing",
  "invalid_phone",
]);
const CONTACT_ERROR =
  "We couldn't confirm that your enquiry was saved. Your details are still here. Please try again, call, or use WhatsApp.";

export function normalizeLeadName(value: string) {
  return value.normalize("NFC").trim().replace(/[‘’]/g, "'").replace(/[‐‑]/g, "-");
}

export function normalizeLeadPhone(value: string) {
  // Accept common autofill formatting, but not other country codes or extensions.
  const input = value.trim();
  if (!/^(?:\+)?[\d\s().-]+$/.test(input)) return null;
  const digits = input.replace(/\D/g, "");
  if (input.startsWith("+") && (digits.length !== 12 || !digits.startsWith("91"))) return null;
  const local = digits.length === 12 && digits.startsWith("91")
    ? digits.slice(2)
    : digits.length === 11 && digits.startsWith("0")
      ? digits.slice(1)
      : digits;
  return /^[6-9]\d{9}$/.test(local) ? local : null;
}

export function prepareLeadContact(nameInput: string, phoneInput: string) {
  const name = normalizeLeadName(nameInput);
  if (name.length < 2 || name.length > 100 || !LEAD_NAME_PATTERN.test(name)) {
    return { ok: false, reason: "invalid_name", message: "Please enter a valid full name." } as const;
  }
  const phone = normalizeLeadPhone(phoneInput);
  if (!phone) {
    return { ok: false, reason: "invalid_phone", message: "Please enter a valid 10-digit Indian mobile number. +91 is optional." } as const;
  }
  return { ok: true, name, phone } as const;
}

export function classifyLeadFormResponse(responseOk: boolean, status: number, payload: unknown) {
  const data = payload && typeof payload === "object"
    ? payload as { success?: unknown; lead?: { id?: unknown }; code?: unknown; message?: unknown }
    : undefined;
  if (responseOk && data?.success === true && typeof data.lead?.id === "string" && data.lead.id.trim()) {
    return { saved: true } as const;
  }
  const reason = status === 400 && typeof data?.code === "string" && VALID_400_CODES.has(data.code)
    ? "http_400_" + data.code
    : responseOk ? "unconfirmed_success" : "http_" + status;
  const message = !responseOk && typeof data?.message === "string" && data.message.trim()
    ? data.message
    : CONTACT_ERROR;
  return { saved: false, reason, message } as const;
}

export const LEAD_NETWORK_ERROR = CONTACT_ERROR;
