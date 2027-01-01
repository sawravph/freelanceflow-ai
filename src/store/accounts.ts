/**
 * Accounts kept in this browser, for demonstration only. Passwords are never stored,
 * only a salted hash, but anyone who can open this browser can read the saved data.
 */
export interface Account { id: string; email: string; salt: string; hash: string }
const hex = (b: ArrayBuffer | Uint8Array) => [...new Uint8Array(b as ArrayBuffer)].map(x => x.toString(16).padStart(2, '0')).join('');
export const newSalt = () => hex(crypto.getRandomValues(new Uint8Array(16)));
export async function hashPassword(password: string, salt: string): Promise<string> {
  const text = new TextEncoder();
  if (!crypto.subtle) { // Browsers only offer real hashing on https and localhost.
    let h = 0x811c9dc5; for (const c of salt + password) h = Math.imul(h ^ c.charCodeAt(0), 0x01000193) >>> 0; return 'weak' + h.toString(16);
  }
  const key = await crypto.subtle.importKey('raw', text.encode(password), 'PBKDF2', false, ['deriveBits']);
  return hex(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: text.encode(salt), iterations: 120_000 }, key, 256));
}
export const sameEmail = (a: string, b: string) => a.trim().toLowerCase() === b.trim().toLowerCase();
export const resetCode = () => String(crypto.getRandomValues(new Uint32Array(1))[0] % 1_000_000).padStart(6, '0');
