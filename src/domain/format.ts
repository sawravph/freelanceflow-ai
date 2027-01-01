const SYMBOLS: Record<string, [string, string]> = { 'Indian rupee (₹)': ['₹', 'en-IN'], 'US dollar ($)': ['$', 'en-US'], 'Euro (€)': ['€', 'en-GB'], 'British pound (£)': ['£', 'en-GB'] };
let current = SYMBOLS['Indian rupee (₹)'];
export function setCurrency(name: string) { current = SYMBOLS[name] ?? SYMBOLS['Indian rupee (₹)']; }
export const currencySymbol = (name?: string) => name ? (SYMBOLS[name] ?? current)[0] : current[0];
/** ₹1,20,000, with Indian grouping for rupees. Paise show only when there are any. */
export const money = (n: number) => {
  const whole = Math.abs(n % 1) < 0.005;
  return current[0] + n.toLocaleString(current[1], whole ? { maximumFractionDigits: 0 } : { minimumFractionDigits: 2, maximumFractionDigits: 2 });
};
/** 3 h in lists */
export const hours = (h: number) => !h ? '' : h === 0.5 ? '30 min' : h === 0.75 ? '45 min' : h === 0.25 ? '15 min' : `${h} h`;
/** 3 tasks, 1 task */
export const count = (n: number, word: string) => `${n} ${word}${n === 1 ? '' : 's'}`;
export const firstName = (name: string) => name.trim().split(/\s+/)[0] || 'there';
export const isEmail = (s: string) => /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(s.trim());
export const newId = (prefix: string) => prefix + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
/** "rupees", or the symbol for other currencies. */
export const currencyWord = () => current[0] === '₹' ? 'rupees' : current[0];
