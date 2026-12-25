import { describe, it, expect } from "vitest"
import * as fc from "fast-check"
import { formatIDR } from "@/lib/formatPrice"

/**
 * Validates: Requirements 1.7
 */
describe("formatIDR property tests", () => {
  it("always returns a string starting with 'Rp '", () => {
    fc.assert(
      fc.property(fc.nat({ max: 999_999_999 }), (amount) => {
        const result = formatIDR(amount)
        expect(result).toMatch(/^Rp /)
      }),
      { numRuns: 500 }
    )
  })

  it("contains only digits and period separators after the prefix", () => {
    fc.assert(
      fc.property(fc.nat({ max: 999_999_999 }), (amount) => {
        const result = formatIDR(amount)
        expect(result).toMatch(/^Rp [\d.]+$/)
      }),
      { numRuns: 500 }
    )
  })

  it("numeric value round-trips correctly", () => {
    fc.assert(
      fc.property(fc.nat({ max: 999_999_999 }), (amount) => {
        const result = formatIDR(amount)
        const numeric = parseInt(result.replace("Rp ", "").replace(/\./g, ""), 10)
        expect(numeric).toBe(amount)
      }),
      { numRuns: 500 }
    )
  })
})
