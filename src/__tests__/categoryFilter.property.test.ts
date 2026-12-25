import { describe, it, expect } from "vitest";
import * as fc from "fast-check";
import { filterListings } from "@/lib/listingsService";
import { Category, Listing } from "@/types/listing";

const CATEGORIES: Category[] = [
  "All",
  "Books",
  "Bikes",
  "Electronics",
  "Furniture",
  "Clothing",
  "Other",
];
const NON_ALL_CATEGORIES = CATEGORIES.filter((c) => c !== "All") as Exclude<
  Category,
  "All"
>[];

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

describe("filterListings — category filter", () => {
  it("non-All category: every result has matching category", () => {
    fc.assert(
      fc.property(
        fc.array(arbitraryListing()),
        fc.constantFrom(...NON_ALL_CATEGORIES),
        (listings, category) => {
          const result = filterListings(listings, "", category);
          result.forEach((l) => expect(l.category).toBe(category));
        },
      ),
      { numRuns: 200 },
    );
  });

  it("All category: result length equals input length", () => {
    fc.assert(
      fc.property(fc.array(arbitraryListing()), (listings) => {
        const result = filterListings(listings, "", "All");
        expect(result).toHaveLength(listings.length);
      }),
      { numRuns: 200 },
    );
  });
});
