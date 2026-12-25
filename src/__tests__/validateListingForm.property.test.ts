import { describe, it, expect } from "vitest";
import * as fc from "fast-check";
import {
  validateListingForm,
  ListingFormValues,
} from "@/lib/validateListingForm";

// Non-blank string: at least one non-whitespace character
const nonBlankString = (maxLength = 50): fc.Arbitrary<string> =>
  fc.string({ minLength: 1, maxLength }).filter((s) => s.trim().length > 0);

// A valid image URL string
const validImageUrl = (): fc.Arbitrary<string> =>
  fc.webUrl().filter((u) => u.length > 0);

// Arbitrary for a fully VALID form (we'll corrupt it below)
const validForm = (): fc.Arbitrary<ListingFormValues> =>
  fc.record({
    title: nonBlankString(50),
    description: nonBlankString(500),
    price: fc.integer({ min: 1, max: 1_000_000 }).map(String),
    sellerEmail: fc.emailAddress(),
    category: fc.constantFrom(
      "Books",
      "Bikes",
      "Electronics",
      "Furniture",
      "Clothing",
      "Other",
    ),
    imageUrl: validImageUrl(),
  });

/**
 * Validates: Requirements 8.9, 8.10, 8.11, 8.12
 */
describe("validateListingForm property tests", () => {
  it("valid form returns no errors", () => {
    fc.assert(
      fc.property(validForm(), (values) => {
        const errors = validateListingForm(values);
        expect(Object.keys(errors)).toHaveLength(0);
      }),
      { numRuns: 200 },
    );
  });

  it("missing title produces a title error", () => {
    fc.assert(
      fc.property(validForm(), (values) => {
        const errors = validateListingForm({ ...values, title: "" });
        expect(errors.title).toBeDefined();
      }),
      { numRuns: 200 },
    );
  });

  it("price of zero produces a price error", () => {
    fc.assert(
      fc.property(validForm(), (values) => {
        const errors = validateListingForm({ ...values, price: "0" });
        expect(errors.price).toBeDefined();
      }),
      { numRuns: 200 },
    );
  });

  it("invalid email produces an email error", () => {
    fc.assert(
      fc.property(validForm(), (values) => {
        const errors = validateListingForm({
          ...values,
          sellerEmail: "not-an-email",
        });
        expect(errors.sellerEmail).toBeDefined();
      }),
      { numRuns: 200 },
    );
  });

  it("missing category produces a category error", () => {
    fc.assert(
      fc.property(validForm(), (values) => {
        const errors = validateListingForm({ ...values, category: "" });
        expect(errors.category).toBeDefined();
      }),
      { numRuns: 200 },
    );
  });

  it("empty imageUrl produces an imageUrl error", () => {
    fc.assert(
      fc.property(validForm(), (values) => {
        const errors = validateListingForm({ ...values, imageUrl: "" });
        expect(errors.imageUrl).toBeDefined();
      }),
      { numRuns: 200 },
    );
  });
});
