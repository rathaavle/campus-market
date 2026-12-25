/**
 * Formats a numeric price as an Indonesian Rupiah string.
 *
 * Uses period (.) as the thousands separator and "Rp " as the prefix,
 * matching the Indonesian locale convention.
 *
 * @example
 * formatIDR(150000)  // "Rp 150.000"
 * formatIDR(1500000) // "Rp 1.500.000"
 * formatIDR(85000)   // "Rp 85.000"
 * formatIDR(0)       // "Rp 0"
 */
export function formatIDR(amount: number): string {
  const formatted = amount
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return `Rp ${formatted}`;
}
