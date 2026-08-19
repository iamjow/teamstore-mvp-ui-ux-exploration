// Shared manager-entry validation (workspace asset 19).
import { isValidEmail, isValidPhone } from "./roster-org.js";

export function managerFieldErrors(m) {
  const v = m || {}; const e = {};
  if (!String(v.firstName || "").trim()) e.firstName = "Required";
  if (!String(v.lastName || "").trim()) e.lastName = "Required";
  if (!isValidEmail(v.email)) e.email = "Enter a valid email";
  if (!isValidPhone(v.phone)) e.phone = "Enter a 10-digit phone number";
  if (!String(v.address || "").trim()) e.address = "Address is required for order fulfillment";
  return e;
}

// Mock map-service address verification (workspace asset 19).
export function validateAddressService(raw) {
  return new Promise((resolve) => {
    setTimeout(() => {
      const s = String(raw || "").replace(/\s+/g, " ").trim();
      const ok = /\d/.test(s) && s.split(" ").length >= 3;
      resolve({ ok, normalized: s });
    }, 750);
  });
}
