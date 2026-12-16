/** The same rules the API applies, so most mistakes are caught before sending. */

/** Arabic-Indic (٠-٩) and Persian (۰-۹) digits to 0-9. */
export function toAsciiDigits(value: string): string {
  return value
    .replace(/[\u0660-\u0669]/g, (d) => String(d.charCodeAt(0) - 0x0660))
    .replace(/[\u06F0-\u06F9]/g, (d) => String(d.charCodeAt(0) - 0x06f0));
}

/** An Egyptian mobile as `01XXXXXXXXX`, or null if it is not one. */
export function normalizeEgyptPhone(raw: string): string | null {
  let value = toAsciiDigits(raw).replace(/[\s\-().\u200e\u200f\u202a-\u202e\u2066-\u2069]/g, "");
  value = value.replace(/^(\+|00)20/, "0").replace(/^00(?=1[0125])/, "0");
  return /^01[0125]\d{8}$/.test(value) ? value : null;
}

export function countWords(text: string): number {
  return text.split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;
}

export function isEmail(value: string): boolean {
  return value.length <= 160 && /^[^\s@<>(),;:"\\]+@[^\s@<>(),;:"\\]+\.[^\s@.]{2,}$/.test(value);
}

export function isLinkedin(raw: string): boolean {
  const value = raw.trim();
  if (!value || /\s/.test(value)) return false;
  try {
    const url = new URL(/^https?:\/\//i.test(value) ? value : `https://${value}`);
    const host = url.hostname.toLowerCase();
    const path = url.pathname.replace(/\/+$/, "");
    return (host === "linkedin.com" || host.endsWith(".linkedin.com")) && path !== "" && path !== "/in";
  } catch {
    return false;
  }
}
