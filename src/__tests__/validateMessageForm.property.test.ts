import { describe, it, expect } from "vitest";
import * as fc from "fast-check";
import {
  validateMessageForm,
  MessageFormValues,
} from "@/lib/validateMessageForm";

// Non-blank string: at least one non-whitespace character
const nonBlankString = (maxLength = 50): fc.Arbitrary<string> =>
  fc.string({ minLength: 1, maxLength }).filter((s) => s.trim().length > 0);

const validMessageForm = (): fc.Arbitrary<MessageFormValues> =>
  fc.record({
    buyerName: nonBlankString(50),
    buyerEmail: fc.emailAddress(),
    message: nonBlankString(500),
  });

/**
 * Validates: Requirements 10.3, 10.4, 10.5
 */
describe("validateMessageForm property tests", () => {
  it("valid form returns no errors", () => {
    fc.assert(
      fc.property(validMessageForm(), (values) => {
        const errors = validateMessageForm(values);
        expect(Object.keys(errors)).toHaveLength(0);
      }),
      { numRuns: 200 },
    );
  });

  it("missing buyerName produces a buyerName error", () => {
    fc.assert(
      fc.property(validMessageForm(), (values) => {
        const errors = validateMessageForm({ ...values, buyerName: "" });
        expect(errors.buyerName).toBeDefined();
      }),
      { numRuns: 200 },
    );
  });

  it("invalid buyerEmail produces a buyerEmail error", () => {
    fc.assert(
      fc.property(validMessageForm(), (values) => {
        const errors = validateMessageForm({
          ...values,
          buyerEmail: "bad-email",
        });
        expect(errors.buyerEmail).toBeDefined();
      }),
      { numRuns: 200 },
    );
  });

  it("empty message produces a message error", () => {
    fc.assert(
      fc.property(validMessageForm(), (values) => {
        const errors = validateMessageForm({ ...values, message: "" });
        expect(errors.message).toBeDefined();
      }),
      { numRuns: 200 },
    );
  });
});
