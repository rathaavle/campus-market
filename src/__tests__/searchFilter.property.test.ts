import { describe, it, expect } from "vitest";
import * as fc from "fast-check";
import { filterListings } from "@/lib/listingsService";
import { Listing, Category } from "@/types/listing";

const NON_ALL_CATEGORIES = [
  "Books",
  "Bikes",
  "Electronics",
  "Furniture",
  "Clothing",
  "Other",
] as Exclude<Category, "All">[];

// Use a safe timestamp range (year 2000–2099) to avoid toISOString() range errors
const safeIsoDate = (): fc.Arbitrary<string> =>
  fc
    .integer({ min: 946684800000, max: 4102444800000 })
    .map((ts) => new Date(ts).toISOString());

const arbitraryListing = (): fc.Arbitrary<Listing> =>
  fc.record({
    id: fc.uuid(),
    title: fc.string({ minLength: 1, maxLength: 50 }),
    description: fc.string({ minLength: 1, maxLength: 100 }),
    price: fc.nat({ max: 10_000_000 }),
    image_url: fc.constant("https://picsum.photos/400/400"),
    category: fc.constantFrom(...NON_ALL_CATEGORIES),
    seller_email: fc.emailAddress(),
    seller_name: fc.string({ minLength: 1, maxLength: 20 }),
    created_at: safeIsoDate(),
  });

describe("filterListings — search filter", () => {
  it("every result is a subset of input and contains the query", () => {
    fc.assert(
      fc.property(
        fc.array(arbitraryListing()),
        fc.string({ maxLength: 10 }),
        (listings, query) => {
          const result = filterListings(listings, query, "All");
          const lq = query.toLowerCase();
          result.forEach((l) => {
            expect(listings.some((orig) => orig.id === l.id)).toBe(true);
            if (query.length > 0) {
              expect(
                l.title.toLowerCase().includes(lq) ||
                  l.description.toLowerCase().includes(lq),
              ).toBe(true);
            }
          });
        },
      ),
      { numRuns: 200 },
    );
  });

  it("empty query returns all listings", () => {
    fc.assert(
      fc.property(fc.array(arbitraryListing()), (listings) => {
        const result = filterListings(listings, "", "All");
        expect(result).toHaveLength(listings.length);
      }),
      { numRuns: 200 },
    );
  });
});
