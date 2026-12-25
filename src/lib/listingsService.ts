import { Listing, Category } from "@/types/listing";
import { MOCK_LISTINGS } from "@/lib/mockData";

export function getAllListings(): Listing[] {
  // Phase 2: replace with Supabase call
  return MOCK_LISTINGS;
}

export function getListingById(id: string): Listing | null {
  // Phase 2: replace with Supabase call
  return MOCK_LISTINGS.find((listing) => listing.id === id) ?? null;
}

export function filterListings(
  listings: Listing[],
  query: string,
  category: Category,
): Listing[] {
  // Phase 2: replace with Supabase call
  return listings.filter((listing) => {
    const matchesCategory =
      category === "All" || listing.category === category;

    const lowerQuery = query.toLowerCase();
    const matchesQuery =
      query === "" ||
      listing.title.toLowerCase().includes(lowerQuery) ||
      listing.description.toLowerCase().includes(lowerQuery);

    return matchesCategory && matchesQuery;
  });
}
